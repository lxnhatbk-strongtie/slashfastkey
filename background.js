/**
 * SlashFastKey Extension Background Service Worker (Manifest V3)
 */
const MANAGER_URL = chrome.runtime.getURL('index.html');
const ACTIVE_STATE_KEY = 'sfk_active_state';
const GUEST_KEY = 'slashkey_v12_data_guest';

const SEED_DATA = {
  settings: {
    language: 'en',
    ui_style: 'jellykit',
    theme_mode: 'auto',
    accent_color: 'yellow',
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
  folders: [
    { id: 'f_general', name: 'General', color: 'blue' }
  ],
  snippets: [
    {
      id: 's_example',
      folder_id: 'f_general',
      title: 'Quick example snippet',
      shortcut: '/example',
      content: 'Hello {{input:Your name}}!\nToday is {{date}} (at {{time}}). Edit this snippet or click "+ New" to create your own shortcut.',
      is_favorite: true,
      usage_count: 0,
      updated_at: new Date().toISOString()
    }
  ]
};

async function openOrFocusManagerTab() {
  try {
    const tabs = await chrome.tabs.query({ url: MANAGER_URL + '*' });
    if (tabs && tabs.length > 0) {
      const target = tabs[0];
      await chrome.tabs.update(target.id, { active: true });
      if (target.windowId !== undefined) {
        await chrome.windows.update(target.windowId, { focused: true });
      }
      return;
    }
    await chrome.tabs.create({ url: MANAGER_URL });
  } catch (e) {
    chrome.tabs.create({ url: MANAGER_URL });
  }
}

const LEGACY_SEED_IDS = new Set(['s_1', 's_2', 's_3', 's_4', 's_5', 's_6', 's_7', 's_8', 's_9', 's_10']);
function isLegacyDefaultSeed(data) {
  if (!data || !Array.isArray(data.snippets) || data.snippets.length !== 10) return false;
  return data.snippets.every(s => s && LEGACY_SEED_IDS.has(s.id));
}

async function ensureSeededStorage() {
  try {
    const existing = await chrome.storage.local.get([ACTIVE_STATE_KEY, GUEST_KEY]);
    if (existing[ACTIVE_STATE_KEY] && Array.isArray(existing[ACTIVE_STATE_KEY].snippets)) {
      if (isLegacyDefaultSeed(existing[ACTIVE_STATE_KEY])) {
        const migrated = {
          ...SEED_DATA,
          settings: existing[ACTIVE_STATE_KEY].settings || SEED_DATA.settings
        };
        await chrome.storage.local.set({ [GUEST_KEY]: migrated, [ACTIVE_STATE_KEY]: migrated });
      }
      return;
    }
    if (existing[GUEST_KEY] && Array.isArray(existing[GUEST_KEY].snippets)) {
      const target = isLegacyDefaultSeed(existing[GUEST_KEY])
        ? { ...SEED_DATA, settings: existing[GUEST_KEY].settings || SEED_DATA.settings }
        : existing[GUEST_KEY];
      await chrome.storage.local.set({ [GUEST_KEY]: target, [ACTIVE_STATE_KEY]: target });
      return;
    }
    // Check chrome.storage.sync chunks first
    const metaRes = await chrome.storage.sync.get(['sfk_sync_v1_meta']);
    const meta = metaRes && metaRes.sfk_sync_v1_meta;
    if (meta && meta.count > 0) {
      const keys = [];
      for (let i = 0; i < meta.count; i++) keys.push('sfk_sync_v1_c_' + i);
      const chunks = await chrome.storage.sync.get(keys);
      let joined = '';
      let valid = true;
      for (let i = 0; i < meta.count; i++) {
        if (typeof chunks['sfk_sync_v1_c_' + i] !== 'string') {
          valid = false;
          break;
        }
        joined += chunks['sfk_sync_v1_c_' + i];
      }
      if (valid && joined) {
        const parsed = JSON.parse(joined);
        if (parsed && Array.isArray(parsed.snippets)) {
          const target = isLegacyDefaultSeed(parsed)
            ? { ...SEED_DATA, settings: parsed.settings || SEED_DATA.settings }
            : parsed;
          await chrome.storage.local.set({ [GUEST_KEY]: target, [ACTIVE_STATE_KEY]: target });
          return;
        }
      }
    }
    await chrome.storage.local.set({ [GUEST_KEY]: SEED_DATA, [ACTIVE_STATE_KEY]: SEED_DATA });
  } catch (e) {}
}

chrome.runtime.onInstalled.addListener(() => {
  ensureSeededStorage();
  try {
    chrome.contextMenus.removeAll(() => {
      chrome.contextMenus.create({
        id: 'sfk-open-sidepanel',
        title: 'Open SlashFastKey in Side Panel',
        contexts: ['action']
      });
      chrome.contextMenus.create({
        id: 'sfk-toggle-expander',
        title: 'Toggle Text Expansion',
        contexts: ['action']
      });
    });
  } catch (e) {}
});

chrome.runtime.onStartup.addListener(() => {
  ensureSeededStorage();
});

chrome.action.onClicked.addListener(() => {
  openOrFocusManagerTab();
});

chrome.commands.onCommand.addListener(command => {
  if (command === 'open-manager') {
    openOrFocusManagerTab();
  }
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId === 'sfk-open-sidepanel') {
    if (chrome.sidePanel && tab && tab.windowId !== undefined) {
      try {
        await chrome.sidePanel.open({ windowId: tab.windowId });
      } catch (e) {
        openOrFocusManagerTab();
      }
    } else {
      openOrFocusManagerTab();
    }
  } else if (info.menuItemId === 'sfk-toggle-expander') {
    try {
      const res = await chrome.storage.local.get([ACTIVE_STATE_KEY, GUEST_KEY]);
      const st = res[ACTIVE_STATE_KEY] || res[GUEST_KEY];
      if (st) {
        st.settings = st.settings || {};
        st.settings.expander_enabled = st.settings.expander_enabled === false;
        await chrome.storage.local.set({ [ACTIVE_STATE_KEY]: st });
      }
    } catch (e) {}
  }
});
