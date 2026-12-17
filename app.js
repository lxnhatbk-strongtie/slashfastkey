// ==========================================
// 0. CRISP INLINE SVG ICONS (No broken system symbol fallbacks)
// ==========================================
const ICONS = {
  drag: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="9" cy="6" r="1.7"/><circle cx="15" cy="6" r="1.7"/><circle cx="9" cy="12" r="1.7"/><circle cx="15" cy="12" r="1.7"/><circle cx="9" cy="18" r="1.7"/><circle cx="15" cy="18" r="1.7"/></svg>',
  starFilled: '<svg class="ui-icon ui-icon-sm fav-star-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5-4.8-4.6 6.6-.9L12 2.5z"/></svg>',
  starOutline: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  copy: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
  trash: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',
  check: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
  bolt: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  pause: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>',
  cloud: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>',
  user: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
  logout: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
  sortAsc: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>',
  sortDesc: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>',
  sun: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>',
  moon: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  monitor: '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>'
};

// Safe localStorage & deep clone helpers (prevents crashes in restricted/embedded browsers)
function safeGetItem(key) {
  try { return window.localStorage.getItem(key); } catch (e) { return null; }
}
function safeSetItem(key, value) {
  try { window.localStorage.setItem(key, value); } catch (e) {}
}
function safeRemoveItem(key) {
  try { window.localStorage.removeItem(key); } catch (e) {}
}
function cloneData(obj) {
  if (typeof structuredClone === 'function') {
    try { return structuredClone(obj); } catch (e) {}
  }
  return JSON.parse(JSON.stringify(obj));
}

// ==========================================
// 1. I18N DICTIONARY (VI / EN)
// ==========================================
const I18N = {
  vi: {
    themeLight: 'Sáng',
    themeDark: 'Tối',
    themeAuto: 'Tự động',
    sortTitle: 'Sắp xếp',
    dismissTempTitle: 'Ẩn tạm thời',
    favoriteBtnTitle: 'Yêu thích',
    shortcutPlaceholder: '/viettat',
    fmtUndo: 'Hoàn tác (Ctrl+Z)',
    fmtRedo: 'Làm lại (Ctrl+Y)',
    fmtBold: 'In đậm (Ctrl+B)',
    fmtItalic: 'In nghiêng (Ctrl+I)',
    fmtUnderline: 'Gạch chân (Ctrl+U)',
    fmtStrike: 'Gạch ngang',
    fmtHighlight: 'Tô sáng (Highlight)',
    fmtCode: 'Mã ngắn (Inline code)',
    fmtBulletList: 'Danh sách chấm (Bullets)',
    fmtNumberList: 'Danh sách đánh số (1. 2. 3.)',
    fmtQuote: 'Trích dẫn (Quote)',
    fmtHeading: 'Tiêu đề mục (Heading)',
    fmtLink: 'Chèn liên kết (Link)',
    fmtClear: 'Xóa định dạng',
    promptLinkUrl: 'Nhập đường dẫn URL (vd: https://example.com):',
    searchPlaceholder: 'Tìm tiêu đề, cú pháp, nội dung...',
    allShort: 'Tất cả',
    allFoldersOption: 'Tất cả nhóm',
    addFolderTitle: 'Tạo nhóm mới',
    dragHint: 'Kéo để đổi thứ tự',
    exportBtn: 'Xuất file JSON',
    importBtn: 'Nhập file',
    newBtn: '+ Tạo mới',
    deleteBtn: 'Xóa',
    duplicateBtnTitle: 'Nhân bản mẫu',
    copySuffix: 'bản sao',
    saved: 'Đã lưu',
    saving: 'Đang lưu...',
    syncing: 'Đang đồng bộ...',
    cloudSynced: 'Đã đồng bộ',
    chromeSynced: 'Chrome Sync',
    localAccount: 'Lưu theo tài khoản',
    guestMode: 'Lưu trên máy',
    signInGoogle: 'Đăng nhập Google',
    signOut: 'Đăng xuất',
    titlePlaceholder: 'Đặt tên gợi nhớ (vd: Gửi số tài khoản, Prompt tóm tắt...)',
    shortcutLabel: 'Cú pháp gõ tắt:',
    folderLabel: 'Nhóm:',
    noFolder: 'Chưa phân nhóm',
    insertVarLabel: 'Chèn tự động:',
    contentPlaceholder: 'Nhập nội dung đầy đủ sẽ hiện ra khi gõ tắt... (Gõ { để chèn ngày/giờ/clipboard, gõ / để lồng mẫu khác)',
    sandboxTitle: 'Ô gõ thử nhanh',
    sandboxHint: 'Gõ thử cú pháp (vd: /vidu) rồi nhấn phím Cách (Space)',
    sandboxPlaceholder: 'Gõ thử /vidu rồi nhấn phím Cách (Space)...',
    sandboxHintInstant: 'Gõ đủ cú pháp (vd: /vidu) để tự động bung ngay',
    sandboxPlaceholderInstant: 'Gõ thử /vidu để xem nội dung tự động bung ngay...',
    clearBtn: 'Xóa ô thử',
    emptyState: 'Chưa có mẫu gõ tắt nào.<br/>Nhấn <b>+ Tạo mới</b> để bắt đầu.',
    untitled: 'Chưa đặt tên',
    noContent: 'Chưa có nội dung...',
    newSnippetDefaultTitle: 'Mẫu gõ tắt mới',
    confirmDelete: 'Bạn có chắc muốn xóa mẫu gõ tắt này? Thao tác này không thể hoàn tác.',
    confirmDeleteTitle: 'Xóa mẫu gõ tắt?',
    duplicateShortcutError: 'Cú pháp "{shortcut}" đã được dùng cho "{title}". Vui lòng chọn cú pháp khác.',
    duplicateShortcutReverted: 'Không thể lưu: cú pháp "{shortcut}" bị trùng với "{title}".',
    linkModalTitle: 'Chèn liên kết',
    linkUrlLabel: 'Đường dẫn URL',
    promptNewFolder: 'Nhập tên nhóm mới (vd: Ngân hàng, Địa chỉ, Khách hàng...):',
    newGroupModalTitle: 'Tạo nhóm mới',
    newGroupNameLabel: 'Tên nhóm',
    newGroupNamePlaceholder: 'vd: Công việc, Ngân hàng, AI Prompts...',
    newGroupColorLabel: 'Màu đại diện',
    createGroupBtn: 'Tạo nhóm',
    newGroupPreviewDefault: 'Nhóm mới',
    newGroupNameRequired: 'Vui lòng nhập tên nhóm.',
    groupColorSuggestedNote: 'Màu gợi ý chưa trùng với nhóm nào.',
    groupColorUsedByNote: 'Lưu ý: Màu này đã được chọn cho nhóm {groups} (bạn vẫn có thể dùng chung màu này).',
    groupColorUsedTitle: 'Đang dùng cho: {groups}',
    varModalTitle: 'Điền nhanh thông tin',
    cancelBtn: 'Hủy',
    insertBtn: 'Hoàn tất',
    enterLabelPrefix: 'Nhập',
    importSuccess: 'Đã nhập dữ liệu thành công!',
    importInvalid: 'File JSON không đúng định dạng.',
    importError: 'Không thể đọc file JSON.',
    authModalTitle: 'Đồng bộ & Sao lưu',
    authModalDesc: 'Quản lý trạng thái đồng bộ dữ liệu mẫu gõ tắt giữa các thiết bị của bạn.',
    googleOAuthBtn: 'Tiếp tục với Google',
    authChromeSyncActive: '<b>Chrome Sync đang hoạt động:</b> toàn bộ mẫu gõ tắt và cài đặt của bạn tự động đồng bộ an toàn theo tài khoản Google Chrome đang đăng nhập — hoàn toàn miễn phí, không cần tạo tài khoản riêng.',
    authConfigMissing: '<b>Chế độ lưu cục bộ:</b> dữ liệu đang được lưu trực tiếp trong trình duyệt này. Bạn có thể xuất/nhập file JSON bất cứ lúc nào để sao lưu hoặc chuyển sang máy khác.',
    syncBackupBtn: 'Đồng bộ',
    authFailedPrefix: 'Không thể đăng nhập Google: ',
    orLocalAccount: 'HOẶC',
    googleNameLabel: 'Tên hiển thị (tùy chọn)',
    googleEmailLabel: 'Email Google',
    demoLoginBtn: 'Đăng nhập ngay',
    needSupabaseConfig: 'Vui lòng nhập đủ Supabase URL và Anon Key để đăng nhập Google Cloud.',
    invalidEmail: 'Vui lòng nhập email hợp lệ (vd: tenban@gmail.com).',
    hintVar: 'Chèn tự động',
    hintSnippet: 'Lồng mẫu khác',
    acVarHeader: 'Chèn thông tin tự động',
    acSnippetHeader: 'Lồng mẫu gõ tắt đã lưu',
    acNoSnippet: 'Không tìm thấy mẫu phù hợp',
    varDescClipboard: 'Tự dán nội dung vừa sao chép',
    varDescDate: 'Tự điền ngày hôm nay',
    varDescTime: 'Tự điền giờ hiện tại',
    varDescInput: 'Bật ô hỏi điền thông tin khi dùng',
    colGroup: 'Nhóm',
    colTitle: 'Tiêu đề',
    colShortcut: 'Cú pháp',
    addNewGroupOption: '+ Tạo nhóm mới...',
    expanderOn: 'Gõ tắt: Bật',
    expanderOff: 'Gõ tắt: Tạm dừng',
    expanderToggleTitle: 'Bật hoặc tạm dừng tính năng tự động gõ tắt',
    sandboxPaused: 'Đang tạm dừng',
    dropJsonTitle: 'Thả file JSON vào đây để nhập',
    dropJsonSub: 'Hỗ trợ file sao lưu .json đã xuất từ SlashFastKey',
    dropJsonOnly: 'Vui lòng thả file có định dạng .json.',
    importModalTitle: 'Xác nhận nhập file JSON',
    importModalDesc: 'Chọn cách áp dụng dữ liệu từ file sao lưu vào tài khoản hiện tại:',
    importWarningText: 'Cảnh báo: Nếu chọn "Thay thế toàn bộ", toàn bộ nhóm và mẫu gõ tắt hiện tại của bạn sẽ bị mất vĩnh viễn và ghi đè bằng file mới. Chọn "Gộp thêm" để giữ lại dữ liệu cũ.',
    importReplaceBtn: 'Thay thế toàn bộ',
    importMergeBtn: 'Gộp thêm (An toàn)',
    importStatsTemplate: '{snippets} mẫu gõ tắt ({favs} yêu thích) • {folders} nhóm (Hiện có: {current} mẫu)',
    importSettingsInfoTemplate: 'Cài đặt trong file: {lang} • {theme} • Màu {accent} • {trigger}',
    importApplySettingsLabel: 'Áp dụng toàn bộ Cài đặt (Ngôn ngữ, Sáng/Tối, Màu chủ đạo, Bung chữ & Biến) từ file',
    importMergeSuccess: 'Đã gộp thêm {added} mẫu mới (bỏ qua {skipped} mẫu trùng cú pháp/tiêu đề).',
    importReplaceSuccess: 'Đã thay thế toàn bộ bằng {count} mẫu từ file JSON!',
    helpBtnTitle: 'Hướng dẫn sử dụng',
    helpModalTitle: 'Hướng dẫn sử dụng SlashFastKey',
    helpGotItBtn: 'Đã hiểu',
    tutorialSkipBtn: 'Bỏ qua',
    tutorialPrevBtn: '← Quay lại',
    tutorialNextBtn: 'Tiếp theo →',
    tutorialFinishBtn: 'Bắt đầu dùng',
    tutorialStepOf: 'Bước {current} / {total}',
    summaryBadge: 'Tóm tắt chức năng',
    quickLaunchLabel: 'Gọi nhanh:',
    summaryGuideLink: 'Chi tiết →',
    summaryText: 'Gõ tắt cú pháp / + Space, chèn biến tự động ({) & lồng mẫu (/), phân nhóm, sắp xếp cột, xuất/nhập JSON có gộp hoặc thay thế.',
    settingsBtnTitle: 'Cài đặt',
    settingsModalTitle: 'Cài đặt',
    secAppearanceLang: 'Giao diện & Ngôn ngữ',
    settingUiStyleLabel: 'Phong cách giao diện',
    uiStyleJellykit: 'Jellykit',
    uiStyleJellykitSub: 'Viền đậm & nổi khối',
    uiStyleApple: 'Apple',
    uiStyleAppleSub: 'Tối giản iOS / macOS',
    secDynamicVars: 'Cài đặt chèn biến động',
    settingLanguageLabel: 'Ngôn ngữ',
    settingThemeLabel: 'Chế độ sáng / tối',
    settingAccentLabel: 'Màu chủ đạo',
    accentOrange: 'Cam',
    accentGreen: 'Xanh lá',
    accentYellow: 'Vàng',
    accentBlue: 'Xanh dương',
    accentRed: 'Đỏ',
    accentBlack: 'Đen',
    accentPink: 'Hồng',
    accentGradient: 'Gradient',
    settingExpanderLabel: 'Bật tự động bung cú pháp gõ tắt',
    settingTriggerLabel: 'Cách kích hoạt bung chữ',
    settingTriggerSub: 'Tự bung ngay khi gõ đủ cú pháp hoặc chờ nhấn Space',
    triggerInstant: 'Tự bung ngay (không cần Space)',
    triggerSpace: 'Sau khi nhấn Space',
    settingDateFormatLabel: 'Định dạng ngày ({{date}})',
    settingDateFormatSub: 'Áp dụng khi bung biến {{date}}',
    settingTimeFormatLabel: 'Định dạng giờ ({{time}})',
    settingTimeFormatSub: 'Áp dụng khi bung biến {{time}}',
    settingClipboardFallbackLabel: 'Giá trị dự phòng {{clipboard}}',
    settingClipboardFallbackSub: 'Dùng khi clipboard rỗng hoặc trình duyệt chặn quyền đọc',
    settingTrimClipboardLabel: 'Tự động xóa khoảng trắng thừa đầu/cuối {{clipboard}}',
    settingAutoFocusInputLabel: 'Tự động trỏ chuột vào ô đầu tiên khi hiện {{input:...}}',
    dateFmtLocale: 'Theo ngôn ngữ hiện tại',
    dateFmtCustom: 'Tùy chỉnh...',
    timeFmtCustom: 'Tùy chỉnh...',
    customDateTokensHint: 'Token: DD (ngày 01-31), D (1-31), MM (tháng 01-12), M (1-12), YYYY (2026), YY (26)',
    customTimeTokensHint: 'Token: HH (giờ 24h 00-23), H (0-23), hh (giờ 12h 01-12), h (1-12), mm (phút 00-59), ss (giây 00-59), A/a (AM/PM)',
    timeFmt24h: '24 giờ (HH:mm)',
    timeFmt24hSec: '24 giờ có giây (HH:mm:ss)',
    timeFmt12h: '12 giờ (hh:mm AM/PM)',
    sampleLabel: 'Xem trước:',
    doneBtn: 'Xong',
    guestBannerText: 'Bạn đang dùng không cần đăng nhập — dữ liệu chỉ lưu trên trình duyệt này và có thể bị mất nếu xóa cache. Hãy xuất file JSON hoặc đăng nhập Google để lưu an toàn.',
    bannerExportBtn: 'Lưu JSON',
    helpSections: [
      {
        title: '1. Gõ tắt nhanh & Bật/Tạm dừng',
        desc: 'Tạo mẫu gõ tắt với cú pháp bắt đầu bằng dấu <span class="help-kbd">/</span> (vd: <span class="help-kbd">/vidu</span>). Khi gõ cú pháp rồi nhấn <span class="help-kbd">Space</span> trong <b>Ô gõ thử nhanh</b> hoặc bất kỳ trang web nào, nội dung đầy đủ sẽ tự bung ra. Bấm nút <b>Gõ tắt: Bật/Tạm dừng</b> ở góc trên khi bạn tạm thời không muốn dùng.'
      },
      {
        title: '2. Chèn tự động ({) & Lồng mẫu khác (/)',
        desc: 'Khi đang viết nội dung, gõ <span class="help-kbd">{</span> để mở danh sách chèn tự động: <span class="help-kbd">{{clipboard}}</span> (nội dung vừa chép), <span class="help-kbd">{{date}}</span> (ngày), <span class="help-kbd">{{time}}</span> (giờ), <span class="help-kbd">{{input:Tên}}</span> (hỏi điền nhanh). Gõ <span class="help-kbd">/</span> để lồng một mẫu khác (chỉ hiện cú pháp tô vàng gọn gàng như <span class="help-kbd">{{/sdt}}</span>).'
      },
      {
        title: '3. Quản lý, Sắp xếp & Xem trước',
        desc: 'Phân loại mẫu theo <b>Nhóm</b> (có thể tạo nhóm mới ngay trong dropdown) và đánh dấu <b>Yêu thích</b>. Click tiêu đề cột <b>Nhóm / Tiêu đề / Cú pháp</b> để sắp xếp, kéo biểu tượng tay nắm ở đầu dòng để đổi thứ tự thủ công, hoặc rê chuột vào từng dòng để xem nhanh nội dung.'
      },
      {
        title: '4. Tài khoản Google & Xuất/Nhập JSON',
        desc: 'Đăng nhập Google ở góc trên bên phải để lưu dữ liệu riêng theo tài khoản (hỗ trợ đồng bộ đám mây qua Supabase). Bạn có thể <b>Xuất file JSON</b> (gồm cả cài đặt Ngôn ngữ, Sáng/Tối và Yêu thích) rồi <b>kéo thả file .json</b> vào màn hình app để nhập lại với 2 tùy chọn: <b>Gộp thêm (An toàn)</b> hoặc <b>Thay thế toàn bộ</b>.'
      },
      {
        title: '5. Phím tắt hữu ích',
        desc: 'Nhấn <span class="help-kbd">Ctrl/Cmd + K</span> để tìm kiếm nhanh • Nhấn <span class="help-kbd">↑</span> <span class="help-kbd">↓</span> + <span class="help-kbd">Enter</span> để chọn gợi ý khi gõ <span class="help-kbd">{</span> hoặc <span class="help-kbd">/</span> • Nhấn <span class="help-kbd">Esc</span> để đóng hộp thoại.'
      }
    ]
  },
  en: {
    themeLight: 'Light',
    themeDark: 'Dark',
    themeAuto: 'Auto',
    sortTitle: 'Sort',
    dismissTempTitle: 'Dismiss temporarily',
    favoriteBtnTitle: 'Favorite',
    shortcutPlaceholder: '/shortcut',
    fmtUndo: 'Undo (Ctrl+Z)',
    fmtRedo: 'Redo (Ctrl+Y)',
    fmtBold: 'Bold (Ctrl+B)',
    fmtItalic: 'Italic (Ctrl+I)',
    fmtUnderline: 'Underline (Ctrl+U)',
    fmtStrike: 'Strikethrough',
    fmtHighlight: 'Highlight',
    fmtCode: 'Inline code',
    fmtBulletList: 'Bulleted list',
    fmtNumberList: 'Numbered list',
    fmtQuote: 'Blockquote',
    fmtHeading: 'Heading',
    fmtLink: 'Insert link',
    fmtClear: 'Clear formatting',
    promptLinkUrl: 'Enter URL (e.g. https://example.com):',
    searchPlaceholder: 'Search title, shortcut, content...',
    allShort: 'All',
    allFoldersOption: 'All groups',
    addFolderTitle: 'New group',
    dragHint: 'Drag to reorder',
    exportBtn: 'Export JSON',
    importBtn: 'Import',
    newBtn: '+ New',
    deleteBtn: 'Delete',
    duplicateBtnTitle: 'Duplicate snippet',
    copySuffix: 'copy',
    saved: 'Saved',
    saving: 'Saving...',
    syncing: 'Syncing...',
    cloudSynced: 'Cloud Synced',
    chromeSynced: 'Chrome Sync',
    localAccount: 'Account Local',
    guestMode: 'Local Only',
    signInGoogle: 'Sign in with Google',
    signOut: 'Log out',
    titlePlaceholder: 'Give it a name (e.g. Bank Info, Summary Prompt...)',
    shortcutLabel: 'Shortcut:',
    folderLabel: 'Group:',
    noFolder: 'Uncategorized',
    insertVarLabel: 'Auto-insert:',
    contentPlaceholder: 'Write the full text or prompt... (Type { for dynamic fields, / to nest another snippet)',
    sandboxTitle: 'Live Test Box',
    sandboxHint: 'Type a shortcut (e.g. /example) then press Space',
    sandboxPlaceholder: 'Try typing /example then press Space...',
    sandboxHintInstant: 'Type a shortcut (e.g. /example) to expand instantly',
    sandboxPlaceholderInstant: 'Try typing /example to see it expand instantly...',
    clearBtn: 'Clear',
    emptyState: 'No snippets yet.<br/>Click <b>+ New</b> to create one.',
    untitled: 'Untitled',
    noContent: 'No content yet...',
    newSnippetDefaultTitle: 'New Snippet',
    confirmDelete: 'Are you sure you want to delete this snippet? This action cannot be undone.',
    confirmDeleteTitle: 'Delete snippet?',
    duplicateShortcutError: 'Shortcut "{shortcut}" is already used by "{title}". Please choose a different shortcut.',
    duplicateShortcutReverted: 'Cannot save: shortcut "{shortcut}" is already used by "{title}".',
    linkModalTitle: 'Insert Link',
    linkUrlLabel: 'Link URL',
    promptNewFolder: 'Enter new group name (e.g. Banking, Addresses, Clients...):',
    newGroupModalTitle: 'Create New Group',
    newGroupNameLabel: 'Group name',
    newGroupNamePlaceholder: 'e.g. Work, Banking, AI Prompts...',
    newGroupColorLabel: 'Group color',
    createGroupBtn: 'Create Group',
    newGroupPreviewDefault: 'New group',
    newGroupNameRequired: 'Please enter a group name.',
    groupColorSuggestedNote: 'Suggested available color — not used by any group yet.',
    groupColorUsedByNote: 'Note: Already used by {groups} (you can still choose this color).',
    groupColorUsedTitle: 'Used by: {groups}',
    varModalTitle: 'Quick Fill',
    cancelBtn: 'Cancel',
    insertBtn: 'Insert',
    enterLabelPrefix: 'Enter',
    importSuccess: 'Data imported successfully!',
    importInvalid: 'Invalid JSON format.',
    importError: 'Unable to parse JSON file.',
    authModalTitle: 'Sync & Backup',
    authModalDesc: 'Manage how your snippets and settings stay synced and backed up across devices.',
    googleOAuthBtn: 'Continue with Google',
    authChromeSyncActive: '<b>Chrome Sync is active:</b> your snippets and preferences automatically sync across devices via your signed-in Chrome profile — no extra account needed.',
    authConfigMissing: '<b>Local storage mode:</b> your data is stored privately in this browser. You can export or import a JSON backup anytime to move across devices.',
    syncBackupBtn: 'Sync',
    authFailedPrefix: 'Google sign-in failed: ',
    orLocalAccount: 'OR',
    googleNameLabel: 'Display Name (optional)',
    googleEmailLabel: 'Google Email',
    demoLoginBtn: 'Sign in now',
    needSupabaseConfig: 'Please enter both Supabase URL and Anon Key for Google Cloud Sign-In.',
    invalidEmail: 'Please enter a valid email address (e.g. you@gmail.com).',
    hintVar: 'Auto-fields',
    hintSnippet: 'Nest snippet',
    acVarHeader: 'Insert dynamic field',
    acSnippetHeader: 'Nest a saved snippet',
    acNoSnippet: 'No matching snippets found',
    varDescClipboard: 'Paste current clipboard text',
    varDescDate: 'Insert today’s date',
    varDescTime: 'Insert current time',
    varDescInput: 'Prompt for a quick value on use',
    colGroup: 'Group',
    colTitle: 'Title',
    colShortcut: 'Shortcut',
    addNewGroupOption: '+ New group...',
    expanderOn: 'Expander: ON',
    expanderOff: 'Expander: Paused',
    expanderToggleTitle: 'Turn text expansion on or pause temporarily',
    sandboxPaused: 'Paused',
    dropJsonTitle: 'Drop JSON file here to import',
    dropJsonSub: 'Supports .json backup files exported from SlashFastKey',
    dropJsonOnly: 'Please drop a valid .json file.',
    importModalTitle: 'Confirm JSON Import',
    importModalDesc: 'Choose how to apply this backup file to your current account:',
    importWarningText: 'Warning: Choosing "Replace All" will permanently delete and overwrite all current groups and snippets in your account. Choose "Merge" to keep your existing data.',
    importReplaceBtn: 'Replace All',
    importMergeBtn: 'Merge (Safe)',
    importStatsTemplate: '{snippets} snippets ({favs} favorites) • {folders} groups (Current: {current} snippets)',
    importSettingsInfoTemplate: 'Settings in file: {lang} • {theme} • {accent} • {trigger}',
    importApplySettingsLabel: 'Apply all Settings (Language, Theme, Accent, Trigger & Variables) from file',
    importMergeSuccess: 'Merged {added} new snippet(s) ({skipped} duplicate(s) skipped).',
    importReplaceSuccess: 'Replaced all data with {count} snippet(s) from JSON!',
    helpBtnTitle: 'User Guide',
    helpModalTitle: 'How to use SlashFastKey',
    helpGotItBtn: 'Got it',
    tutorialSkipBtn: 'Skip',
    tutorialPrevBtn: '← Back',
    tutorialNextBtn: 'Next →',
    tutorialFinishBtn: 'Get Started',
    tutorialStepOf: 'Step {current} of {total}',
    summaryBadge: 'Feature Summary',
    quickLaunchLabel: 'Quick test:',
    summaryGuideLink: 'Guide →',
    summaryText: 'Expand / shortcuts with Space, auto-fields ({) & nested snippets (/), group & sort columns, export/import JSON with merge or replace.',
    settingsBtnTitle: 'Settings',
    settingsModalTitle: 'Settings',
    secAppearanceLang: 'Appearance & Language',
    settingUiStyleLabel: 'Interface style',
    uiStyleJellykit: 'Jellykit',
    uiStyleJellykitSub: 'Bold & tactile',
    uiStyleApple: 'Apple',
    uiStyleAppleSub: 'Clean iOS / macOS',
    secDynamicVars: 'Dynamic Variable Settings',
    settingLanguageLabel: 'Language',
    settingThemeLabel: 'Light / Dark mode',
    settingAccentLabel: 'Primary color',
    accentOrange: 'Orange',
    accentGreen: 'Green',
    accentYellow: 'Yellow',
    accentBlue: 'Blue',
    accentRed: 'Red',
    accentBlack: 'Black',
    accentPink: 'Pink',
    accentGradient: 'Gradient',
    settingExpanderLabel: 'Enable automatic shortcut expansion',
    settingTriggerLabel: 'Expansion trigger',
    settingTriggerSub: 'Expand immediately when typed or after pressing Space',
    triggerInstant: 'Instant (no Space)',
    triggerSpace: 'After Space',
    settingDateFormatLabel: 'Date format ({{date}})',
    settingDateFormatSub: 'Applied when expanding {{date}}',
    settingTimeFormatLabel: 'Time format ({{time}})',
    settingTimeFormatSub: 'Applied when expanding {{time}}',
    settingClipboardFallbackLabel: '{{clipboard}} fallback text',
    settingClipboardFallbackSub: 'Used when clipboard is empty or blocked',
    settingTrimClipboardLabel: 'Trim leading/trailing whitespace on {{clipboard}}',
    settingAutoFocusInputLabel: 'Auto-focus first field in {{input:...}} modal',
    dateFmtLocale: 'Current language default',
    dateFmtCustom: 'Custom...',
    timeFmtCustom: 'Custom...',
    customDateTokensHint: 'Tokens: DD (day 01-31), D (1-31), MM (month 01-12), M (1-12), YYYY (2026), YY (26)',
    customTimeTokensHint: 'Tokens: HH (24h 00-23), H (0-23), hh (12h 01-12), h (1-12), mm (min 00-59), ss (sec 00-59), A/a (AM/PM)',
    timeFmt24h: '24-hour (HH:mm)',
    timeFmt24hSec: '24-hour with seconds (HH:mm:ss)',
    timeFmt12h: '12-hour (hh:mm AM/PM)',
    sampleLabel: 'Preview:',
    doneBtn: 'Done',
    guestBannerText: 'You are using Guest Mode — data is only saved in this browser and may be lost if cache is cleared. Export a JSON backup or sign in with Google to keep it safe.',
    bannerExportBtn: 'Save JSON',
    helpSections: [
      {
        title: '1. Quick Text Expansion & Pause Toggle',
        desc: 'Create a snippet with a shortcut starting with <span class="help-kbd">/</span> (e.g. <span class="help-kbd">/example</span>). Type the shortcut + <span class="help-kbd">Space</span> in the <b>Live Test Box</b> or any website to expand it. Use the <b>Expander: ON/Paused</b> switch at the top right whenever you want to pause expansion.'
      },
      {
        title: '2. Auto-Insert ({) & Nest Snippets (/)',
        desc: 'While editing content, type <span class="help-kbd">{</span> to insert dynamic fields: <span class="help-kbd">{{clipboard}}</span>, <span class="help-kbd">{{date}}</span>, <span class="help-kbd">{{time}}</span>, or <span class="help-kbd">{{input:Label}}</span>. Type <span class="help-kbd">/</span> to nest another saved snippet (displays only a highlighted syntax tag like <span class="help-kbd">{{/sdt}}</span>).'
      },
      {
        title: '3. Organize, Sort & Hover Preview',
        desc: 'Organize snippets by <b>Group</b> (add new groups right inside the dropdown) and mark <b>Favorites</b>. Click <b>Group / Title / Shortcut</b> headers to sort, drag the grip handle on any row to reorder manually, or hover over any row to preview its full content.'
      },
      {
        title: '4. Google Account & JSON Backup',
        desc: 'Sign in with Google at the top right to save snippets per account (with optional Supabase Cloud Sync). Click <b>Export JSON</b> (includes Language, Theme & Favorites) and <b>drag & drop any .json file</b> onto the app to import safely with <b>Merge</b> or <b>Replace All</b>.'
      },
      {
        title: '5. Handy Keyboard Shortcuts',
        desc: 'Press <span class="help-kbd">Ctrl/Cmd + K</span> to jump to search • Use <span class="help-kbd">↑</span> <span class="help-kbd">↓</span> + <span class="help-kbd">Enter</span> in autocomplete popups • Press <span class="help-kbd">Esc</span> to close any dialog.'
      }
    ]
  }
};

