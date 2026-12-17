"""
SlashFastKey Windows System-Wide Text Expander Engine
- Native Win32 WH_KEYBOARD_LL global hook (zero external C/C++ deps)
- Supports both 'space' (/shortcut + Space) and 'instant' (/shortcut) triggers
- Supports Rich Text (CF_HTML + CF_UNICODETEXT) and Plain Text pasting
- Supports {{date}}, {{time}}, {{clipboard}}, {{input:Field}}, and nested {{/shortcut}}
- Smart browser-skip toggle to avoid double-expansion when Chrome/Edge Extension is active
"""

from __future__ import annotations

import ctypes
import ctypes.wintypes as wintypes
import datetime
import html as html_lib
import os
import re
import threading
import time
import tkinter as tk
from typing import Callable, Optional

user32 = ctypes.windll.user32
kernel32 = ctypes.windll.kernel32
psapi = ctypes.windll.psapi

# Win32 constants
WH_KEYBOARD_LL = 13
WM_KEYDOWN = 0x0100
WM_SYSKEYDOWN = 0x0104
WM_QUIT = 0x0012
LLKHF_INJECTED = 0x10

VK_BACK = 0x08
VK_TAB = 0x09
VK_RETURN = 0x0D
VK_SHIFT = 0x10
VK_CONTROL = 0x11
VK_MENU = 0x12
VK_ESCAPE = 0x1B
VK_SPACE = 0x20
VK_LEFT = 0x25
VK_UP = 0x26
VK_RIGHT = 0x27
VK_DOWN = 0x28
VK_HOME = 0x24
VK_END = 0x23
VK_PRIOR = 0x21
VK_NEXT = 0x22
VK_DELETE = 0x2E
VK_V = 0x56
VK_LSHIFT = 0xA0
VK_RSHIFT = 0xA1
VK_LCONTROL = 0xA2
VK_RCONTROL = 0xA3
VK_LMENU = 0xA4
VK_RMENU = 0xA5
VK_LWIN = 0x5B
VK_RWIN = 0x5C
VK_CAPITAL = 0x14

INPUT_KEYBOARD = 1
KEYEVENTF_KEYUP = 0x0002

CF_UNICODETEXT = 13
GMEM_MOVEABLE = 0x0002
PROCESS_QUERY_LIMITED_INFORMATION = 0x1000

BROWSER_EXECUTABLES = {
    "chrome.exe",
    "msedge.exe",
    "brave.exe",
    "opera.exe",
    "opera_gx.exe",
    "vivaldi.exe",
    "arc.exe",
    "browser.exe",  # Coc Coc
    "firefox.exe",
}

RICH_TAG_RE = re.compile(
    r"<(b|strong|i|em|u|s|strike|del|code|mark|ul|ol|li|blockquote|h[1-6]|a)\b",
    re.IGNORECASE,
)

ULONG_PTR = ctypes.c_uint64 if ctypes.sizeof(ctypes.c_void_p) == 8 else ctypes.c_uint32


class KBDLLHOOKSTRUCT(ctypes.Structure):
    _fields_ = [
        ("vkCode", wintypes.DWORD),
        ("scanCode", wintypes.DWORD),
        ("flags", wintypes.DWORD),
        ("time", wintypes.DWORD),
        ("dwExtraInfo", ULONG_PTR),
    ]


class KEYBDINPUT(ctypes.Structure):
    _fields_ = [
        ("wVk", wintypes.WORD),
        ("wScan", wintypes.WORD),
        ("dwFlags", wintypes.DWORD),
        ("time", wintypes.DWORD),
        ("dwExtraInfo", ULONG_PTR),
    ]


class MOUSEINPUT(ctypes.Structure):
    _fields_ = [
        ("dx", wintypes.LONG),
        ("dy", wintypes.LONG),
        ("mouseData", wintypes.DWORD),
        ("dwFlags", wintypes.DWORD),
        ("time", wintypes.DWORD),
        ("dwExtraInfo", ULONG_PTR),
    ]


class HARDWAREINPUT(ctypes.Structure):
    _fields_ = [
        ("uMsg", wintypes.DWORD),
        ("wParamL", wintypes.WORD),
        ("wParamH", wintypes.WORD),
    ]


class _INPUT_UNION(ctypes.Union):
    _fields_ = [
        ("ki", KEYBDINPUT),
        ("mi", MOUSEINPUT),
        ("hi", HARDWAREINPUT),
    ]


