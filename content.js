/**
 * SlashFastKey Browser-Wide Text Expander Content Script (Manifest V3)
 * Works on <input>, <textarea>, and [contenteditable="true"] across websites
 * (Gmail, ChatGPT, Zalo Web, Messenger, Notion, Slack, Docs, etc.)
 */
(function () {
  if (window.__SFK_CONTENT_LOADED__) return;
  window.__SFK_CONTENT_LOADED__ = true;

  // Do not run inside the extension's own manager page (it has its own sandbox)
  if (location.protocol === 'chrome-extension:' || location.protocol === 'moz-extension:') {
    return;
  }

  const ACTIVE_STATE_KEY = 'sfk_active_state';
  const GUEST_STATE_KEY = 'slashkey_v12_data_guest';
  let activeState = {
    settings: {
      language: 'en',
      ui_style: 'jellykit',
      expander_enabled: true,
      expand_trigger: 'space',
      date_format: 'locale',
      custom_date_format: 'DD/MM/YYYY',
      time_format: '24h',
      custom_time_format: 'HH:mm',
      clipboard_fallback: '',
      trim_clipboard: true,
      auto_focus_input: true
    },
    snippets: []
  };

  function loadActiveState() {
    if (typeof chrome === 'undefined' || !chrome.storage || !chrome.storage.local) return;
    try {
      chrome.storage.local.get([ACTIVE_STATE_KEY, GUEST_STATE_KEY], res => {
        if (chrome.runtime && chrome.runtime.lastError) return;
        const candidate =
          (res && res[ACTIVE_STATE_KEY] && Array.isArray(res[ACTIVE_STATE_KEY].snippets) && res[ACTIVE_STATE_KEY]) ||
          (res && res[GUEST_STATE_KEY] && Array.isArray(res[GUEST_STATE_KEY].snippets) && res[GUEST_STATE_KEY]);
        if (candidate) {
          activeState = candidate;
        }
      });
    } catch (e) {}
  }

  loadActiveState();
  window.addEventListener('focus', () => {
    if (!activeState.snippets || activeState.snippets.length === 0) {
      loadActiveState();
    }
  });

  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.onChanged) {
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== 'local') return;
      if (changes[ACTIVE_STATE_KEY] && changes[ACTIVE_STATE_KEY].newValue) {
        activeState = changes[ACTIVE_STATE_KEY].newValue;
      } else if (changes[GUEST_STATE_KEY] && changes[GUEST_STATE_KEY].newValue) {
        activeState = changes[GUEST_STATE_KEY].newValue;
      }
    });
  }

  function getSettings() {
    return Object.assign(
      {
        language: 'en',
        ui_style: 'jellykit',
        expander_enabled: true,
        expand_trigger: 'space',
        date_format: 'locale',
        custom_date_format: 'DD/MM/YYYY',
        time_format: '24h',
        custom_time_format: 'HH:mm',
        clipboard_fallback: '',
        trim_clipboard: true,
        auto_focus_input: true
      },
      activeState.settings || {}
    );
  }

  function applyCustomDatePattern(pattern, now) {
    const dNum = now.getDate();
    const mNum = now.getMonth() + 1;
    const yFull = String(now.getFullYear());
    const tokenMap = {
      YYYY: yFull,
      YY: yFull.slice(-2),
      MM: String(mNum).padStart(2, '0'),
      M: String(mNum),
      DD: String(dNum).padStart(2, '0'),
      D: String(dNum)
    };
    return String(pattern || 'DD/MM/YYYY').replace(/YYYY|YY|MM|M|DD|D/g, tok => tokenMap[tok] ?? tok);
  }

  function applyCustomTimePattern(pattern, now) {
    const h24 = now.getHours();
    const h12 = h24 % 12 || 12;
    const isPm = h24 >= 12;
    const tokenMap = {
      HH: String(h24).padStart(2, '0'),
      H: String(h24),
      hh: String(h12).padStart(2, '0'),
      h: String(h12),
      mm: String(now.getMinutes()).padStart(2, '0'),
      ss: String(now.getSeconds()).padStart(2, '0'),
      A: isPm ? 'PM' : 'AM',
      a: isPm ? 'pm' : 'am'
    };
    return String(pattern || 'HH:mm').replace(/HH|H|hh|h|mm|ss|A|a/g, tok => tokenMap[tok] ?? tok);
  }

  function formatDate(now, cfg) {
    const d = String(now.getDate()).padStart(2, '0');
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const y = String(now.getFullYear());
    switch (cfg.date_format) {
      case 'dd/mm/yyyy': return `${d}/${m}/${y}`;
      case 'mm/dd/yyyy': return `${m}/${d}/${y}`;
      case 'yyyy-mm-dd': return `${y}-${m}-${d}`;
      case 'dd-mm-yyyy': return `${d}-${m}-${y}`;
      case 'custom': return applyCustomDatePattern(cfg.custom_date_format, now);
      default: return now.toLocaleDateString(cfg.language === 'en' ? 'en-US' : 'vi-VN');
    }
  }

  function formatTime(now, cfg) {
    const h24 = String(now.getHours()).padStart(2, '0');
    const min = String(now.getMinutes()).padStart(2, '0');
    const sec = String(now.getSeconds()).padStart(2, '0');
    switch (cfg.time_format) {
      case '24h_sec': return `${h24}:${min}:${sec}`;
      case '12h': {
        const ampm = now.getHours() >= 12 ? 'PM' : 'AM';
        const h12 = String(now.getHours() % 12 || 12).padStart(2, '0');
        return `${h12}:${min} ${ampm}`;
      }
      case 'custom': return applyCustomTimePattern(cfg.custom_time_format, now);
      default: return `${h24}:${min}`;
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function plainTextToHtml(text) {
    if (!text) return '';
    return escapeHtml(text).replace(/\r\n|\r|\n/g, '<br>');
  }

  function hasRichFormatting(html) {
    if (!html) return false;
    return /<(b|strong|i|em|u|s|strike|del|code|mark|ul|ol|li|blockquote|h3|a)\b/i.test(html);
  }

  function expandNestedSnippets(rawText, visited = new Set(), depth = 0) {
    if (depth >= 5) return rawText;
    const snippets = activeState.snippets || [];
    return rawText.replace(/\{\{([^}]+)\}\}/g, (full, inner) => {
      const token = inner.trim();
      if (token === 'clipboard' || token === 'date' || token === 'time' || token.startsWith('input:')) {
        return full;
      }
      const nested = snippets.find(s => s.shortcut === token);
      if (!nested || visited.has(nested.id)) return full;
      const nextVisited = new Set(visited);
      nextVisited.add(nested.id);
      return expandNestedSnippets(nested.content || '', nextVisited, depth + 1);
    });
  }

  function expandNestedSnippetsHtml(rawHtml, visited = new Set(), depth = 0) {
    if (depth >= 5) return rawHtml;
    const snippets = activeState.snippets || [];
    return rawHtml.replace(/\{\{([^}]+)\}\}/g, (full, inner) => {
      const token = inner.trim();
      if (token === 'clipboard' || token === 'date' || token === 'time' || token.startsWith('input:')) {
        return full;
      }
      const nested = snippets.find(s => s.shortcut === token);
      if (!nested || visited.has(nested.id)) return full;
      const nextVisited = new Set(visited);
      nextVisited.add(nested.id);
      const nestedHtml = nested.content_html ? nested.content_html : plainTextToHtml(nested.content || '');
      return expandNestedSnippetsHtml(nestedHtml, nextVisited, depth + 1);
    });
  }

  // Isolated Shadow DOM quick-fill modal for {{input:...}} variables on any website
  function promptInputsOverlay(labels, cfg) {
    return new Promise(resolve => {
      const host = document.createElement('div');
      host.setAttribute('data-sfk-modal', 'true');
      host.style.cssText = 'position:fixed;inset:0;z-index:2147483647;';
      const shadow = host.attachShadow({ mode: 'open' });

      const isEn = cfg.language === 'en';
      const titleText = isEn ? 'Quick Fill — SlashFastKey' : 'Điền nhanh — SlashFastKey';
      const cancelText = isEn ? 'Cancel' : 'Hủy';
      const insertText = isEn ? 'Insert' : 'Chèn';
      const enterPrefix = isEn ? 'Enter' : 'Nhập';

      const isApple = cfg.ui_style === 'apple';
      const accentPalettes = isApple
        ? {
            orange: { bg: '#FF9500', ink: '#FFFFFF' },
            green: { bg: '#34C759', ink: '#FFFFFF' },
            yellow: { bg: '#FFCC00', ink: '#1D1D1F' },
            blue: { bg: '#007AFF', ink: '#FFFFFF' },
            red: { bg: '#FF3B30', ink: '#FFFFFF' },
            black: { bg: '#1D1D1F', ink: '#FFFFFF' },
            pink: { bg: '#FF2D55', ink: '#FFFFFF' },
            gradient: { bg: 'linear-gradient(135deg, #5E5CE6 0%, #FF2D55 52%, #FF9500 100%)', ink: '#FFFFFF' }
          }
        : {
            orange: { bg: '#FB923C', ink: '#111111' },
            green: { bg: '#8BE4B6', ink: '#111111' },
            yellow: { bg: '#FADD7C', ink: '#111111' },
            blue: { bg: '#8196F5', ink: '#111111' },
            red: { bg: '#FA9387', ink: '#111111' },
            black: { bg: '#2B2A27', ink: '#FFFDF8' },
            pink: { bg: '#F472B6', ink: '#111111' },
            gradient: { bg: 'linear-gradient(135deg, #6366F1 0%, #EC4899 52%, #FB923C 100%)', ink: '#FFFFFF' }
          };
      const accent = accentPalettes[cfg.accent_color] || (isApple ? accentPalettes.blue : accentPalettes.yellow);

      const style = document.createElement('style');
      style.textContent = isApple
        ? `
        * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Inter", "Segoe UI", sans-serif; }
        .backdrop {
          position: fixed; inset: 0;
          background: rgba(0, 0, 0, 0.28);
          backdrop-filter: blur(8px);
          display: flex; align-items: center; justify-content: center;
          padding: 16px;
        }
        .card {
          width: 100%; max-width: 400px;
          background: rgba(255, 255, 255, 0.92); color: #1D1D1F;
          backdrop-filter: blur(24px) saturate(180%);
          border: 1px solid rgba(60, 60, 67, 0.14); border-radius: 16px;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.18), 0 2px 6px rgba(0, 0, 0, 0.06);
          padding: 20px 22px;
        }
        .head {
          display: flex; align-items: center; gap: 9px;
          font-size: 15px; font-weight: 600; color: #1D1D1F;
          letter-spacing: -0.015em; margin-bottom: 14px;
        }
        .badge {
          display: inline-flex; align-items: center; justify-content: center;
          width: 24px; height: 24px; border-radius: 7px;
          background: ${accent.bg};
          font-weight: 700; font-size: 13px; color: ${accent.ink};
        }
        .field { margin-bottom: 12px; }
        label { display: block; font-size: 12px; font-weight: 500; color: #6E6E73; margin-bottom: 5px; }
        input {
          width: 100%; padding: 9px 11px; border-radius: 9px;
          border: 1px solid rgba(60, 60, 67, 0.18); background: #FFFFFF; color: #1D1D1F;
          font-size: 13.5px; outline: none; transition: border-color 0.15s ease, box-shadow 0.15s ease;
        }
        input:focus { border-color: ${accent.bg}; box-shadow: 0 0 0 3px rgba(0, 122, 255, 0.16); }
        .actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 16px; }
        button {
          padding: 7px 15px; border-radius: 9px; border: 1px solid rgba(60, 60, 67, 0.16);
          font-size: 13px; font-weight: 500; cursor: pointer;
          background: #F5F5F7; color: #1D1D1F;
        }
        button:hover { background: #EBEBF0; }
        button.primary { background: ${accent.bg}; color: ${accent.ink}; border-color: transparent; font-weight: 600; }
        button.primary:hover { filter: brightness(0.95); }
      `
        : `
        * { box-sizing: border-box; font-family: "Inter", "Segoe UI", -apple-system, BlinkMacSystemFont, Roboto, sans-serif; }
        .backdrop {
          position: fixed; inset: 0;
          background: rgba(17, 17, 17, 0.45);
          backdrop-filter: blur(2px);
          display: flex; align-items: center; justify-content: center;
          padding: 16px;
        }
        .card {
          width: 100%; max-width: 410px;
          background: #FFFDF8; color: #2B2A27;
          border: 2px solid #2B2A27; border-radius: 10px;
          box-shadow: 5px 5px 0 0 #3A3833;
          padding: 18px 20px;
        }
        .head {
          display: flex; align-items: center; gap: 8px;
          font-size: 15px; font-weight: 800; color: #111111;
          letter-spacing: -0.02em; margin-bottom: 12px;
        }
        .badge {
          display: inline-flex; align-items: center; justify-content: center;
          width: 22px; height: 22px; border-radius: 4px;
          background: ${accent.bg}; border: 1.5px solid #2B2A27;
          font-weight: 900; font-size: 13px; color: ${accent.ink};
        }
        .field { margin-bottom: 11px; }
        label { display: block; font-size: 12px; font-weight: 700; color: #2B2A27; margin-bottom: 4px; }
        input {
          width: 100%; padding: 8px 10px; border-radius: 6px;
          border: 1.5px solid #2B2A27; background: #FFFDF8; color: #111111;
          font-size: 13px; outline: none;
        }
        input:focus { box-shadow: 2px 2px 0 0 #8196F5; }
        .actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 14px; }
        button {
          padding: 6px 13px; border-radius: 4px; font-size: 12px; font-weight: 700;
          border: 1.5px solid #2B2A27; cursor: pointer;
          box-shadow: 2px 2px 0 0 #3A3833;
        }
        button:active { transform: translate(1.5px, 1.5px); box-shadow: none; }
        .btn-cancel { background: #F8F5EE; color: #2B2A27; }
        .btn-ok { background: ${accent.bg}; color: ${accent.ink}; }
      `;

      const backdrop = document.createElement('div');
      backdrop.className = 'backdrop';
      const card = document.createElement('div');
      card.className = 'card';

      const head = document.createElement('div');
      head.className = 'head';
      const badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = '/';
      const titleSpan = document.createElement('span');
      titleSpan.textContent = titleText;
      head.appendChild(badge);
      head.appendChild(titleSpan);
      card.appendChild(head);

      const inputs = [];
      labels.forEach(lbl => {
        const field = document.createElement('div');
        field.className = 'field';
        const labelEl = document.createElement('label');
        labelEl.textContent = lbl;
        const inputEl = document.createElement('input');
        inputEl.type = 'text';
        inputEl.placeholder = `${enterPrefix} ${lbl}...`;
        inputEl.dataset.sfkLabel = lbl;
        field.appendChild(labelEl);
        field.appendChild(inputEl);
        card.appendChild(field);
        inputs.push(inputEl);
      });

      const actions = document.createElement('div');
      actions.className = 'actions';
      const cancelBtn = document.createElement('button');
      cancelBtn.type = 'button';
      cancelBtn.className = 'btn-cancel';
      cancelBtn.textContent = cancelText;
      const okBtn = document.createElement('button');
      okBtn.type = 'button';
      okBtn.className = 'btn-ok';
      okBtn.textContent = insertText;
      actions.appendChild(cancelBtn);
      actions.appendChild(okBtn);
      card.appendChild(actions);

      backdrop.appendChild(card);
      shadow.appendChild(style);
      shadow.appendChild(backdrop);
      document.documentElement.appendChild(host);

      let settled = false;
      function cleanup(val) {
        if (settled) return;
        settled = true;
        host.remove();
        resolve(val);
      }

      cancelBtn.addEventListener('click', () => cleanup(null));
      backdrop.addEventListener('click', ev => {
        if (ev.target === backdrop) cleanup(null);
      });
      okBtn.addEventListener('click', () => {
        const map = {};
        inputs.forEach(inp => {
          map[inp.dataset.sfkLabel] = inp.value;
        });
        cleanup(map);
      });
      card.addEventListener('keydown', ev => {
        ev.stopPropagation();
        if (ev.key === 'Enter') {
          ev.preventDefault();
          okBtn.click();
        } else if (ev.key === 'Escape') {
          ev.preventDefault();
          cleanup(null);
        }
      });

      if (cfg.auto_focus_input !== false && inputs[0]) {
        setTimeout(() => inputs[0].focus(), 10);
      }
    });
  }

  async function resolveSnippet(snippet) {
    const cfg = getSettings();
    const visited = new Set();
    if (snippet.id) visited.add(snippet.id);
    let plain = expandNestedSnippets(snippet.content || '', new Set(visited), 0);
    const baseHtml = snippet.content_html ? snippet.content_html : plainTextToHtml(snippet.content || '');
    let html = expandNestedSnippetsHtml(baseHtml, new Set(visited), 0);
    const isRich = hasRichFormatting(html);

    const now = new Date();
    const dateStr = formatDate(now, cfg);
    const timeStr = formatTime(now, cfg);

    plain = plain.replace(/\{\{date\}\}/g, dateStr).replace(/\{\{time\}\}/g, timeStr);
    html = html.replace(/\{\{date\}\}/g, escapeHtml(dateStr)).replace(/\{\{time\}\}/g, escapeHtml(timeStr));

    if (plain.includes('{{clipboard}}') || html.includes('{{clipboard}}')) {
      let clip = cfg.clipboard_fallback || '[Clipboard]';
      try {
        if (navigator.clipboard && navigator.clipboard.readText) {
          const read = await navigator.clipboard.readText();
          if (read) clip = cfg.trim_clipboard !== false ? read.trim() : read;
        }
      } catch (e) {}
      plain = plain.replace(/\{\{clipboard\}\}/g, clip);
      html = html.replace(/\{\{clipboard\}\}/g, plainTextToHtml(clip));
    }

    const matches = [...plain.matchAll(/\{\{input:([^}]+)\}\}/g)];
    if (matches.length > 0) {
      const labels = [...new Set(matches.map(m => m[1].trim()))];
      const values = await promptInputsOverlay(labels, cfg);
      if (values === null) return null;
      labels.forEach(label => {
        const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const re = new RegExp(`\\{\\{input:\\s*${escaped}\\s*\\}\\}`, 'g');
        const val = values[label] || '';
        plain = plain.replace(re, val);
        html = html.replace(re, plainTextToHtml(val));
      });
    }

    return { plain, html, isRich };
  }

  function isTextInput(el) {
    if (!el) return false;
    if (el.tagName === 'TEXTAREA') return !el.readOnly && !el.disabled;
    if (el.tagName === 'INPUT') {
      const allowed = ['text', 'search', 'email', 'url', 'tel', ''];
      return allowed.includes((el.type || '').toLowerCase()) && !el.readOnly && !el.disabled;
    }
    return false;
  }

  function findContentEditableHost(el) {
    let cur = el && el.nodeType === Node.TEXT_NODE ? el.parentElement : el;
    while (cur && cur.nodeType === Node.ELEMENT_NODE) {
      if (cur.isContentEditable) return cur;
      cur = cur.parentElement;
    }
    return null;
  }

  function resolveTextNodeAtCaret(range) {
    let node = range.startContainer;
    let offset = range.startOffset;
    if (!node) return null;
    if (node.nodeType === Node.TEXT_NODE) {
      return { node, offset };
    }
    if (node.nodeType === Node.ELEMENT_NODE && offset > 0) {
      let prev = node.childNodes[offset - 1];
      while (prev && prev.nodeType === Node.ELEMENT_NODE && prev.lastChild) {
        prev = prev.lastChild;
      }
      if (prev && prev.nodeType === Node.TEXT_NODE) {
        return { node: prev, offset: (prev.nodeValue || '').length };
      }
    }
    return null;
  }

  function findMatchingSnippet(token) {
    if (!token) return null;
    const list = activeState.snippets || [];
    return list.find(s => s && s.shortcut && s.shortcut === token) || null;
  }

  function setNativeValue(el, nextValue) {
    const proto = el.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    const desc = Object.getOwnPropertyDescriptor(proto, 'value');
    if (desc && desc.set) {
      desc.set.call(el, nextValue);
    } else {
      el.value = nextValue;
    }
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
  }

  let expanding = false;
  let isComposing = false;

  async function tryExpandAtTarget(target, spaceEvent) {
    if (expanding) return;
    const cfg = getSettings();
    if (cfg.expander_enabled === false) return;

    // Case 1: Standard <input> / <textarea>
    if (isTextInput(target)) {
      const cursor = target.selectionStart;
      if (typeof cursor !== 'number' || cursor !== target.selectionEnd) return;
      const before = target.value.slice(0, cursor);
      const match = before.match(/(?:^|[\s\u00A0\u200B\uFEFF])([^\s\u00A0\u200B\uFEFF]+)$/);
      if (!match) return;

      const token = match[1];
      const snippet = findMatchingSnippet(token);
      if (!snippet) return;

      if (spaceEvent) {
        spaceEvent.preventDefault();
        spaceEvent.stopPropagation();
        spaceEvent.stopImmediatePropagation();
      }
      expanding = true;
      try {
        const startIdx = cursor - token.length;
        const resolved = await resolveSnippet(snippet);
        if (resolved === null) return;
        const nextVal = target.value.slice(0, startIdx) + resolved.plain + target.value.slice(cursor);
        target.focus();
        setNativeValue(target, nextVal);
        const nextPos = startIdx + resolved.plain.length;
        target.selectionStart = target.selectionEnd = nextPos;
      } finally {
        expanding = false;
      }
      return;
    }

    // Case 2: Rich [contenteditable="true"] editors (Gemini Quill, Gmail, ChatGPT, Zalo Web, Messenger, Notion, Slack...)
    const ceHost = findContentEditableHost(target);
    if (ceHost) {
      const root = target && typeof target.getRootNode === 'function' ? target.getRootNode() : document;
      const sel = (root && typeof root.getSelection === 'function' ? root.getSelection() : null) || window.getSelection();
      if (!sel || sel.rangeCount === 0 || !sel.isCollapsed) return;
      const caretInfo = resolveTextNodeAtCaret(sel.getRangeAt(0));
      if (!caretInfo) return;

      const { node, offset } = caretInfo;
      const textBefore = (node.nodeValue || '').slice(0, offset);
      const match = textBefore.match(/(?:^|[\s\u00A0\u200B\uFEFF])([^\s\u00A0\u200B\uFEFF]+)$/);
      if (!match) return;

      const token = match[1];
      const snippet = findMatchingSnippet(token);
      if (!snippet) return;

      if (spaceEvent) {
        spaceEvent.preventDefault();
        spaceEvent.stopPropagation();
        spaceEvent.stopImmediatePropagation();
      }
      expanding = true;
      const startOffset = offset - token.length;
      try {
        const resolved = await resolveSnippet(snippet);
        if (resolved === null) return;

        ceHost.focus();
        const replaceRange = document.createRange();
        replaceRange.setStart(node, startOffset);
        replaceRange.setEnd(node, offset);
        sel.removeAllRanges();
        sel.addRange(replaceRange);

        let inserted = false;
        try {
          if (resolved.isRich) {
            inserted = document.execCommand('insertHTML', false, resolved.html);
          } else {
            inserted = document.execCommand('insertText', false, resolved.plain);
          }
        } catch (err) {
          inserted = false;
        }
        if (!inserted) {
          replaceRange.deleteContents();
          if (resolved.isRich) {
            const tpl = document.createElement('template');
            tpl.innerHTML = resolved.html;
            const lastNode = tpl.content.lastChild;
            replaceRange.insertNode(tpl.content);
            if (lastNode) {
              replaceRange.setStartAfter(lastNode);
              replaceRange.collapse(true);
            }
          } else {
            const textNode = document.createTextNode(resolved.plain);
            replaceRange.insertNode(textNode);
            replaceRange.setStartAfter(textNode);
            replaceRange.collapse(true);
          }
          sel.removeAllRanges();
          sel.addRange(replaceRange);
        }
        // Notify Angular/Quill (Gemini) and React frameworks that content changed
        ceHost.dispatchEvent(new Event('input', { bubbles: true }));
      } finally {
        expanding = false;
      }
    }
  }

  document.addEventListener('compositionstart', () => { isComposing = true; }, true);
  document.addEventListener(
    'compositionend',
    e => {
      isComposing = false;
      const cfg = getSettings();
      if ((cfg.expand_trigger || 'space') !== 'instant') return;
      const target = (typeof e.composedPath === 'function' && e.composedPath()[0]) || e.target;
      tryExpandAtTarget(target, null);
    },
    true
  );

  document.addEventListener(
    'input',
    e => {
      if (expanding || isComposing || e.isComposing) return;
      if (e.inputType && e.inputType.startsWith('delete')) return;
      const cfg = getSettings();
      if ((cfg.expand_trigger || 'space') !== 'instant') return;
      const target = (typeof e.composedPath === 'function' && e.composedPath()[0]) || e.target;
      tryExpandAtTarget(target, null);
    },
    true
  );

  document.addEventListener(
    'keydown',
    async e => {
      if (expanding) return;
      if (e.key !== ' ' || e.ctrlKey || e.metaKey || e.altKey || e.isComposing) return;
      const cfg = getSettings();
      if ((cfg.expand_trigger || 'space') !== 'space') return;
      const target = (typeof e.composedPath === 'function' && e.composedPath()[0]) || e.target;
      await tryExpandAtTarget(target, e);
    },
    true
  );
})();