let currentLang = safeGetItem('quicksnip_lang') || 'en';
function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.vi[key] || key;
}

// ==========================================
// 2. THEME, ACCENT COLOR & CUSTOM JELLYKIT DROPDOWNS
// ==========================================
const VALID_ACCENTS = ['orange', 'green', 'yellow', 'blue', 'red', 'black', 'pink', 'gradient'];
const VALID_UI_STYLES = ['jellykit', 'apple'];
const GROUP_COLORS = [
  { id: 'blue',   hex: '#8196F5', labelVi: 'Xanh dương', labelEn: 'Blue' },
  { id: 'yellow', hex: '#FADD7C', labelVi: 'Vàng',       labelEn: 'Yellow' },
  { id: 'green',  hex: '#8BE4B6', labelVi: 'Xanh lá',    labelEn: 'Green' },
  { id: 'orange', hex: '#FB923C', labelVi: 'Cam',        labelEn: 'Orange' },
  { id: 'pink',   hex: '#F472B6', labelVi: 'Hồng',       labelEn: 'Pink' },
  { id: 'purple', hex: '#C084FC', labelVi: 'Tím',        labelEn: 'Purple' },
  { id: 'red',    hex: '#F87171', labelVi: 'Đỏ',         labelEn: 'Red' },
  { id: 'teal',   hex: '#2DD4BF', labelVi: 'Xanh ngọc',  labelEn: 'Teal' },
  { id: 'slate',  hex: '#94A3B8', labelVi: 'Xám',        labelEn: 'Slate' }
];
let currentThemeMode = safeGetItem('quicksnip_theme_mode') || 'auto';
if (!['light', 'dark', 'auto'].includes(currentThemeMode)) currentThemeMode = 'auto';
let currentAccentColor = safeGetItem('quicksnip_accent_color') || 'yellow';
if (!VALID_ACCENTS.includes(currentAccentColor)) currentAccentColor = 'yellow';
let currentExpandTrigger = safeGetItem('slashkey_expand_trigger') || 'space';
if (!['instant', 'space'].includes(currentExpandTrigger)) currentExpandTrigger = 'space';
let currentUiStyle = safeGetItem('slashkey_ui_style') || 'jellykit';
if (!VALID_UI_STYLES.includes(currentUiStyle)) currentUiStyle = 'jellykit';
const systemDarkMedia = window.matchMedia('(prefers-color-scheme: dark)');

function getThemeIconSvg(mode) {
  if (mode === 'light') return ICONS.sun;
  if (mode === 'dark') return ICONS.moon;
  return ICONS.monitor;
}

function getThemeLabel(mode) {
  if (mode === 'light') return t('themeLight');
  if (mode === 'dark') return t('themeDark');
  return t('themeAuto');
}

function closeAllDropdowns(exceptEl = null) {
  document.querySelectorAll('.jk-dropdown.open').forEach(dd => {
    if (dd !== exceptEl) {
      dd.classList.remove('open');
      const btn = dd.querySelector('.jk-dropdown-btn');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }
  });
}

function syncDropdownSelection(type, value) {
  document.querySelectorAll(`.jk-dropdown[data-dropdown-type="${type}"] .jk-dropdown-item`).forEach(item => {
    const isSel = item.dataset.value === value;
    item.classList.toggle('selected', isSel);
    item.setAttribute('aria-selected', String(isSel));
    const chk = item.querySelector('.jk-dd-check');
    if (chk) chk.innerHTML = isSel ? ICONS.check : '';
  });
}

function applyTheme() {
  let resolved = currentThemeMode;
  if (currentThemeMode === 'auto') {
    resolved = systemDarkMedia.matches ? 'dark' : 'light';
  }
  document.documentElement.setAttribute('data-theme', resolved);

  const iconSvg = getThemeIconSvg(currentThemeMode);
  const label = getThemeLabel(currentThemeMode);
  const topIconEl = document.getElementById('themeSelectIcon');
  if (topIconEl) topIconEl.innerHTML = iconSvg;
  const topLabelEl = document.getElementById('themeSelectLabel');
  if (topLabelEl) topLabelEl.textContent = label;
  const modalIconEl = document.getElementById('modalThemeSelectIcon');
  if (modalIconEl) modalIconEl.innerHTML = iconSvg;
  const modalLabelEl = document.getElementById('modalThemeSelectLabel');
  if (modalLabelEl) modalLabelEl.textContent = label;

  syncDropdownSelection('theme', currentThemeMode);
}

function applyUiStyle() {
  document.documentElement.setAttribute('data-ui-style', currentUiStyle);
  document.querySelectorAll('#uiStylePicker .ui-style-card').forEach(btn => {
    const isActive = btn.dataset.uiStyleOpt === currentUiStyle;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-checked', String(isActive));
  });
}

async function handleUiStyleChange(nextStyle) {
  if (!VALID_UI_STYLES.includes(nextStyle)) return;
  currentUiStyle = nextStyle;
  safeSetItem('slashkey_ui_style', currentUiStyle);
  applyUiStyle();
  syncSettingsToState();
  await persistData();
}

function applyAccentColor() {
  document.documentElement.setAttribute('data-accent', currentAccentColor);
  document.querySelectorAll('#accentPicker .accent-swatch-btn').forEach(btn => {
    const isActive = btn.dataset.accentOpt === currentAccentColor;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-checked', String(isActive));
  });
}

async function handleThemeChange(nextMode) {
  if (!['light', 'dark', 'auto'].includes(nextMode)) return;
  currentThemeMode = nextMode;
  safeSetItem('quicksnip_theme_mode', currentThemeMode);
  applyTheme();
  syncSettingsToState();
  await persistData();
}

function applyExpandTriggerUI() {
  const lbl = document.getElementById('modalTriggerLabel');
  if (lbl) lbl.textContent = currentExpandTrigger === 'space' ? t('triggerSpace') : t('triggerInstant');
  syncDropdownSelection('trigger', currentExpandTrigger);

  const hintEl = document.querySelector('.sandbox-hint');
  if (hintEl) {
    hintEl.textContent = currentExpandTrigger === 'space' ? t('sandboxHint') : t('sandboxHintInstant');
  }
  const sb = document.getElementById('sandboxInput');
  if (sb) {
    sb.dataset.placeholder = currentExpandTrigger === 'space' ? t('sandboxPlaceholder') : t('sandboxPlaceholderInstant');
  }
}

async function handleExpandTriggerChange(nextVal) {
  if (!['instant', 'space'].includes(nextVal)) return;
  currentExpandTrigger = nextVal;
  safeSetItem('slashkey_expand_trigger', currentExpandTrigger);
  applyExpandTriggerUI();
  syncSettingsToState();
  await persistData();
}

async function handleAccentChange(nextAccent) {
  if (!VALID_ACCENTS.includes(nextAccent)) return;
  currentAccentColor = nextAccent;
  safeSetItem('quicksnip_accent_color', currentAccentColor);
  applyAccentColor();
  syncSettingsToState();
  await persistData();
}

if (systemDarkMedia && typeof systemDarkMedia.addEventListener === 'function') {
  systemDarkMedia.addEventListener('change', () => {
    if (currentThemeMode === 'auto') applyTheme();
  });
}

let varSettings = {
  date_format: safeGetItem('slashkey_date_fmt') || 'locale',
  custom_date_format: safeGetItem('slashkey_custom_date_fmt') || 'DD/MM/YYYY',
  time_format: safeGetItem('slashkey_time_fmt') || '24h',
  custom_time_format: safeGetItem('slashkey_custom_time_fmt') || 'HH:mm',
  clipboard_fallback: safeGetItem('slashkey_clip_fallback') || '',
  trim_clipboard: safeGetItem('slashkey_trim_clip') !== 'false',
  auto_focus_input: safeGetItem('slashkey_autofocus_input') !== 'false'
};

