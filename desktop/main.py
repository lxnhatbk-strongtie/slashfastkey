"""
SlashFastKey Windows Desktop App Host
- Reuses 100% of the root Extension UI (index.html, styles.css, app.js, storage.js)
- Runs system-wide Windows text expansion via Win32Expander
- Runs in System Tray with Quick Toggle, Skip Browsers, Auto-start with Windows
"""

from __future__ import annotations

import functools
import http.server
import json
import os
import secrets
import sys
import threading
import tkinter as tk
from tkinter import filedialog
import urllib.parse
import winreg
from pathlib import Path
from typing import Optional

import pystray
import webview
from PIL import Image

from win32_expander import Win32Expander

APP_NAME = "SlashFastKey"
RUN_REG_PATH = r"Software\Microsoft\Windows\CurrentVersion\Run"


def get_app_root() -> Path:
    """Locate the directory containing index.html (works in source mode & PyInstaller .exe)."""
    if getattr(sys, "frozen", False) and hasattr(sys, "_MEIPASS"):
        return Path(sys._MEIPASS)
    return Path(__file__).resolve().parent.parent


def get_data_dir() -> Path:
    base = os.environ.get("APPDATA") or str(Path.home())
    data_dir = Path(base) / APP_NAME
    data_dir.mkdir(parents=True, exist_ok=True)
    return data_dir


class DesktopStateStore:
    def __init__(self, data_dir: Path):
        self._lock = threading.RLock()
        self._state_path = data_dir / "state.json"
        self._prefs_path = data_dir / "desktop_prefs.json"
        self._state: Optional[dict] = None
        self._prefs: dict = {"pause_in_browsers": False}
        self._load()

    def _load(self) -> None:
        with self._lock:
            if self._state_path.exists():
                try:
                    self._state = json.loads(self._state_path.read_text(encoding="utf-8"))
                except Exception:
                    self._state = None
            if self._prefs_path.exists():
                try:
                    loaded = json.loads(self._prefs_path.read_text(encoding="utf-8"))
                    if isinstance(loaded, dict):
                        self._prefs.update(loaded)
                except Exception:
                    pass

    def get_state(self) -> Optional[dict]:
        with self._lock:
            return self._state

    def save_state(self, state_obj: dict) -> None:
        with self._lock:
            self._state = state_obj
            tmp = self._state_path.with_suffix(".tmp")
            tmp.write_text(json.dumps(state_obj, ensure_ascii=False, indent=2), encoding="utf-8")
            tmp.replace(self._state_path)

    def get_pref(self, key: str, default=None):
        with self._lock:
            return self._prefs.get(key, default)

    def set_pref(self, key: str, value) -> None:
        with self._lock:
            self._prefs[key] = value
            self._prefs_path.write_text(json.dumps(self._prefs, ensure_ascii=False, indent=2), encoding="utf-8")


def is_autostart_enabled() -> bool:
    try:
        with winreg.OpenKey(winreg.HKEY_CURRENT_USER, RUN_REG_PATH, 0, winreg.KEY_READ) as key:
            winreg.QueryValueEx(key, APP_NAME)
            return True
    except OSError:
        return False


def set_autostart(enabled: bool) -> None:
    try:
        with winreg.OpenKey(winreg.HKEY_CURRENT_USER, RUN_REG_PATH, 0, winreg.KEY_SET_VALUE) as key:
            if enabled:
                if getattr(sys, "frozen", False):
                    cmd = f'"{sys.executable}" --minimized'
                else:
                    pyw = Path(sys.executable).with_name("pythonw.exe")
                    exe = str(pyw if pyw.exists() else sys.executable)
                    script = str(Path(__file__).resolve())
                    cmd = f'"{exe}" "{script}" --minimized'
                winreg.SetValueEx(key, APP_NAME, 0, winreg.REG_SZ, cmd)
            else:
                try:
                    winreg.DeleteValue(key, APP_NAME)
                except FileNotFoundError:
                    pass
    except OSError:
        pass


def show_save_json_dialog(default_filename: str, content: str) -> dict:
    """Open a native Windows Save File dialog and write the JSON backup."""
    safe_name = os.path.basename(default_filename or "slashfastkey-backup.json")
    if not safe_name.lower().endswith(".json"):
        safe_name += ".json"

    root = tk.Tk()
    root.withdraw()
    root.attributes("-topmost", True)
    try:
        save_path = filedialog.asksaveasfilename(
            parent=root,
            title="Export SlashFastKey JSON",
            initialfile=safe_name,
            defaultextension=".json",
            filetypes=[("JSON Files", "*.json"), ("All Files", "*.*")],
        )
    finally:
        root.destroy()

    if not save_path:
        return {"ok": False, "cancelled": True}

    Path(save_path).write_text(content, encoding="utf-8")
    return {"ok": True, "cancelled": False, "path": save_path}


