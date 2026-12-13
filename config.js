/**
 * SlashFastKey App Configuration
 * ============================================================
 * Để bật đăng nhập Google 1-click & đồng bộ Cloud cho tất cả người dùng:
 * 1. Tạo project miễn phí tại https://supabase.com
 * 2. Bật Google Provider trong Authentication -> Providers -> Google
 * 3. Tạo bảng `user_snippets` và bật RLS (xem SQL mẫu trong README.md)
 * 4. Dán SUPABASE_URL và SUPABASE_ANON_KEY vào bên dưới.
 *
 * Lưu ý: `SUPABASE_ANON_KEY` là public client key (an toàn khi đặt ở frontend
 * miễn là bạn đã bật Row Level Security trong Supabase).
 *
 * Khi để trống, Extension vẫn tự động đồng bộ qua tài khoản Chrome (chrome.storage.sync).
 */
window.SFK_CONFIG = {
  SUPABASE_URL: '',
  SUPABASE_ANON_KEY: ''
};
