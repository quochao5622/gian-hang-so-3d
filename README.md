# Gian hàng số 3D

Không gian trưng bày 3D sản phẩm công nghiệp TP.HCM, viết bằng Three.js.

## Chạy thử

Mã dùng ES module nên cần mở qua máy chủ web, không mở trực tiếp file:

```bash
python -m http.server 8000
```

Rồi vào http://localhost:8000. Trang không cần mạng ngoài.

Tuỳ chọn thêm vào địa chỉ, ghép bằng dấu `&` (ví dụ `/?dong&muc=cao`):

- `?gian=hong-ky`: mở thẳng một gian. Tên gian là `id` trong `mau/doanh-nghiep.js`.
- `?lang=en`: mở bằng tiếng Anh. Mặc định là tiếng Việt, khách đổi bằng nút trên thanh trên cùng.
- `?vao`: bỏ qua màn mở đầu.
- `?dong`: luôn có đèn bật dần và camera lướt, kể cả khi máy tắt chuyển động (Remote Desktop thường tắt).
- `?muc=cao` hoặc `?muc=nhe`: ép mức đồ họa. Mặc định trang tự chọn, và tự hạ mức nếu máy chạy dưới khoảng 25 hình/giây.

## Trước buổi trình bày

Mở trực tiếp trên máy trình chiếu, không qua Remote Desktop, để có sàn phản chiếu và chuyển động mượt. Bấm "Tham quan tự động" để camera tự đi qua các gian; chạm vào sảnh hoặc bấm phím di chuyển là tự lái.

## Cập nhật nội dung doanh nghiệp

Sửa `mau/doanh-nghiep.js`, hướng dẫn nằm ở đầu file. Sửa tiếng Việt thì sửa luôn mục `en` của gian đó. `draft: true` là bản dịch chưa được doanh nghiệp duyệt, trang ghi chú cho khách biết; duyệt xong thì xoá dòng này.

Nút "Chia sẻ gian này" trong hộp chi tiết hiện mã QR lớn để người xem quét từ màn hình.

## Thẻ QR để quầy

Mở `the-qr.html` để xem thẻ mẫu. Khi có tên miền chính thức, mở `the-qr.html?goc=https://ten-mien/` rồi in ra PDF khổ A6, đủ mỗi doanh nghiệp một thẻ. Đã in thì không đổi tên miền và `id` của gian nữa.

## Cấu trúc

- `index.html`: trang chính và số phiên bản các file (tăng `v` khi sửa file trong `mau/`)
- `mau/doanh-nghiep.js`: nội dung doanh nghiệp
- `mau/ngon-ngu.js`: chữ giao diện tiếng Việt và tiếng Anh
- `mau/chung.js`: thanh trên cùng, hộp chi tiết, catalogue
- `mau/mo-dau.js`: màn mở đầu
- `mau/sanh.js`: dựng sảnh, gian hàng, vách danh dự, ánh sáng
- `mau/di-chuyen.js`: đi lại, đèn bật dần, chọn mức đồ họa
- `mau/tham-quan.js`: tham quan tự động
- `trung-bay-3d/`: ảnh gian hàng, logo, sản phẩm
- `dist/three/`: Three.js và Reflector (giấy phép MIT)
- `dist/qr/`: qrcode-generator (giấy phép MIT)
- `the-qr.html`: thẻ QR để in
- `dist/phong-chu/`: Playfair Display, Be Vietnam Pro (giấy phép OFL)
