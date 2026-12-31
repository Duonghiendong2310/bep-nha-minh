# MAP — Bếp Nhà Mình 2.0

- `index.html`: Shell HTML, header/nav, các view, footer và modals.
- `css/main.css`: Toàn bộ style gốc v1 (Van Gogh palette, glassmorphism, responsive).
- `data/meals-data.js`: `DISH_ART`, `MEAL_SETS` (9 mâm / 27 món), `MEAL_SALT_DATA`.
- `data/foods-data.js`: `FOOD_CALORIES` (83 món), `FOOD_SALT_MAP`, `UNIT_DEFAULT_GRAMS`.
- `js/app.js`: Logic v1 (mâm cơm, TDEE, nhật ký, lịch 365 ngày, 30 mèo, cẩm nang 7 ngày, backup) + bridge `window.BepV1`.
- `cats/cats.json`: Danh mục 30 mèo gốc (`id` 1..30, `name`, `file`, `type`).
- `cats/cat-01.svg`..`cat-30.svg`, `cats/ca-kho.svg`: Ảnh SVG gốc 30 mèo và cá khô.
- `manifest.webmanifest`: Cấu hình PWA.
- `sw.js`: Service Worker cache tài nguyên tĩnh.
- `logo.svg`, `icon-192.png`, `icon-512.png`: Logo và icon ứng dụng.
