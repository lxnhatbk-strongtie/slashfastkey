# SlashFastKey — Text Expander & Prompt Manager

Ứng dụng gõ tắt nhanh bằng cú pháp `/` + `Space` và quản lý AI prompt (hỗ trợ `{{date}}`, `{{time}}`, `{{clipboard}}`, `{{input:...}}`, lồng snippet `{{/...}}`, song ngữ `VI / EN`, giao diện Sáng / Tối / Tự động theo phong cách warm-paper tactile).

Thiết kế **1 codebase duy nhất**, chạy được ngay dưới dạng:
- **Browser Extension (Chrome / Edge / Brave / Cốc Cốc / Arc — Manifest V3):** gõ tắt trực tiếp trên mọi website (Gmail, ChatGPT, Zalo Web, Messenger, Notion, Slack...) và tự động đồng bộ qua tài khoản Chrome (`chrome.storage.sync`).
- **Web App:** mở trực tiếp `index.html` hoặc chạy qua Live Server.
- **Sẵn sàng đóng gói Portable Desktop App (Tauri):** tái sử dụng 100% UI và lớp `storage.js`.

---

## 1. Cài thử ngay dạng Browser Extension (30 giây)

1. Mở trình duyệt Chrome / Edge / Brave và truy cập:
   - Chrome: `chrome://extensions`
   - Edge: `edge://extensions`
2. Bật **Chế độ dành cho nhà phát triển (Developer mode)** ở góc trên.
3. Chọn **Tải tiện ích đã giải nén (Load unpacked)** và trỏ tới thư mục chứa `manifest.json` này.
4. Click icon **SlashFastKey** trên thanh công cụ (hoặc nhấn `Alt + Shift + S`) để mở trang quản lý. Chuột phải vào icon để mở dạng **Side Panel** hoặc **Bật / Tạm dừng gõ tắt**.
5. Vào bất kỳ trang web nào (Gmail, ChatGPT, Zalo Web...), gõ `/ok` hoặc `/baogia` rồi bấm **Space** để gõ tắt ngay lập tức!

> Khi chạy ở chế độ Extension, dữ liệu tự động đồng bộ miễn phí theo tài khoản Google Chrome (`chrome.storage.sync`) mà không cần đăng nhập thêm.

---

## 2. Bật Đăng nhập Google 1-click & Cloud Sync đa nền tảng (Tùy chọn)

Để người dùng chỉ bấm **1 nút "Đăng nhập Google"** và đồng bộ được cả giữa Extension, Web và Desktop sau này:

1. Tạo project miễn phí tại [supabase.com](https://supabase.com).
2. Vào **Authentication → Providers → Google**, bật Google Provider và điền Google OAuth Client ID/Secret.
3. Trong **Authentication → URL Configuration → Redirect URLs**, thêm:
   - URL trang Web của bạn (nếu deploy web).
   - URL callback của Extension: `https://<EXTENSION_ID>.chromiumapp.org/oauth` (xem `<EXTENSION_ID>` trong `chrome://extensions`).
4. Vào **SQL Editor** và chạy đoạn SQL tạo bảng + bảo mật RLS:

```sql
create table if not exists public.user_snippets (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.user_snippets enable row level security;

create policy "Users can read own snippets"
  on public.user_snippets for select
  using (auth.uid() = user_id);

create policy "Users can upsert own snippets"
  on public.user_snippets for insert
  with check (auth.uid() = user_id);

create policy "Users can update own snippets"
  on public.user_snippets for update
  using (auth.uid() = user_id);
```

5. Mở file `config.js` và dán `SUPABASE_URL` + `SUPABASE_ANON_KEY` vào (chỉ cần cấu hình 1 lần duy nhất):

```js
window.SFK_CONFIG = {
  SUPABASE_URL: 'https://xxxx.supabase.co',
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6...'
};
```

---

## 3. Cấu trúc thư mục

- `manifest.json` — Cấu hình Chrome/Edge Extension (Manifest V3)
- `index.html` & `styles.css` — Giao diện quản lý snippet (chuẩn CSP, không inline script)
- `config.js` — Cấu hình Supabase 1 lần cho Google Login 1-click
- `storage.js` — Lớp lưu trữ đa nền tảng (`localStorage`, `chrome.storage.local` + `chrome.storage.sync`, hook sẵn cho Tauri Desktop)
- `supabase-lite.js` — Client OAuth & Cloud Sync nhẹ (không phụ thuộc CDN ngoài)
- `app.js` — Toàn bộ logic quản lý snippet, biến động, đa ngôn ngữ & giao diện
- `content.js` — Engine gõ tắt trên mọi website (kèm hộp điền biến động Shadow DOM)
- `background.js` — Service Worker mở tab/Side Panel & khởi tạo dữ liệu mẫu
- `icons/` — Bộ icon PNG (`16`, `48`, `128`)

---

## 4. Giấy phép (License)

Dự án được phát hành theo giấy phép **MIT License** — xem chi tiết tại file [LICENSE](./LICENSE).
Copyright © 2026 **Lee Spring Japan (lxnhat)**.