function applyCustomDatePattern(pattern, now) {
  const dNum = now.getDate();
  const mNum = now.getMonth() + 1;
  const yFull = String(now.getFullYear());
  const yShort = yFull.slice(-2);
  const tokenMap = {
    YYYY: yFull,
    YY: yShort,
    MM: String(mNum).padStart(2, '0'),
    M: String(mNum),
    DD: String(dNum).padStart(2, '0'),
    D: String(dNum)
  };
  return String(pattern || 'DD/MM/YYYY').replace(/YYYY|YY|MM|M|DD|D/g, tok => tokenMap[tok] ?? tok);
}

function applyCustomTimePattern(pattern, now) {
  const h24Num = now.getHours();
  const h12Num = h24Num % 12 || 12;
  const minNum = now.getMinutes();
  const secNum = now.getSeconds();
  const isPm = h24Num >= 12;
  const tokenMap = {
    HH: String(h24Num).padStart(2, '0'),
    H: String(h24Num),
    hh: String(h12Num).padStart(2, '0'),
    h: String(h12Num),
    mm: String(minNum).padStart(2, '0'),
    ss: String(secNum).padStart(2, '0'),
    A: isPm ? 'PM' : 'AM',
    a: isPm ? 'pm' : 'am'
  };
  return String(pattern || 'HH:mm').replace(/HH|H|hh|h|mm|ss|A|a/g, tok => tokenMap[tok] ?? tok);
}

function formatDateWithSetting(now) {
  const d = String(now.getDate()).padStart(2, '0');
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const y = String(now.getFullYear());
  switch (varSettings.date_format) {
    case 'dd/mm/yyyy': return `${d}/${m}/${y}`;
    case 'mm/dd/yyyy': return `${m}/${d}/${y}`;
    case 'yyyy-mm-dd': return `${y}-${m}-${d}`;
    case 'dd-mm-yyyy': return `${d}-${m}-${y}`;
    case 'custom': return applyCustomDatePattern(varSettings.custom_date_format, now);
    default: {
      const locale = currentLang === 'vi' ? 'vi-VN' : 'en-US';
      return now.toLocaleDateString(locale);
    }
  }
}

function formatTimeWithSetting(now) {
  const h24 = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  const sec = String(now.getSeconds()).padStart(2, '0');
  switch (varSettings.time_format) {
    case '24h_sec': return `${h24}:${min}:${sec}`;
    case '12h': {
      const ampm = now.getHours() >= 12 ? 'PM' : 'AM';
      const h12Num = now.getHours() % 12 || 12;
      const h12 = String(h12Num).padStart(2, '0');
      return `${h12}:${min} ${ampm}`;
    }
    case 'custom': return applyCustomTimePattern(varSettings.custom_time_format, now);
    default: return `${h24}:${min}`;
  }
}

function buildCurrentSettingsSnapshot() {
  return {
    language: currentLang,
    ui_style: currentUiStyle,
    theme_mode: currentThemeMode,
    accent_color: currentAccentColor,
    expander_enabled: Boolean(isExpanderEnabled),
    expand_trigger: currentExpandTrigger,
    date_format: varSettings.date_format,
    custom_date_format: varSettings.custom_date_format,
    time_format: varSettings.time_format,
    custom_time_format: varSettings.custom_time_format,
    clipboard_fallback: varSettings.clipboard_fallback,
    trim_clipboard: Boolean(varSettings.trim_clipboard),
    auto_focus_input: Boolean(varSettings.auto_focus_input)
  };
}

function mergeIncomingSettings(incomingSettings) {
  const base = buildCurrentSettingsSnapshot();
  if (!incomingSettings || typeof incomingSettings !== 'object') return base;
  return {
    language: (incomingSettings.language === 'vi' || incomingSettings.language === 'en')
      ? incomingSettings.language : base.language,
    ui_style: VALID_UI_STYLES.includes(incomingSettings.ui_style)
      ? incomingSettings.ui_style : base.ui_style,
    theme_mode: ['light', 'dark', 'auto'].includes(incomingSettings.theme_mode)
      ? incomingSettings.theme_mode : base.theme_mode,
    accent_color: VALID_ACCENTS.includes(incomingSettings.accent_color)
      ? incomingSettings.accent_color : base.accent_color,
    expander_enabled: typeof incomingSettings.expander_enabled === 'boolean'
      ? incomingSettings.expander_enabled : base.expander_enabled,
    expand_trigger: ['instant', 'space'].includes(incomingSettings.expand_trigger)
      ? incomingSettings.expand_trigger : base.expand_trigger,
    date_format: ['locale', 'dd/mm/yyyy', 'mm/dd/yyyy', 'yyyy-mm-dd', 'dd-mm-yyyy', 'custom'].includes(incomingSettings.date_format)
      ? incomingSettings.date_format : base.date_format,
    custom_date_format: typeof incomingSettings.custom_date_format === 'string'
      ? incomingSettings.custom_date_format : base.custom_date_format,
    time_format: ['24h', '24h_sec', '12h', 'custom'].includes(incomingSettings.time_format)
      ? incomingSettings.time_format : base.time_format,
    custom_time_format: typeof incomingSettings.custom_time_format === 'string'
      ? incomingSettings.custom_time_format : base.custom_time_format,
    clipboard_fallback: typeof incomingSettings.clipboard_fallback === 'string'
      ? incomingSettings.clipboard_fallback : base.clipboard_fallback,
    trim_clipboard: typeof incomingSettings.trim_clipboard === 'boolean'
      ? incomingSettings.trim_clipboard : base.trim_clipboard,
    auto_focus_input: typeof incomingSettings.auto_focus_input === 'boolean'
      ? incomingSettings.auto_focus_input : base.auto_focus_input
  };
}

function syncSettingsToState() {
  state.settings = buildCurrentSettingsSnapshot();
}

function applySettingsObject(settingsObj) {
  if (!settingsObj || typeof settingsObj !== 'object') return;
  if (settingsObj.language === 'vi' || settingsObj.language === 'en') {
    currentLang = settingsObj.language;
    safeSetItem('quicksnip_lang', currentLang);
  }
  if (VALID_UI_STYLES.includes(settingsObj.ui_style)) {
    currentUiStyle = settingsObj.ui_style;
    safeSetItem('slashkey_ui_style', currentUiStyle);
  }
  if (['light', 'dark', 'auto'].includes(settingsObj.theme_mode)) {
    currentThemeMode = settingsObj.theme_mode;
    safeSetItem('quicksnip_theme_mode', currentThemeMode);
  }
  if (VALID_ACCENTS.includes(settingsObj.accent_color)) {
    currentAccentColor = settingsObj.accent_color;
    safeSetItem('quicksnip_accent_color', currentAccentColor);
  }
  if (typeof settingsObj.expander_enabled === 'boolean') {
    isExpanderEnabled = settingsObj.expander_enabled;
    safeSetItem('quicksnip_expander_enabled', String(isExpanderEnabled));
  }
  if (['instant', 'space'].includes(settingsObj.expand_trigger)) {
    currentExpandTrigger = settingsObj.expand_trigger;
    safeSetItem('slashkey_expand_trigger', currentExpandTrigger);
  }
  if (['locale', 'dd/mm/yyyy', 'mm/dd/yyyy', 'yyyy-mm-dd', 'dd-mm-yyyy', 'custom'].includes(settingsObj.date_format)) {
    varSettings.date_format = settingsObj.date_format;
    safeSetItem('slashkey_date_fmt', varSettings.date_format);
  }
  if (typeof settingsObj.custom_date_format === 'string') {
    varSettings.custom_date_format = settingsObj.custom_date_format;
    safeSetItem('slashkey_custom_date_fmt', varSettings.custom_date_format);
  }
  if (['24h', '24h_sec', '12h', 'custom'].includes(settingsObj.time_format)) {
    varSettings.time_format = settingsObj.time_format;
    safeSetItem('slashkey_time_fmt', varSettings.time_format);
  }
  if (typeof settingsObj.custom_time_format === 'string') {
    varSettings.custom_time_format = settingsObj.custom_time_format;
    safeSetItem('slashkey_custom_time_fmt', varSettings.custom_time_format);
  }
  if (typeof settingsObj.clipboard_fallback === 'string') {
    varSettings.clipboard_fallback = settingsObj.clipboard_fallback;
    safeSetItem('slashkey_clip_fallback', varSettings.clipboard_fallback);
  }
  if (typeof settingsObj.trim_clipboard === 'boolean') {
    varSettings.trim_clipboard = settingsObj.trim_clipboard;
    safeSetItem('slashkey_trim_clip', String(varSettings.trim_clipboard));
  }
  if (typeof settingsObj.auto_focus_input === 'boolean') {
    varSettings.auto_focus_input = settingsObj.auto_focus_input;
    safeSetItem('slashkey_autofocus_input', String(varSettings.auto_focus_input));
  }
  applyUiStyle();
  applyAccentColor();
  applyTheme();
  applyLanguage();
}

function initCustomDropdowns() {
  document.querySelectorAll('.jk-dropdown').forEach(dd => {
    const btn = dd.querySelector('.jk-dropdown-btn');
    const type = dd.dataset.dropdownType;
    if (!btn) return;

    btn.addEventListener('click', e => {
      e.stopPropagation();
      const willOpen = !dd.classList.contains('open');
      closeAllDropdowns(dd);
      dd.classList.toggle('open', willOpen);
      btn.setAttribute('aria-expanded', String(willOpen));
    });

    dd.querySelectorAll('.jk-dropdown-item').forEach(item => {
      item.addEventListener('click', async e => {
        e.stopPropagation();
        const val = item.dataset.value;
        closeAllDropdowns();
        if (type === 'theme') {
          await handleThemeChange(val);
        } else if (type === 'lang') {
          await handleLanguageChange(val);
        } else if (type === 'trigger') {
          await handleExpandTriggerChange(val);
        } else if (type === 'dateFmt') {
          await handleDateFormatChange(val);
        } else if (type === 'timeFmt') {
          await handleTimeFormatChange(val);
        }
      });
    });
  });

  document.addEventListener('click', () => closeAllDropdowns());
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeAllDropdowns();
  });

  document.querySelectorAll('#accentPicker .accent-swatch-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      await handleAccentChange(btn.dataset.accentOpt);
    });
  });

  document.querySelectorAll('#uiStylePicker .ui-style-card').forEach(btn => {
    btn.addEventListener('click', async () => {
      await handleUiStyleChange(btn.dataset.uiStyleOpt);
    });
  });
}

initCustomDropdowns();

// ==========================================
// 3. ACCOUNT & STORAGE ENGINE
// ==========================================
const DEFAULT_DATA = {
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

const DEFAULT_I18N_FOLDERS = {
  f_general: { vi: 'Chung', en: 'General' }
};

const DEFAULT_I18N_SNIPPETS = {
  s_example: {
    vi: {
      title: 'Mẫu ví dụ nhanh',
      shortcut: '/vidu',
      content: 'Xin chào {{input:Tên của bạn}}!\nHôm nay là ngày {{date}} (lúc {{time}}). Bạn có thể chỉnh sửa mẫu này hoặc nhấn "+ Tạo mới" để tạo cú pháp gõ tắt riêng.'
    },
    en: {
      title: 'Quick example snippet',
      shortcut: '/example',
      content: 'Hello {{input:Your name}}!\nToday is {{date}} (at {{time}}). Edit this snippet or click "+ New" to create your own shortcut.'
    }
  }
};

function localizeUntouchedDefaults(lang) {
  if (!state || !Array.isArray(state.folders) || !Array.isArray(state.snippets)) return;
  state.folders.forEach(f => {
    const def = DEFAULT_I18N_FOLDERS[f.id];
    if (def && (f.name === def.vi || f.name === def.en)) {
      f.name = def[lang] || f.name;
    }
  });
  state.snippets.forEach(s => {
    const def = DEFAULT_I18N_SNIPPETS[s.id];
    if (!def) return;
    if (s.title === def.vi.title || s.title === def.en.title) {
      s.title = def[lang].title;
    }
    if (def.vi.shortcut && def.en.shortcut && (s.shortcut === def.vi.shortcut || s.shortcut === def.en.shortcut)) {
      s.shortcut = def[lang].shortcut;
    }
    if (s.content === def.vi.content || s.content === def.en.content) {
      s.content = def[lang].content;
    }
  });
}

let currentUser = null;
let state = cloneData(DEFAULT_DATA);
let activeFilter = 'all'; // 'all' | 'favorites' | folder_id
let activeSnippetId = null;
let searchQuery = '';
let saveTimer = null;
let pendingModalResolve = null;
let draggedSnippetId = null;
let sortState = { field: null, dir: null }; // field: 'group' | 'title' | 'shortcut' | null
let isExpanderEnabled = safeGetItem('quicksnip_expander_enabled') !== 'false';
let isGuestBannerDismissed = false;

function getStorageKeyForUser(user) {
  if (!user) return 'slashkey_v12_data_guest';
  return 'slashkey_v12_data_user_' + user.email.toLowerCase();
}

const LEGACY_SEED_IDS = new Set(['s_1', 's_2', 's_3', 's_4', 's_5', 's_6', 's_7', 's_8', 's_9', 's_10']);
function isLegacyDefaultSeed(data) {
  if (!data || !Array.isArray(data.snippets) || data.snippets.length !== 10) return false;
  return data.snippets.every(s => s && LEGACY_SEED_IDS.has(s.id));
}

async function loadDataForCurrentUser() {
  const storageKey = getStorageKeyForUser(currentUser);

  if (currentUser && currentUser.mode === 'cloud' && window.SFKSupabase && window.SFKSupabase.isConfigured()) {
    try {
      const cloudPayload = await window.SFKSupabase.fetchCloudPayload(currentUser.id);
      if (cloudPayload && Array.isArray(cloudPayload.snippets)) {
        state = cloudPayload;
        state.snippets = (state.snippets || []).map(s => ({
          ...s,
          is_favorite: Boolean(s.is_favorite)
        }));
        if (window.SFKStorage) {
          await window.SFKStorage.saveAppState(storageKey, state, { syncToChrome: false });
        } else {
          safeSetItem(storageKey, JSON.stringify(state));
        }
        if (state.settings && typeof state.settings === 'object') {
          applySettingsObject(state.settings);
        } else {
          syncSettingsToState();
        }
        activeSnippetId = state.snippets[0]?.id || null;
        renderAll();
        return;
      }
    } catch (e) {
      console.warn('Cloud fetch fallback to local:', e);
    }
  }

  try {
    let loaded = null;
    if (window.SFKStorage) {
      loaded = await window.SFKStorage.loadAppState(storageKey);
    } else {
      const raw = safeGetItem(storageKey);
      if (raw) loaded = JSON.parse(raw);
    }
    if (loaded && Array.isArray(loaded.snippets)) {
      if (isLegacyDefaultSeed(loaded)) {
        const fresh = cloneData(DEFAULT_DATA);
        if (loaded.settings && typeof loaded.settings === 'object') {
          fresh.settings = mergeIncomingSettings(loaded.settings);
        }
        state = fresh;
        if (window.SFKStorage) {
          await window.SFKStorage.saveAppState(storageKey, state);
        } else {
          safeSetItem(storageKey, JSON.stringify(state));
        }
      } else {
        state = loaded;
      }
    } else {
      state = cloneData(DEFAULT_DATA);
      if (window.SFKStorage) {
        await window.SFKStorage.saveAppState(storageKey, state);
      } else {
        safeSetItem(storageKey, JSON.stringify(state));
      }
    }
  } catch (e) {
    state = cloneData(DEFAULT_DATA);
  }

  // Normalize favorites as strict boolean & apply saved account settings if present
  state.snippets = (state.snippets || []).map(s => ({
    ...s,
    is_favorite: Boolean(s.is_favorite)
  }));
  if (state.settings && typeof state.settings === 'object') {
    applySettingsObject(state.settings);
  } else {
    syncSettingsToState();
  }

  activeSnippetId = state.snippets[0]?.id || null;
  renderAll();
}

async function persistData() {
  syncSettingsToState();
  const storageKey = getStorageKeyForUser(currentUser);
  if (window.SFKStorage) {
    await window.SFKStorage.saveAppState(storageKey, state);
  } else {
    safeSetItem(storageKey, JSON.stringify(state));
  }

  if (currentUser && currentUser.mode === 'cloud' && window.SFKSupabase && window.SFKSupabase.isConfigured()) {
    els.saveStatus.textContent = t('syncing');
    try {
      await window.SFKSupabase.upsertCloudPayload(currentUser.id, currentUser.email, state);
      els.saveStatus.textContent = t('saved');
    } catch (e) {
      console.error('Cloud sync error:', e);
      els.saveStatus.textContent = t('saved');
    }
  }
}

function uuid() {
  return 'id_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

// ==========================================
// 4. DOM ELEMENTS
// ==========================================
const els = {
  app: document.getElementById('app'),
  searchInput: document.getElementById('searchInput'),
  countAll: document.getElementById('countAll'),
  countFav: document.getElementById('countFav'),
  filterAllBtn: document.getElementById('filterAllBtn'),
  filterFavBtn: document.getElementById('filterFavBtn'),
  folderFilterDropdown: document.getElementById('folderFilterDropdown'),
  folderFilterBtn: document.getElementById('folderFilterBtn'),
  folderFilterLabel: document.getElementById('folderFilterLabel'),
  folderFilterMenu: document.getElementById('folderFilterMenu'),
  hoverPreview: document.getElementById('hoverPreview'),
  snippetList: document.getElementById('snippetList'),
  accountContainer: document.getElementById('accountContainer'),
  guestBanner: document.getElementById('guestBanner'),
  saveStatus: document.getElementById('saveStatus'),
  syncBadge: document.getElementById('syncBadge'),
  expanderToggleBtn: document.getElementById('expanderToggleBtn'),
  expanderToggleLabel: document.getElementById('expanderToggleLabel'),
  sandboxPausedBadge: document.getElementById('sandboxPausedBadge'),
  favBtn: document.getElementById('favBtn'),
  deleteBtn: document.getElementById('deleteBtn'),
  editTitle: document.getElementById('editTitle'),
  editShortcut: document.getElementById('editShortcut'),
  editFolderDropdown: document.getElementById('editFolderDropdown'),
  editFolderBtn: document.getElementById('editFolderBtn'),
  editFolderLabel: document.getElementById('editFolderLabel'),
  editFolderMenu: document.getElementById('editFolderMenu'),
  editContent: document.getElementById('editContent'),
  formatToolbar: document.getElementById('formatToolbar'),
  acPopup: document.getElementById('acPopup'),
  sandboxInput: document.getElementById('sandboxInput'),
  varModal: document.getElementById('varModal'),
  varModalFields: document.getElementById('varModalFields'),
  varModalCancel: document.getElementById('varModalCancel'),
  varModalConfirm: document.getElementById('varModalConfirm'),
  authModal: document.getElementById('authModal')
};

// ==========================================
// 5. I18N & RENDER FUNCTIONS (PRESERVING CUSTOM ORDER)
// ==========================================
function applyLanguage() {
  document.documentElement.lang = currentLang;

  const langLabelEl = document.getElementById('langSelectLabel');
  if (langLabelEl) langLabelEl.textContent = currentLang.toUpperCase();
  const modalLangLabelEl = document.getElementById('modalLangSelectLabel');
  if (modalLangLabelEl) {
    modalLangLabelEl.textContent = currentLang === 'en' ? 'English (EN)' : 'Tiếng Việt (VI)';
  }
  syncDropdownSelection('lang', currentLang);

  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const text = t(el.dataset.i18nPlaceholder);
    if ('placeholder' in el) {
      el.placeholder = text;
    } else {
      el.dataset.placeholder = text;
    }
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    el.title = t(el.dataset.i18nTitle);
  });

  localizeUntouchedDefaults(currentLang);
  els.saveStatus.textContent = t('saved');
  applyUiStyle();
  applyAccentColor();
  applyTheme();
  applyExpandTriggerUI();
  renderExpanderToggle();
  renderAll();

  if (typeof renderSettingsModalUI === 'function') {
    try { renderSettingsModalUI(); } catch (e) {}
  }
  if (typeof renderTutorialStep === 'function') {
    const hm = document.getElementById('helpModal');
    if (hm && hm.classList.contains('open')) {
      try { renderTutorialStep(); } catch (e) {}
    }
  }
}

