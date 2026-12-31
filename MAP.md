# MAP — Bếp Nhà Mình 2.0

- `index.html`: Shell HTML, header/nav, các view, footer và modals.
- `css/main.css`: Toàn bộ style gốc v1 (Van Gogh palette, glassmorphism, responsive).
- `css/bep2.css`: Style bổ sung cho 5 phần v2, kế thừa biến CSS gốc, ưu tiên mobile.
- `data/meals-data.js`: `DISH_ART`, `MEAL_SETS` (9 mâm / 27 món), `MEAL_SALT_DATA`.
- `data/foods-data.js`: `FOOD_CALORIES` (83 món), `FOOD_SALT_MAP`, `UNIT_DEFAULT_GRAMS`.
- `data/bep2-catalog.js`: Từ điển nguyên liệu chuẩn, hệ số quy đổi đơn vị, 39 món lẻ (27 món mâm + 12 sáng), chất xơ & tính cách 30 mèo.
- `js/app.js`: Logic v1 (mâm cơm, TDEE, nhật ký, lịch 365 ngày, 30 mèo, cẩm nang 7 ngày, backup) + bridge `window.BepV1`.
- `js/bep2-store.js`: Store key v2, event bus `Bep2Bus`, kiểm tra hạn dùng & Sao lưu JSON v3 (tương thích ngược v2).
- `js/bep2-fridge.js`: Phần 2 Tủ lạnh (CRUD, hạn dùng, gợi ý 3 nhóm) & modal Đã nấu chống trừ trùng.
- `js/bep2-planner.js`: Phần 3 Thực đơn 7 ngày (ghép món lẻ Sáng/Trưa/Tối, khóa/đổi món, chi phí, PDF).
- `js/bep2-shopping.js`: Phần 4 Danh sách đi chợ (gộp trùng, trừ tủ lạnh, 4 nhóm, chỉ nhập tủ lạnh khi xác nhận).
- `js/bep2-home.js`: Phần 1 Trang chủ (Lưu yêu thích, Đã nấu, 4 thẻ điều hướng nhanh đồng bộ dữ liệu).
- `js/bep2-nutrition.js`: Phần 5A Dinh dưỡng (tra cứu từng món theo khẩu phần, chất xơ, tab con Dinh dưỡng/Nhà mèo).
- `cats/cats.json`: Danh mục 30 mèo gốc (`id` 1..30, `name`, `file`, `type`).
- `cats/cat-01.svg`..`cat-30.svg`, `cats/ca-kho.svg`: Ảnh SVG gốc 30 mèo và cá khô.
- `manifest.webmanifest`: Cấu hình PWA.
- `sw.js`: Service Worker cache tài nguyên tĩnh.
- `logo.svg`, `icon-192.png`, `icon-512.png`: Logo và icon ứng dụng.