class INPUT(ctypes.Structure):
    _fields_ = [
        ("type", wintypes.DWORD),
        ("union", _INPUT_UNION),
    ]


HOOKPROC = ctypes.WINFUNCTYPE(ctypes.c_ssize_t, ctypes.c_int, wintypes.WPARAM, wintypes.LPARAM)

# Configure Win32 function signatures for 64-bit safety
user32.SetWindowsHookExW.argtypes = [ctypes.c_int, HOOKPROC, wintypes.HINSTANCE, wintypes.DWORD]
user32.SetWindowsHookExW.restype = wintypes.HHOOK
user32.CallNextHookEx.argtypes = [wintypes.HHOOK, ctypes.c_int, wintypes.WPARAM, wintypes.LPARAM]
user32.CallNextHookEx.restype = ctypes.c_ssize_t
user32.UnhookWindowsHookEx.argtypes = [wintypes.HHOOK]
user32.UnhookWindowsHookEx.restype = wintypes.BOOL
user32.GetForegroundWindow.restype = wintypes.HWND
user32.SetForegroundWindow.argtypes = [wintypes.HWND]
user32.SetForegroundWindow.restype = wintypes.BOOL
user32.GetWindowThreadProcessId.argtypes = [wintypes.HWND, ctypes.POINTER(wintypes.DWORD)]
user32.GetWindowThreadProcessId.restype = wintypes.DWORD
user32.GetKeyboardLayout.argtypes = [wintypes.DWORD]
user32.GetKeyboardLayout.restype = wintypes.HKL
user32.ToUnicodeEx.argtypes = [
    wintypes.UINT,
    wintypes.UINT,
    ctypes.POINTER(ctypes.c_ubyte),
    wintypes.LPWSTR,
    ctypes.c_int,
    wintypes.UINT,
    wintypes.HKL,
]
user32.ToUnicodeEx.restype = ctypes.c_int
user32.SendInput.argtypes = [wintypes.UINT, ctypes.POINTER(INPUT), ctypes.c_int]
user32.SendInput.restype = wintypes.UINT
user32.RegisterClipboardFormatW.argtypes = [wintypes.LPCWSTR]
user32.RegisterClipboardFormatW.restype = wintypes.UINT
user32.OpenClipboard.argtypes = [wintypes.HWND]
user32.OpenClipboard.restype = wintypes.BOOL
user32.CloseClipboard.restype = wintypes.BOOL
user32.EmptyClipboard.restype = wintypes.BOOL
user32.GetClipboardData.argtypes = [wintypes.UINT]
user32.GetClipboardData.restype = wintypes.HANDLE
user32.SetClipboardData.argtypes = [wintypes.UINT, wintypes.HANDLE]
user32.SetClipboardData.restype = wintypes.HANDLE
user32.IsClipboardFormatAvailable.argtypes = [wintypes.UINT]
user32.IsClipboardFormatAvailable.restype = wintypes.BOOL
user32.PostThreadMessageW.argtypes = [wintypes.DWORD, wintypes.UINT, wintypes.WPARAM, wintypes.LPARAM]
user32.PostThreadMessageW.restype = wintypes.BOOL

kernel32.GlobalAlloc.argtypes = [wintypes.UINT, ctypes.c_size_t]
kernel32.GlobalAlloc.restype = wintypes.HGLOBAL
kernel32.GlobalLock.argtypes = [wintypes.HGLOBAL]
kernel32.GlobalLock.restype = ctypes.c_void_p
kernel32.GlobalUnlock.argtypes = [wintypes.HGLOBAL]
kernel32.GlobalUnlock.restype = wintypes.BOOL
kernel32.OpenProcess.argtypes = [wintypes.DWORD, wintypes.BOOL, wintypes.DWORD]
kernel32.OpenProcess.restype = wintypes.HANDLE
kernel32.CloseHandle.argtypes = [wintypes.HANDLE]
kernel32.CloseHandle.restype = wintypes.BOOL
kernel32.QueryFullProcessImageNameW.argtypes = [
    wintypes.HANDLE,
    wintypes.DWORD,
    wintypes.LPWSTR,
    ctypes.POINTER(wintypes.DWORD),
]
kernel32.QueryFullProcessImageNameW.restype = wintypes.BOOL
kernel32.GetCurrentThreadId.restype = wintypes.DWORD
kernel32.GetModuleHandleW.argtypes = [wintypes.LPCWSTR]
kernel32.GetModuleHandleW.restype = wintypes.HMODULE

