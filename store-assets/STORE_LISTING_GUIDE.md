# Hướng dẫn nộp SlashFastKey lên Chrome Web Store (Copy-Paste nhanh)

Tất cả tài nguyên đã được chuẩn bị sẵn để bạn nộp lên [Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole) và qua duyệt ngay lần đầu.

---

## 1. File nộp lên (Package)
- Upload file: **`dist/slashfastkey-v1.0.0.zip`**
- Kiểm tra: `manifest.json` nằm ngay thư mục gốc, Manifest V3, không có script ngoài, không có quyền thừa.

---

## 2. Store Listing (Tab "Store listing")

### Title (Tên hiển thị)
```
SlashFastKey — Text Expander & Prompt Manager
```

### Summary (Tóm tắt — tối đa 132 ký tự)
```
Expand /shortcuts with Space on any website. Supports rich text (bold, italic, lists), dynamic variables, AI prompts & Chrome Sync.
```

### Detailed Description (Mô tả chi tiết — Copy dán thẳng)
```
SlashFastKey is a fast, local-first text expander and AI prompt manager built right into your browser.

Type any custom /shortcut followed by Space on Gmail, Gemini, ChatGPT, Notion, Zalo Web, Messenger, Slack, and virtually any website to expand full templates instantly.

KEY FEATURES
• Instant /shortcut + Space expansion across websites (standard inputs, textareas, and rich contenteditable editors).
• Rich Text Formatting: Bold, Italic, Underline, Strikethrough, Highlight, Inline Code, Bulleted Lists, Numbered Lists, Blockquotes, Headings, and Links — preserved when expanding into rich editors or copying to clipboard.
• Dynamic Variables: Automatically insert {{date}}, {{time}} (with custom formats), {{clipboard}}, and interactive {{input:Field}} quick-fill forms right on the active page.
• Nested Snippets: Reuse saved snippets inside other templates with {{/shortcut}} syntax and live { / autocomplete.
• Organize Effortlessly: Group snippets by category, star favorites, sort columns, drag-and-drop to reorder, and search instantly with Ctrl+K.
• Customizable Interface: Light / Dark / Auto themes, 6 primary accent colors (Orange, Green, Yellow, Blue, Red, Black), bilingual Vietnamese & English UI, plus Side Panel mode.
• Privacy-First & Zero Tracking: All snippets are stored locally and synced automatically via Chrome Sync (chrome.storage.sync). Export or drag-and-drop JSON backups anytime.

SHORTCUTS
• Click the toolbar icon (or press Alt+Shift+S) to open the snippet manager.
• Right-click the toolbar icon to open in Side Panel or quickly pause/resume expansion.
```

### Category & Language
- **Category:** `Productivity` (hoặc `Workflow & Planning`)
- **Language:** `Vietnamese` hoặc `English` (hỗ trợ cả 2 ngay trong app)

### Graphic Assets (Hình ảnh)
- **Store Icon (`128×128`):** Chọn `icons/icon-128.png`
- **Small Promo Tile (`440×280`):** Chọn `store-assets/promo-small-440x280.png`
- **Marquee Promo Tile (`1400×560`, tùy chọn):** Chọn `store-assets/promo-marquee-1400x560.png`
- **Screenshots (`1280×800`, cần ít nhất 1 ảnh — nên chụp 2–3 ảnh):**
  - **Mẹo chụp đúng chuẩn `1280×800` trong 10 giây:** Mở tab SlashFastKey Extension → nhấn `F12` (DevTools) → bấm icon điện thoại/tablet (`Ctrl+Shift+M` — Device Toolbar) → đặt kích thước `1280` × `800` → bấm menu `⋮` của Device Toolbar → **Capture screenshot**.
  - Nên chụp: (1) Màn hình soạn thảo có in đậm/bullets + Light Mode, (2) Dark Mode + bảng chọn 6 màu chủ đạo trong Settings, (3) Gõ `/baogia + Space` bung popup điền biến trên Gemini hoặc Gmail.

---

## 3. Privacy Practices (Tab "Privacy practices" — RẤT QUAN TRỌNG)

### Single Purpose Description (Mục đích duy nhất)
```
SlashFastKey lets users create, organize, and expand reusable text snippets and AI prompt templates across web pages using /shortcut triggers.
```

### Permission Justifications (Giải trình từng quyền)
- **`storage`**:
  ```
  Used to store the user's custom text snippets, folders, formatting, and UI preferences locally (chrome.storage.local) and optionally sync them across the user's own Chrome profile (chrome.storage.sync).
  ```
- **`clipboardRead`**:
  ```
  Used strictly when a user explicitly triggers a snippet containing the {{clipboard}} variable, in order to paste their current clipboard text into the expanded template. Clipboard contents are never stored or transmitted.
  ```
- **`sidePanel`**:
  ```
  Allows users to optionally open the SlashFastKey snippet manager in the browser Side Panel while working on any webpage.
  ```
- **`contextMenus`**:
  ```
  Adds convenient right-click menu actions on the extension toolbar icon to open the Side Panel or quickly pause/resume text expansion.
  ```
- **Host permission (`<all_urls>` / Content scripts on all sites)**:
  ```
  Required so the text expansion content script can detect the user's /shortcut + Space trigger inside text inputs and rich-text editors on any website where the user wants to expand snippets (such as email, chat, AI assistants, and web apps). All processing happens locally on the user's device.
  ```

### Remote Code
- **"Are you using remote code?"** → Chọn **`No, I am not using remote code`** (tất cả JS được đóng gói hoàn toàn trong file `.zip`).

### Data Usage (Thu thập dữ liệu)
- **KHÔNG tích** vào bất kỳ ô thu thập dữ liệu nào (vì SlashFastKey không gửi dữ liệu người dùng về server nào).
- Tích xác nhận **3 cam kết bảo mật** (không bán dữ liệu, không dùng ngoài mục đích chính, không dùng cho tín dụng/cho vay).

### Privacy Policy URL (Đưa file `privacy.html` lên mạng miễn phí trong 1 phút)
Bạn đã có sẵn file **`privacy.html`** trong thư mục dự án. Cách nhanh nhất để lấy link `https://...` công khai miễn phí:
1. Tạo 1 repository công khai trên GitHub (vd: `slashfastkey-privacy`), upload file `privacy.html` (đổi tên thành `index.html`).
2. Vào **Settings → Pages → Branch: `main` → Save**.
3. Sau 30 giây bạn sẽ có link `https://<username>.github.io/slashfastkey-privacy/` → dán vào ô **Privacy Policy URL** trên Chrome Web Store!

---

## 4. Gửi duyệt (Submit for Review)
1. Kiểm tra lại dấu tích xanh ở 3 mục bên trái: **Store listing**, **Privacy practices**, **Distribution**.
2. Chọn **Public** (hoặc **Unlisted** nếu muốn test nội bộ trước).
3. Bấm **Submit for review** → chờ Google duyệt (thường 1–3 ngày làm việc).