function renderExpanderToggle() {
  els.expanderToggleBtn.classList.toggle('paused', !isExpanderEnabled);
  els.expanderToggleBtn.setAttribute('aria-pressed', String(isExpanderEnabled));
  els.expanderToggleBtn.title = t('expanderToggleTitle');
  const iconEl = document.getElementById('expanderToggleIcon');
  if (iconEl) iconEl.innerHTML = isExpanderEnabled ? ICONS.bolt : ICONS.pause;
  els.expanderToggleLabel.textContent = isExpanderEnabled ? t('expanderOn') : t('expanderOff');
  els.sandboxPausedBadge.classList.toggle('show', !isExpanderEnabled);
}

els.expanderToggleBtn.onclick = async () => {
  isExpanderEnabled = !isExpanderEnabled;
  safeSetItem('quicksnip_expander_enabled', String(isExpanderEnabled));
  renderExpanderToggle();
  syncSettingsToState();
  await persistData();
};

async function handleLanguageChange(nextLang) {
  if (nextLang !== 'vi' && nextLang !== 'en') return;
  currentLang = nextLang;
  safeSetItem('quicksnip_lang', currentLang);
  applyLanguage();
  syncSettingsToState();
  await persistData();
}

function getGroupNameById(folderId) {
  const grp = state.folders.find(f => f.id === folderId);
  return grp ? grp.name : '';
}

function compareSnippets(a, b, field, dir) {
  let valA = '';
  let valB = '';
  if (field === 'group') {
    valA = getGroupNameById(a.folder_id) || 'zzz';
    valB = getGroupNameById(b.folder_id) || 'zzz';
  } else if (field === 'title') {
    valA = a.title || '';
    valB = b.title || '';
  } else if (field === 'shortcut') {
    valA = a.shortcut || '';
    valB = b.shortcut || '';
  }
  const cmp = valA.localeCompare(valB, 'vi', { sensitivity: 'base', numeric: true });
  return dir === 'desc' ? -cmp : cmp;
}

function updateSortHeaderUI() {
  document.querySelectorAll('.col-sort-btn').forEach(btn => {
    const isSorted = sortState.field === btn.dataset.sort;
    btn.classList.toggle('sorted', isSorted);
    const icon = btn.querySelector('.sort-icon');
    if (icon) {
      icon.innerHTML = isSorted ? (sortState.dir === 'asc' ? ICONS.sortAsc : ICONS.sortDesc) : '';
    }
  });
}

function getFilteredSnippets() {
  const filtered = state.snippets.filter(s => {
    if (activeFilter === 'favorites' && !s.is_favorite) return false;
    if (activeFilter !== 'all' && activeFilter !== 'favorites' && s.folder_id !== activeFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        s.title.toLowerCase().includes(q) ||
        s.shortcut.toLowerCase().includes(q) ||
        s.content.toLowerCase().includes(q)
      );
    }
    return true;
  });

  if (sortState.field && sortState.dir) {
    return [...filtered].sort((a, b) => compareSnippets(a, b, sortState.field, sortState.dir));
  }
  return filtered;
}

function renderAccountBox() {
  const hasChromeSync = Boolean(window.SFKStorage && window.SFKStorage.hasChromeSync);
  const hasCloudAuth = Boolean(window.SFKSupabase && window.SFKSupabase.isConfigured());
  if (els.guestBanner) {
    els.guestBanner.classList.toggle('show', !currentUser && !hasChromeSync && !isGuestBannerDismissed);
  }
  const bannerLoginEl = document.getElementById('bannerLoginBtn');
  if (bannerLoginEl) {
    bannerLoginEl.style.display = hasCloudAuth ? '' : 'none';
  }
  if (!currentUser) {
    if (hasChromeSync) {
      els.syncBadge.innerHTML = `${ICONS.cloud}<span>${escapeHtml(t('chromeSynced'))}</span>`;
    } else {
      els.syncBadge.textContent = t('guestMode');
    }
    if (hasCloudAuth) {
      els.accountContainer.innerHTML = `
        <button type="button" class="btn-google-top" id="openAuthModalBtn">
          <svg width="14" height="14" viewBox="0 0 24 24">
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
          </svg>
          <span>${escapeHtml(t('signInGoogle'))}</span>
        </button>
      `;
    } else {
      els.accountContainer.innerHTML = `
        <button type="button" class="btn-google-top" id="openAuthModalBtn">
          ${ICONS.cloud}
          <span>${escapeHtml(hasChromeSync ? t('chromeSynced') : t('syncBackupBtn'))}</span>
        </button>
      `;
    }
    document.getElementById('openAuthModalBtn').onclick = triggerQuickGoogleLogin;
  } else {
    els.syncBadge.innerHTML = currentUser.mode === 'cloud'
      ? `${ICONS.cloud}<span>${escapeHtml(t('cloudSynced'))}</span>`
      : `${ICONS.user}<span>${escapeHtml(t('localAccount'))}</span>`;
    const displayName = currentUser.name || currentUser.email.split('@')[0];
    const initial = displayName[0].toUpperCase();
    const avatarHtml = currentUser.avatar
      ? `<img src="${escapeHtml(currentUser.avatar)}" alt="avatar" />`
      : escapeHtml(initial);

    els.accountContainer.innerHTML = `
      <div class="user-pill" title="${escapeHtml(currentUser.email)}">
        <div class="avatar">${avatarHtml}</div>
        <span class="user-pill-name">${escapeHtml(displayName)}</span>
        <button type="button" class="btn-logout" id="signOutBtn" title="${escapeHtml(t('signOut'))}">${ICONS.logout}<span>${escapeHtml(t('signOut'))}</span></button>
      </div>
    `;
    document.getElementById('signOutBtn').onclick = signOutUser;
  }
}

function renderFilters() {
  els.countAll.textContent = state.snippets.length;
  els.countFav.textContent = state.snippets.filter(s => s.is_favorite).length;

  els.filterAllBtn.classList.toggle('active', activeFilter === 'all');
  els.filterFavBtn.classList.toggle('active', activeFilter === 'favorites');

  const selectedFilterVal = (activeFilter !== 'all' && activeFilter !== 'favorites') ? activeFilter : 'all';
  const getFolderHex = f => {
    if (!f) return '';
    const found = GROUP_COLORS.find(c => c.id === f.color);
    return found ? found.hex : '';
  };

  if (selectedFilterVal === 'all') {
    els.folderFilterLabel.textContent = t('allFoldersOption');
  } else {
    const activeF = state.folders.find(f => f.id === selectedFilterVal);
    if (activeF) {
      const cnt = state.snippets.filter(s => s.folder_id === activeF.id).length;
      const hex = getFolderHex(activeF);
      els.folderFilterLabel.innerHTML = `${hex ? `<span class="jk-dd-dot" style="background:${hex};"></span>` : ''}<span>${escapeHtml(activeF.name)} (${cnt})</span>`;
    } else {
      els.folderFilterLabel.textContent = t('allFoldersOption');
    }
  }

  els.folderFilterMenu.innerHTML = '';
  const buildFilterItem = (val, labelHtml, isSelected, isAction = false) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'jk-dropdown-item' + (isSelected ? ' selected' : '') + (isAction ? ' jk-dd-action' : '');
    btn.setAttribute('role', 'option');
    btn.setAttribute('aria-selected', String(isSelected));
    btn.dataset.value = val;
    btn.innerHTML = `<span class="jk-dd-item-left">${labelHtml}</span><span class="jk-dd-check" aria-hidden="true">${isSelected ? '✓' : ''}</span>`;
    btn.addEventListener('click', async e => {
      e.stopPropagation();
      closeAllDropdowns();
      if (val === '__add_new__') {
        const created = await createNewGroupFlow();
        if (created) activeFilter = created.id;
        renderAll();
        return;
      }
      activeFilter = val;
      renderAll();
    });
    return btn;
  };

  els.folderFilterMenu.appendChild(
    buildFilterItem('all', `<span>${escapeHtml(t('allFoldersOption'))}</span>`, selectedFilterVal === 'all')
  );
  state.folders.forEach(folder => {
    const count = state.snippets.filter(s => s.folder_id === folder.id).length;
    const hex = getFolderHex(folder);
    const dotHtml = hex ? `<span class="jk-dd-dot" style="background:${hex};"></span>` : '';
    els.folderFilterMenu.appendChild(
      buildFilterItem(folder.id, `${dotHtml}<span>${escapeHtml(folder.name)} (${count})</span>`, selectedFilterVal === folder.id)
    );
  });
  const filterDiv = document.createElement('div');
  filterDiv.className = 'jk-dd-divider';
  els.folderFilterMenu.appendChild(filterDiv);
  els.folderFilterMenu.appendChild(
    buildFilterItem('__add_new__', `<span>${escapeHtml(t('addNewGroupOption'))}</span>`, false, true)
  );

  renderAccountBox();
}

// Reorder helper: moves draggedId before or after targetId in state.snippets
async function reorderSnippets(draggedId, targetId, insertAfter) {
  if (!draggedId || !targetId || draggedId === targetId) return;
  // If currently sorted, bake the sorted order into state.snippets first, then switch back to custom order
  if (sortState.field && sortState.dir) {
    state.snippets.sort((a, b) => compareSnippets(a, b, sortState.field, sortState.dir));
    sortState = { field: null, dir: null };
    updateSortHeaderUI();
  }
  const fromIndex = state.snippets.findIndex(s => s.id === draggedId);
  const toIndexOriginal = state.snippets.findIndex(s => s.id === targetId);
  if (fromIndex === -1 || toIndexOriginal === -1) return;

  const [movedItem] = state.snippets.splice(fromIndex, 1);
  let newTargetIndex = state.snippets.findIndex(s => s.id === targetId);
  if (insertAfter) newTargetIndex += 1;

  state.snippets.splice(newTargetIndex, 0, movedItem);
  await persistData();
  renderSnippetList();
}

function showHoverPreview(snippet, anchorEl) {
  const rect = anchorEl.getBoundingClientRect();
  const previewText = (snippet.content || '').trim() || t('noContent');
  els.hoverPreview.innerHTML = `
    <div class="hover-preview-head">
      <span class="hover-preview-title">${escapeHtml(snippet.title || t('untitled'))}</span>
      ${snippet.shortcut ? `<span class="shortcut-badge">${escapeHtml(snippet.shortcut)}</span>` : ''}
    </div>
    <div class="hover-preview-body">${escapeHtml(previewText)}</div>
  `;
  els.hoverPreview.classList.add('open');

  const tipW = els.hoverPreview.offsetWidth || 300;
  const tipH = els.hoverPreview.offsetHeight || 120;
  let left = rect.right + 10;
  if (left + tipW > window.innerWidth - 12) {
    left = Math.max(12, window.innerWidth - tipW - 12);
  }
  let top = rect.top;
  if (top + tipH > window.innerHeight - 12) {
    top = Math.max(12, window.innerHeight - tipH - 12);
  }
  els.hoverPreview.style.left = left + 'px';
  els.hoverPreview.style.top = top + 'px';
}

function hideHoverPreview() {
  els.hoverPreview.classList.remove('open');
}

function renderSnippetList() {
  const list = getFilteredSnippets();
  els.snippetList.innerHTML = '';

  if (list.length === 0) {
    els.snippetList.innerHTML = `<div class="empty-state">${t('emptyState')}</div>`;
    return;
  }

  if (!list.some(s => s.id === activeSnippetId)) {
    activeSnippetId = list[0].id;
  }

  list.forEach(s => {
    const item = document.createElement('div');
    item.className = 'snippet-item' + (s.id === activeSnippetId ? ' active' : '');
    item.draggable = true;
    item.dataset.id = s.id;

    const grp = state.folders.find(f => f.id === s.folder_id);
    const groupName = grp ? grp.name : '—';
    const groupColor = grp ? (grp.color || (grp.id === 'f_general' ? 'blue' : '')) : '';
    const groupColorAttr = groupColor ? ` data-group-color="${escapeHtml(groupColor)}"` : '';

    item.innerHTML = `
      <span class="drag-handle" title="${escapeHtml(t('dragHint'))}">${ICONS.drag}</span>
      <span class="group-pill"${groupColorAttr} title="${escapeHtml(groupName)}">${escapeHtml(groupName)}</span>
      <div class="snippet-main">
        <div class="snippet-title">${s.is_favorite ? ICONS.starFilled : ''}<span class="snippet-title-text">${escapeHtml(s.title || t('untitled'))}</span></div>
      </div>
      <div class="snippet-right">
        ${s.shortcut ? `<span class="shortcut-badge">${escapeHtml(s.shortcut)}</span>` : ''}
        <div class="snippet-hover-actions">
          <button type="button" class="snippet-row-btn row-duplicate-btn" title="${escapeHtml(t('duplicateBtnTitle'))}" aria-label="${escapeHtml(t('duplicateBtnTitle'))}">${ICONS.copy}</button>
          <button type="button" class="snippet-row-btn row-delete-btn" title="${escapeHtml(t('deleteBtn'))}" aria-label="${escapeHtml(t('deleteBtn'))}">${ICONS.trash}</button>
        </div>
      </div>
    `;

    const dupBtn = item.querySelector('.row-duplicate-btn');
    if (dupBtn) {
      dupBtn.addEventListener('mousedown', e => e.stopPropagation());
      dupBtn.addEventListener('click', async e => {
        e.stopPropagation();
        hideHoverPreview();
        await duplicateSnippetById(s.id);
      });
    }

    const delBtn = item.querySelector('.row-delete-btn');
    if (delBtn) {
      delBtn.addEventListener('mousedown', e => e.stopPropagation());
      delBtn.addEventListener('click', async e => {
        e.stopPropagation();
        hideHoverPreview();
        await deleteSnippetById(s.id);
      });
    }

    item.addEventListener('mouseenter', () => {
      if (!draggedSnippetId) showHoverPreview(s, item);
    });
    item.addEventListener('mouseleave', hideHoverPreview);

    item.onclick = () => {
      activeSnippetId = s.id;
      renderSnippetList();
      renderEditor();
    };

    // Drag & Drop events for reordering
    item.addEventListener('dragstart', e => {
      draggedSnippetId = s.id;
      hideHoverPreview();
      item.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', s.id);
    });

    item.addEventListener('dragend', () => {
      draggedSnippetId = null;
      item.classList.remove('dragging');
      document.querySelectorAll('.snippet-item').forEach(el => {
        el.classList.remove('drag-over-top', 'drag-over-bottom');
      });
    });

    item.addEventListener('dragover', e => {
      e.preventDefault();
      if (!draggedSnippetId || draggedSnippetId === s.id) return;
      e.dataTransfer.dropEffect = 'move';
      const rect = item.getBoundingClientRect();
      const isBottomHalf = (e.clientY - rect.top) > rect.height / 2;
      item.classList.toggle('drag-over-bottom', isBottomHalf);
      item.classList.toggle('drag-over-top', !isBottomHalf);
    });

    item.addEventListener('dragleave', () => {
      item.classList.remove('drag-over-top', 'drag-over-bottom');
    });

    item.addEventListener('drop', async e => {
      e.preventDefault();
      const rect = item.getBoundingClientRect();
      const insertAfter = (e.clientY - rect.top) > rect.height / 2;
      item.classList.remove('drag-over-top', 'drag-over-bottom');
      if (draggedSnippetId && draggedSnippetId !== s.id) {
        await reorderSnippets(draggedSnippetId, s.id, insertAfter);
      }
    });

    els.snippetList.appendChild(item);
  });
}

// ==========================================
// 5B. RICH TEXT UTILITIES (SANITIZER + HTML <-> PLAIN TEXT)
// ==========================================
const ALLOWED_RICH_TAGS = new Set([
  'B', 'STRONG', 'I', 'EM', 'U', 'S', 'STRIKE', 'DEL',
  'CODE', 'MARK', 'BR', 'P', 'DIV', 'UL', 'OL', 'LI',
  'BLOCKQUOTE', 'H3', 'SPAN', 'A'
]);

function plainTextToHtml(text) {
  if (!text) return '';
  return escapeHtml(text).replace(/\r\n|\r|\n/g, '<br>');
}

function sanitizeRichHtml(dirtyHtml) {
  if (!dirtyHtml) return '';
  const tpl = document.createElement('template');
  tpl.innerHTML = dirtyHtml;

  function cleanNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      return document.createTextNode(node.nodeValue || '');
    }
    if (node.nodeType !== Node.ELEMENT_NODE) {
      return document.createDocumentFragment();
    }
    let tag = node.tagName.toUpperCase();
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'IFRAME' || tag === 'OBJECT') {
      return document.createDocumentFragment();
    }
    if (tag === 'H1' || tag === 'H2' || tag === 'H4') tag = 'H3';

    if (!ALLOWED_RICH_TAGS.has(tag)) {
      const frag = document.createDocumentFragment();
      Array.from(node.childNodes).forEach(child => frag.appendChild(cleanNode(child)));
      return frag;
    }

    const out = document.createElement(tag.toLowerCase());
    if (tag === 'A') {
      const rawHref = (node.getAttribute('href') || '').trim();
      if (/^(https?:\/\/|mailto:)/i.test(rawHref)) {
        out.setAttribute('href', rawHref);
        out.setAttribute('target', '_blank');
        out.setAttribute('rel', 'noopener noreferrer');
      }
    }
    Array.from(node.childNodes).forEach(child => out.appendChild(cleanNode(child)));
    return out;
  }

  const wrap = document.createElement('div');
  Array.from(tpl.content.childNodes).forEach(child => wrap.appendChild(cleanNode(child)));
  return wrap.innerHTML;
}