CF_HTML = user32.RegisterClipboardFormatW("HTML Format")


def get_foreground_process_info() -> tuple[int, int, str]:
    """Return (hwnd, pid, exe_name_lower) of the currently focused window."""
    hwnd = user32.GetForegroundWindow()
    if not hwnd:
        return 0, 0, ""
    pid = wintypes.DWORD(0)
    user32.GetWindowThreadProcessId(hwnd, ctypes.byref(pid))
    exe_name = ""
    hproc = kernel32.OpenProcess(PROCESS_QUERY_LIMITED_INFORMATION, False, pid.value)
    if hproc:
        try:
            buf = ctypes.create_unicode_buffer(512)
            size = wintypes.DWORD(512)
            if kernel32.QueryFullProcessImageNameW(hproc, 0, buf, ctypes.byref(size)):
                exe_name = os.path.basename(buf.value).lower()
        finally:
            kernel32.CloseHandle(hproc)
    return hwnd, pid.value, exe_name


def read_clipboard_text() -> str:
    """Safely read plain Unicode text from Windows clipboard."""
    for _ in range(5):
        if user32.OpenClipboard(None):
            try:
                if not user32.IsClipboardFormatAvailable(CF_UNICODETEXT):
                    return ""
                handle = user32.GetClipboardData(CF_UNICODETEXT)
                if not handle:
                    return ""
                ptr = kernel32.GlobalLock(handle)
                if not ptr:
                    return ""
                try:
                    return ctypes.wstring_at(ptr)
                finally:
                    kernel32.GlobalUnlock(handle)
            finally:
                user32.CloseClipboard()
        time.sleep(0.015)
    return ""


def build_cf_html_bytes(fragment_html: str) -> bytes:
    """Build a spec-compliant Windows CF_HTML clipboard payload."""
    prefix = "<html><body><!--StartFragment-->"
    suffix = "<!--EndFragment--></body></html>"
    header_tpl = (
        "Version:0.9\r\n"
        "StartHTML:{:010d}\r\n"
        "EndHTML:{:010d}\r\n"
        "StartFragment:{:010d}\r\n"
        "EndFragment:{:010d}\r\n"
    )
    dummy = header_tpl.format(0, 0, 0, 0).encode("utf-8")
    prefix_b = prefix.encode("utf-8")
    frag_b = fragment_html.encode("utf-8")
    suffix_b = suffix.encode("utf-8")

    start_html = len(dummy)
    start_frag = start_html + len(prefix_b)
    end_frag = start_frag + len(frag_b)
    end_html = end_frag + len(suffix_b)

    header = header_tpl.format(start_html, end_html, start_frag, end_frag).encode("utf-8")
    return header + prefix_b + frag_b + suffix_b + b"\x00"


def write_clipboard(plain_text: str, rich_html: Optional[str] = None) -> bool:
    """Write Unicode plain text (and optional CF_HTML) to Windows clipboard."""
    for _ in range(6):
        if user32.OpenClipboard(None):
            try:
                user32.EmptyClipboard()

                # 1. CF_UNICODETEXT
                text_data = (plain_text or "").encode("utf-16-le") + b"\x00\x00"
                h_text = kernel32.GlobalAlloc(GMEM_MOVEABLE, len(text_data))
                if h_text:
                    ptr = kernel32.GlobalLock(h_text)
                    if ptr:
                        ctypes.memmove(ptr, text_data, len(text_data))
                        kernel32.GlobalUnlock(h_text)
                        user32.SetClipboardData(CF_UNICODETEXT, h_text)

                # 2. CF_HTML (for Word, Outlook, Zalo, Teams, Slack, Notion, etc.)
                if rich_html and CF_HTML:
                    html_bytes = build_cf_html_bytes(rich_html)
                    h_html = kernel32.GlobalAlloc(GMEM_MOVEABLE, len(html_bytes))
                    if h_html:
                        ptr = kernel32.GlobalLock(h_html)
                        if ptr:
                            ctypes.memmove(ptr, html_bytes, len(html_bytes))
                            kernel32.GlobalUnlock(h_html)
                            user32.SetClipboardData(CF_HTML, h_html)
                return True
            finally:
                user32.CloseClipboard()
        time.sleep(0.015)
    return False


