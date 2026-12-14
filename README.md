# Thiệp Cưới Điện Tử — Truyền Thống Việt Nam Hiện Đại

Trang landing page thiệp cưới phong cách **Sơn Mài Đỏ Son — Giấy Dó Kem Ngà — Vàng Kim**, thuần HTML / CSS / JavaScript, không cần build tool và sẵn sàng deploy tự động lên **GitHub Pages** thông qua **GitHub Actions**.

## Tính năng nổi bật

- **Mở phong bì sơn mài tương tác**: Hiệu ứng mở phong bì dấu sáp vàng `囍` kèm tên khách mời cá nhân hóa.
- **Cá nhân hóa tên từng khách mời qua URL**: Thêm `?guest=Tên+Khách+Mời` vào cuối đường link (hoặc bấm **"Tạo link mời cá nhân hóa"** ở chân trang).
- **Đồng hồ đếm ngược & Lịch tháng đánh dấu ngày cưới**: Tự động tính ngày/giờ/phút/giây theo múi giờ Việt Nam (`+07:00`).
- **Thêm vào Lịch (`.ics`) & Google Maps**: Khách mời có thể lưu lịch cưới vào iPhone / Google Calendar chỉ với 1 chạm.
- **Album ảnh cưới + Lightbox**: Xem ảnh toàn màn hình với điều hướng bàn phím (`←`, `→`, `Esc`).
- **Xác nhận tham dự (RSVP) & Sổ lưu bút**: Hiển thị lời chúc ngay lập tức và hỗ trợ kết nối Google Apps Script / Formspree để lưu dữ liệu.
- **Hộp mừng cưới VietQR**: Chuyển đổi tab Nhà Trai / Nhà Gái, tự động sinh mã VietQR chuẩn ngân hàng và sao chép số tài khoản 1 chạm.
- **Nhạc nền nhẹ nhàng**: Tự động phát giai điệu ngũ cung êm dịu bằng Web Audio API, hoặc thay bằng file `.mp3` của riêng bạn.

## Cấu trúc thư mục

```text
.
├── index.html                  # Giao diện chính của thiệp cưới
├── css/
│   └── style.css               # Thiết kế truyền thống Việt Nam hiện đại
├── js/
│   ├── config.js               # ★ Toàn bộ dữ liệu thiệp (chỉnh sửa tại đây)
│   └── app.js                  # Logic tương tác, lịch, QR, RSVP, nhạc nền
├── assets/
│   └── images/                 # Ảnh cưới (thay bằng ảnh thật của bạn)
├── .github/
│   └── workflows/
│       └── deploy.yml          # Workflow deploy tự động lên GitHub Pages
└── .nojekyll                   # Bỏ qua xử lý Jekyll của GitHub Pages
```

## Hướng dẫn tùy chỉnh nhanh

1. **Chỉnh sửa thông tin cưới**: Mở file `js/config.js` và cập nhật:
   - Tên cô dâu, chú rể, tên phụ huynh hai bên, địa chỉ
   - Ngày cưới Dương lịch, Âm lịch & thời gian đếm ngược (`weddingDate.iso`)
   - Câu chuyện tình yêu, lịch trình buổi tiệc, Dress Code
   - Thông tin ngân hàng mừng cưới (`gifts.groom`, `gifts.bride`)
2. **Thay ảnh cưới thật**: Thay các file trong thư mục `assets/images/` (`hero.jpg`, `groom.jpg`, `bride.jpg`, `album-1.jpg`, `album-2.jpg`, `album-3.jpg`) hoặc thêm đường dẫn ảnh mới trong `js/config.js`.
3. **Thay nhạc nền MP3 (tùy chọn)**: Chép file nhạc vào `assets/audio/wedding.mp3` rồi điền `src: "assets/audio/wedding.mp3"` trong `js/config.js`.
4. **Nhận dữ liệu RSVP về Email / Google Sheet (tùy chọn)**: Điền URL Formspree hoặc Google Apps Script Web App vào `rsvp.webhookUrl` trong `js/config.js`.

## Cách đưa lên GitHub Actions (GitHub Pages)

1. Tạo một repository mới trên GitHub (để chế độ **Public** để dùng GitHub Pages miễn phí).
2. Push toàn bộ thư mục này lên nhánh `main`:
   ```bash
   git init
   git add .
   git commit -m "feat: add wedding invitation landing page"
   git branch -M main
   git remote add origin https://github.com/<TEN-USER>/<TEN-REPO>.git
   git push -u origin main
   ```
3. Trên GitHub, vào **Settings → Pages → Build and deployment → Source** và chọn **GitHub Actions**.
4. Vào tab **Actions** để xem workflow `Deploy Wedding Invitation to GitHub Pages` chạy tự động (mất khoảng 20–30 giây). Sau khi hoàn tất, link thiệp cưới của bạn sẽ có dạng:
   ```text
   https://<TEN-USER>.github.io/<TEN-REPO>/
   ```
   Để gửi thiệp có tên riêng cho khách mời (ví dụ *Anh Minh & Chị Thảo*):
   ```text
   https://<TEN-USER>.github.io/<TEN-REPO>/?guest=Anh%20Minh%20%26%20Ch%E1%BB%8B%20Th%E1%BA%A3o
   ```
"# Thiep-cuoi-sample" 