function hasRichFormatting(html) {
  if (!html) return false;
  return /<(b|strong|i|em|u|s|strike|del|code|mark|ul|ol|li|blockquote|h3|a)\b/i.test(html);
}

function htmlToPlainText(html) {
  if (!html) return '';
  const container = document.createElement('div');
  container.innerHTML = html;

  function walk(node, ctx) {
    if (node.nodeType === Node.TEXT_NODE) {
      return (node.nodeValue || '').replace(/\u00A0/g, ' ');
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return '';
    const tag = node.tagName.toUpperCase();
    if (tag === 'BR') return '\n';

    if (tag === 'UL') {
      const items = Array.from(node.children)
        .filter(el => el.tagName === 'LI')
        .map(li => '• ' + walkChildren(li, ctx).trim());
      return '\n' + items.join('\n') + '\n';
    }
    if (tag === 'OL') {
      const items = Array.from(node.children)
        .filter(el => el.tagName === 'LI')
        .map((li, idx) => `${idx + 1}. ` + walkChildren(li, ctx).trim());
      return '\n' + items.join('\n') + '\n';
    }
    if (tag === 'BLOCKQUOTE') {
      const inner = walkChildren(node, ctx).trim();
      if (!inner) return '';
      return '\n' + inner.split('\n').map(line => '> ' + line).join('\n') + '\n';
    }
    if (tag === 'P' || tag === 'DIV' || tag === 'H3' || tag === 'LI') {
      const inner = walkChildren(node, ctx);
      if (tag === 'DIV' && inner === '\n') return '\n';
      return inner + '\n';
    }
    return walkChildren(node, ctx);
  }

  function walkChildren(el, ctx) {
    return Array.from(el.childNodes).map(c => walk(c, ctx)).join('');
  }

  return walkChildren(container, {})
    .replace(/\r\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/^\n+/, '')
    .replace(/\n+$/, '');
}

function syncEditableEmptyState(el) {
  if (!el) return;
  const text = (el.textContent || '').replace(/\u200B/g, '').trim();
  const hasBlock = Boolean(el.querySelector('ul, ol, li, blockquote, h3'));
  el.classList.toggle('is-empty', text === '' && !hasBlock);
}

function getSnippetEditorHtml(snippet) {
  if (!snippet) return '';
  if (snippet.content_html && snippet.content_html.trim()) {
    return sanitizeRichHtml(snippet.content_html);
  }
  return plainTextToHtml(snippet.content || '');
}

let activeEditFolderValue = '';

function renderEditor() {
  const snippet = state.snippets.find(s => s.id === activeSnippetId);
  const hasSnippet = Boolean(snippet);
  activeEditFolderValue = snippet && snippet.folder_id ? snippet.folder_id : '';

  const getFolderHex = f => {
    if (!f) return '';
    const found = GROUP_COLORS.find(c => c.id === f.color);
    return found ? found.hex : '';
  };

  if (activeEditFolderValue) {
    const curF = state.folders.find(f => f.id === activeEditFolderValue);
    if (curF) {
      const hex = getFolderHex(curF);
      els.editFolderLabel.innerHTML = `${hex ? `<span class="jk-dd-dot" style="background:${hex};"></span>` : ''}<span>${escapeHtml(curF.name)}</span>`;
    } else {
      els.editFolderLabel.textContent = t('noFolder');
    }
  } else {
    els.editFolderLabel.textContent = t('noFolder');
  }

  els.editFolderMenu.innerHTML = '';
  const buildEditFolderItem = (val, labelHtml, isSelected, isAction = false) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'jk-dropdown-item' + (isSelected ? ' selected' : '') + (isAction ? ' jk-dd-action' : '');
    btn.setAttribute('role', 'option');
    btn.setAttribute('aria-selected', String(isSelected));
    btn.dataset.value = val;
    btn.innerHTML = `<span class="jk-dd-item-left">${labelHtml}</span><span class="jk-dd-check" aria-hidden="true">${isSelected ? '✓' : ''}</span>`;
    btn.addEventListener('click', async e => {
      e.stopPropagation();
      closeAllDropdowns();
      if (val === '__add_new__') {
        const created = await createNewGroupFlow();
        const curSnip = state.snippets.find(s => s.id === activeSnippetId);
        if (created && curSnip) {
          curSnip.folder_id = created.id;
          activeEditFolderValue = created.id;
          await persistData();
        }
        renderAll();
        return;
      }
      activeEditFolderValue = val;
      scheduleSave();
      renderEditor();
    });
    return btn;
  };

  els.editFolderMenu.appendChild(
    buildEditFolderItem('', `<span>${escapeHtml(t('noFolder'))}</span>`, activeEditFolderValue === '')
  );
  state.folders.forEach(f => {
    const hex = getFolderHex(f);
    const dotHtml = hex ? `<span class="jk-dd-dot" style="background:${hex};"></span>` : '';
    els.editFolderMenu.appendChild(
      buildEditFolderItem(f.id, `${dotHtml}<span>${escapeHtml(f.name)}</span>`, activeEditFolderValue === f.id)
    );
  });
  const editDiv = document.createElement('div');
  editDiv.className = 'jk-dd-divider';
  els.editFolderMenu.appendChild(editDiv);
  els.editFolderMenu.appendChild(
    buildEditFolderItem('__add_new__', `<span>${escapeHtml(t('addNewGroupOption'))}</span>`, false, true)
  );

  els.editTitle.disabled = !hasSnippet;
  els.editShortcut.disabled = !hasSnippet;
  els.editFolderBtn.disabled = !hasSnippet;
  els.editContent.setAttribute('contenteditable', hasSnippet ? 'true' : 'false');
  if (els.formatToolbar) {
    els.formatToolbar.querySelectorAll('.fmt-btn').forEach(btn => {
      btn.disabled = !hasSnippet;
    });
  }

  if (!snippet) {
    els.editTitle.value = '';
    els.editShortcut.value = '';
    els.editContent.innerHTML = '';
    syncEditableEmptyState(els.editContent);
    els.favBtn.innerHTML = ICONS.starOutline;
    updateFormatToolbarState();
    return;
  }

  els.editTitle.value = snippet.title;
  els.editShortcut.value = snippet.shortcut;
  setShortcutValidationError(null);
  els.editContent.innerHTML = getSnippetEditorHtml(snippet);
  syncEditableEmptyState(els.editContent);
  els.favBtn.innerHTML = snippet.is_favorite ? ICONS.starFilled : ICONS.starOutline;
  updateFormatToolbarState();
}

function findLastTextNode(root) {
  if (!root) return null;
  if (root.nodeType === Node.TEXT_NODE) return root;
  for (let i = root.childNodes.length - 1; i >= 0; i--) {
    const found = findLastTextNode(root.childNodes[i]);
    if (found) return found;
  }
  return null;
}

function getCaretTextNodeAndOffset(container) {
  const sel = window.getSelection();
  if (!sel || sel.rangeCount === 0 || !sel.isCollapsed) return null;
  const range = sel.getRangeAt(0);
  const node = range.startContainer;
  if (!node || !container.contains(node)) return null;

  if (node.nodeType === Node.TEXT_NODE) {
    return { node, offset: range.startOffset };
  }
  if (node.nodeType === Node.ELEMENT_NODE) {
    for (let i = range.startOffset - 1; i >= 0; i--) {
      const textNode = findLastTextNode(node.childNodes[i]);
      if (textNode) {
        return { node: textNode, offset: (textNode.nodeValue || '').length };
      }
    }
  }
  return null;
}

function placeCaretAtEnd(el) {
  el.focus();
  const range = document.createRange();
  const lastText = findLastTextNode(el);
  if (lastText) {
    range.setStart(lastText, (lastText.nodeValue || '').length);
    range.collapse(true);
  } else {
    range.selectNodeContents(el);
    range.collapse(false);
  }
  const sel = window.getSelection();
  sel.removeAllRanges();
  sel.addRange(range);
}

function renderQuickLaunchStrip() {
  const strip = document.getElementById('quickLaunchStrip');
  if (!strip) return;
  const featured = state.snippets.filter(s => s.shortcut).slice(0, 6);
  if (featured.length === 0) {
    strip.style.display = 'none';
    return;
  }
  strip.style.display = 'flex';
  strip.innerHTML = `<span class="quick-launch-label">${escapeHtml(t('quickLaunchLabel'))}</span>` + featured.map(s => `
    <button type="button" class="quick-launch-chip" data-shortcut="${escapeHtml(s.shortcut)}" title="${escapeHtml(s.title || s.shortcut)}">
      <code>${escapeHtml(s.shortcut)}</code>
      <span>${escapeHtml(s.title || t('untitled'))}</span>
    </button>
  `).join('');

  strip.querySelectorAll('.quick-launch-chip').forEach(btn => {
    btn.onclick = () => {
      const sc = btn.dataset.shortcut;
      const box = els.sandboxInput;
      const curText = (box.textContent || '').trim();
      placeCaretAtEnd(box);
      const prefix = curText && !curText.endsWith(' ') ? ' ' : '';
      try {
        document.execCommand('insertText', false, prefix + sc);
      } catch (e) {
        box.appendChild(document.createTextNode(prefix + sc));
      }
      syncEditableEmptyState(box);
      placeCaretAtEnd(box);
      if (currentExpandTrigger === 'instant') {
        tryExpandSandbox(null);
      }
    };
  });
}

function renderAll() {
  updateSortHeaderUI();
  renderFilters();
  renderSnippetList();
  renderEditor();
  renderQuickLaunchStrip();
}

document.querySelectorAll('.col-sort-btn').forEach(btn => {
  btn.onclick = () => {
    const field = btn.dataset.sort;
    if (sortState.field !== field) {
      sortState = { field, dir: 'asc' };
    } else if (sortState.dir === 'asc') {
      sortState = { field, dir: 'desc' };
    } else {
      sortState = { field: null, dir: null };
    }
    updateSortHeaderUI();
    renderSnippetList();
  };
});

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ==========================================
// 6. 1-CLICK GOOGLE LOGIN & SYNC HANDLERS
// ==========================================
async function startGoogleOAuth() {
  if (!window.SFKSupabase || !window.SFKSupabase.isConfigured()) {
    openAuthModal();
    return;
  }
  try {
    const session = await window.SFKSupabase.signInWithGoogle();
    if (session && session.user) {
      currentUser = session.user;
      els.authModal.classList.remove('open');
      await loadDataForCurrentUser();
    }
  } catch (err) {
    if (err && err.message !== 'AUTH_CANCELLED') {
      showToast(t('authFailedPrefix') + err.message, 'error');
    }
  }
}

async function triggerQuickGoogleLogin() {
  if (window.SFKSupabase && window.SFKSupabase.isConfigured()) {
    await startGoogleOAuth();
  } else {
    openAuthModal();
  }
}

function openAuthModal() {
  const statusCard = document.getElementById('authStatusCard');
  const googleBtn = document.getElementById('googleOAuthBtn');
  const isConfigured = Boolean(window.SFKSupabase && window.SFKSupabase.isConfigured());
  const hasChromeSync = Boolean(window.SFKStorage && window.SFKStorage.hasChromeSync);

  if (statusCard) {
    if (hasChromeSync) {
      statusCard.innerHTML = t('authChromeSyncActive');
      statusCard.style.display = 'block';
    } else if (!isConfigured) {
      statusCard.innerHTML = t('authConfigMissing');
      statusCard.style.display = 'block';
    } else {
      statusCard.style.display = 'none';
    }
  }
  if (googleBtn) {
    googleBtn.style.display = isConfigured ? 'inline-flex' : 'none';
  }
  els.authModal.classList.add('open');
}

document.getElementById('authModalCancel').onclick = () => {
  els.authModal.classList.remove('open');
};

document.getElementById('googleOAuthBtn').onclick = startGoogleOAuth;

const authExportFallbackBtn = document.getElementById('authExportFallbackBtn');
if (authExportFallbackBtn) {
  authExportFallbackBtn.onclick = () => {
    els.authModal.classList.remove('open');
    document.getElementById('exportBtn').click();
  };
}

async function signOutUser() {
  if (currentUser && currentUser.mode === 'cloud' && window.SFKSupabase) {
    await window.SFKSupabase.signOut();
  }
  currentUser = null;
  isGuestBannerDismissed = false;
  await loadDataForCurrentUser();
}

// ==========================================
// 7. AUTO-SAVE, RICH FORMATTING & CRUD ACTIONS
// ==========================================
let savedEditorRange = null;
let isEditorComposing = false;

function captureEditorSelection() {
  const sel = window.getSelection();
  if (!sel || sel.rangeCount === 0) return;
  const range = sel.getRangeAt(0);
  if (els.editContent.contains(range.startContainer)) {
    savedEditorRange = range.cloneRange();
  }
}

function restoreEditorSelection() {
  els.editContent.focus();
  if (savedEditorRange && els.editContent.contains(savedEditorRange.startContainer)) {
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(savedEditorRange);
    return true;
  }
  return false;
}

function findAncestorTag(node, tagNames) {
  let cur = node && node.nodeType === Node.TEXT_NODE ? node.parentElement : node;
  while (cur && cur !== els.editContent) {
    if (tagNames.includes(cur.tagName)) return cur;
    cur = cur.parentElement;
  }
  return null;
}

function toggleInlineWrapper(tagName) {
  restoreEditorSelection();
  const sel = window.getSelection();
  if (!sel || sel.rangeCount === 0) return;
  const range = sel.getRangeAt(0);
  if (!els.editContent.contains(range.commonAncestorContainer)) return;

  const existing = findAncestorTag(range.commonAncestorContainer, [tagName.toUpperCase()]);
  if (existing) {
    const parent = existing.parentNode;
    while (existing.firstChild) {
      parent.insertBefore(existing.firstChild, existing);
    }
    parent.removeChild(existing);
    return;
  }

  if (range.collapsed) {
    const wrapper = document.createElement(tagName.toLowerCase());
    const zws = document.createTextNode('\u200B');
    wrapper.appendChild(zws);
    range.insertNode(wrapper);
    const nextRange = document.createRange();
    nextRange.setStart(zws, 1);
    nextRange.collapse(true);
    sel.removeAllRanges();
    sel.addRange(nextRange);
  } else {
    const selectedText = range.toString();
    const wrapper = document.createElement(tagName.toLowerCase());
    wrapper.textContent = selectedText;
    range.deleteContents();
    range.insertNode(wrapper);
    const nextRange = document.createRange();
    nextRange.selectNodeContents(wrapper);
    sel.removeAllRanges();
    sel.addRange(nextRange);
  }
}

function toggleBlockTag(tagName) {
  restoreEditorSelection();
  const sel = window.getSelection();
  if (!sel || sel.rangeCount === 0) return;
  const existing = findAncestorTag(sel.anchorNode, [tagName.toUpperCase()]);
  document.execCommand('formatBlock', false, existing ? 'P' : tagName.toUpperCase());
}

function updateFormatToolbarState() {
  if (!els.formatToolbar) return;
  const sel = window.getSelection();
  const inEditor = Boolean(sel && sel.rangeCount > 0 && els.editContent.contains(sel.anchorNode));

  els.formatToolbar.querySelectorAll('.fmt-btn').forEach(btn => {
    const cmd = btn.dataset.cmd;
    let active = false;
    if (inEditor) {
      if (['bold', 'italic', 'underline', 'strikeThrough', 'insertUnorderedList', 'insertOrderedList'].includes(cmd)) {
        try { active = document.queryCommandState(cmd); } catch (e) {}
      } else if (cmd === 'highlight') {
        active = Boolean(findAncestorTag(sel.anchorNode, ['MARK']));
      } else if (cmd === 'inlineCode') {
        active = Boolean(findAncestorTag(sel.anchorNode, ['CODE']));
      } else if (cmd === 'blockquote') {
        active = Boolean(findAncestorTag(sel.anchorNode, ['BLOCKQUOTE']));
      } else if (cmd === 'heading') {
        active = Boolean(findAncestorTag(sel.anchorNode, ['H1', 'H2', 'H3', 'H4']));
      } else if (cmd === 'createLink') {
        active = Boolean(findAncestorTag(sel.anchorNode, ['A']));
      }
    }
    btn.classList.toggle('active', active);
  });
}

async function execFormatCommand(cmd) {
  if (els.editContent.getAttribute('contenteditable') !== 'true') return;
  restoreEditorSelection();

  if (cmd === 'highlight') {
    toggleInlineWrapper('mark');
  } else if (cmd === 'inlineCode') {
    toggleInlineWrapper('code');
  } else if (cmd === 'blockquote') {
    toggleBlockTag('blockquote');
  } else if (cmd === 'heading') {
    toggleBlockTag('h3');
  } else if (cmd === 'createLink') {
    const selBefore = window.getSelection();
    const savedLinkRange = (selBefore && selBefore.rangeCount > 0) ? selBefore.getRangeAt(0).cloneRange() : null;
    const existingLink = selBefore && selBefore.rangeCount ? findAncestorTag(selBefore.anchorNode, ['A']) : null;
    const defaultUrl = existingLink ? (existingLink.getAttribute('href') || 'https://') : 'https://';
    const rawUrl = await showPromptModal({
      title: t('linkModalTitle'),
      label: t('linkUrlLabel'),
      placeholder: 'https://example.com',
      defaultValue: defaultUrl,
      confirmText: t('insertBtn')
    });
    if (rawUrl === null) return;
    els.editContent.focus();
    const sel = window.getSelection();
    if (savedLinkRange && sel) {
      sel.removeAllRanges();
      sel.addRange(savedLinkRange);
    }
    const trimmed = rawUrl.trim();
    if (!trimmed) {
      document.execCommand('unlink', false, null);
    } else {
      const safeUrl = /^(https?:\/\/|mailto:)/i.test(trimmed) ? trimmed : 'https://' + trimmed;
      if (sel && sel.rangeCount > 0 && sel.getRangeAt(0).collapsed) {
        const a = document.createElement('a');
        a.href = safeUrl;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.textContent = safeUrl;
        const r = sel.getRangeAt(0);
        r.insertNode(a);
        const nr = document.createRange();
        nr.setStartAfter(a);
        nr.collapse(true);
        sel.removeAllRanges();
        sel.addRange(nr);
      } else {
        document.execCommand('createLink', false, safeUrl);
        els.editContent.querySelectorAll('a').forEach(a => {
          a.setAttribute('target', '_blank');
          a.setAttribute('rel', 'noopener noreferrer');
        });
      }
    }
  } else if (cmd === 'removeFormat') {
    document.execCommand('removeFormat', false, null);
    document.execCommand('unlink', false, null);
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
      const wrapTag = findAncestorTag(sel.anchorNode, ['MARK', 'CODE']);
      if (wrapTag && wrapTag.parentNode) {
        const parent = wrapTag.parentNode;
        while (wrapTag.firstChild) parent.insertBefore(wrapTag.firstChild, wrapTag);
        parent.removeChild(wrapTag);
      }
      if (findAncestorTag(sel.anchorNode, ['BLOCKQUOTE', 'H1', 'H2', 'H3', 'H4'])) {
        document.execCommand('formatBlock', false, 'P');
      }
    }
  } else {
    document.execCommand(cmd, false, null);
  }

  captureEditorSelection();
  updateFormatToolbarState();
  syncEditableEmptyState(els.editContent);
  scheduleSave();
}