def _make_key_input(vk: int, key_up: bool = False) -> INPUT:
    flags = KEYEVENTF_KEYUP if key_up else 0
    return INPUT(
        type=INPUT_KEYBOARD,
        union=_INPUT_UNION(ki=KEYBDINPUT(wVk=vk, wScan=0, dwFlags=flags, time=0, dwExtraInfo=0)),
    )


def send_backspaces(count: int) -> None:
    """Send `count` Backspace keystrokes using Win32 SendInput."""
    if count <= 0:
        return
    inputs = []
    for _ in range(count):
        inputs.append(_make_key_input(VK_BACK, False))
        inputs.append(_make_key_input(VK_BACK, True))
    arr = (INPUT * len(inputs))(*inputs)
    user32.SendInput(len(inputs), arr, ctypes.sizeof(INPUT))


def send_ctrl_v() -> None:
    """Release any stuck modifiers and send Ctrl+V."""
    # Ensure Shift/Alt aren't held down from typing the shortcut
    release = [
        _make_key_input(VK_LSHIFT, True),
        _make_key_input(VK_RSHIFT, True),
        _make_key_input(VK_LMENU, True),
        _make_key_input(VK_RMENU, True),
        _make_key_input(VK_CONTROL, False),
        _make_key_input(VK_V, False),
        _make_key_input(VK_V, True),
        _make_key_input(VK_CONTROL, True),
    ]
    arr = (INPUT * len(release))(*release)
    user32.SendInput(len(release), arr, ctypes.sizeof(INPUT))


def _apply_custom_date(pattern: str, now: datetime.datetime) -> str:
    tokens = {
        "YYYY": f"{now.year:04d}",
        "YY": f"{now.year % 100:02d}",
        "MM": f"{now.month:02d}",
        "M": str(now.month),
        "DD": f"{now.day:02d}",
        "D": str(now.day),
    }
    return re.sub(r"YYYY|YY|MM|M|DD|D", lambda m: tokens[m.group(0)], pattern or "DD/MM/YYYY")


def _apply_custom_time(pattern: str, now: datetime.datetime) -> str:
    h24 = now.hour
    h12 = h24 % 12 or 12
    is_pm = h24 >= 12
    tokens = {
        "HH": f"{h24:02d}",
        "H": str(h24),
        "hh": f"{h12:02d}",
        "h": str(h12),
        "mm": f"{now.minute:02d}",
        "ss": f"{now.second:02d}",
        "A": "PM" if is_pm else "AM",
        "a": "pm" if is_pm else "am",
    }
    return re.sub(r"HH|H|hh|h|mm|ss|A|a", lambda m: tokens[m.group(0)], pattern or "HH:mm")


def format_date(now: datetime.datetime, cfg: dict) -> str:
    fmt = cfg.get("date_format", "locale")
    if fmt == "dd/mm/yyyy":
        return now.strftime("%d/%m/%Y")
    if fmt == "mm/dd/yyyy":
        return now.strftime("%m/%d/%Y")
    if fmt == "yyyy-mm-dd":
        return now.strftime("%Y-%m-%d")
    if fmt == "dd-mm-yyyy":
        return now.strftime("%d-%m-%Y")
    if fmt == "custom":
        return _apply_custom_date(cfg.get("custom_date_format", "DD/MM/YYYY"), now)
    # locale default
    if cfg.get("language") == "en":
        return f"{now.month}/{now.day}/{now.year}"
    return f"{now.day}/{now.month}/{now.year}"


def format_time(now: datetime.datetime, cfg: dict) -> str:
    fmt = cfg.get("time_format", "24h")
    if fmt == "24h_sec":
        return now.strftime("%H:%M:%S")
    if fmt == "12h":
        ampm = "PM" if now.hour >= 12 else "AM"
        h12 = now.hour % 12 or 12
        return f"{h12:02d}:{now.minute:02d} {ampm}"
    if fmt == "custom":
        return _apply_custom_time(cfg.get("custom_time_format", "HH:mm"), now)
    return now.strftime("%H:%M")


def plain_to_html(text: str) -> str:
    return html_lib.escape(text or "").replace("\r\n", "<br>").replace("\r", "<br>").replace("\n", "<br>")


