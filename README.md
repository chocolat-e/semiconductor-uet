# Học bán dẫn: khóa học tương tác

Trang ôn tập môn Nhập môn vật lý bán dẫn và linh kiện: 10 chương từ cấu trúc tinh thể tới chuyển tiếp pn, điốt, Schottky và HEMT. Mỗi chương có hình minh họa, công thức, mô phỏng kéo thanh trượt, bài giải và trắc nghiệm.

**Xem trang: https://chocolat-e.github.io/semiconductor-uet/**

Bảng công thức chia hai mức "Phải nhớ" và "Nhớ thêm", có nút che để tự kiểm tra.

## Chạy trên máy

Mở `index.html` bằng trình duyệt. Không cần cài gì, nhưng cần mạng để tải KaTeX và phông chữ.

## Sửa ở đâu

| File | Nội dung |
| --- | --- |
| `index.html` | Bài giảng từng chương |
| `data.js` | Danh sách chương, công thức, câu trắc nghiệm, số liệu vật liệu |
| `figs.js` | Hình minh họa SVG |
| `app.js` | Khung trang và mô phỏng chương 1 – 7 |
| `demos-linhkien.js` | Mô phỏng Haynes – Shockley và chương 8 – 10 |
| `style.css` | Giao diện |

## Deploy

Mỗi lần push lên `main`, GitHub Actions chạy `tests/check.mjs` rồi mới đưa trang lên GitHub Pages. Kiểm tra không đạt thì trang cũ được giữ nguyên.

Chạy kiểm tra trước khi push:

```
npm install --no-save katex@0.16.9
node tests/check.mjs
```

## Nguồn

Tổng hợp từ bài giảng học phần UET.ENP2209 và D. A. Neamen, *Semiconductor Physics and Devices*, 4th ed.