if (els.formatToolbar) {
  els.formatToolbar.querySelectorAll('.fmt-btn').forEach(btn => {
    btn.addEventListener('mousedown', e => {
      e.preventDefault();
      execFormatCommand(btn.dataset.cmd);
    });
  });
}

document.addEventListener('selectionchange', () => {
  captureEditorSelection();
  updateFormatToolbarState();
});

function insertTextIntoEditor(text) {
  if (els.editContent.getAttribute('contenteditable') !== 'true') return;
  if (!restoreEditorSelection()) {
    placeCaretAtEnd(els.editContent);
  }
  let ok = false;
  try {
    ok = document.execCommand('insertText', false, text);
  } catch (e) {}
  if (!ok) {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
      const range = sel.getRangeAt(0);
      range.deleteContents();
      const tn = document.createTextNode(text);
      range.insertNode(tn);
      range.setStartAfter(tn);
      range.collapse(true);
      sel.removeAllRanges();
      sel.addRange(range);
    } else {
      els.editContent.appendChild(document.createTextNode(text));
    }
  }
  captureEditorSelection();
  syncEditableEmptyState(els.editContent);
  scheduleSave();
}

function normalizeShortcutKey(sc) {
  return String(sc || '').trim().toLowerCase();
}

function findDuplicateShortcutSnippet(shortcut, excludeId) {
  const key = normalizeShortcutKey(shortcut);
  if (!key) return null;
  return state.snippets.find(s => s.id !== excludeId && normalizeShortcutKey(s.shortcut) === key) || null;
}

function generateUniqueShortcut(baseShortcut, excludeId = null) {
  const raw = String(baseShortcut || '').trim();
  if (!raw) return '';
  if (!findDuplicateShortcutSnippet(raw, excludeId)) return raw;
  const base = raw.replace(/\d+$/, '') || raw;
  let n = 2;
  while (findDuplicateShortcutSnippet(`${base}${n}`, excludeId)) n++;
  return `${base}${n}`;
}

function setShortcutValidationError(message) {
  const errEl = document.getElementById('shortcutError');
  if (!els.editShortcut || !errEl) return;
  if (message) {
    els.editShortcut.classList.add('is-invalid');
    els.editShortcut.setAttribute('aria-invalid', 'true');
    errEl.textContent = message;
    errEl.classList.add('show');
  } else {
    els.editShortcut.classList.remove('is-invalid');
    els.editShortcut.removeAttribute('aria-invalid');
    errEl.textContent = '';
    errEl.classList.remove('show');
  }
}

function scheduleSave() {
  const snippet = state.snippets.find(s => s.id === activeSnippetId);
  if (!snippet) return;

  els.saveStatus.textContent = t('saving');
  clearTimeout(saveTimer);

  snippet.title = els.editTitle.value;
  const candidateShortcut = els.editShortcut.value.trim();
  const conflict = findDuplicateShortcutSnippet(candidateShortcut, snippet.id);
  if (conflict) {
    const msg = t('duplicateShortcutError')
      .replace('{shortcut}', candidateShortcut)
      .replace('{title}', conflict.title || t('untitled'));
    setShortcutValidationError(msg);
  } else {
    setShortcutValidationError(null);
    snippet.shortcut = candidateShortcut;
  }
  snippet.folder_id = activeEditFolderValue || null;
  const cleanHtml = sanitizeRichHtml(els.editContent.innerHTML);
  snippet.content_html = hasRichFormatting(cleanHtml) ? cleanHtml : '';
  snippet.content = htmlToPlainText(cleanHtml);
  syncEditableEmptyState(els.editContent);
  snippet.updated_at = new Date().toISOString();

  saveTimer = setTimeout(async () => {
    await persistData();
    els.saveStatus.textContent = t('saved');
    renderFilters();
    renderSnippetList();
  }, 300);
}

['input', 'change'].forEach(evt => {
  els.editTitle.addEventListener(evt, scheduleSave);
  els.editShortcut.addEventListener(evt, scheduleSave);
});

els.editShortcut.addEventListener('blur', () => {
  const snippet = state.snippets.find(s => s.id === activeSnippetId);
  if (!snippet) return;
  const candidateShortcut = els.editShortcut.value.trim();
  const conflict = findDuplicateShortcutSnippet(candidateShortcut, snippet.id);
  if (conflict) {
    els.editShortcut.value = snippet.shortcut || '';
    setShortcutValidationError(null);
    showToast(
      t('duplicateShortcutReverted')
        .replace('{shortcut}', candidateShortcut)
        .replace('{title}', conflict.title || t('untitled')),
      'error'
    );
  }
});

els.editContent.addEventListener('compositionstart', () => { isEditorComposing = true; });
els.editContent.addEventListener('compositionend', () => {
  isEditorComposing = false;
  scheduleSave();
  checkEditorAutocomplete();
});
els.editContent.addEventListener('input', () => {
  scheduleSave();
  if (!isEditorComposing) checkEditorAutocomplete();
});
els.editContent.addEventListener('paste', e => {
  e.preventDefault();
  const html = e.clipboardData ? e.clipboardData.getData('text/html') : '';
  const text = e.clipboardData ? e.clipboardData.getData('text/plain') : '';
  if (html && hasRichFormatting(html)) {
    const clean = sanitizeRichHtml(html);
    document.execCommand('insertHTML', false, clean);
  } else {
    document.execCommand('insertText', false, text);
  }
  syncEditableEmptyState(els.editContent);
  scheduleSave();
});

// (editFolder change is handled directly by custom jk-dropdown menu items)

document.getElementById('newSnippetBtn').onclick = async () => {
  const newSnippet = {
    id: uuid(),
    folder_id: (activeFilter !== 'all' && activeFilter !== 'favorites') ? activeFilter : (state.folders[0]?.id || null),
    title: t('newSnippetDefaultTitle'),
    shortcut: generateUniqueShortcut('/new'),
    content: '',
    content_html: '',
    is_favorite: activeFilter === 'favorites',
    usage_count: 0,
    updated_at: new Date().toISOString()
  };
  state.snippets.unshift(newSnippet);
  activeSnippetId = newSnippet.id;
  await persistData();
  renderAll();
  els.editTitle.focus();
  els.editTitle.select();
};

els.favBtn.onclick = async () => {
  const snippet = state.snippets.find(s => s.id === activeSnippetId);
  if (!snippet) return;
  snippet.is_favorite = !snippet.is_favorite;
  await persistData();
  renderAll();
};

async function duplicateSnippetById(id) {
  const idx = state.snippets.findIndex(s => s.id === id);
  if (idx === -1) return;
  const orig = state.snippets[idx];

  const nextShortcut = orig.shortcut ? generateUniqueShortcut(orig.shortcut) : '';

  const copy = {
    ...cloneData(orig),
    id: uuid(),
    title: `${orig.title || t('untitled')} (${t('copySuffix')})`,
    shortcut: nextShortcut,
    is_favorite: false,
    usage_count: 0,
    updated_at: new Date().toISOString()
  };

  state.snippets.splice(idx + 1, 0, copy);
  activeSnippetId = copy.id;
  await persistData();
  renderAll();
}

let jkToastTimer = null;
function showToast(message, type = 'info') {
  const toast = document.getElementById('jkToast');
  const iconEl = document.getElementById('jkToastIcon');
  const msgEl = document.getElementById('jkToastMsg');
  if (!toast || !msgEl) return;

  msgEl.textContent = message;
  toast.classList.remove('is-success', 'is-error');
  if (type === 'success') {
    toast.classList.add('is-success');
    if (iconEl) iconEl.innerHTML = ICONS.check;
  } else if (type === 'error') {
    toast.classList.add('is-error');
    if (iconEl) iconEl.innerHTML = '<svg class="ui-icon ui-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="7" x2="12" y2="13"/><circle cx="12" cy="17" r="1" fill="currentColor" stroke="none"/></svg>';
  } else {
    if (iconEl) iconEl.innerHTML = ICONS.bolt;
  }

  toast.classList.add('open');
  toast.setAttribute('aria-hidden', 'false');
  clearTimeout(jkToastTimer);
  jkToastTimer = setTimeout(() => {
    toast.classList.remove('open');
    toast.setAttribute('aria-hidden', 'true');
  }, 3600);
  toast.onclick = () => {
    clearTimeout(jkToastTimer);
    toast.classList.remove('open');
    toast.setAttribute('aria-hidden', 'true');
  };
}

let pendingConfirmResolve = null;
function closeConfirmModal(result) {
  const modal = document.getElementById('confirmModal');
  if (modal) {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }
  if (pendingConfirmResolve) {
    const fn = pendingConfirmResolve;
    pendingConfirmResolve = null;
    fn(result);
  }
}

function showConfirmModal({ title, messageHtml, confirmText }) {
  const modal = document.getElementById('confirmModal');
  const titleEl = document.getElementById('confirmModalTitle');
  const msgEl = document.getElementById('confirmModalMessage');
  const cancelBtn = document.getElementById('confirmModalCancel');
  const okBtn = document.getElementById('confirmModalOk');
  if (!modal || !titleEl || !msgEl) return Promise.resolve(false);

  titleEl.textContent = title || t('confirmDeleteTitle');
  msgEl.innerHTML = messageHtml || escapeHtml(t('confirmDelete'));
  okBtn.textContent = confirmText || t('deleteBtn');
  cancelBtn.textContent = t('cancelBtn');

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  setTimeout(() => okBtn.focus(), 20);

  return new Promise(resolve => {
    pendingConfirmResolve = resolve;
    cancelBtn.onclick = () => closeConfirmModal(false);
    okBtn.onclick = () => closeConfirmModal(true);
    modal.onclick = e => {
      if (e.target === modal) closeConfirmModal(false);
    };
    modal.onkeydown = e => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeConfirmModal(false);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        closeConfirmModal(true);
      }
    };
  });
}

let pendingPromptResolve = null;
function closePromptModal(result) {
  const modal = document.getElementById('promptModal');
  if (modal) {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }
  if (pendingPromptResolve) {
    const fn = pendingPromptResolve;
    pendingPromptResolve = null;
    fn(result);
  }
}

function showPromptModal({ title, label, placeholder, defaultValue, confirmText }) {
  const modal = document.getElementById('promptModal');
  const titleEl = document.getElementById('promptModalTitle');
  const labelEl = document.getElementById('promptModalLabel');
  const inputEl = document.getElementById('promptModalInput');
  const cancelBtn = document.getElementById('promptModalCancel');
  const okBtn = document.getElementById('promptModalOk');
  if (!modal || !inputEl) return Promise.resolve(null);

  titleEl.textContent = title || '';
  labelEl.textContent = label || '';
  inputEl.placeholder = placeholder || '';
  inputEl.value = defaultValue || '';
  okBtn.textContent = confirmText || t('insertBtn');
  cancelBtn.textContent = t('cancelBtn');

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  setTimeout(() => {
    inputEl.focus();
    inputEl.select();
  }, 20);

  return new Promise(resolve => {
    pendingPromptResolve = resolve;
    cancelBtn.onclick = () => closePromptModal(null);
    okBtn.onclick = () => closePromptModal(inputEl.value);
    modal.onclick = e => {
      if (e.target === modal) closePromptModal(null);
    };
    modal.onkeydown = e => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closePromptModal(null);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        closePromptModal(inputEl.value);
      }
    };
  });
}

async function deleteSnippetById(id) {
  if (!id) return;
  const target = state.snippets.find(s => s.id === id);
  if (!target) return;
  const chipHtml = `
    <div>${escapeHtml(t('confirmDelete'))}</div>
    <div class="confirm-snippet-chip">
      <span>${escapeHtml(target.title || t('untitled'))}</span>
      ${target.shortcut ? `<code>${escapeHtml(target.shortcut)}</code>` : ''}
    </div>
  `;
  const ok = await showConfirmModal({
    title: t('confirmDeleteTitle'),
    messageHtml: chipHtml,
    confirmText: t('deleteBtn')
  });
  if (!ok) return;
  state.snippets = state.snippets.filter(s => s.id !== id);
  if (activeSnippetId === id || !state.snippets.some(s => s.id === activeSnippetId)) {
    activeSnippetId = state.snippets[0]?.id || null;
  }
  await persistData();
  renderAll();
}

els.deleteBtn.onclick = async () => {
  await deleteSnippetById(activeSnippetId);
};

let pendingNewGroupResolve = null;
let selectedNewGroupColor = 'yellow';

function getUsedGroupColorsMap() {
  const map = new Map();
  (state.folders || []).forEach(f => {
    const cid = f.color || (f.id === 'f_general' ? 'blue' : '');
    if (!cid) return;
    if (!map.has(cid)) map.set(cid, []);
    map.get(cid).push(f.name || t('untitled'));
  });
  return map;
}

function suggestUnusedGroupColor(usedMap) {
  for (const c of GROUP_COLORS) {
    if (!usedMap.has(c.id)) return c.id;
  }
  // If all colors are taken, pick the one used by the fewest groups
  let best = GROUP_COLORS[0].id;
  let minCount = Infinity;
  for (const c of GROUP_COLORS) {
    const cnt = (usedMap.get(c.id) || []).length;
    if (cnt < minCount) {
      minCount = cnt;
      best = c.id;
    }
  }
  return best;
}

function updateNewGroupModalUI(usedMap) {
  const nameInput = document.getElementById('newGroupNameInput');
  const previewPill = document.getElementById('newGroupPreviewPill');
  const colorNote = document.getElementById('groupColorNote');
  const grid = document.getElementById('groupColorGrid');

  if (previewPill) {
    const typed = nameInput ? nameInput.value.trim() : '';
    previewPill.textContent = typed || t('newGroupPreviewDefault');
    previewPill.setAttribute('data-group-color', selectedNewGroupColor);
  }

  if (grid) {
    grid.querySelectorAll('.group-color-btn').forEach(btn => {
      const isActive = btn.dataset.groupColorOpt === selectedNewGroupColor;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-checked', String(isActive));
    });
  }

  if (colorNote) {
    const usedBy = usedMap.get(selectedNewGroupColor);
    if (usedBy && usedBy.length > 0) {
      const groupNames = usedBy.map(n => `"${n}"`).join(', ');
      colorNote.textContent = t('groupColorUsedByNote').replace('{groups}', groupNames);
      colorNote.classList.add('is-duplicate');
    } else {
      colorNote.textContent = t('groupColorSuggestedNote');
      colorNote.classList.remove('is-duplicate');
    }
  }
}

function closeNewGroupModal(result) {
  const modal = document.getElementById('newGroupModal');
  if (modal) {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }
  if (pendingNewGroupResolve) {
    const fn = pendingNewGroupResolve;
    pendingNewGroupResolve = null;
    fn(result);
  }
}

function createNewGroupFlow() {
  const modal = document.getElementById('newGroupModal');
  const nameInput = document.getElementById('newGroupNameInput');
  const nameError = document.getElementById('newGroupNameError');
  const grid = document.getElementById('groupColorGrid');
  const cancelBtn = document.getElementById('newGroupCancelBtn');
  const confirmBtn = document.getElementById('newGroupConfirmBtn');

  if (!modal || !nameInput || !grid) return Promise.resolve(null);

  const usedMap = getUsedGroupColorsMap();
  selectedNewGroupColor = suggestUnusedGroupColor(usedMap);

  nameInput.value = '';
  if (nameError) {
    nameError.textContent = '';
    nameError.classList.remove('show');
  }

  grid.innerHTML = GROUP_COLORS.map(c => {
    const label = currentLang === 'vi' ? c.labelVi : c.labelEn;
    const usedBy = usedMap.get(c.id);
    const usedTitle = usedBy && usedBy.length
      ? ` title="${escapeHtml(t('groupColorUsedTitle').replace('{groups}', usedBy.join(', ')))}"`
      : '';
    const usedDot = usedBy && usedBy.length
      ? '<span class="group-color-used-tag" aria-hidden="true"></span>'
      : '';
    return `
      <button type="button" class="group-color-btn" role="radio" aria-checked="false" data-group-color-opt="${c.id}"${usedTitle}>
        <span class="group-color-left">
          <span class="accent-dot" style="background: ${c.hex};"></span>
          <span class="group-color-label">${escapeHtml(label)}</span>
        </span>
        ${usedDot}
      </button>
    `;
  }).join('');

  grid.querySelectorAll('.group-color-btn').forEach(btn => {
    btn.onclick = () => {
      selectedNewGroupColor = btn.dataset.groupColorOpt;
      updateNewGroupModalUI(usedMap);
    };
  });

  nameInput.oninput = () => {
    if (nameError && nameInput.value.trim()) {
      nameError.classList.remove('show');
    }
    updateNewGroupModalUI(usedMap);
  };

  updateNewGroupModalUI(usedMap);
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  setTimeout(() => nameInput.focus(), 20);

  return new Promise(resolve => {
    pendingNewGroupResolve = resolve;

    const handleConfirm = async () => {
      const trimmed = nameInput.value.trim();
      if (!trimmed) {
        if (nameError) {
          nameError.textContent = t('newGroupNameRequired');
          nameError.classList.add('show');
        }
        nameInput.focus();
        return;
      }
      const folder = { id: uuid(), name: trimmed, color: selectedNewGroupColor };
      state.folders.push(folder);
      await persistData();
      closeNewGroupModal(folder);
    };

    cancelBtn.onclick = () => closeNewGroupModal(null);
    confirmBtn.onclick = handleConfirm;
    modal.onclick = e => {
      if (e.target === modal) closeNewGroupModal(null);
    };
    modal.onkeydown = e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleConfirm();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        closeNewGroupModal(null);
      }
    };
  });
}

document.querySelectorAll('.var-chip').forEach(btn => {
  btn.addEventListener('mousedown', e => e.preventDefault());
  btn.onclick = () => {
    const snippet = state.snippets.find(s => s.id === activeSnippetId);
    if (!snippet) return;
    const token = btn.dataset.var === '{{input:Variable}}' && currentLang === 'vi' ? '{{input:Tên biến}}' : btn.dataset.var;
    insertTextIntoEditor(token);
  };
});

// ==========================================
// 7B. AUTOCOMPLETE ({ FOR VARIABLES, / FOR NESTED SNIPPETS)
// ==========================================
function getDynamicVariables() {
  const inputToken = currentLang === 'vi' ? '{{input:Tên biến}}' : '{{input:Variable}}';
  return [
    { key: 'clipboard', title: 'Clipboard', desc: t('varDescClipboard'), token: '{{clipboard}}' },
    { key: 'date', title: 'Date', desc: t('varDescDate'), token: '{{date}}' },
    { key: 'time', title: 'Time', desc: t('varDescTime'), token: '{{time}}' },
    { key: 'input', title: 'Input', desc: t('varDescInput'), token: inputToken }
  ];
}

let acState = {
  open: false,
  mode: null, // 'var' | 'snippet'
  node: null,
  startOffset: 0,
  endOffset: 0,
  items: [],
  selectedIndex: 0
};

