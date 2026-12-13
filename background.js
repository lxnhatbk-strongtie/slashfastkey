/**
 * SlashFastKey Extension Background Service Worker (Manifest V3)
 */
const MANAGER_URL = chrome.runtime.getURL('index.html');
const ACTIVE_STATE_KEY = 'sfk_active_state';
const GUEST_KEY = 'slashkey_v12_data_guest';

const SEED_DATA = {
  settings: {
    language: 'vi',
    theme_mode: 'auto',
    accent_color: 'yellow',
    expander_enabled: true,
    date_format: 'locale',
    custom_date_format: 'DD/MM/YYYY',
    time_format: '24h',
    custom_time_format: 'HH:mm',
    clipboard_fallback: '',
    trim_clipboard: true,
    auto_focus_input: true
  },
  folders: [
    { id: 'f_work', name: 'Công việc' },
    { id: 'f_daily', name: 'Hằng ngày' },
    { id: 'f_phone', name: 'Liên hệ' },
    { id: 'f_ai', name: 'AI Prompts' }
  ],
  snippets: [
    {
      id: 's_1',
      folder_id: 'f_ai',
      title: 'Tóm tắt văn bản ngắn gọn',
      shortcut: '/tomtat',
      content: 'Hãy tóm tắt nội dung sau thành 3 ý chính ngắn gọn, tập trung vào các việc cần làm tiếp theo:\n\n{{clipboard}}',
      is_favorite: true,
      usage_count: 12,
      updated_at: new Date().toISOString()
    },
    {
      id: 's_2',
      folder_id: 'f_ai',
      title: 'Viết email lịch sự',
      shortcut: '/mail',
      content: 'Giúp tôi viết một email ngắn gọn, chuyên nghiệp gửi cho {{input:Người nhận}} về việc {{input:Chủ đề}}.\nYêu cầu: đi thẳng vào vấn đề, giọng văn lịch sự và có lời kết rõ ràng.',
      is_favorite: true,
      usage_count: 8,
      updated_at: new Date().toISOString()
    },
    {
      id: 's_3',
      folder_id: 'f_ai',
      title: 'Dịch Anh - Việt tự nhiên',
      shortcut: '/dich',
      content: 'Dịch đoạn văn sau sang tiếng Việt tự nhiên, dễ hiểu, giữ nguyên thuật ngữ chuyên ngành nếu cần:\n\n{{clipboard}}',
      is_favorite: false,
      usage_count: 15,
      updated_at: new Date().toISOString()
    },
    {
      id: 's_4',
      folder_id: 'f_work',
      title: 'Gửi báo giá nhanh',
      shortcut: '/baogia',
      content: 'Chào anh/chị {{input:Tên khách hàng}},\n\nEm gửi báo giá ngày {{date}} cho hạng mục {{input:Tên hạng mục}}.\nAnh/chị xem qua nhé, cần điều chỉnh gì nhắn em qua số {{/sdt}} ạ.',
      is_favorite: true,
      usage_count: 9,
      updated_at: new Date().toISOString()
    },
    {
      id: 's_5',
      folder_id: 'f_work',
      title: 'Số tài khoản ngân hàng',
      shortcut: '/bank',
      content: 'Thông tin chuyển khoản:\n- Ngân hàng: Vietcombank\n- STK: 0123 4567 8999\n- Chủ TK: NGUYEN VAN A\n- Nội dung: {{input:Nội dung CK}}',
      is_favorite: false,
      usage_count: 14,
      updated_at: new Date().toISOString()
    },
    {
      id: 's_6',
      folder_id: 'f_work',
      title: 'Xác nhận lịch họp',
      shortcut: '/hop',
      content: 'Mình xác nhận lịch họp về {{input:Nội dung họp}} lúc {{input:Giờ họp}} ngày {{date}}.\nHẹn gặp mọi người đúng giờ nhé!',
      is_favorite: false,
      usage_count: 6,
      updated_at: new Date().toISOString()
    },
    {
      id: 's_7',
      folder_id: 'f_phone',
      title: 'Số điện thoại cá nhân',
      shortcut: '/sdt',
      content: '0909 123 456 (Zalo / Gọi trực tiếp)',
      is_favorite: true,
      usage_count: 25,
      updated_at: new Date().toISOString()
    },
    {
      id: 's_8',
      folder_id: 'f_phone',
      title: 'Email công việc',
      shortcut: '/email',
      content: 'lienhe@congty.vn',
      is_favorite: false,
      usage_count: 10,
      updated_at: new Date().toISOString()
    },
    {
      id: 's_9',
      folder_id: 'f_daily',
      title: 'Đã nhận thông tin',
      shortcut: '/ok',
      content: 'Mình đã nhận được lúc {{time}} ngày {{date}}. Mình sẽ xem và phản hồi sớm nhất nhé!',
      is_favorite: false,
      usage_count: 19,
      updated_at: new Date().toISOString()
    },
    {
      id: 's_10',
      folder_id: 'f_daily',
      title: 'Địa chỉ nhận hàng',
      shortcut: '/diachi',
      content: 'Địa chỉ: 123 Nguyễn Huệ, P. Bến Nghé, Q.1, TP.HCM\nNgười nhận: Anh A — SĐT: {{/sdt}}',
      is_favorite: false,
      usage_count: 11,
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

async function ensureSeededStorage() {
  try {
    const existing = await chrome.storage.local.get([ACTIVE_STATE_KEY, GUEST_KEY]);
    if (existing[ACTIVE_STATE_KEY] && Array.isArray(existing[ACTIVE_STATE_KEY].snippets)) {
      return;
    }
    if (existing[GUEST_KEY] && Array.isArray(existing[GUEST_KEY].snippets)) {
      await chrome.storage.local.set({ [ACTIVE_STATE_KEY]: existing[GUEST_KEY] });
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
          await chrome.storage.local.set({ [GUEST_KEY]: parsed, [ACTIVE_STATE_KEY]: parsed });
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
        title: 'Mở SlashFastKey ở Side Panel',
        contexts: ['action']
      });
      chrome.contextMenus.create({
        id: 'sfk-toggle-expander',
        title: 'Bật / Tạm dừng gõ tắt',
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
