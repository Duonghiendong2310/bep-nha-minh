"use strict";

/* ============================================================
   6B. SMART VIETNAMESE FOOD CALORIE CALCULATOR
       (70+ MÓN VIỆT CÓ SẴN + TRA CỨU TRỰC TUYẾN KHI CHƯA CÓ)
============================================================ */
const FOOD_CALORIES = [
  // Tinh bột & củ quả cơ bản
  { id: "khoai-lang", name: "Khoai lang luộc", unit: "củ", gramsPerUnit: 130, kcal: 115, p: 2, c: 26, f: 0.2, price: 4000, keys: ["khoai lang", "khoai mat", "khoai"] },
  { id: "khoai-tay", name: "Khoai tây luộc", unit: "củ", gramsPerUnit: 150, kcal: 130, p: 3, c: 30, f: 0.2, price: 4500, keys: ["khoai tay"] },
  { id: "khoai-mi", name: "Sắn / Khoai mì luộc", unit: "khúc (150g)", gramsPerUnit: 150, kcal: 240, p: 2, c: 57, f: 0.4, price: 5000, keys: ["khoai mi", "san luoc", "cu san"] },
  { id: "bap-luoc", name: "Bắp (ngô) luộc", unit: "trái", gramsPerUnit: 160, kcal: 155, p: 5, c: 34, f: 2, price: 8000, keys: ["bap luoc", "ngo luoc", "bap nep", "trai bap", "bap my"] },
  { id: "com-trang", name: "Cơm trắng", unit: "chén", gramsPerUnit: 150, kcal: 200, p: 4, c: 44, f: 0.4, price: 3000, keys: ["com trang", "com"] },
  { id: "com-gao-lut", name: "Cơm gạo lứt", unit: "chén", gramsPerUnit: 150, kcal: 170, p: 4, c: 35, f: 1.4, price: 4000, keys: ["gao lut", "com lut", "com gao lut"] },
  { id: "yen-mach", name: "Yến mạch nấu chín", unit: "chén (50g khô)", gramsPerUnit: 50, kcal: 190, p: 6.5, c: 33, f: 3.5, price: 5000, keys: ["yen mach"] },
  { id: "banh-mi-den", name: "Bánh mì nguyên cám / đen", unit: "lát (35g)", gramsPerUnit: 35, kcal: 88, p: 3.6, c: 15, f: 1.2, price: 4000, keys: ["banh mi den", "banh mi nguyen cam", "banh mi lat"] },
  { id: "banh-gao-lut", name: "Bánh gạo lứt", unit: "cái (10g)", gramsPerUnit: 10, kcal: 38, p: 0.8, c: 8, f: 0.3, price: 2000, keys: ["banh gao lut", "banh gao"] },
  // Trứng, thịt, cá, hải sản, đạm
  { id: "trung-ga", name: "Trứng gà luộc", unit: "quả", gramsPerUnit: 50, kcal: 72, p: 6.3, c: 0.5, f: 5, price: 4000, keys: ["trung ga", "trung luoc", "trung"] },
  { id: "trung-op-la", name: "Trứng ốp la", unit: "quả", gramsPerUnit: 55, kcal: 105, p: 6.3, c: 0.6, f: 8.5, price: 5000, keys: ["trung op la", "op la", "trung chien"] },
  { id: "trung-vit-lon", name: "Trứng vịt lộn", unit: "quả", gramsPerUnit: 75, kcal: 182, p: 13.6, c: 4, f: 12.4, price: 7000, keys: ["trung vit lon", "hot vit lon"] },
  { id: "trung-cut", name: "Trứng cút luộc", unit: "quả", gramsPerUnit: 10, kcal: 16, p: 1.3, c: 0.1, f: 1.1, price: 1000, keys: ["trung cut"] },
  { id: "uc-ga", name: "Ức gà áp chảo / luộc", unit: "100g", gramsPerUnit: 100, kcal: 165, p: 31, c: 0, f: 3.6, price: 9500, keys: ["uc ga"] },
  { id: "dui-ga", name: "Đùi gà luộc / nướng", unit: "cái (150g)", gramsPerUnit: 150, kcal: 270, p: 34, c: 0, f: 14, price: 18000, keys: ["dui ga", "canh ga", "thit ga", "ga luoc", "ga"] },
  { id: "ca-loc", name: "Cá lóc kho tộ", unit: "khúc (150g)", gramsPerUnit: 150, kcal: 225, p: 30, c: 4, f: 8, price: 16000, keys: ["ca loc", "ca kho", "ca"] },
  { id: "ca-hoi", name: "Cá hồi áp chảo", unit: "100g", gramsPerUnit: 100, kcal: 208, p: 20, c: 0, f: 13, price: 38000, keys: ["ca hoi"] },
  { id: "ca-thu", name: "Cá thu sốt cà / nướng", unit: "khúc (140g)", gramsPerUnit: 140, kcal: 265, p: 27, c: 4, f: 15, price: 34000, keys: ["ca thu"] },
  { id: "ca-basa", name: "Phi lê cá basa", unit: "100g", gramsPerUnit: 100, kcal: 120, p: 18, c: 0, f: 5, price: 11000, keys: ["ca basa", "ca tra", "ca dieu hong"] },
  { id: "ca-hop-ba-co-gai", name: "Cá hộp Ba Cô Gái (cá mòi sốt cà)", unit: "lon (155g)", gramsPerUnit: 155, kcal: 215, p: 21, c: 5, f: 12, salt: 1.5, price: 24000, keys: ["ca hop ba co gai", "ca hop 3 co gai", "ca moi ba co gai", "ca moi 3 co gai", "ba co gai", "3 co gai", "ca moi hop", "ca moi sot ca", "ca hop"] },
  { id: "ca-ngu-hop", name: "Cá ngừ đóng hộp", unit: "lon (140g)", gramsPerUnit: 140, kcal: 175, p: 26, c: 1, f: 7, salt: 1.1, price: 32000, keys: ["ca ngu hop", "ca ngu dong hop", "ca ngu ngam dau", "ca ngu"] },
  { id: "thit-hop", name: "Thịt heo đóng hộp (Spam / Hạ Long)", unit: "100g", gramsPerUnit: 100, kcal: 285, p: 13, c: 3, f: 24, salt: 2.2, price: 25000, keys: ["thit hop", "thit heo hop", "thit dong hop", "spam", "thit ham hop"] },
  { id: "pate-hop", name: "Pate gan hộp", unit: "hộp (90g)", gramsPerUnit: 90, kcal: 230, p: 11, c: 6, f: 18, salt: 1.3, price: 18000, keys: ["pate hop", "pate gan", "pate"] },
  { id: "ruoc-thit", name: "Chà bông / Ruốc thịt heo", unit: "thìa (15g)", gramsPerUnit: 15, kcal: 58, p: 7.5, c: 2, f: 2.2, salt: 0.6, price: 6000, keys: ["cha bong", "ruoc thit", "ruoc heo", "ruoc"] },
  { id: "sua-milo", name: "Sữa Milo / Sữa lúa mạch", unit: "hộp 180ml", gramsPerUnit: 180, kcal: 115, p: 3, c: 18, f: 3.5, salt: 0.15, price: 8000, keys: ["sua milo", "milo", "ovaltine"] },
  { id: "thit-bo", name: "Thịt bò thăn xào / áp chảo", unit: "100g", gramsPerUnit: 100, kcal: 215, p: 26, c: 2, f: 11, price: 40000, keys: ["thit bo", "bo than", "bo xao", "bo"] },
  { id: "thit-heo", name: "Thịt thăn heo luộc", unit: "100g", gramsPerUnit: 100, kcal: 180, p: 27, c: 0, f: 7.5, price: 15000, keys: ["thit heo", "thit than", "thit luoc", "thit lon", "nac vai"] },
  { id: "thit-kho-tau", name: "Thịt kho tàu (thịt kho trứng)", unit: "phần (150g)", gramsPerUnit: 150, kcal: 330, p: 24, c: 8, f: 22, price: 24000, keys: ["thit kho tau", "thit kho trung", "thit kho"] },
  { id: "suon-xao", name: "Sườn xào chua ngọt", unit: "phần (150g)", gramsPerUnit: 150, kcal: 345, p: 22, c: 18, f: 20, price: 28000, keys: ["suon xao", "suon non", "suon rim", "suon nuong"] },
  { id: "tom-tuoi", name: "Tôm thẻ luộc / rim", unit: "100g", gramsPerUnit: 100, kcal: 105, p: 22, c: 1, f: 1.2, price: 21000, keys: ["tom the", "tom su", "tom rim", "tom"] },
  { id: "muc-tuoi", name: "Mực hấp / xào", unit: "100g", gramsPerUnit: 100, kcal: 95, p: 16, c: 3, f: 1.5, price: 28000, keys: ["muc hap", "muc xao", "muc ong", "con muc"] },
  { id: "dau-phu", name: "Đậu phụ trắng", unit: "bìa (100g)", gramsPerUnit: 100, kcal: 82, p: 8.5, c: 2, f: 4.5, price: 4000, keys: ["dau phu", "dau hu"] },
  { id: "gio-lua", name: "Giò lụa / Chả lụa", unit: "miếng (50g)", gramsPerUnit: 50, kcal: 115, p: 10.5, c: 2, f: 7, price: 10000, keys: ["gio lua", "cha lua"] },
  { id: "xuc-xich", name: "Xúc xích", unit: "cây (50g)", gramsPerUnit: 50, kcal: 150, p: 6.5, c: 3, f: 12, price: 10000, keys: ["xuc xich"] },
  // Món ăn Việt Nam hoàn chỉnh
  { id: "pho-bo", name: "Phở bò tái chín", unit: "tô", gramsPerUnit: 450, kcal: 440, p: 26, c: 56, f: 12, price: 45000, keys: ["pho bo", "pho tai", "pho"] },
  { id: "pho-ga", name: "Phở gà ta", unit: "tô", gramsPerUnit: 450, kcal: 410, p: 27, c: 54, f: 9, price: 40000, keys: ["pho ga"] },
  { id: "bun-bo-hue", name: "Bún bò Huế", unit: "tô", gramsPerUnit: 500, kcal: 540, p: 29, c: 60, f: 19, price: 45000, keys: ["bun bo hue", "bun bo"] },
  { id: "bun-rieu", name: "Bún riêu cua", unit: "tô", gramsPerUnit: 480, kcal: 430, p: 22, c: 55, f: 13, price: 38000, keys: ["bun rieu"] },
  { id: "bun-cha", name: "Bún chả / Bún thịt nướng", unit: "phần", gramsPerUnit: 400, kcal: 520, p: 24, c: 62, f: 18, price: 40000, keys: ["bun cha", "bun thit nuong", "bun thit", "bun"] },
  { id: "hu-tieu", name: "Hủ tiếu Nam Vang / thịt", unit: "tô", gramsPerUnit: 450, kcal: 420, p: 22, c: 58, f: 10, price: 40000, keys: ["hu tieu", "hu tiu"] },
  { id: "mi-quang", name: "Mì Quảng tôm thịt", unit: "tô", gramsPerUnit: 420, kcal: 480, p: 25, c: 58, f: 15, price: 40000, keys: ["mi quang"] },
  { id: "mien-ga", name: "Miến gà", unit: "tô", gramsPerUnit: 400, kcal: 330, p: 22, c: 46, f: 6, price: 38000, keys: ["mien ga", "mien luon", "mien"] },
  { id: "com-tam", name: "Cơm tấm sườn bì chả", unit: "đĩa", gramsPerUnit: 420, kcal: 650, p: 32, c: 76, f: 24, price: 45000, keys: ["com tam", "com suon"] },
  { id: "com-chien", name: "Cơm chiên Dương Châu / trứng", unit: "đĩa", gramsPerUnit: 350, kcal: 560, p: 17, c: 74, f: 21, price: 38000, keys: ["com chien", "com rang"] },
  { id: "xoi-man", name: "Xôi mặn / Xôi xéo", unit: "gói", gramsPerUnit: 220, kcal: 450, p: 14, c: 68, f: 13, price: 20000, keys: ["xoi man", "xoi xeo", "xoi ga", "xoi"] },
  { id: "banh-mi", name: "Bánh mì thịt / ốp la", unit: "ổ", gramsPerUnit: 180, kcal: 380, p: 16, c: 48, f: 13, price: 22000, keys: ["banh mi thit", "banh mi op la", "banh mi"] },
  { id: "banh-cuon", name: "Bánh cuốn chả lụa", unit: "đĩa", gramsPerUnit: 250, kcal: 340, p: 13, c: 52, f: 9, price: 30000, keys: ["banh cuon", "banh uot"] },
  { id: "banh-bao", name: "Bánh bao nhân thịt trứng", unit: "cái", gramsPerUnit: 150, kcal: 320, p: 12, c: 46, f: 9, price: 18000, keys: ["banh bao"] },
  { id: "banh-xeo", name: "Bánh xèo tôm thịt", unit: "cái", gramsPerUnit: 200, kcal: 360, p: 14, c: 42, f: 15, price: 25000, keys: ["banh xeo"] },
  { id: "banh-chung", name: "Bánh chưng / Bánh tét", unit: "miếng (150g)", gramsPerUnit: 150, kcal: 350, p: 10, c: 55, f: 10, price: 18000, keys: ["banh chung", "banh tet"] },
  { id: "goi-cuon", name: "Gỏi cuốn tôm thịt", unit: "cuốn", gramsPerUnit: 80, kcal: 85, p: 6, c: 12, f: 1.5, price: 9000, keys: ["goi cuon", "nem cuon"] },
  { id: "nem-ran", name: "Nem rán / Chả giò", unit: "cuốn", gramsPerUnit: 45, kcal: 125, p: 5, c: 11, f: 6.8, price: 7000, keys: ["nem ran", "cha gio"] },
  { id: "chao-ga", name: "Cháo gà / Cháo thịt bằm", unit: "tô", gramsPerUnit: 350, kcal: 245, p: 16, c: 34, f: 5, price: 28000, keys: ["chao ga", "chao thit", "chao long", "chao"] },
  { id: "mi-tom", name: "Mì tôm / Mì gói", unit: "gói (75g)", gramsPerUnit: 75, kcal: 350, p: 7, c: 51, f: 13, price: 5000, keys: ["mi tom", "mi goi", "mi an lien"] },
  { id: "canh-chua", name: "Canh chua cá / rau", unit: "tô", gramsPerUnit: 300, kcal: 110, p: 9, c: 12, f: 3, price: 15000, keys: ["canh chua"] },
  { id: "kim-chi", name: "Kim chi cải thảo nhà làm", unit: "100g", gramsPerUnit: 100, kcal: 23, p: 1.5, c: 4, f: 0.3, salt: 0.65, price: 7000, keys: ["kim chi", "kimchi", "kim chi cai thao"] },
  { id: "canh-kim-chi", name: "Canh kim chi đậu phụ", unit: "tô", gramsPerUnit: 320, kcal: 125, p: 9, c: 11, f: 4.5, salt: 1.4, price: 16000, keys: ["canh kim chi"] },
  { id: "rau-xao", name: "Rau muống xào tỏi / rau luộc", unit: "đĩa (150g)", gramsPerUnit: 150, kcal: 85, p: 3.5, c: 7, f: 4.5, price: 10000, keys: ["rau muong", "rau xao", "rau luoc", "bong cai"] },
  // Trái cây & hạt
  { id: "chuoi", name: "Chuối chín", unit: "quả", gramsPerUnit: 115, kcal: 105, p: 1.3, c: 27, f: 0.3, price: 3000, keys: ["chuoi"] },
  { id: "tao", name: "Táo tươi", unit: "quả", gramsPerUnit: 160, kcal: 82, p: 0.4, c: 22, f: 0.2, price: 8000, keys: ["tao"] },
  { id: "oi", name: "Ổi tươi", unit: "quả (150g)", gramsPerUnit: 150, kcal: 102, p: 3.8, c: 21, f: 1.4, price: 5000, keys: ["qua oi", "trai oi", "oi"] },
  { id: "dua-hau", name: "Dưa hấu", unit: "miếng (200g)", gramsPerUnit: 200, kcal: 60, p: 1.2, c: 15, f: 0.3, price: 5000, keys: ["dua hau"] },
  { id: "xoai", name: "Xoài chín", unit: "quả (250g)", gramsPerUnit: 250, kcal: 150, p: 2, c: 37, f: 0.9, price: 12000, keys: ["xoai"] },
  { id: "cam", name: "Cam tươi", unit: "quả (150g)", gramsPerUnit: 150, kcal: 70, p: 1.4, c: 17, f: 0.2, price: 6000, keys: ["qua cam", "trai cam", "nuoc cam"] },
  { id: "buoi", name: "Bưởi tươi", unit: "múi (80g)", gramsPerUnit: 80, kcal: 32, p: 0.6, c: 8, f: 0.1, price: 4000, keys: ["buoi"] },
  { id: "thanh-long", name: "Thanh long", unit: "nửa quả (200g)", gramsPerUnit: 200, kcal: 120, p: 2.4, c: 26, f: 0.8, price: 7000, keys: ["thanh long"] },
  { id: "bo-trai", name: "Quả bơ tươi", unit: "nửa quả (100g)", gramsPerUnit: 100, kcal: 160, p: 2, c: 8.5, f: 14.7, price: 10000, keys: ["qua bo", "trai bo", "bo sap"] },
  { id: "hat-dieu", name: "Hạt điều / Hạnh nhân", unit: "nắm (30g)", gramsPerUnit: 30, kcal: 170, p: 5.5, c: 9, f: 13.5, price: 12000, keys: ["hat dieu", "hanh nhan", "dau phong", "lac rang"] },
  // Đồ uống & Sữa & Gym
  { id: "sua-chua", name: "Sữa chua không đường", unit: "hộp", gramsPerUnit: 100, kcal: 68, p: 4, c: 6, f: 3, price: 7000, keys: ["sua chua"] },
  { id: "sua-tuoi", name: "Sữa tươi không đường", unit: "hộp 180ml", gramsPerUnit: 180, kcal: 110, p: 5.6, c: 8.5, f: 6, price: 8000, keys: ["sua tuoi", "sua"] },
  { id: "sua-dau-nanh", name: "Sữa đậu nành ít đường", unit: "ly 250ml", gramsPerUnit: 250, kcal: 105, p: 7, c: 10, f: 4, price: 8000, keys: ["sua dau nanh", "dau nanh"] },
  { id: "whey", name: "Whey Protein", unit: "muỗng", gramsPerUnit: 32, kcal: 120, p: 24, c: 3, f: 1.5, price: 22000, keys: ["whey", "protein"] },
  { id: "ca-phe-sua", name: "Cà phê sữa đá", unit: "ly", gramsPerUnit: 250, kcal: 180, p: 3, c: 28, f: 6, price: 20000, keys: ["ca phe sua", "cafe sua", "bac xiu"] },
  { id: "ca-phe-den", name: "Cà phê đen ít đường", unit: "ly", gramsPerUnit: 200, kcal: 45, p: 0.3, c: 11, f: 0, price: 15000, keys: ["ca phe den", "cafe den", "ca phe"] },
  { id: "tra-sua", name: "Trà sữa trân châu", unit: "ly", gramsPerUnit: 450, kcal: 380, p: 4, c: 68, f: 10, price: 35000, keys: ["tra sua"] },
  { id: "tra-dao", name: "Trà đào / Trà vải", unit: "ly", gramsPerUnit: 350, kcal: 145, p: 0.5, c: 36, f: 0, price: 25000, keys: ["tra dao", "tra vai", "tra chanh", "tra tac"] },
  { id: "nuoc-dua", name: "Nước dừa tươi", unit: "trái (350ml)", gramsPerUnit: 350, kcal: 68, p: 2.4, c: 14, f: 0.7, price: 15000, keys: ["nuoc dua"] },
  { id: "nuoc-mia", name: "Nước mía", unit: "ly (350ml)", gramsPerUnit: 350, kcal: 180, p: 0.5, c: 44, f: 0, price: 10000, keys: ["nuoc mia"] },
  { id: "nuoc-ngot", name: "Nước ngọt có gas (Coca/Pepsi)", unit: "lon 330ml", gramsPerUnit: 330, kcal: 140, p: 0, c: 36, f: 0, price: 10000, keys: ["coca", "pepsi", "nuoc ngot", "sting"] },
  { id: "bia", name: "Bia lon", unit: "lon 330ml", gramsPerUnit: 330, kcal: 145, p: 1.5, c: 12, f: 0, price: 16000, keys: ["lon bia", "ly bia", "bia"] },
  // Gia vị / Muối / Nước chấm (tính chuẩn gam muối)
  { id: "muoi-an", name: "Muối ăn", unit: "thìa cà phê (5g)", gramsPerUnit: 5, kcal: 0, p: 0, c: 0, f: 0, salt: 5.0, price: 200, keys: ["muoi an", "muoi bien", "muoi"] },
  { id: "nuoc-mam", name: "Nước mắm", unit: "thìa canh (15ml)", gramsPerUnit: 15, kcal: 6, p: 1.2, c: 0.3, f: 0, salt: 1.6, price: 800, keys: ["nuoc mam", "mam"] },
  { id: "nuoc-tuong", name: "Nước tương (xì dầu)", unit: "thìa canh (15ml)", gramsPerUnit: 15, kcal: 8, p: 1.1, c: 0.9, f: 0, salt: 1.4, price: 700, keys: ["nuoc tuong", "xi dau"] }
];

