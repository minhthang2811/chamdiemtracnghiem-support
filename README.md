# Chấm Điểm TN – trang web

Trang web công khai của [Chấm Điểm TN](https://minhthang2811.github.io/chamdiemtracnghiem-support/),
ứng dụng chấm phiếu trắc nghiệm bằng camera cho iPhone và iPad. Mã nguồn ứng dụng nằm ở kho riêng.

| Trang | Địa chỉ | Dùng cho |
|---|---|---|
| `index.html` | https://minhthang2811.github.io/chamdiemtracnghiem-support/ | Giới thiệu, tải ứng dụng, hỗ trợ (`#hoi-dap`, `#lien-he`). Là Support URL và Marketing URL trên App Store Connect |
| `phieu-trac-nghiem/` | …/phieu-trac-nghiem/ | Phiếu trả lời trắc nghiệm PDF tải miễn phí |
| `tinh-diem/` | …/tinh-diem/ | Công cụ tính điểm đề ba phần |
| `privacy/` | …/privacy/ | Privacy Policy URL |

Trang không tải gì từ trang web khác (không phông chữ web, script hay công cụ phân tích).
`.nojekyll` giữ GitHub Pages không chạy Jekyll. Xem thử trên máy: `python3 -m http.server`.

## Khi cập nhật

- **Giá, số phiếu miễn phí, iOS tối thiểu** nằm trong `index.html` và mục cuối của hai trang công cụ. Sửa khi App Store thay đổi.
- **PDF phiếu** do bộ vẽ phiếu của ứng dụng tạo ra (mẫu 201 và 202, in đủ các ô). Đã thử đọc lại bằng bộ đọc của ứng dụng trên ảnh mô phỏng.
  Đừng thay bằng phiếu 12 · 4 · 6 hay 24 · 4 đã ẩn câu: bộ đọc của bản 1.1.0 dễ đọc sót những hàng còn lại.
- **Mục hỏi đáp "Phiếu tự in cho đề ít câu…"** là cách tránh lỗi trên; bỏ đi khi ứng dụng đã sửa.
- **Thêm trang mới** thì thêm vào `sitemap.xml`.