def create_http_handler(root_dir: Path, store: DesktopStateStore, session_token: str):
    class SFKRequestHandler(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *args, **kwargs):
            super().__init__(*args, directory=str(root_dir), **kwargs)

        def log_message(self, format, *args):
            # Silence console HTTP logs
            pass

        def _is_authorized(self) -> bool:
            token = self.headers.get("X-SFK-Token", "")
            return bool(token) and secrets.compare_digest(token, session_token)

        def do_GET(self):
            parsed = urllib.parse.urlparse(self.path)
            if parsed.path == "/__sfk_desktop/state":
                if not self._is_authorized():
                    self.send_error(403)
                    return
                state = store.get_state()
                payload = json.dumps(state if state is not None else {}, ensure_ascii=False).encode("utf-8")
                self.send_response(200)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.send_header("Cache-Control", "no-store")
                self.send_header("Content-Length", str(len(payload)))
                self.end_headers()
                self.wfile.write(payload)
                return
            super().do_GET()

        def do_POST(self):
            parsed = urllib.parse.urlparse(self.path)
            if parsed.path == "/__sfk_desktop/state":
                if not self._is_authorized():
                    self.send_error(403)
                    return
                length = int(self.headers.get("Content-Length", "0"))
                if length > 10 * 1024 * 1024:  # 10 MB safety cap
                    self.send_error(413)
                    return
                raw = self.rfile.read(length) if length > 0 else b"{}"
                try:
                    body = json.loads(raw.decode("utf-8"))
                    state_obj = body.get("state") if isinstance(body, dict) and "state" in body else body
                    if isinstance(state_obj, dict):
                        store.save_state(state_obj)
                    resp = b'{"ok":true}'
                    self.send_response(200)
                except Exception as exc:
                    resp = json.dumps({"ok": False, "error": str(exc)}).encode("utf-8")
                    self.send_response(400)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.send_header("Content-Length", str(len(resp)))
                self.end_headers()
                self.wfile.write(resp)
                return

            if parsed.path == "/__sfk_desktop/export":
                if not self._is_authorized():
                    self.send_error(403)
                    return
                length = int(self.headers.get("Content-Length", "0"))
                if length > 20 * 1024 * 1024:
                    self.send_error(413)
                    return
                raw = self.rfile.read(length) if length > 0 else b"{}"
                try:
                    body = json.loads(raw.decode("utf-8"))
                    filename = body.get("filename", "slashfastkey-backup.json")
                    content = body.get("content", "{}")
                    result = show_save_json_dialog(filename, content)
                    resp = json.dumps(result, ensure_ascii=False).encode("utf-8")
                    self.send_response(200)
                except Exception as exc:
                    resp = json.dumps({"ok": False, "error": str(exc)}).encode("utf-8")
                    self.send_response(400)
                self.send_header("Content-Type", "application/json; charset=utf-8")
                self.send_header("Content-Length", str(len(resp)))
                self.end_headers()
                self.wfile.write(resp)
                return

            self.send_error(404)

    return SFKRequestHandler


def main() -> None:
    start_minimized = "--minimized" in sys.argv
    app_root = get_app_root()
    data_dir = get_data_dir()
    store = DesktopStateStore(data_dir)

    # 1. Start local HTTP server serving the shared Extension UI + Desktop state API
    session_token = secrets.token_urlsafe(24)
    handler_cls = create_http_handler(app_root, store, session_token)
    server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler_cls)
    port = server.server_address[1]
    server_thread = threading.Thread(target=server.serve_forever, name="SFK-LocalServer", daemon=True)
    server_thread.start()

    # 2. Start system-wide Win32 keyboard expander (enabled on ALL apps including Chrome & Edge by default)
    expander = Win32Expander(
        state_provider=store.get_state,
        skip_browsers=bool(store.get_pref("pause_in_browsers", False)),
    )
    expander.start()

    # 3. Create Edge WebView2 window
    app_url = f"http://127.0.0.1:{port}/index.html?sfk_desktop=1&sfk_token={session_token}"
    quitting = {"flag": False}

    window = webview.create_window(
        title="SlashFastKey — Desktop",
        url=app_url,
        width=1120,
        height=740,
        min_size=(840, 560),
        hidden=start_minimized,
    )

    def on_closing():
        if quitting["flag"]:
            return True
        # Hide to System Tray so global text expansion continues in background
        window.hide()
        return False

    window.events.closing += on_closing

    # 4. System Tray Icon
    icon_path = app_root / "icons" / "icon-48.png"
    tray_img = Image.open(icon_path) if icon_path.exists() else Image.new("RGB", (48, 48), "#FADD7C")

    def open_manager(icon=None, item=None):
        window.show()
        window.restore()

    def toggle_expander(icon, item):
        expander.set_enabled(not expander.enabled)

    def toggle_skip_browsers(icon, item):
        new_val = not expander.skip_browsers
        expander.set_skip_browsers(new_val)
        store.set_pref("pause_in_browsers", new_val)

    def toggle_autostart(icon, item):
        set_autostart(not is_autostart_enabled())

    def quit_app(icon, item):
        quitting["flag"] = True
        expander.stop()
        server.shutdown()
        try:
            icon.stop()
        except Exception:
            pass
        try:
            window.destroy()
        except Exception:
            pass

    tray = pystray.Icon(
        APP_NAME,
        tray_img,
        "SlashFastKey — System-Wide Text Expander",
        menu=pystray.Menu(
            pystray.MenuItem("Open SlashFastKey", open_manager, default=True),
            pystray.Menu.SEPARATOR,
            pystray.MenuItem(
                "Enable Text Expansion",
                toggle_expander,
                checked=lambda item: expander.enabled,
            ),
            pystray.MenuItem(
                "Pause in Browsers (use Extension instead)",
                toggle_skip_browsers,
                checked=lambda item: expander.skip_browsers,
            ),
            pystray.MenuItem(
                "Start with Windows",
                toggle_autostart,
                checked=lambda item: is_autostart_enabled(),
            ),
            pystray.Menu.SEPARATOR,
            pystray.MenuItem("Quit", quit_app),
        ),
    )

    def start_tray():
        tray.run()

    tray_thread = threading.Thread(target=start_tray, name="SFK-Tray", daemon=True)
    tray_thread.start()

    try:
        webview.start(gui="edgechromium", debug=False)
    finally:
        quitting["flag"] = True
        expander.stop()
        server.shutdown()
        try:
            tray.stop()
        except Exception:
            pass


if __name__ == "__main__":
    main()