// Bảng định lượng gam muối chuẩn cho từng món Việt (1 phần chuẩn)
const FOOD_SALT_MAP = {
  "khoai-lang": 0.08, "khoai-tay": 0.02, "khoai-mi": 0.05, "bap-luoc": 0.05,
  "com-trang": 0.02, "com-gao-lut": 0.02, "yen-mach": 0.02, "banh-mi-den": 0.45, "banh-gao-lut": 0.08,
  "trung-ga": 0.18, "trung-op-la": 0.45, "trung-vit-lon": 0.55, "trung-cut": 0.04,
  "uc-ga": 0.55, "dui-ga": 0.75, "ca-loc": 1.45, "ca-hoi": 0.55, "ca-thu": 1.25, "ca-basa": 0.55,
  "thit-bo": 0.85, "thit-heo": 0.55, "thit-kho-tau": 1.65, "suon-xao": 1.55,
  "tom-tuoi": 0.65, "muc-tuoi": 0.5, "dau-phu": 0.15, "gio-lua": 0.95, "xuc-xich": 1.15,
  "pho-bo": 2.9, "pho-ga": 2.6, "bun-bo-hue": 3.3, "bun-rieu": 2.7, "bun-cha": 2.4,
  "hu-tieu": 2.7, "mi-quang": 2.5, "mien-ga": 2.2, "com-tam": 2.2, "com-chien": 2.1,
  "xoi-man": 1.6, "banh-mi": 1.85, "banh-cuon": 1.5, "banh-bao": 1.1, "banh-xeo": 1.35,
  "banh-chung": 1.2, "goi-cuon": 0.55, "nem-ran": 0.45, "chao-ga": 1.4, "mi-tom": 3.6,
  "canh-chua": 1.5, "rau-xao": 0.9,
  "chuoi": 0.01, "tao": 0.01, "oi": 0.01, "dua-hau": 0.01, "xoai": 0.01,
  "cam": 0.01, "buoi": 0.01, "thanh-long": 0.01, "bo-trai": 0.02, "hat-dieu": 0.18,
  "sua-chua": 0.12, "sua-tuoi": 0.2, "sua-dau-nanh": 0.18, "whey": 0.25,
  "ca-phe-sua": 0.1, "ca-phe-den": 0.02, "tra-sua": 0.18, "tra-dao": 0.05,
  "nuoc-dua": 0.22, "nuoc-mia": 0.02, "nuoc-ngot": 0.08, "bia": 0.04
};


const UNIT_DEFAULT_GRAMS = {
  cu: 130, qua: 130, trai: 130, chen: 150, bat: 180, to: 420,
  dia: 250, phan: 220, suat: 250, o: 180, cai: 90, chiec: 90,
  mieng: 80, lat: 40, khuc: 140, con: 120, ly: 250, coc: 250,
  chai: 350, lon: 330, hop: 120, goi: 80, bia: 100, muong: 20, thia: 15, nam: 30, mui: 80, cuon: 75
};

window.BepData = Object.assign(window.BepData || {}, { FOOD_CALORIES, FOOD_SALT_MAP, UNIT_DEFAULT_GRAMS });
