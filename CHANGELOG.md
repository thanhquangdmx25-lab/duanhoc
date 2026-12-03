# Nhật ký chỉnh sửa — dự án work-fair (Hội Chợ Tết)

Tổng hợp các thay đổi đã áp dụng trực tiếp vào file trong thư mục dự án.

## 1. `tet-music.js` — hệ thống nhạc nền

### 1.1. Nạp danh sách nhạc động từ `music/playlist.json`
- Thêm hàm `loadPlaylistFromJson()`: đọc `music/playlist.json`, tự ghép tiền tố `music/`
  cho các tên file trần, rồi cập nhật `REAL_MUSIC_LIST`.
- Gọi hàm này trong phần khởi tạo (sau `loadPref()`).
- `REAL_MUSIC_LIST` giữ vai trò **danh sách dự phòng**, dùng khi không đọc được JSON
  (ví dụ mở HTML trực tiếp bằng `file://` sẽ bị trình duyệt chặn `fetch`).
- Sau khi nạp: nếu đang phát thì phát lại theo danh sách mới, nếu chưa thì cập nhật UI.

### 1.2. Thanh hiện tên bài + popup chọn bài
- Thay `<select>` mặc định bằng cụm tuỳ biến gồm:
  - `uiTrack`: thanh hiển thị `🎵 <tên bài> ▾`, bấm vào để mở/đóng danh sách.
  - `uiMenu`: popup danh sách tất cả bài; bài đang phát được tô sáng vàng.
- Bấm một bài trong danh sách → phát ngay bài đó, đóng popup, cập nhật thanh tên bài.
- Bấm ra ngoài popup → tự đóng.
- Các hàm hỗ trợ: `trackLabel`, `currentTrackIndex`, `buildMenuItems`,
  `markCurrentItem`, `openMenu`, `closeMenu`.
- Thanh nhạc tổng thể: `🔊 Nhạc: Bật` · `🎵 <tên bài> ▾` · thanh trượt âm lượng.

### 1.3. Ghi nhớ bài đã chọn
- Lưu chỉ số bài đang chọn vào `localStorage['fair_tet_music_v1'].idx`.
- Khi mở lại trang, khôi phục đúng bài đã chọn.

## 2. Thư mục `glb/` — sửa tên file sai
- Đổi tên `glb/khack4.glb` → `glb/khach4.glb` (lỗi gõ sai "khack").
- Khớp với tham chiếu `./glb/khach4.glb` trong `index (6).html` (dòng 1552),
  giúp nhân vật "Khách Ghé Quầy Bánh Chưng" hiển thị trở lại.

## 3. Cách thêm nhạc mới
1. Thả file `.mp3 / .wav / .ogg / .flac` vào thư mục `music/`.
2. Thêm tên file vào `music/playlist.json`, ví dụ:
   ```json
   ["Buoctoitetmoi.flac", "Ngaytetqueem.mp3", "Tetdongday.mp3", "Vansunhuy.mp3"]
   ```
3. Nhấn **Ctrl+F5** để nạp lại trang.

## 4. Lưu ý khi kiểm thử
- Nên mở qua **web server** (Trae Preview / GitHub Pages / Live Server) để `fetch`
  đọc được `playlist.json`. Mở trực tiếp bằng `file://` thì danh sách nhạc sẽ trống
  (khi đó cần điền tay mảng `REAL_MUSIC_LIST` trong `tet-music.js`).
- Nhạc chỉ phát **sau lần click/phím đầu tiên** (chính sách autoplay của trình duyệt).
- Các trang `index (6).html`, `game-duck.html`, `game-horse.html`, `game-shoot.html`
  (và các bản `- Copy`) dùng chung `tet-music.js`, nên tự động nhận mọi thay đổi trên.
