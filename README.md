# Gian hàng số 3D

Không gian trưng bày 3D sản phẩm công nghiệp TP.HCM, viết bằng Three.js.

## Chạy thử

Mã dùng ES module nên cần mở qua máy chủ web, không mở trực tiếp file:

```bash
python -m http.server 8000
```

Rồi vào http://localhost:8000. Thêm `?vao` vào địa chỉ để bỏ qua màn mở đầu.

## Cấu trúc

- `index.html`: cảnh 3D
- `mau/`: dữ liệu doanh nghiệp, hộp chi tiết, màn mở đầu
- `trung-bay-3d/`: ảnh gian hàng, logo, sản phẩm
- `dist/three/`: Three.js (giấy phép MIT)