def prompt_inputs_dialog(labels: list[str], cfg: dict) -> Optional[dict[str, str]]:
    """Show a clean, always-on-top Quick Fill dialog for {{input:Label}} variables."""
    result: dict[str, str] = {}
    cancelled = [True]

    is_en = cfg.get("language", "en") == "en"
    is_dark = cfg.get("theme_mode") == "dark"
    bg = "#1E1E22" if is_dark else "#FFFDF8"
    fg = "#F4F4F5" if is_dark else "#18181B"
    input_bg = "#2A2A30" if is_dark else "#FFFFFF"
    border_col = "#3F3F46" if is_dark else "#D4D4D8"
    accent_map = {
        "orange": "#FB923C",
        "green": "#34C759",
        "yellow": "#FADD7C",
        "blue": "#007AFF",
        "red": "#FA9387",
        "black": "#2B2A27",
        "pink": "#F472B6",
        "gradient": "#EC4899",
    }
    accent = accent_map.get(cfg.get("accent_color", "yellow"), "#FADD7C")
    accent_fg = "#FFFFFF" if cfg.get("accent_color") in ("blue", "black", "gradient") else "#111111"

    root = tk.Tk()
    root.title("Quick Fill — SlashFastKey" if is_en else "Điền nhanh — SlashFastKey")
    root.configure(bg=bg)
    root.attributes("-topmost", True)
    root.resizable(False, False)

    frame = tk.Frame(root, bg=bg, padx=20, pady=16)
    frame.pack(fill="both", expand=True)

    header = tk.Label(
        frame,
        text="⚡ Quick Fill — SlashFastKey" if is_en else "⚡ Điền nhanh — SlashFastKey",
        bg=bg,
        fg=fg,
        font=("Segoe UI", 11, "bold"),
        anchor="w",
    )
    header.pack(fill="x", pady=(0, 12))

    entries: list[tuple[str, tk.Entry]] = []
    for label in labels:
        lbl = tk.Label(frame, text=label, bg=bg, fg=fg, font=("Segoe UI", 9, "bold"), anchor="w")
        lbl.pack(fill="x", pady=(4, 2))
        ent = tk.Entry(
            frame,
            width=38,
            bg=input_bg,
            fg=fg,
            insertbackground=fg,
            relief="solid",
            bd=1,
            highlightthickness=1,
            highlightbackground=border_col,
            highlightcolor=accent,
            font=("Segoe UI", 10),
        )
        ent.pack(fill="x", ipady=5, pady=(0, 6))
        entries.append((label, ent))

    def on_submit(_event=None):
        for lbl_key, ent_widget in entries:
            result[lbl_key] = ent_widget.get()
        cancelled[0] = False
        root.destroy()

    def on_cancel(_event=None):
        cancelled[0] = True
        root.destroy()

    btn_row = tk.Frame(frame, bg=bg)
    btn_row.pack(fill="x", pady=(10, 0))

    cancel_btn = tk.Button(
        btn_row,
        text="Cancel" if is_en else "Hủy",
        command=on_cancel,
        bg=input_bg,
        fg=fg,
        relief="solid",
        bd=1,
        padx=14,
        pady=5,
        font=("Segoe UI", 9),
        cursor="hand2",
    )
    cancel_btn.pack(side="right", padx=(8, 0))

    ok_btn = tk.Button(
        btn_row,
        text="Insert (Enter)" if is_en else "Chèn (Enter)",
        command=on_submit,
        bg=accent,
        fg=accent_fg,
        relief="solid",
        bd=1,
        padx=14,
        pady=5,
        font=("Segoe UI", 9, "bold"),
        cursor="hand2",
    )
    ok_btn.pack(side="right")

    root.bind("<Return>", on_submit)
    root.bind("<Escape>", on_cancel)
    root.protocol("WM_DELETE_WINDOW", on_cancel)

    # Center on screen
    root.update_idletasks()
    w = root.winfo_reqwidth()
    h = root.winfo_reqheight()
    sw = root.winfo_screenwidth()
    sh = root.winfo_screenheight()
    root.geometry(f"{w}x{h}+{(sw - w) // 2}+{(sh - h) // 2}")

    root.lift()
    root.focus_force()
    if entries:
        entries[0][1].focus_set()

    root.mainloop()
    return None if cancelled[0] else result