function positionAcPopup() {
  const sel = window.getSelection();
  let top = 160;
  let left = 460;
  if (sel && sel.rangeCount > 0) {
    const rect = sel.getRangeAt(0).getBoundingClientRect();
    if (rect && (rect.top !== 0 || rect.left !== 0)) {
      top = rect.bottom + 6;
      left = rect.left;
    } else {
      const edRect = els.editContent.getBoundingClientRect();
      top = edRect.top + 42;
      left = edRect.left + 20;
    }
  }
  const popupW = 320;
  const popupH = 240;
  left = Math.max(12, Math.min(left, window.innerWidth - popupW - 14));
  if (top + popupH > window.innerHeight - 12) {
    top = Math.max(12, top - popupH - 28);
  }
  els.acPopup.style.left = left + 'px';
  els.acPopup.style.top = top + 'px';
}

function closeAcPopup() {
  acState.open = false;
  els.acPopup.classList.remove('open');
}

function renderAcPopup() {
  const headerText = acState.mode === 'var' ? t('acVarHeader') : t('acSnippetHeader');
  let htmlStr = `<div class="ac-header"><span>${escapeHtml(headerText)}</span><span>↵ / Tab</span></div>`;

  if (acState.items.length === 0) {
    htmlStr += `<div class="ac-empty">${escapeHtml(t('acNoSnippet'))}</div>`;
  } else {
    acState.items.forEach((item, idx) => {
      const sel = idx === acState.selectedIndex ? ' selected' : '';
      const tokenCls = acState.mode === 'var' ? 'is-var' : 'is-snippet';
      htmlStr += `
        <div class="ac-item${sel}" data-ac-idx="${idx}">
          <div class="ac-item-left">
            <div class="ac-item-title">${escapeHtml(item.title)}</div>
            <div class="ac-item-desc">${escapeHtml(item.desc)}</div>
          </div>
          <span class="ac-token ${tokenCls}">${escapeHtml(item.token)}</span>
        </div>
      `;
    });
  }

  els.acPopup.innerHTML = htmlStr;
  els.acPopup.classList.add('open');
  positionAcPopup();

  els.acPopup.querySelectorAll('.ac-item').forEach(el => {
    el.onmousedown = e => {
      e.preventDefault();
      applyAcSelection(Number(el.dataset.acIdx));
    };
  });
}

function applyAcSelection(index) {
  const item = acState.items[index];
  if (!item || !acState.node || !els.editContent.contains(acState.node)) return;

  const node = acState.node;
  const sel = window.getSelection();
  const range = document.createRange();
  range.setStart(node, acState.startOffset);
  range.setEnd(node, acState.endOffset);
  sel.removeAllRanges();
  sel.addRange(range);

  let ok = false;
  try {
    ok = document.execCommand('insertText', false, item.token);
  } catch (e) {}
  if (!ok) {
    const val = node.nodeValue || '';
    node.nodeValue = val.slice(0, acState.startOffset) + item.token + val.slice(acState.endOffset);
    const nextRange = document.createRange();
    nextRange.setStart(node, acState.startOffset + item.token.length);
    nextRange.collapse(true);
    sel.removeAllRanges();
    sel.addRange(nextRange);
  }

  els.editContent.focus();
  captureEditorSelection();
  closeAcPopup();
  scheduleSave();
}

function checkEditorAutocomplete() {
  if (els.editContent.getAttribute('contenteditable') !== 'true') return closeAcPopup();
  const sel = window.getSelection();
  if (!sel || sel.rangeCount === 0 || !sel.isCollapsed) return closeAcPopup();

  const range = sel.getRangeAt(0);
  const node = range.startContainer;
  if (!node || node.nodeType !== Node.TEXT_NODE || !els.editContent.contains(node)) {
    return closeAcPopup();
  }

  const cursor = range.startOffset;
  const textBefore = (node.nodeValue || '').slice(0, cursor);

  // 1. Trigger `{` for Dynamic Variables
  const varMatch = textBefore.match(/(?:^|[\s\u00A0\n])(\{\{?[a-zA-Z0-9_:]*)$/);
  if (varMatch) {
    const rawTrigger = varMatch[1];
    const query = rawTrigger.replace(/^\{+/, '').toLowerCase();
    const vars = getDynamicVariables().filter(v =>
      v.key.includes(query) || v.title.toLowerCase().includes(query) || v.token.toLowerCase().includes(query)
    );
    if (vars.length > 0) {
      acState = {
        open: true,
        mode: 'var',
        node,
        startOffset: cursor - rawTrigger.length,
        endOffset: cursor,
        items: vars,
        selectedIndex: 0
      };
      renderAcPopup();
      return;
    }
  }

  // 2. Trigger `/` for Nested Saved Snippets
  const snipMatch = textBefore.match(/(?:^|[\s\u00A0\n])(\/[^\s{}]*)$/);
  if (snipMatch) {
    const rawTrigger = snipMatch[1];
    const query = rawTrigger.slice(1).toLowerCase();
    const candidates = state.snippets
      .filter(s => s.id !== activeSnippetId && s.shortcut)
      .filter(s =>
        s.shortcut.toLowerCase().includes(query) ||
        (s.title || '').toLowerCase().includes(query)
      )
      .map(s => ({
        title: s.title || t('untitled'),
        desc: s.shortcut,
        token: `{{${s.shortcut}}}`
      }));

    acState = {
      open: true,
      mode: 'snippet',
      node,
      startOffset: cursor - rawTrigger.length,
      endOffset: cursor,
      items: candidates,
      selectedIndex: 0
    };
    renderAcPopup();
    return;
  }

  closeAcPopup();
}

els.editContent.addEventListener('click', () => {
  captureEditorSelection();
  updateFormatToolbarState();
  checkEditorAutocomplete();
});
els.editContent.addEventListener('keyup', () => {
  captureEditorSelection();
  updateFormatToolbarState();
});
els.editContent.addEventListener('blur', () => setTimeout(closeAcPopup, 150));

els.editContent.addEventListener('keydown', e => {
  if (acState.open) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (acState.items.length > 0) {
        acState.selectedIndex = (acState.selectedIndex + 1) % acState.items.length;
        renderAcPopup();
      }
      return;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (acState.items.length > 0) {
        acState.selectedIndex = (acState.selectedIndex - 1 + acState.items.length) % acState.items.length;
        renderAcPopup();
      }
      return;
    } else if (e.key === 'Enter' || e.key === 'Tab') {
      if (acState.items.length > 0) {
        e.preventDefault();
        applyAcSelection(acState.selectedIndex);
        return;
      }
    } else if (e.key === 'Escape') {
      e.preventDefault();
      closeAcPopup();
      return;
    }
  }

  // Rich text keyboard shortcuts inside editor
  if (e.ctrlKey || e.metaKey) {
    const k = e.key.toLowerCase();
    if (k === 'b') {
      e.preventDefault();
      execFormatCommand('bold');
    } else if (k === 'i') {
      e.preventDefault();
      execFormatCommand('italic');
    } else if (k === 'u') {
      e.preventDefault();
      execFormatCommand('underline');
    }
  } else if (e.key === 'Tab') {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && findAncestorTag(sel.anchorNode, ['LI'])) {
      e.preventDefault();
      document.execCommand(e.shiftKey ? 'outdent' : 'indent', false, null);
      scheduleSave();
    }
  }
});

// ==========================================
// 8. DYNAMIC VARIABLE ENGINE & RICH LIVE EXPANDER (WITH NESTED SNIPPETS)
// ==========================================
function expandNestedSnippetsText(rawText, visited = new Set(), depth = 0) {
  if (depth >= 5) return rawText;
  return rawText.replace(/\{\{([^}]+)\}\}/g, (full, inner) => {
    const token = inner.trim();
    if (token === 'clipboard' || token === 'date' || token === 'time' || token.startsWith('input:')) {
      return full;
    }
    const nested = state.snippets.find(s => s.shortcut === token);
    if (!nested || visited.has(nested.id)) return full;
    const nextVisited = new Set(visited);
    nextVisited.add(nested.id);
    return expandNestedSnippetsText(nested.content || '', nextVisited, depth + 1);
  });
}

function expandNestedSnippetsHtml(rawHtml, visited = new Set(), depth = 0) {
  if (depth >= 5) return rawHtml;
  return rawHtml.replace(/\{\{([^}]+)\}\}/g, (full, inner) => {
    const token = inner.trim();
    if (token === 'clipboard' || token === 'date' || token === 'time' || token.startsWith('input:')) {
      return full;
    }
    const nested = state.snippets.find(s => s.shortcut === token);
    if (!nested || visited.has(nested.id)) return full;
    const nextVisited = new Set(visited);
    nextVisited.add(nested.id);
    const nestedHtml = nested.content_html ? sanitizeRichHtml(nested.content_html) : plainTextToHtml(nested.content || '');
    return expandNestedSnippetsHtml(nestedHtml, nextVisited, depth + 1);
  });
}

async function resolveSnippetRich(snippet) {
  const initialVisited = new Set();
  if (snippet.id) initialVisited.add(snippet.id);

  let plain = expandNestedSnippetsText(snippet.content || '', new Set(initialVisited), 0);
  const rawHtml = snippet.content_html ? sanitizeRichHtml(snippet.content_html) : plainTextToHtml(snippet.content || '');
  let html = expandNestedSnippetsHtml(rawHtml, new Set(initialVisited), 0);
  const isRich = hasRichFormatting(html);

  const now = new Date();
  const dateStr = formatDateWithSetting(now);
  const timeStr = formatTimeWithSetting(now);

  plain = plain.replace(/\{\{date\}\}/g, dateStr).replace(/\{\{time\}\}/g, timeStr);
  html = html.replace(/\{\{date\}\}/g, escapeHtml(dateStr)).replace(/\{\{time\}\}/g, escapeHtml(timeStr));

  if (plain.includes('{{clipboard}}') || html.includes('{{clipboard}}')) {
    let clip = varSettings.clipboard_fallback || '[Clipboard]';
    try {
      if (navigator.clipboard && navigator.clipboard.readText) {
        const read = await navigator.clipboard.readText();
        if (read) {
          clip = varSettings.trim_clipboard ? read.trim() : read;
        }
      }
    } catch (e) {}
    plain = plain.replace(/\{\{clipboard\}\}/g, clip);
    html = html.replace(/\{\{clipboard\}\}/g, plainTextToHtml(clip));
  }

  const inputRegex = /\{\{input:([^}]+)\}\}/g;
  const matches = [...plain.matchAll(inputRegex)];
  if (matches.length > 0) {
    const labels = [...new Set(matches.map(m => m[1].trim()))];
    const values = await promptDynamicInputs(labels);
    if (values === null) return null;
    labels.forEach(label => {
      const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const re = new RegExp(`\\{\\{input:\\s*${escaped}\\s*\\}\\}`, 'g');
      const val = values[label] || '';
      plain = plain.replace(re, val);
      html = html.replace(re, plainTextToHtml(val));
    });
  }

  return { plain, html: sanitizeRichHtml(html), isRich };
}

function promptDynamicInputs(labels) {
  return new Promise(resolve => {
    pendingModalResolve = resolve;
    els.varModalFields.innerHTML = '';

    labels.forEach(label => {
      const group = document.createElement('div');
      group.className = 'form-group';
      group.innerHTML = `
        <label class="form-label">${escapeHtml(label)}</label>
        <input type="text" class="form-input" data-var-label="${escapeHtml(label)}" placeholder="${escapeHtml(t('enterLabelPrefix'))} ${escapeHtml(label)}..." />
      `;
      els.varModalFields.appendChild(group);
    });

    els.varModal.classList.add('open');
    if (varSettings.auto_focus_input) {
      const firstInput = els.varModalFields.querySelector('input');
      if (firstInput) firstInput.focus();
    }
  });
}

function closeVarModal(result) {
  els.varModal.classList.remove('open');
  if (pendingModalResolve) {
    const fn = pendingModalResolve;
    pendingModalResolve = null;
    fn(result);
  }
}

els.varModalCancel.onclick = () => closeVarModal(null);
els.varModalConfirm.onclick = () => {
  const values = {};
  els.varModalFields.querySelectorAll('input').forEach(inp => {
    values[inp.dataset.varLabel] = inp.value;
  });
  closeVarModal(values);
};

els.varModal.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    e.preventDefault();
    els.varModalConfirm.click();
  } else if (e.key === 'Escape') {
    closeVarModal(null);
  }
});

syncEditableEmptyState(els.sandboxInput);

let isSandboxExpanding = false;
let isSandboxComposing = false;

async function tryExpandSandbox(spaceKeyEvent) {
  if (!isExpanderEnabled || isSandboxExpanding) return;

  const caret = getCaretTextNodeAndOffset(els.sandboxInput);
  if (!caret) return;

  const { node, offset } = caret;
  const rawBefore = (node.nodeValue || '').slice(0, offset);
  const cleanedBefore = rawBefore.replace(/[\u200B\u200C\u200D\uFEFF]/g, '');
  const match = cleanedBefore.match(/(?:^|\s|\u00A0)(\S+)$/);
  if (!match) return;

  const typedToken = match[1];
  const found = state.snippets.find(s => s.shortcut && s.shortcut === typedToken);
  if (!found) return;

  if (spaceKeyEvent) spaceKeyEvent.preventDefault();
  isSandboxExpanding = true;
  try {
    let rawStart = offset;
    let remaining = typedToken.length;
    while (rawStart > 0 && remaining > 0) {
      rawStart--;
      if (!/[\u200B\u200C\u200D\uFEFF]/.test(rawBefore[rawStart])) {
        remaining--;
      }
    }
    const startOffset = rawStart;
    const resolved = await resolveSnippetRich(found);
    if (resolved === null) return;

    els.sandboxInput.focus();
    const sel = window.getSelection();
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
        replaceRange.insertNode(tpl.content);
      } else {
        replaceRange.insertNode(document.createTextNode(resolved.plain));
      }
      placeCaretAtEnd(els.sandboxInput);
    }
    syncEditableEmptyState(els.sandboxInput);
  } finally {
    isSandboxExpanding = false;
  }
}

els.sandboxInput.addEventListener('compositionstart', () => { isSandboxComposing = true; });
els.sandboxInput.addEventListener('compositionend', () => {
  isSandboxComposing = false;
  syncEditableEmptyState(els.sandboxInput);
  if (currentExpandTrigger === 'instant') {
    tryExpandSandbox(null);
  }
});

els.sandboxInput.addEventListener('input', e => {
  syncEditableEmptyState(els.sandboxInput);
  if (currentExpandTrigger !== 'instant') return;
  if (isSandboxComposing || e.isComposing || isSandboxExpanding) return;
  if (e.inputType && e.inputType.startsWith('delete')) return;
  tryExpandSandbox(null);
});

els.sandboxInput.addEventListener('keydown', async e => {
  if (!isExpanderEnabled) return;
  if (currentExpandTrigger !== 'space') return;
  if (e.key !== ' ' || e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return;
  await tryExpandSandbox(e);
});

document.getElementById('clearSandboxBtn').onclick = () => {
  els.sandboxInput.innerHTML = '';
  syncEditableEmptyState(els.sandboxInput);
  els.sandboxInput.focus();
};

// ==========================================
// 9. FILTER CONTROLS, SHORTCUTS, IMPORT/EXPORT & BOOTSTRAP
// ==========================================
els.filterAllBtn.onclick = () => {
  activeFilter = 'all';
  renderAll();
};

els.filterFavBtn.onclick = () => {
  activeFilter = 'favorites';
  renderAll();
};

// (folderFilterSelect change is handled directly by custom jk-dropdown menu items)

document.getElementById('openGuideFromSummaryBtn').onclick = () => openHelpModal(true);

els.searchInput.addEventListener('input', e => {
  searchQuery = e.target.value;
  const summaryCard = document.getElementById('appSummaryCard');
  if (summaryCard) {
    const q = searchQuery.trim().toLowerCase();
    const kw = (summaryCard.dataset.keywords || '').toLowerCase();
    const txt = (summaryCard.textContent || '').toLowerCase();
    const isMatch = !q || kw.includes(q) || txt.includes(q);
    summaryCard.style.borderColor = (q && isMatch) ? 'var(--accent-indigo)' : 'var(--border-ink)';
  }
  renderSnippetList();
  renderEditor();
});

document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    els.searchInput.focus();
    els.searchInput.select();
  }
});

document.getElementById('toggleSidebarBtn').onclick = () => {
  els.app.classList.toggle('sidebar-collapsed');
};

