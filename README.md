# Gian hàng số 3D

Không gian trưng bày 3D sản phẩm công nghiệp TP.HCM, viết bằng Three.js.

## Chạy thử

Mã dùng ES module nên cần mở qua máy chủ web, không mở trực tiếp file:

```bash
python -m http.server 8000
```

Rồi vào http://localhost:8000. Trang không cần mạng ngoài.

Tuỳ chọn thêm vào địa chỉ, ghép bằng dấu `&` (ví dụ `/?dong&muc=cao`):

- `?vao`: bỏ qua màn mở đầu.
- `?dong`: luôn có đèn bật dần và camera lướt, kể cả khi máy tắt chuyển động (Remote Desktop thường tắt).
- `?muc=cao` hoặc `?muc=nhe`: ép mức đồ họa. Mặc định trang tự chọn, và tự hạ mức nếu máy chạy dưới khoảng 25 hình/giây.

## Trước buổi trình bày

Mở trực tiếp trên máy trình chiếu, không qua Remote Desktop, để có sàn phản chiếu và chuyển động mượt. Bấm "Tham quan tự động" để camera tự đi qua các gian; chạm vào sảnh hoặc bấm phím di chuyển là tự lái.

## Cấu trúc

- `index.html`: trang chính và số phiên bản các file (tăng `v` khi sửa file trong `mau/`)
- `mau/chung.js`: dữ liệu doanh nghiệp, hộp chi tiết, catalogue
- `mau/mo-dau.js`: màn mở đầu
- `mau/sanh.js`: dựng sảnh, gian hàng, vách danh dự, ánh sáng
- `mau/di-chuyen.js`: đi lại, đèn bật dần, chọn mức đồ họa
- `mau/tham-quan.js`: tham quan tự động
- `trung-bay-3d/`: ảnh gian hàng, logo, sản phẩm
- `dist/three/`: Three.js và Reflector (giấy phép MIT)
- `dist/phong-chu/`: Playfair Display, Be Vietnam Pro (giấy phép OFL)