class Win32Expander:
    def __init__(self, state_provider: Callable[[], dict], skip_browsers: bool = True):
        self._state_provider = state_provider
        self._lock = threading.RLock()
        self._enabled = True
        self._skip_browsers = skip_browsers
        self._own_pid = os.getpid()

        self._buffer = ""
        self._last_key_ts = 0.0
        self._last_hwnd = 0
        self._expanding = False
        self._running = False
        self._hook_thread: Optional[threading.Thread] = None
        self._hook_thread_id: int = 0
        self._hook_handle = None
        self._hook_proc_ref = None  # prevent GC of ctypes callback

    @property
    def enabled(self) -> bool:
        with self._lock:
            return self._enabled

    def set_enabled(self, value: bool) -> None:
        with self._lock:
            self._enabled = bool(value)
            if not self._enabled:
                self._buffer = ""

    @property
    def skip_browsers(self) -> bool:
        with self._lock:
            return self._skip_browsers

    def set_skip_browsers(self, value: bool) -> None:
        with self._lock:
            self._skip_browsers = bool(value)

    def start(self) -> None:
        if self._running:
            return
        self._running = True
        self._hook_thread = threading.Thread(target=self._run_hook_loop, name="SFK-KeyboardHook", daemon=True)
        self._hook_thread.start()

    def stop(self) -> None:
        self._running = False
        if self._hook_thread_id:
            user32.PostThreadMessageW(self._hook_thread_id, WM_QUIT, 0, 0)
        if self._hook_thread and self._hook_thread.is_alive():
            self._hook_thread.join(timeout=1.5)

    def _run_hook_loop(self) -> None:
        self._hook_thread_id = kernel32.GetCurrentThreadId()
        self._hook_proc_ref = HOOKPROC(self._low_level_keyboard_proc)
        hmod = kernel32.GetModuleHandleW(None)
        self._hook_handle = user32.SetWindowsHookExW(WH_KEYBOARD_LL, self._hook_proc_ref, hmod, 0)
        if not self._hook_handle:
            self._running = False
            return

        msg = wintypes.MSG()
        try:
            while self._running and user32.GetMessageW(ctypes.byref(msg), None, 0, 0) > 0:
                user32.TranslateMessage(ctypes.byref(msg))
                user32.DispatchMessageW(ctypes.byref(msg))
        finally:
            if self._hook_handle:
                user32.UnhookWindowsHookEx(self._hook_handle)
                self._hook_handle = None

    def _get_effective_settings(self) -> tuple[dict, list[dict]]:
        state = self._state_provider() or {}
        settings = dict(state.get("settings") or {})
        snippets = list(state.get("snippets") or [])
        return settings, snippets

    def _vk_to_char(self, vk: int, scan: int) -> str:
        key_state = (ctypes.c_ubyte * 256)()
        if user32.GetAsyncKeyState(VK_SHIFT) & 0x8000:
            key_state[VK_SHIFT] = 0x80
        if user32.GetKeyState(VK_CAPITAL) & 0x0001:
            key_state[VK_CAPITAL] = 0x01
        hwnd = user32.GetForegroundWindow()
        tid = user32.GetWindowThreadProcessId(hwnd, None) if hwnd else 0
        hkl = user32.GetKeyboardLayout(tid)
        buf = ctypes.create_unicode_buffer(8)
        rc = user32.ToUnicodeEx(vk, scan, key_state, buf, 8, 0, hkl)
        if rc == 1:
            return buf.value[0]
        return ""

    def _low_level_keyboard_proc(self, nCode: int, wParam: int, lParam: int) -> int:
        if nCode >= 0 and wParam in (WM_KEYDOWN, WM_SYSKEYDOWN):
            kb = ctypes.cast(lParam, ctypes.POINTER(KBDLLHOOKSTRUCT)).contents
            # Ignore synthetic keys injected by SendInput (our own Backspace / Ctrl+V)
            if not (kb.flags & LLKHF_INJECTED) and not self._expanding:
                try:
                    self._handle_key(kb.vkCode, kb.scanCode)
                except Exception:
                    pass
        return user32.CallNextHookEx(self._hook_handle, nCode, wParam, lParam)

    def _handle_key(self, vk: int, scan: int) -> None:
        if not self.enabled:
            return

        settings, snippets = self._get_effective_settings()
        if settings.get("expander_enabled") is False or not snippets:
            return

        # Ignore modifier-only keys
        if vk in (VK_SHIFT, VK_LSHIFT, VK_RSHIFT, VK_CONTROL, VK_LCONTROL, VK_RCONTROL, VK_MENU, VK_LMENU, VK_RMENU, VK_LWIN, VK_RWIN, VK_CAPITAL):
            return

        # If Ctrl / Alt / Win is held, clear buffer (user is pressing a shortcut like Ctrl+C)
        if (
            (user32.GetAsyncKeyState(VK_CONTROL) & 0x8000)
            or (user32.GetAsyncKeyState(VK_MENU) & 0x8000)
            or (user32.GetAsyncKeyState(VK_LWIN) & 0x8000)
            or (user32.GetAsyncKeyState(VK_RWIN) & 0x8000)
        ):
            self._buffer = ""
            return

        hwnd, pid, exe_name = get_foreground_process_info()
        if hwnd != self._last_hwnd:
            self._last_hwnd = hwnd
            self._buffer = ""

        # Never expand inside our own SlashFastKey manager window
        if pid == self._own_pid:
            self._buffer = ""
            return

        # Optionally skip browsers so Chrome/Edge Extension handles web pages without double expansion
        if self.skip_browsers and exe_name in BROWSER_EXECUTABLES:
            self._buffer = ""
            return

        # Navigation / boundary keys reset buffer
        if vk in (VK_RETURN, VK_TAB, VK_ESCAPE, VK_LEFT, VK_RIGHT, VK_UP, VK_DOWN, VK_HOME, VK_END, VK_PRIOR, VK_NEXT, VK_DELETE):
            self._buffer = ""
            return

        if vk == VK_BACK:
            self._buffer = self._buffer[:-1]
            return

        trigger_mode = settings.get("expand_trigger", "space")

        if vk == VK_SPACE:
            if trigger_mode == "space" and self._buffer:
                matched = self._find_matching_snippet(self._buffer, snippets)
                if matched:
                    shortcut_len = len(matched["shortcut"])
                    self._buffer = ""
                    # +1 deletes the Space that was just typed
                    self._trigger_expansion_async(matched, shortcut_len + 1, hwnd, settings, snippets)
                    return
            self._buffer = ""
            return

        ch = self._vk_to_char(vk, scan)
        if not ch or ord(ch) < 32:
            return

        now_ts = time.monotonic()
        if now_ts - self._last_key_ts > 4.0:
            self._buffer = ""
        self._last_key_ts = now_ts

        # Privacy-first: only buffer characters that can actually match a configured snippet prefix
        shortcuts = [(s.get("shortcut") or "").strip() for s in snippets if (s.get("shortcut") or "").strip()]
        if not shortcuts:
            self._buffer = ""
            return

        candidate = self._buffer + ch
        if any(sc.startswith(candidate) for sc in shortcuts):
            self._buffer = candidate
        elif any(sc.startswith(ch) for sc in shortcuts):
            self._buffer = ch
        else:
            self._buffer = ""
            return

        if trigger_mode == "instant":
            matched = self._find_matching_snippet(self._buffer, snippets)
            if matched:
                shortcut_len = len(matched["shortcut"])
                self._buffer = ""
                self._trigger_expansion_async(matched, shortcut_len, hwnd, settings, snippets)

    def _find_matching_snippet(self, buf: str, snippets: list[dict]) -> Optional[dict]:
        # Match longest shortcut at end of buffer, ensuring boundary (start of buffer or whitespace)
        candidates = []
        for s in snippets:
            sc = (s.get("shortcut") or "").strip()
            if not sc:
                continue
            if buf.endswith(sc):
                idx = len(buf) - len(sc)
                if idx == 0 or buf[idx - 1].isspace():
                    candidates.append(s)
        if not candidates:
            return None
        candidates.sort(key=lambda item: len(item.get("shortcut") or ""), reverse=True)
        return candidates[0]

    def _expand_nested_plain(self, text: str, snippets: list[dict], visited: set, depth: int = 0) -> str:
        if depth >= 5:
            return text

        def repl(match: re.Match) -> str:
            token = match.group(1).strip()
            if token in ("clipboard", "date", "time") or token.startswith("input:"):
                return match.group(0)
            nested = next((s for s in snippets if s.get("shortcut") == token), None)
            if not nested or nested.get("id") in visited:
                return match.group(0)
            nxt = set(visited)
            nxt.add(nested.get("id"))
            return self._expand_nested_plain(nested.get("content") or "", snippets, nxt, depth + 1)

        return re.sub(r"\{\{([^}]+)\}\}", repl, text)

    def _expand_nested_html(self, raw_html: str, snippets: list[dict], visited: set, depth: int = 0) -> str:
        if depth >= 5:
            return raw_html

        def repl(match: re.Match) -> str:
            token = match.group(1).strip()
            if token in ("clipboard", "date", "time") or token.startswith("input:"):
                return match.group(0)
            nested = next((s for s in snippets if s.get("shortcut") == token), None)
            if not nested or nested.get("id") in visited:
                return match.group(0)
            nxt = set(visited)
            nxt.add(nested.get("id"))
            nested_html = nested.get("content_html") or plain_to_html(nested.get("content") or "")
            return self._expand_nested_html(nested_html, snippets, nxt, depth + 1)

        return re.sub(r"\{\{([^}]+)\}\}", repl, raw_html)

    def _resolve_snippet(
        self, snippet: dict, settings: dict, snippets: list[dict]
    ) -> Optional[tuple[str, Optional[str]]]:
        visited = {snippet.get("id")}
        plain = self._expand_nested_plain(snippet.get("content") or "", snippets, visited, 0)
        raw_html = snippet.get("content_html") or ""
        expanded_html = (
            self._expand_nested_html(raw_html, snippets, visited, 0)
            if raw_html
            else ""
        )
        use_rich = bool(expanded_html and RICH_TAG_RE.search(expanded_html))

        # Collect unique {{input:Label}} fields in order
        labels: list[str] = []
        for m in re.finditer(r"\{\{input:([^}]+)\}\}", plain):
            lbl = m.group(1).strip()
            if lbl and lbl not in labels:
                labels.append(lbl)

        input_values: dict[str, str] = {}
        if labels:
            prompted = prompt_inputs_dialog(labels, settings)
            if prompted is None:
                return None  # User cancelled
            input_values = prompted

        now = datetime.datetime.now()
        date_str = format_date(now, settings)
        time_str = format_time(now, settings)

        clip_text = ""
        if "{{clipboard}}" in plain or (use_rich and "{{clipboard}}" in expanded_html):
            clip_text = read_clipboard_text()
            if settings.get("trim_clipboard", True):
                clip_text = clip_text.strip()
            if not clip_text:
                clip_text = settings.get("clipboard_fallback", "") or ""

        def replace_vars(src: str, is_html: bool) -> str:
            def sub(m: re.Match) -> str:
                tok = m.group(1).strip()
                if tok == "date":
                    val = date_str
                elif tok == "time":
                    val = time_str
                elif tok == "clipboard":
                    val = clip_text
                elif tok.startswith("input:"):
                    val = input_values.get(tok[6:].strip(), "")
                else:
                    return m.group(0)
                return plain_to_html(val) if is_html else val

            return re.sub(r"\{\{([^}]+)\}\}", sub, src)

        final_plain = replace_vars(plain, False)
        final_html = replace_vars(expanded_html, True) if use_rich else None
        return final_plain, final_html

    def _trigger_expansion_async(
        self,
        snippet: dict,
        chars_to_delete: int,
        target_hwnd: int,
        settings: dict,
        snippets: list[dict],
    ) -> None:
        self._expanding = True

        def worker():
            try:
                # Let the triggering keystroke finish settling in the target app
                time.sleep(0.035)
                prev_clip = read_clipboard_text()

                resolved = self._resolve_snippet(snippet, settings, snippets)
                if resolved is None:
                    return

                final_plain, final_html = resolved

                # If an input dialog stole focus, return focus to the original app
                if target_hwnd and user32.GetForegroundWindow() != target_hwnd:
                    user32.SetForegroundWindow(target_hwnd)
                    time.sleep(0.08)

                send_backspaces(chars_to_delete)
                time.sleep(0.03)

                if write_clipboard(final_plain, final_html):
                    time.sleep(0.025)
                    send_ctrl_v()
                    time.sleep(0.28)
                    # Restore user's previous plain text clipboard
                    if prev_clip:
                        write_clipboard(prev_clip, None)
            finally:
                self._expanding = False

        threading.Thread(target=worker, name="SFK-ExpandWorker", daemon=True).start()