document.getElementById('exportBtn').onclick = async () => {
  syncSettingsToState();
  const exportPayload = {
    settings: buildCurrentSettingsSnapshot(),
    folders: state.folders,
    snippets: state.snippets.map(s => ({
      ...s,
      is_favorite: Boolean(s.is_favorite)
    }))
  };
  const jsonText = JSON.stringify(exportPayload, null, 2);
  const suffix = currentUser ? currentUser.email.split('@')[0] : 'guest';
  const filename = `slashfastkey-${suffix}.json`;

  if (window.SFKStorage && window.SFKStorage.isDesktop && typeof window.SFKStorage.exportJsonFile === 'function') {
    const res = await window.SFKStorage.exportJsonFile(filename, jsonText);
    if (res && res.handled) {
      if (res.ok) {
        showToast(currentLang === 'en' ? `Exported ${filename}` : `Đã xuất ${filename}`);
      }
      return;
    }
  }

  const blob = new Blob([jsonText], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
};

document.getElementById('bannerExportBtn').onclick = () => {
  document.getElementById('exportBtn').click();
};
document.getElementById('bannerLoginBtn').onclick = triggerQuickGoogleLogin;
els.authModal.addEventListener('click', e => {
  if (e.target === els.authModal) els.authModal.classList.remove('open');
});
document.getElementById('bannerDismissBtn').onclick = () => {
  isGuestBannerDismissed = true;
  els.guestBanner.classList.remove('show');
};

const importModal = document.getElementById('importModal');
const importFileNameEl = document.getElementById('importFileName');
const importFileStatsEl = document.getElementById('importFileStats');
const importFileSettingsInfoEl = document.getElementById('importFileSettingsInfo');
const importApplySettingsWrap = document.getElementById('importApplySettingsWrap');
const importApplySettingsCheck = document.getElementById('importApplySettingsCheck');
let pendingImportPayload = null;

function formatThemeLabel(mode) {
  if (mode === 'light') return t('themeLight');
  if (mode === 'dark') return t('themeDark');
  return t('themeAuto');
}

function formatAccentLabel(accent) {
  const map = {
    orange: 'accentOrange',
    green: 'accentGreen',
    yellow: 'accentYellow',
    blue: 'accentBlue',
    red: 'accentRed',
    black: 'accentBlack'
  };
  return t(map[accent] || 'accentYellow');
}

function openImportConfirmModal(fileName, parsed) {
  pendingImportPayload = parsed;
  const favCount = parsed.snippets.filter(s => Boolean(s && s.is_favorite)).length;
  importFileNameEl.textContent = fileName;
  importFileStatsEl.textContent = t('importStatsTemplate')
    .replace('{snippets}', parsed.snippets.length)
    .replace('{favs}', favCount)
    .replace('{folders}', parsed.folders.length)
    .replace('{current}', state.snippets.length);

  const hasSettings = Boolean(parsed.settings && typeof parsed.settings === 'object');
  if (hasSettings) {
    const langLabel = (parsed.settings.language || currentLang).toUpperCase();
    const themeLabel = formatThemeLabel(parsed.settings.theme_mode || currentThemeMode);
    const accentLabel = formatAccentLabel(parsed.settings.accent_color || currentAccentColor);
    const triggerLabel = (parsed.settings.expand_trigger || currentExpandTrigger) === 'instant'
      ? t('triggerInstant')
      : t('triggerSpace');
    importFileSettingsInfoEl.textContent = t('importSettingsInfoTemplate')
      .replace('{lang}', langLabel)
      .replace('{theme}', themeLabel)
      .replace('{accent}', accentLabel)
      .replace('{trigger}', triggerLabel);
    importApplySettingsWrap.classList.add('show');
    importApplySettingsCheck.checked = true;
  } else {
    importFileSettingsInfoEl.textContent = '';
    importApplySettingsWrap.classList.remove('show');
    importApplySettingsCheck.checked = false;
  }

  importModal.classList.add('open');
}

function closeImportConfirmModal() {
  pendingImportPayload = null;
  importModal.classList.remove('open');
}

document.getElementById('importModalCancel').onclick = closeImportConfirmModal;

// Replace All (Overwrites current account data + applies settings if checked)
document.getElementById('importReplaceBtn').onclick = async () => {
  if (!pendingImportPayload) return;
  const incoming = pendingImportPayload;
  const shouldApplySettings = Boolean(incoming.settings && importApplySettingsCheck.checked);
  closeImportConfirmModal();

  const seenImportShortcuts = new Set();
  const dedupedSnippets = Array.isArray(incoming.snippets)
    ? incoming.snippets.map(s => {
        let sc = String(s.shortcut || '').trim();
        if (sc) {
          let key = normalizeShortcutKey(sc);
          if (seenImportShortcuts.has(key)) {
            const base = sc.replace(/\d+$/, '') || sc;
            let n = 2;
            while (seenImportShortcuts.has(normalizeShortcutKey(`${base}${n}`))) n++;
            sc = `${base}${n}`;
            key = normalizeShortcutKey(sc);
          }
          seenImportShortcuts.add(key);
        }
        return {
          ...s,
          shortcut: sc,
          is_favorite: Boolean(s.is_favorite)
        };
      })
    : [];

  state = {
    settings: shouldApplySettings
      ? mergeIncomingSettings(incoming.settings)
      : buildCurrentSettingsSnapshot(),
    folders: Array.isArray(incoming.folders) ? incoming.folders : [],
    snippets: dedupedSnippets
  };
  activeFilter = 'all';
  activeSnippetId = state.snippets[0]?.id || null;

  if (shouldApplySettings) {
    applySettingsObject(state.settings);
  }
  await persistData();
  renderAll();
  showToast(t('importReplaceSuccess').replace('{count}', state.snippets.length), 'success');
};

// Merge Safely (Keeps existing data, adds non-duplicate groups & snippets with is_favorite preserved)
document.getElementById('importMergeBtn').onclick = async () => {
  if (!pendingImportPayload) return;
  const incoming = pendingImportPayload;
  const shouldApplySettings = Boolean(incoming.settings && importApplySettingsCheck.checked);
  closeImportConfirmModal();

  // 1. Merge folders by name (case-insensitive) and build oldId -> mappedId map
  const folderIdMap = new Map();
  (incoming.folders || []).forEach(incFolder => {
    if (!incFolder || !incFolder.name) return;
    const existing = state.folders.find(
      f => f.name.trim().toLowerCase() === incFolder.name.trim().toLowerCase()
    );
    if (existing) {
      if (!existing.color && incFolder.color) existing.color = incFolder.color;
      folderIdMap.set(incFolder.id, existing.id);
    } else {
      const newId = state.folders.some(f => f.id === incFolder.id) ? uuid() : (incFolder.id || uuid());
      state.folders.push({ id: newId, name: incFolder.name.trim(), color: incFolder.color || '' });
      folderIdMap.set(incFolder.id, newId);
    }
  });

  // 2. Merge snippets (preserve is_favorite accurately)
  const existingShortcuts = new Set(
    state.snippets.map(s => (s.shortcut || '').trim().toLowerCase()).filter(Boolean)
  );
  let addedCount = 0;
  let skippedCount = 0;

  (incoming.snippets || []).forEach(incSnip => {
    if (!incSnip) return;
    const sc = (incSnip.shortcut || '').trim().toLowerCase();
    const isDuplicateShortcut = sc && existingShortcuts.has(sc);
    const isDuplicateExact = !sc && state.snippets.some(
      s => s.title === incSnip.title && s.content === incSnip.content
    );

    if (isDuplicateShortcut || isDuplicateExact) {
      skippedCount += 1;
      return;
    }

    const mappedFolderId = incSnip.folder_id ? (folderIdMap.get(incSnip.folder_id) || null) : null;
    const newId = state.snippets.some(s => s.id === incSnip.id) ? uuid() : (incSnip.id || uuid());
    state.snippets.push({
      ...incSnip,
      id: newId,
      folder_id: mappedFolderId,
      is_favorite: Boolean(incSnip.is_favorite)
    });
    if (sc) existingShortcuts.add(sc);
    addedCount += 1;
  });

  if (!activeSnippetId && state.snippets[0]) {
    activeSnippetId = state.snippets[0].id;
  }

  if (shouldApplySettings) {
    const nextSettings = mergeIncomingSettings(incoming.settings);
    applySettingsObject(nextSettings);
    state.settings = nextSettings;
  } else {
    state.settings = buildCurrentSettingsSnapshot();
  }

  await persistData();
  renderAll();
  showToast(
    t('importMergeSuccess')
      .replace('{added}', addedCount)
      .replace('{skipped}', skippedCount),
    'success'
  );
};

importModal.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeImportConfirmModal();
});

function importJsonFile(file) {
  if (!file) return;
  if (!file.name.toLowerCase().endsWith('.json') && file.type !== 'application/json') {
    showToast(t('dropJsonOnly'), 'error');
    return;
  }
  const reader = new FileReader();
  reader.onload = ev => {
    try {
      const parsed = JSON.parse(ev.target.result);
      if (Array.isArray(parsed.snippets) && Array.isArray(parsed.folders)) {
        openImportConfirmModal(file.name, parsed);
      } else {
        showToast(t('importInvalid'), 'error');
      }
    } catch {
      showToast(t('importError'), 'error');
    }
  };
  reader.readAsText(file);
}

const importFile = document.getElementById('importFile');
document.getElementById('importBtn').onclick = () => importFile.click();
importFile.onchange = e => {
  importJsonFile(e.target.files[0]);
  importFile.value = '';
};

// Global Drag & Drop JSON Import (isolated from internal snippet reordering)
const dropOverlay = document.getElementById('dropOverlay');
let fileDragCounter = 0;

function isExternalFileDrag(e) {
  if (draggedSnippetId) return false;
  const dt = e.dataTransfer;
  return Boolean(dt && dt.types && Array.from(dt.types).includes('Files'));
}

window.addEventListener('dragenter', e => {
  if (!isExternalFileDrag(e)) return;
  e.preventDefault();
  fileDragCounter += 1;
  dropOverlay.classList.add('open');
});

window.addEventListener('dragover', e => {
  if (!isExternalFileDrag(e)) return;
  e.preventDefault();
  e.dataTransfer.dropEffect = 'copy';
});

window.addEventListener('dragleave', e => {
  if (!isExternalFileDrag(e)) return;
  fileDragCounter = Math.max(0, fileDragCounter - 1);
  if (fileDragCounter === 0) {
    dropOverlay.classList.remove('open');
  }
});

window.addEventListener('drop', e => {
  if (!isExternalFileDrag(e)) return;
  e.preventDefault();
  fileDragCounter = 0;
  dropOverlay.classList.remove('open');
  const file = e.dataTransfer.files && e.dataTransfer.files[0];
  if (file) importJsonFile(file);
});

// Settings Modal Logic
const settingsModal = document.getElementById('settingsModal');
const settingsBtn = document.getElementById('settingsBtn');
const dateFormatLabel = document.getElementById('dateFormatLabel');
const customDateWrap = document.getElementById('customDateWrap');
const customDatePatternInput = document.getElementById('customDatePatternInput');
const timeFormatLabel = document.getElementById('timeFormatLabel');
const customTimeWrap = document.getElementById('customTimeWrap');
const customTimePatternInput = document.getElementById('customTimePatternInput');
const clipboardFallbackInput = document.getElementById('clipboardFallbackInput');
const trimClipboardCheck = document.getElementById('trimClipboardCheck');
const autoFocusInputCheck = document.getElementById('autoFocusInputCheck');
const modalExpanderCheck = document.getElementById('modalExpanderCheck');
const varFormatPreview = document.getElementById('varFormatPreview');

function getDateFormatDisplayLabel(fmt) {
  switch (fmt) {
    case 'dd/mm/yyyy': return 'DD/MM/YYYY (12/12/2026)';
    case 'mm/dd/yyyy': return 'MM/DD/YYYY (12/12/2026)';
    case 'yyyy-mm-dd': return 'YYYY-MM-DD (2026-12-12)';
    case 'dd-mm-yyyy': return 'DD-MM-YYYY (12-12-2026)';
    case 'custom': return t('dateFmtCustom');
    default: return t('dateFmtLocale');
  }
}

function getTimeFormatDisplayLabel(fmt) {
  switch (fmt) {
    case '24h_sec': return t('timeFmt24hSec');
    case '12h': return t('timeFmt12h');
    case 'custom': return t('timeFmtCustom');
    default: return t('timeFmt24h');
  }
}

async function handleDateFormatChange(val) {
  varSettings.date_format = val;
  safeSetItem('slashkey_date_fmt', varSettings.date_format);
  syncSettingsToState();
  await persistData();
  renderSettingsModalUI();
  if (varSettings.date_format === 'custom') customDatePatternInput.focus();
}

async function handleTimeFormatChange(val) {
  varSettings.time_format = val;
  safeSetItem('slashkey_time_fmt', varSettings.time_format);
  syncSettingsToState();
  await persistData();
  renderSettingsModalUI();
  if (varSettings.time_format === 'custom') customTimePatternInput.focus();
}

function renderSettingsModalUI() {
  const modalLangLabelEl = document.getElementById('modalLangSelectLabel');
  if (modalLangLabelEl) {
    modalLangLabelEl.textContent = currentLang === 'en' ? 'English (EN)' : 'Tiếng Việt (VI)';
  }
  syncDropdownSelection('lang', currentLang);
  applyTheme();
  applyAccentColor();

  if (dateFormatLabel) dateFormatLabel.textContent = getDateFormatDisplayLabel(varSettings.date_format);
  syncDropdownSelection('dateFmt', varSettings.date_format);
  customDatePatternInput.value = varSettings.custom_date_format;
  customDateWrap.classList.toggle('show', varSettings.date_format === 'custom');

  if (timeFormatLabel) timeFormatLabel.textContent = getTimeFormatDisplayLabel(varSettings.time_format);
  syncDropdownSelection('timeFmt', varSettings.time_format);
  customTimePatternInput.value = varSettings.custom_time_format;
  customTimeWrap.classList.toggle('show', varSettings.time_format === 'custom');
  clipboardFallbackInput.value = varSettings.clipboard_fallback;
  trimClipboardCheck.checked = Boolean(varSettings.trim_clipboard);
  autoFocusInputCheck.checked = Boolean(varSettings.auto_focus_input);
  modalExpanderCheck.checked = Boolean(isExpanderEnabled);

  const sampleNow = new Date();
  const previewDate = formatDateWithSetting(sampleNow);
  const previewTime = formatTimeWithSetting(sampleNow);
  const previewClip = varSettings.clipboard_fallback || '[Clipboard]';
  varFormatPreview.textContent = `${t('sampleLabel')} {{date}} → ${previewDate} • {{time}} → ${previewTime} • {{clipboard}} → ${previewClip}`;
}

function openSettingsModal() {
  renderSettingsModalUI();
  settingsModal.classList.add('open');
  settingsBtn.classList.add('active');
}

function closeSettingsModal() {
  settingsModal.classList.remove('open');
  settingsBtn.classList.remove('active');
}

settingsBtn.onclick = openSettingsModal;
document.getElementById('settingsModalCloseTop').onclick = closeSettingsModal;
document.getElementById('settingsDoneBtn').onclick = closeSettingsModal;

settingsModal.addEventListener('click', e => {
  if (e.target === settingsModal) closeSettingsModal();
});

modalExpanderCheck.onchange = async () => {
  isExpanderEnabled = modalExpanderCheck.checked;
  safeSetItem('quicksnip_expander_enabled', String(isExpanderEnabled));
  renderExpanderToggle();
  syncSettingsToState();
  await persistData();
};

// (dateFormat & timeFormat changes are handled by custom jk-dropdown menu items)

customDatePatternInput.addEventListener('input', async () => {
  varSettings.custom_date_format = customDatePatternInput.value;
  safeSetItem('slashkey_custom_date_fmt', varSettings.custom_date_format);
  syncSettingsToState();
  await persistData();
  renderSettingsModalUI();
});

// (timeFormat change handled by handleTimeFormatChange)

customTimePatternInput.addEventListener('input', async () => {
  varSettings.custom_time_format = customTimePatternInput.value;
  safeSetItem('slashkey_custom_time_fmt', varSettings.custom_time_format);
  syncSettingsToState();
  await persistData();
  renderSettingsModalUI();
});

clipboardFallbackInput.addEventListener('input', async () => {
  varSettings.clipboard_fallback = clipboardFallbackInput.value;
  safeSetItem('slashkey_clip_fallback', varSettings.clipboard_fallback);
  syncSettingsToState();
  await persistData();
  renderSettingsModalUI();
});

trimClipboardCheck.onchange = async () => {
  varSettings.trim_clipboard = trimClipboardCheck.checked;
  safeSetItem('slashkey_trim_clip', String(varSettings.trim_clipboard));
  syncSettingsToState();
  await persistData();
};

autoFocusInputCheck.onchange = async () => {
  varSettings.auto_focus_input = autoFocusInputCheck.checked;
  safeSetItem('slashkey_autofocus_input', String(varSettings.auto_focus_input));
  syncSettingsToState();
  await persistData();
};

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && settingsModal.classList.contains('open')) {
    closeSettingsModal();
  }
});

// Interactive Step-by-Step Tutorial & Help Modal Logic
const TUTORIAL_SEEN_KEY = 'slashkey_tutorial_seen_v1';
const helpModal = document.getElementById('helpModal');
const helpModalBody = document.getElementById('helpModalBody');
const tutorialDots = document.getElementById('tutorialDots');
const tutorialSkipBtn = document.getElementById('tutorialSkipBtn');
const tutorialPrevBtn = document.getElementById('tutorialPrevBtn');
const tutorialNextBtn = document.getElementById('tutorialNextBtn');
let tutorialStepIndex = 0;

function getTutorialSections() {
  return (I18N[currentLang] && I18N[currentLang].helpSections) || I18N.vi.helpSections;
}

function renderTutorialStep() {
  const sections = getTutorialSections();
  if (tutorialStepIndex < 0) tutorialStepIndex = 0;
  if (tutorialStepIndex >= sections.length) tutorialStepIndex = sections.length - 1;

  const sec = sections[tutorialStepIndex];
  const stepLabel = t('tutorialStepOf')
    .replace('{current}', tutorialStepIndex + 1)
    .replace('{total}', sections.length);

  helpModalBody.innerHTML = `
    <div class="tutorial-step-card">
      <span class="tutorial-badge">${escapeHtml(stepLabel)}</span>
      <div class="tutorial-step-title">${escapeHtml(sec.title)}</div>
      <div class="tutorial-step-desc">${sec.desc}</div>
    </div>
  `;

  // Progress dots
  tutorialDots.innerHTML = sections.map((_, idx) =>
    `<span class="tutorial-dot${idx === tutorialStepIndex ? ' active' : ''}" data-step="${idx}"></span>`
  ).join('');

  tutorialDots.querySelectorAll('.tutorial-dot').forEach(dot => {
    dot.onclick = () => {
      tutorialStepIndex = Number(dot.dataset.step);
      renderTutorialStep();
    };
  });

  // Buttons state
  tutorialPrevBtn.style.display = tutorialStepIndex === 0 ? 'none' : 'inline-flex';
  const isLast = tutorialStepIndex === sections.length - 1;
  tutorialNextBtn.textContent = isLast ? t('tutorialFinishBtn') : t('tutorialNextBtn');
  tutorialSkipBtn.textContent = t('tutorialSkipBtn');
  tutorialSkipBtn.style.visibility = isLast ? 'hidden' : 'visible';
}

function openHelpModal(startAtZero = true) {
  if (startAtZero) tutorialStepIndex = 0;
  renderTutorialStep();
  helpModal.classList.add('open');
}

function closeHelpModal(markSeen = true) {
  if (markSeen) {
    safeSetItem(TUTORIAL_SEEN_KEY, 'true');
  }
  helpModal.classList.remove('open');
}

document.getElementById('helpBtn').onclick = () => openHelpModal(true);
document.getElementById('helpModalCloseTop').onclick = () => closeHelpModal(true);
tutorialSkipBtn.onclick = () => closeHelpModal(true);

tutorialPrevBtn.onclick = () => {
  if (tutorialStepIndex > 0) {
    tutorialStepIndex -= 1;
    renderTutorialStep();
  }
};

tutorialNextBtn.onclick = () => {
  const sections = getTutorialSections();
  if (tutorialStepIndex < sections.length - 1) {
    tutorialStepIndex += 1;
    renderTutorialStep();
  } else {
    closeHelpModal(true);
  }
};

helpModal.addEventListener('click', e => {
  if (e.target === helpModal) closeHelpModal(true);
});

document.addEventListener('keydown', e => {
  if (!helpModal.classList.contains('open')) return;
  if (e.key === 'Escape') {
    closeHelpModal(true);
  } else if (e.key === 'ArrowRight') {
    tutorialNextBtn.click();
  } else if (e.key === 'ArrowLeft' && tutorialStepIndex > 0) {
    tutorialPrevBtn.click();
  }
});

(async function bootstrap() {
  const envBadge = document.getElementById('envTagline');
  if (envBadge && window.SFKStorage) {
    envBadge.textContent =
      window.SFKStorage.env === 'extension'
        ? 'extension'
        : window.SFKStorage.env === 'desktop'
        ? 'desktop'
        : 'local-first';
  }

  applyUiStyle();
  applyAccentColor();
  applyTheme();
  applyLanguage();

  if (window.SFKSupabase && window.SFKSupabase.isConfigured()) {
    try {
      const session = await window.SFKSupabase.getSession();
      if (session && session.user) {
        currentUser = session.user;
      }
    } catch (e) {
      console.warn('Session restore error:', e);
    }
  }

  await loadDataForCurrentUser();

  // Auto-open tutorial for first-time users
  if (safeGetItem(TUTORIAL_SEEN_KEY) !== 'true') {
    openHelpModal(true);
  }
})();
