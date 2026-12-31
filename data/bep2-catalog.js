"use strict";

(function () {
  /* ============================================================
     BẾP NHÀ MÌNH 2.0 — CHUẨN HÓA NGUYÊN LIỆU, ĐƠN VỊ & MÓN LẺ
     Mỗi nguyên liệu có 1 đơn vị chuẩn (canonicalUnit) và hệ số quy đổi rõ ràng.
     Không quy đổi được → trả lỗi để báo người dùng, tuyệt đối không tự đoán.
  ============================================================ */
  const CATEGORY_LABELS = {
    "rau-cu": "Rau củ",
    "thit-ca": "Thịt cá",
    "gia-vi": "Gia vị",
    "do-kho": "Đồ khô",
    "khac": "Khác"
  };

  const INGREDIENT_CATALOG = [
    // Thịt cá & Đạm động vật / Đậu
    { id: "uc-ga", name: "Ức gà phi lê", category: "thit-ca", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "miếng": 170 }, pricePerUnit: 95, aliases: ["uc ga", "ga phi le", "thit ga", "dui ga"] },
    { id: "thit-nac-vai", name: "Thịt heo nạc vai", category: "thit-ca", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000 }, pricePerUnit: 145, aliases: ["thit heo", "nac vai", "thit lon", "thit bam", "thit nac bam", "thit nac vai"] },
    { id: "thit-than-heo", name: "Thịt thăn heo nạc", category: "thit-ca", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000 }, pricePerUnit: 150, aliases: ["thit than", "than heo", "thit than heo"] },
    { id: "thit-bo", name: "Thịt bò thăn", category: "thit-ca", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000 }, pricePerUnit: 400, aliases: ["thit bo", "bo than"] },
    { id: "ca-loc", name: "Cá lóc cắt khúc", category: "thit-ca", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "khúc": 160, "con": 600 }, pricePerUnit: 96, aliases: ["ca loc", "ca qua"] },
    { id: "tom-the", name: "Tôm thẻ tươi", category: "thit-ca", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000 }, pricePerUnit: 210, aliases: ["tom", "tom the", "tom tuoi", "tom su"] },
    { id: "tom-kho", name: "Tôm khô", category: "do-kho", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "gói": 50 }, pricePerUnit: 650, aliases: ["tom kho"] },
    { id: "trung-ga", name: "Trứng gà ta", category: "thit-ca", canonicalUnit: "quả", unitFactors: { "quả": 1, "chục": 10, "vỉ": 10 }, pricePerUnit: 4000, aliases: ["trung ga", "trung"] },
    { id: "trung-cut", name: "Trứng cút", category: "thit-ca", canonicalUnit: "quả", unitFactors: { "quả": 1, "chục": 10, "vỉ": 30 }, pricePerUnit: 1000, aliases: ["trung cut"] },
    { id: "dau-phu", name: "Đậu phụ trắng", category: "thit-ca", canonicalUnit: "bìa", unitFactors: { "bìa": 1, "miếng": 1, g: 0.01, kg: 10 }, pricePerUnit: 4000, aliases: ["dau phu", "dau hu", "dau phu trang"] },
    { id: "dau-phu-non", name: "Đậu phụ non", category: "thit-ca", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "hộp": 300, "bìa": 150, "miếng": 150 }, pricePerUnit: 60, aliases: ["dau phu non", "tau hu non"] },
    { id: "gio-song", name: "Giò sống / Mọc tươi", category: "thit-ca", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "gói": 200 }, pricePerUnit: 160, aliases: ["gio song", "moc", "cha lua", "gio lua"] },

    // Rau củ & Trái cây
    { id: "ca-chua", name: "Cà chua chín", category: "rau-cu", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "quả": 110 }, pricePerUnit: 25, aliases: ["ca chua"] },
    { id: "rau-ngot", name: "Rau ngót tươi", category: "rau-cu", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "bó": 200 }, pricePerUnit: 45, aliases: ["rau ngot"] },
    { id: "rau-muong", name: "Rau muống", category: "rau-cu", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "bó": 300 }, pricePerUnit: 14, aliases: ["rau muong"] },
    { id: "dua-chuot", name: "Dưa chuột / Dưa leo", category: "rau-cu", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "quả": 120 }, pricePerUnit: 30, aliases: ["dua chuot", "dua leo"] },
    { id: "dua-thom", name: "Dứa (thơm)", category: "rau-cu", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "quả": 500 }, pricePerUnit: 40, aliases: ["dua", "thom", "dua got san"] },
    { id: "bi-do", name: "Bí đỏ", category: "rau-cu", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "quả": 500, "miếng": 300 }, pricePerUnit: 24, aliases: ["bi do", "bi ngo"] },
    { id: "cai-chip", name: "Rau cải chíp", category: "rau-cu", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "bó": 250 }, pricePerUnit: 32, aliases: ["cai chip", "cai thia"] },
    { id: "cai-thao", name: "Cải thảo", category: "rau-cu", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "bắp": 700, "bó": 700 }, pricePerUnit: 28, aliases: ["cai thao"] },
    { id: "muop-huong", name: "Mướp hương", category: "rau-cu", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "quả": 200 }, pricePerUnit: 25, aliases: ["muop", "muop huong"] },
    { id: "mong-toi", name: "Rau mồng tơi", category: "rau-cu", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "bó": 200 }, pricePerUnit: 25, aliases: ["mong toi", "rau mong toi"] },
    { id: "hoa-thien-ly", name: "Hoa thiên lý", category: "rau-cu", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "bó": 200 }, pricePerUnit: 125, aliases: ["hoa thien ly", "thien ly"] },
    { id: "dau-bap", name: "Đậu bắp", category: "rau-cu", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "bó": 200, "gói": 200 }, pricePerUnit: 35, aliases: ["dau bap"] },
    { id: "gia-do", name: "Giá đỗ", category: "rau-cu", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "gói": 200 }, pricePerUnit: 25, aliases: ["gia do"] },
    { id: "dau-rong", name: "Đậu rồng", category: "rau-cu", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "bó": 200, "gói": 200 }, pricePerUnit: 45, aliases: ["dau rong"] },
    { id: "rau-song", name: "Rau sống & xà lách", category: "rau-cu", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "bó": 200 }, pricePerUnit: 35, aliases: ["rau song", "xa lach", "rau thom"] },
    { id: "nam-kim-cham", name: "Nấm kim châm", category: "rau-cu", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "gói": 150 }, pricePerUnit: 115, aliases: ["nam kim cham"] },
    { id: "nam-huong", name: "Nấm hương", category: "do-kho", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "gói": 50 }, pricePerUnit: 300, aliases: ["nam huong", "nam dong co"] },
    { id: "kim-chi", name: "Kim chi cải thảo", category: "rau-cu", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "hộp": 500 }, pricePerUnit: 70, aliases: ["kim chi", "kimchi"] },
    { id: "dua-cai-chua", name: "Dưa cải muối chua", category: "rau-cu", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "gói": 300 }, pricePerUnit: 40, aliases: ["dua cai chua", "dua chua"] },
    { id: "khoai-lang", name: "Khoai lang", category: "rau-cu", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "củ": 130 }, pricePerUnit: 30, aliases: ["khoai lang", "khoai mat"] },
    { id: "chuoi", name: "Chuối chín", category: "rau-cu", canonicalUnit: "quả", unitFactors: { "quả": 1, "nải": 12 }, pricePerUnit: 3000, aliases: ["chuoi"] },
    { id: "hanh-la", name: "Hành lá & rau mùi", category: "rau-cu", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "bó": 50 }, pricePerUnit: 60, aliases: ["hanh la", "hanh ngo", "rau mui", "rau om"] },
    { id: "sau-chanh", name: "Sấu / Chanh tươi", category: "rau-cu", canonicalUnit: "quả", unitFactors: { "quả": 1, g: 0.03 }, pricePerUnit: 1500, aliases: ["sau", "chanh", "me chin"] },

    // Đồ khô & Tinh bột & Sữa
    { id: "gao", name: "Gạo ST25 / gạo lứt", category: "do-kho", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "gói": 1000, "chén": 75 }, pricePerUnit: 32, aliases: ["gao", "gao st25", "gao lut", "com"] },
    { id: "yen-mach", name: "Yến mạch cán dẹt", category: "do-kho", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "gói": 500 }, pricePerUnit: 95, aliases: ["yen mach"] },
    { id: "banh-mi-den", name: "Bánh mì nguyên cám / lát", category: "do-kho", canonicalUnit: "lát", unitFactors: { "lát": 1, "gói": 10, "ổ": 4 }, pricePerUnit: 4000, aliases: ["banh mi", "banh mi den", "banh mi nguyen cam"] },
    { id: "banh-trang", name: "Bánh tráng & bún tươi", category: "do-kho", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "gói": 200 }, pricePerUnit: 55, aliases: ["banh trang", "bun tuoi", "bun"] },
    { id: "banh-pho", name: "Bánh phở / Miến dong", category: "do-kho", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "gói": 250 }, pricePerUnit: 50, aliases: ["banh pho", "mien", "mien dong", "banh cuon"] },
    { id: "hat-sen", name: "Hạt sen", category: "do-kho", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "gói": 100 }, pricePerUnit: 180, aliases: ["hat sen"] },
    { id: "sua-chua", name: "Sữa chua không đường", category: "do-kho", canonicalUnit: "hộp", unitFactors: { "hộp": 1, "vỉ": 4, g: 0.01 }, pricePerUnit: 7000, aliases: ["sua chua"] },
    { id: "sua-dau-nanh", name: "Sữa tươi / Sữa đậu nành", category: "do-kho", canonicalUnit: "ml", unitFactors: { ml: 1, l: 1000, "hộp": 180, "ly": 250 }, pricePerUnit: 36, aliases: ["sua tuoi", "sua dau nanh", "sua"] },
    { id: "hat-dieu", name: "Hạt điều / Hạnh nhân", category: "do-kho", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "gói": 100 }, pricePerUnit: 380, aliases: ["hat dieu", "hanh nhan", "me rang", "lac"] },
    { id: "nuoc-dua", name: "Nước dừa tươi", category: "do-kho", canonicalUnit: "ml", unitFactors: { ml: 1, l: 1000, "quả": 300, "hộp": 330 }, pricePerUnit: 45, aliases: ["nuoc dua"] },

    // Gia vị
    { id: "gung-toi-hanh", name: "Gừng, tỏi, hành tím, sả", category: "gia-vi", canonicalUnit: "g", unitFactors: { g: 1, kg: 1000, "gói": 100, "củ": 30, "phần": 20 }, pricePerUnit: 80, aliases: ["gung", "toi", "hanh tim", "sa", "ot", "la chanh", "gia vi tuoi"] },
    { id: "nuoc-mam", name: "Nước mắm ngon", category: "gia-vi", canonicalUnit: "ml", unitFactors: { ml: 1, l: 1000, "chai": 500, "thìa": 15 }, pricePerUnit: 65, aliases: ["nuoc mam", "mam"] },
    { id: "nuoc-tuong", name: "Nước tương (xì dầu)", category: "gia-vi", canonicalUnit: "ml", unitFactors: { ml: 1, l: 1000, "chai": 500, "thìa": 15 }, pricePerUnit: 50, aliases: ["nuoc tuong", "xi dau"] },
    { id: "dau-an", name: "Dầu ăn / Mật ong / Gia vị cơ bản", category: "gia-vi", canonicalUnit: "ml", unitFactors: { ml: 1, l: 1000, "chai": 1000, "thìa": 15 }, pricePerUnit: 55, aliases: ["dau an", "mat ong", "duong", "muoi", "tieu"] }
  ];

  const INGREDIENT_BY_ID = Object.fromEntries(INGREDIENT_CATALOG.map((x) => [x.id, x]));

  const INGREDIENT_EXACT_ALIASES = {
    "uc-ga": ["ức gà", "ức gà phi lê", "gà phi lê", "thịt gà", "đùi gà"],
    "thit-nac-vai": ["thịt heo", "thịt nạc vai", "nạc vai", "thịt lợn", "thịt bằm", "thịt nạc bằm", "thịt heo nạc vai"],
    "thit-than-heo": ["thịt thăn", "thăn heo", "thịt thăn heo", "thịt thăn heo nạc"],
    "thit-bo": ["thịt bò", "bò thăn", "thịt bò thăn"],
    "ca-loc": ["cá lóc", "cá quả", "cá lóc cắt khúc"],
    "tom-the": ["tôm", "tôm thẻ", "tôm tươi", "tôm thẻ tươi", "tôm sú"],
    "tom-kho": ["tôm khô"],
    "trung-ga": ["trứng", "trứng gà", "trứng gà ta"],
    "trung-cut": ["trứng cút"],
    "dau-phu": ["đậu phụ", "đậu hũ", "đậu phụ trắng", "đậu hũ trắng"],
    "dau-phu-non": ["đậu phụ non", "tàu hũ non"],
    "gio-song": ["giò sống", "mọc", "mọc tươi", "chả lụa", "giò lụa"],
    "ca-chua": ["cà chua", "cà chua chín"],
    "rau-ngot": ["rau ngót", "rau ngót tươi"],
    "rau-muong": ["rau muống"],
    "dua-chuot": ["dưa chuột", "dưa leo"],
    "dua-thom": ["dứa", "thơm", "dứa gọt sẵn"],
    "bi-do": ["bí đỏ", "bí ngô"],
    "cai-chip": ["cải chíp", "rau cải chíp", "cải thìa"],
    "cai-thao": ["cải thảo"],
    "muop-huong": ["mướp", "mướp hương"],
    "mong-toi": ["mồng tơi", "rau mồng tơi"],
    "hoa-thien-ly": ["hoa thiên lý", "thiên lý"],
    "dau-bap": ["đậu bắp"],
    "gia-do": ["giá đỗ", "giá"],
    "dau-rong": ["đậu rồng"],
    "rau-song": ["rau sống", "xà lách", "rau thơm"],
    "nam-kim-cham": ["nấm kim châm"],
    "nam-huong": ["nấm hương", "nấm đông cô"],
    "kim-chi": ["kim chi", "kimchi", "kim chi cải thảo"],
    "dua-cai-chua": ["dưa cải chua", "dưa chua", "dưa cải muối chua"],
    "khoai-lang": ["khoai lang", "khoai mật"],
    "chuoi": ["chuối", "chuối chín"],
    "hanh-la": ["hành lá", "hành ngò", "rau mùi", "rau ôm"],
    "sau-chanh": ["sấu", "chanh", "chanh tươi", "me chín"],
    "gao": ["gạo", "gạo st25", "gạo lứt"],
    "yen-mach": ["yến mạch", "yến mạch cán dẹt"],
    "banh-mi-den": ["bánh mì", "bánh mì đen", "bánh mì nguyên cám", "bánh mì lát"],
    "banh-trang": ["bánh tráng", "bún tươi", "bún"],
    "banh-pho": ["bánh phở", "miến", "miến dong", "bánh cuốn"],
    "hat-sen": ["hạt sen"],
    "sua-chua": ["sữa chua", "sữa chua không đường"],
    "sua-dau-nanh": ["sữa tươi", "sữa đậu nành", "sữa"],
    "hat-dieu": ["hạt điều", "hạnh nhân", "mè rang", "lạc"],
    "nuoc-dua": ["nước dừa", "nước dừa tươi"],
    "gung-toi-hanh": ["gừng", "tỏi", "hành tím", "sả", "ớt", "lá chanh", "gia vị tươi"],
    "nuoc-mam": ["nước mắm", "nước mắm ngon", "mắm"],
    "nuoc-tuong": ["nước tương", "xì dầu"],
    "dau-an": ["dầu ăn", "mật ong", "đường", "muối", "tiêu"]
  };

  INGREDIENT_CATALOG.forEach((it) => {
    if (INGREDIENT_EXACT_ALIASES[it.id]) it.exactAliases = INGREDIENT_EXACT_ALIASES[it.id];
  });

  function normText(str) {
    if (window.Bep2Matcher) return window.Bep2Matcher.normalizeName(str);
    return String(str || "").normalize("NFC").toLowerCase().replace(/\s+/g, " ").trim();
  }

  function findIngredientByName(name) {
    if (!name || !String(name).trim()) return null;
    if (window.Bep2Matcher) {
      const res = window.Bep2Matcher.matchExact(name, INGREDIENT_CATALOG);
      return res.item || null;
    }
    const q = normText(name);
    for (const item of INGREDIENT_CATALOG) {
      if (item.id === q || normText(item.name) === q) return item;
    }
    return null;
  }

  function normalizeUnitKey(unit) {
    const u = String(unit || "").trim().toLowerCase();
    const map = {
      "gram": "g", "gr": "g", "g": "g",
      "kg": "kg", "kí": "kg", "ký": "kg", "kilogram": "kg",
      "ml": "ml", "l": "l", "lít": "l", "lit": "l",
      "qua": "quả", "quả": "quả", "trái": "quả", "trai": "quả",
      "bia": "bìa", "bìa": "bìa",
      "bo": "bó", "bó": "bó",
      "goi": "gói", "gói": "gói",
      "phan": "phần", "phần": "phần",
      "cu": "củ", "củ": "củ",
      "hop": "hộp", "hộp": "hộp",
      "chai": "chai", "lat": "lát", "lát": "lát",
      "chen": "chén", "chén": "chén",
      "vi": "vỉ", "vỉ": "vỉ",
      "chuc": "chục", "chục": "chục",
      "thia": "thìa", "thìa": "thìa",
      "mieng": "miếng", "miếng": "miếng",
      "khuc": "khúc", "khúc": "khúc",
      "con": "con", "bap": "bắp", "bắp": "bắp",
      "nai": "nải", "nải": "nải", "o": "ổ", "ổ": "ổ",
      "ly": "ly"
    };
    return map[u] || u;
  }

  /**
   * Quy đổi số lượng từ đơn vị nhập sang đơn vị chuẩn của nguyên liệu.
   * Nếu không có hệ số quy đổi rõ ràng → trả ok:false (KHÔNG TỰ ĐOÁN).
   */
  function convertToCanonical(ingredientId, qty, rawUnit) {
    const num = Number(qty);
    if (!Number.isFinite(num) || num < 0) {
      return { ok: false, reason: "Số lượng không hợp lệ." };
    }
    const unit = normalizeUnitKey(rawUnit);
    const entry = INGREDIENT_BY_ID[ingredientId];
    if (!entry) {
      return { ok: true, qty: num, unit, canonicalUnit: unit, uncataloged: true };
    }
    if (!unit) {
      return { ok: false, reason: `Chưa có đơn vị cho ${entry.name} (đơn vị chuẩn: ${entry.canonicalUnit}).`, canonicalUnit: entry.canonicalUnit };
    }
    if (unit === entry.canonicalUnit) {
      return { ok: true, qty: num, unit: entry.canonicalUnit, canonicalUnit: entry.canonicalUnit };
    }
    const factor = entry.unitFactors && entry.unitFactors[unit];
    if (typeof factor === "number" && factor > 0) {
      return {
        ok: true,
        qty: Math.round(num * factor * 1000) / 1000,
        unit: entry.canonicalUnit,
        canonicalUnit: entry.canonicalUnit,
        factorUsed: factor
      };
    }
    return {
      ok: false,
      canonicalUnit: entry.canonicalUnit,
      reason: `Không thể quy đổi "${rawUnit}" sang đơn vị chuẩn "${entry.canonicalUnit}" cho ${entry.name}. Vui lòng dùng đơn vị: ${Object.keys(entry.unitFactors || { [entry.canonicalUnit]: 1 }).join(", ")}.`
    };
  }

  function formatCanonicalQty(qty, unit) {
    const n = Number(qty) || 0;
    if (unit === "g" && n >= 1000) {
      return `${(n / 1000).toFixed(2).replace(/\.?0+$/, "")} kg`;
    }
    if (unit === "ml" && n >= 1000) {
      return `${(n / 1000).toFixed(2).replace(/\.?0+$/, "")} l`;
    }
    const rounded = Math.round(n * 10) / 10;
    return `${String(rounded).replace(/\.0$/, "")} ${unit}`;
  }

  /* ============================================================
     QUY TẮC ĐI CHỢ SÁT THỰC TẾ (ĐƠN VỊ BÁN, MIN, BƯỚC, GIÁ, HẠN)
     - Thịt/tôm/cá khúc: từ 300g, bước +100g (giá theo kg)
     - Cá con: theo con (min 1, +1)
     - Rau: theo bó; Củ quả: theo quả/củ
     - Trứng: vỉ 6 hoặc vỉ 10 (mặc định vỉ 10, sửa được)
     - Đậu phụ: theo miếng; Gia vị & gạo: theo gói/chai
  ============================================================ */
  const DEFAULT_BUY_RULE_OVERRIDES = {
    "uc-ga":        { sellUnit: "g",     minBuy: 300, step: 100, packSize: 1,    price: 95000,  shelfDays: 3 },
    "thit-nac-vai": { sellUnit: "g",     minBuy: 300, step: 100, packSize: 1,    price: 145000, shelfDays: 3 },
    "thit-than-heo":{ sellUnit: "g",     minBuy: 300, step: 100, packSize: 1,    price: 150000, shelfDays: 3 },
    "thit-bo":      { sellUnit: "g",     minBuy: 300, step: 100, packSize: 1,    price: 400000, shelfDays: 3 },
    "ca-loc":       { sellUnit: "g",     minBuy: 300, step: 100, packSize: 1,    price: 96000,  shelfDays: 2 },
    "tom-the":      { sellUnit: "g",     minBuy: 300, step: 100, packSize: 1,    price: 210000, shelfDays: 2 },
    "gio-song":     { sellUnit: "g",     minBuy: 300, step: 100, packSize: 1,    price: 160000, shelfDays: 4 },
    "trung-ga":     { sellUnit: "vỉ",    minBuy: 1,   step: 1,   packSize: 10,   price: 40000,  shelfDays: 14 },
    "trung-cut":    { sellUnit: "vỉ",    minBuy: 1,   step: 1,   packSize: 10,   price: 10000,  shelfDays: 14 },
    "dau-phu":      { sellUnit: "miếng", minBuy: 1,   step: 1,   packSize: 1,    price: 4000,   shelfDays: 3 },
    "dau-phu-non":  { sellUnit: "miếng", minBuy: 1,   step: 1,   packSize: 150,  price: 9000,   shelfDays: 4 },
    "ca-chua":      { sellUnit: "quả",   minBuy: 1,   step: 1,   packSize: 110,  price: 3000,   shelfDays: 5 },
    "rau-ngot":     { sellUnit: "bó",    minBuy: 1,   step: 1,   packSize: 200,  price: 9000,   shelfDays: 3 },
    "rau-muong":    { sellUnit: "bó",    minBuy: 1,   step: 1,   packSize: 300,  price: 5000,   shelfDays: 3 },
    "dua-chuot":    { sellUnit: "quả",   minBuy: 1,   step: 1,   packSize: 120,  price: 4000,   shelfDays: 5 },
    "dua-thom":     { sellUnit: "quả",   minBuy: 1,   step: 1,   packSize: 500,  price: 20000,  shelfDays: 5 },
    "bi-do":        { sellUnit: "quả",   minBuy: 1,   step: 1,   packSize: 500,  price: 12000,  shelfDays: 10 },
    "cai-chip":     { sellUnit: "bó",    minBuy: 1,   step: 1,   packSize: 250,  price: 8000,   shelfDays: 3 },
    "cai-thao":     { sellUnit: "bó",    minBuy: 1,   step: 1,   packSize: 700,  price: 20000,  shelfDays: 5 },
    "muop-huong":   { sellUnit: "quả",   minBuy: 1,   step: 1,   packSize: 200,  price: 5000,   shelfDays: 4 },
    "mong-toi":     { sellUnit: "bó",    minBuy: 1,   step: 1,   packSize: 200,  price: 5000,   shelfDays: 3 },
    "hoa-thien-ly": { sellUnit: "bó",    minBuy: 1,   step: 1,   packSize: 200,  price: 25000,  shelfDays: 3 },
    "dau-bap":      { sellUnit: "bó",    minBuy: 1,   step: 1,   packSize: 200,  price: 7000,   shelfDays: 4 },
    "gia-do":       { sellUnit: "gói",   minBuy: 1,   step: 1,   packSize: 200,  price: 5000,   shelfDays: 2 },
    "dau-rong":     { sellUnit: "bó",    minBuy: 1,   step: 1,   packSize: 200,  price: 9000,   shelfDays: 4 },
    "rau-song":     { sellUnit: "bó",    minBuy: 1,   step: 1,   packSize: 200,  price: 7000,   shelfDays: 3 },
    "nam-kim-cham": { sellUnit: "gói",   minBuy: 1,   step: 1,   packSize: 150,  price: 17000,  shelfDays: 5 },
    "nam-huong":    { sellUnit: "gói",   minBuy: 1,   step: 1,   packSize: 50,   price: 15000,  shelfDays: 120 },
    "kim-chi":      { sellUnit: "hộp",   minBuy: 1,   step: 1,   packSize: 500,  price: 35000,  shelfDays: 14 },
    "dua-cai-chua": { sellUnit: "gói",   minBuy: 1,   step: 1,   packSize: 300,  price: 12000,  shelfDays: 10 },
    "khoai-lang":   { sellUnit: "củ",    minBuy: 1,   step: 1,   packSize: 130,  price: 4000,   shelfDays: 14 },
    "chuoi":        { sellUnit: "quả",   minBuy: 1,   step: 1,   packSize: 1,    price: 3000,   shelfDays: 4 },
    "hanh-la":      { sellUnit: "bó",    minBuy: 1,   step: 1,   packSize: 50,   price: 3000,   shelfDays: 4 },
    "sau-chanh":    { sellUnit: "quả",   minBuy: 1,   step: 1,   packSize: 1,    price: 1500,   shelfDays: 7 },
    "gao":          { sellUnit: "gói",   minBuy: 1,   step: 1,   packSize: 1000, price: 32000,  shelfDays: 90 },
    "yen-mach":     { sellUnit: "gói",   minBuy: 1,   step: 1,   packSize: 500,  price: 48000,  shelfDays: 180 },
    "banh-mi-den":  { sellUnit: "gói",   minBuy: 1,   step: 1,   packSize: 10,   price: 40000,  shelfDays: 5 },
    "banh-trang":   { sellUnit: "gói",   minBuy: 1,   step: 1,   packSize: 200,  price: 11000,  shelfDays: 7 },
    "banh-pho":     { sellUnit: "gói",   minBuy: 1,   step: 1,   packSize: 250,  price: 13000,  shelfDays: 5 },
    "hat-sen":      { sellUnit: "gói",   minBuy: 1,   step: 1,   packSize: 100,  price: 18000,  shelfDays: 120 },
    "sua-chua":     { sellUnit: "vỉ",    minBuy: 1,   step: 1,   packSize: 4,    price: 28000,  shelfDays: 14 },
    "sua-dau-nanh": { sellUnit: "hộp",   minBuy: 1,   step: 1,   packSize: 180,  price: 7000,   shelfDays: 7 },
    "hat-dieu":     { sellUnit: "gói",   minBuy: 1,   step: 1,   packSize: 100,  price: 38000,  shelfDays: 120 },
    "nuoc-dua":     { sellUnit: "quả",   minBuy: 1,   step: 1,   packSize: 300,  price: 14000,  shelfDays: 3 },
    "tom-kho":      { sellUnit: "gói",   minBuy: 1,   step: 1,   packSize: 50,   price: 33000,  shelfDays: 90 },
    "gung-toi-hanh":{ sellUnit: "gói",   minBuy: 1,   step: 1,   packSize: 100,  price: 8000,   shelfDays: 10 },
    "nuoc-mam":     { sellUnit: "chai",  minBuy: 1,   step: 1,   packSize: 500,  price: 33000,  shelfDays: 180 },
    "nuoc-tuong":   { sellUnit: "chai",  minBuy: 1,   step: 1,   packSize: 500,  price: 25000,  shelfDays: 180 },
    "dau-an":       { sellUnit: "chai",  minBuy: 1,   step: 1,   packSize: 1000, price: 55000,  shelfDays: 180 }
  };

  function getDefaultBuyRule(ingId, fallbackItem) {
    const entry = ingId ? INGREDIENT_BY_ID[ingId] : null;
    if (ingId && DEFAULT_BUY_RULE_OVERRIDES[ingId]) {
      return { ...DEFAULT_BUY_RULE_OVERRIDES[ingId] };
    }
    const nameLower = normText((entry && entry.name) || (fallbackItem && fallbackItem.name) || "");
    const unit = normalizeUnitKey((entry && entry.canonicalUnit) || (fallbackItem && fallbackItem.unit) || "g");
    const cat = (entry && entry.category) || (fallbackItem && fallbackItem.category) || "khac";

    // Cá con theo con
    if (unit === "con" || (/\bca\b/.test(nameLower) && !nameLower.includes("khuc") && !nameLower.includes("ca chua"))) {
      return { sellUnit: "con", minBuy: 1, step: 1, packSize: 1, price: 35000, shelfDays: 2 };
    }
    // Thịt/tôm/cá khúc theo g: từ 300g, bước +100g
    if (cat === "thit-ca" && unit === "g") {
      const p = entry && entry.pricePerUnit ? Math.round(entry.pricePerUnit * 1000) : 140000;
      return { sellUnit: "g", minBuy: 300, step: 100, packSize: 1, price: p, shelfDays: 3 };
    }
    if (cat === "gia-vi") {
      return { sellUnit: unit === "ml" ? "chai" : "gói", minBuy: 1, step: 1, packSize: unit === "ml" ? 500 : 100, price: 25000, shelfDays: 120 };
    }
    if (cat === "do-kho") {
      return { sellUnit: "gói", minBuy: 1, step: 1, packSize: unit === "g" ? 500 : 1, price: 30000, shelfDays: 90 };
    }
    if (cat === "rau-cu") {
      return { sellUnit: unit === "g" ? "bó" : unit, minBuy: 1, step: 1, packSize: unit === "g" ? 200 : 1, price: 10000, shelfDays: 4 };
    }
    return { sellUnit: unit || "gói", minBuy: 1, step: 1, packSize: 1, price: 20000, shelfDays: 7 };
  }

  function getBuyRule(ingId, userOverrides, fallbackItem) {
    const base = getDefaultBuyRule(ingId, fallbackItem);
    const savedMap = userOverrides || (window.Bep2Store && typeof window.Bep2Store.getIngredientRules === "function" ? window.Bep2Store.getIngredientRules() : {});
    const ov = ingId && savedMap && savedMap[ingId];
    if (!ov || typeof ov !== "object") return base;
    const entry = ingId ? INGREDIENT_BY_ID[ingId] : null;
    const sellUnit = normalizeUnitKey(ov.sellUnit || base.sellUnit) || base.sellUnit;
    let packSize = Number(ov.packSize);
    if (!Number.isFinite(packSize) || packSize <= 0) {
      if (entry && sellUnit === entry.canonicalUnit) packSize = 1;
      else if (entry && entry.unitFactors && entry.unitFactors[sellUnit]) packSize = entry.unitFactors[sellUnit];
      else packSize = base.packSize || 1;
    }
    return {
      sellUnit,
      minBuy: Math.max(0.1, Number(ov.minBuy) || base.minBuy),
      step: Math.max(0.1, Number(ov.step) || base.step),
      packSize,
      price: Math.max(0, Number.isFinite(Number(ov.price)) ? Number(ov.price) : base.price),
      shelfDays: Math.max(1, Math.round(Number(ov.shelfDays) || base.shelfDays))
    };
  }

  function formatCompactQty(qty, unit) {
    const n = Math.round((Number(qty) || 0) * 100) / 100;
    const s = String(n).replace(/\.0+$/, "");
    return unit === "g" || unit === "ml" ? `${s}${unit}` : `${s} ${unit}`;
  }

  /**
   * Tính lượng mua sát thực tế: làm tròn LÊN theo minBuy và step của nguyên liệu.
   * Ví dụ: thịt cần 50g -> mua 300g, dư 250g; cần 150g -> mua 300g, dư 150g; cần 450g -> mua 500g, dư 50g.
   */
  function computeRealisticBuy(ingId, netNeedCanonical, userOverrides, fallbackItem) {
    const entry = ingId ? INGREDIENT_BY_ID[ingId] : null;
    const canonicalUnit = (entry && entry.canonicalUnit) || (fallbackItem && fallbackItem.unit) || "g";
    const rule = getBuyRule(ingId, userOverrides, fallbackItem);
    const need = Math.max(0, Number(netNeedCanonical) || 0);

    if (need <= 0.001) {
      return {
        needCanonical: 0,
        buySellQty: 0,
        buyCanonical: 0,
        surplusCanonical: 0,
        estPrice: 0,
        sellUnit: rule.sellUnit,
        canonicalUnit,
        rule,
        summaryText: ""
      };
    }

    const packSize = rule.sellUnit === canonicalUnit ? 1 : (Number(rule.packSize) || 1);
    const rawSellNeed = need / packSize;
    let buySellQty;
    if (rawSellNeed <= rule.minBuy + 1e-9) {
      buySellQty = rule.minBuy;
    } else {
      const steps = Math.ceil((rawSellNeed - rule.minBuy - 1e-9) / rule.step);
      buySellQty = rule.minBuy + steps * rule.step;
    }
    buySellQty = Math.round(buySellQty * 1000) / 1000;
    const buyCanonical = Math.round(buySellQty * packSize * 1000) / 1000;
    const surplusCanonical = Math.max(0, Math.round((buyCanonical - need) * 1000) / 1000);

    let estPrice = 0;
    if (rule.sellUnit === "g" || rule.sellUnit === "ml") {
      estPrice = Math.round(((buySellQty / 1000) * rule.price) / 500) * 500;
    } else {
      estPrice = Math.round(buySellQty * rule.price);
    }

    const needLabel = formatCompactQty(need, canonicalUnit);
    const buyLabel = rule.sellUnit === canonicalUnit
      ? formatCompactQty(buySellQty, rule.sellUnit)
      : `${formatCompactQty(buySellQty, rule.sellUnit)} (${formatCompactQty(buyCanonical, canonicalUnit)})`;
    const surplusLabel = formatCompactQty(surplusCanonical, canonicalUnit);
    const summaryText = `cần ${needLabel}, mua ${buyLabel}, dư ${surplusLabel}`;

    return {
      needCanonical: Math.round(need * 100) / 100,
      buySellQty,
      buyCanonical,
      surplusCanonical,
      estPrice,
      sellUnit: rule.sellUnit,
      canonicalUnit,
      rule,
      summaryText
    };
  }

  /* ============================================================
     KHO MÓN ĂN LẺ (39 MÓN: 27 MÓN TỪ 9 MÂM + 12 MÓN SÁNG GIA ĐÌNH)
     Đầy đủ: kcal, protein, carb, fat, fiber, saltG, pricePerPerson, ingredients[]
  ============================================================ */
  const MEAL_DISH_META = {
    // dau-phu-sot-ca-rau-ngot
    "dau-phu-sot-ca-rau-ngot:0": { roleType: "main", carb: 10, fat: 12, fiber: 2.5, ingredients: [{ id: "dau-phu", qty: 1.5, unit: "bìa" }, { id: "ca-chua", qty: 110, unit: "g" }, { id: "hanh-la", qty: 15, unit: "g" }, { id: "nuoc-mam", qty: 10, unit: "ml" }] },
    "dau-phu-sot-ca-rau-ngot:1": { roleType: "soup", carb: 5, fat: 3.5, fiber: 3.2, ingredients: [{ id: "rau-ngot", qty: 80, unit: "g" }, { id: "thit-nac-vai", qty: 50, unit: "g" }] },
    "dau-phu-sot-ca-rau-ngot:2": { roleType: "side", carb: 5, fat: 0.5, fiber: 1.8, ingredients: [{ id: "dua-chuot", qty: 90, unit: "g" }] },

    // ga-kho-gung-bac
    "ga-kho-gung-bac:0": { roleType: "main", carb: 8, fat: 10, fiber: 0.5, ingredients: [{ id: "uc-ga", qty: 170, unit: "g" }, { id: "gung-toi-hanh", qty: 15, unit: "g" }, { id: "nuoc-mam", qty: 15, unit: "ml" }, { id: "sua-dau-nanh", qty: 15, unit: "ml" }] },
    "ga-kho-gung-bac:1": { roleType: "soup", carb: 7, fat: 0.5, fiber: 3.6, ingredients: [{ id: "rau-muong", qty: 120, unit: "g" }, { id: "sau-chanh", qty: 2, unit: "quả" }] },
    "ga-kho-gung-bac:2": { roleType: "side", carb: 6, fat: 2.5, fiber: 1.9, ingredients: [{ id: "dua-chuot", qty: 90, unit: "g" }, { id: "gung-toi-hanh", qty: 5, unit: "g" }] },

    // thit-ap-chao-kim-chi
    "thit-ap-chao-kim-chi:0": { roleType: "side", carb: 4, fat: 0.4, fiber: 2.4, ingredients: [{ id: "kim-chi", qty: 100, unit: "g" }] },
    "thit-ap-chao-kim-chi:1": { roleType: "main", carb: 4, fat: 14, fiber: 0.4, ingredients: [{ id: "thit-nac-vai", qty: 130, unit: "g" }, { id: "gung-toi-hanh", qty: 15, unit: "g" }] },
    "thit-ap-chao-kim-chi:2": { roleType: "soup", carb: 8, fat: 3, fiber: 2.6, ingredients: [{ id: "kim-chi", qty: 50, unit: "g" }, { id: "dau-phu-non", qty: 70, unit: "g" }, { id: "nam-kim-cham", qty: 45, unit: "g" }] },

    // trung-cuon-thit-nam
    "trung-cuon-thit-nam:0": { roleType: "main", carb: 4, fat: 17, fiber: 1.2, ingredients: [{ id: "trung-ga", qty: 2, unit: "quả" }, { id: "thit-nac-vai", qty: 60, unit: "g" }, { id: "nam-huong", qty: 10, unit: "g" }] },
    "trung-cuon-thit-nam:1": { roleType: "soup", carb: 10, fat: 3, fiber: 2.5, ingredients: [{ id: "bi-do", qty: 100, unit: "g" }, { id: "thit-nac-vai", qty: 30, unit: "g" }, { id: "hanh-la", qty: 10, unit: "g" }] },
    "trung-cuon-thit-nam:2": { roleType: "side", carb: 5, fat: 0.8, fiber: 2.4, ingredients: [{ id: "cai-chip", qty: 110, unit: "g" }, { id: "nuoc-tuong", qty: 10, unit: "ml" }] },

    // tom-rim-thom
    "tom-rim-thom:0": { roleType: "main", carb: 11, fat: 5, fiber: 1.3, ingredients: [{ id: "tom-the", qty: 130, unit: "g" }, { id: "dua-thom", qty: 70, unit: "g" }, { id: "nuoc-mam", qty: 10, unit: "ml" }] },
    "tom-rim-thom:1": { roleType: "soup", carb: 7, fat: 0.5, fiber: 3.1, ingredients: [{ id: "muop-huong", qty: 70, unit: "g" }, { id: "mong-toi", qty: 60, unit: "g" }] },
    "tom-rim-thom:2": { roleType: "side", carb: 2, fat: 4.5, fiber: 0.8, ingredients: [{ id: "trung-ga", qty: 1, unit: "quả" }, { id: "nam-huong", qty: 10, unit: "g" }] },

    // thit-than-luoc-cuon
    "thit-than-luoc-cuon:0": { roleType: "main", carb: 2, fat: 11, fiber: 0.2, ingredients: [{ id: "thit-than-heo", qty: 145, unit: "g" }, { id: "banh-trang", qty: 90, unit: "g" }] },
    "thit-than-luoc-cuon:1": { roleType: "side", carb: 26, fat: 2, fiber: 3.8, ingredients: [{ id: "rau-song", qty: 80, unit: "g" }, { id: "dua-chuot", qty: 40, unit: "g" }, { id: "dua-thom", qty: 30, unit: "g" }, { id: "nuoc-mam", qty: 15, unit: "ml" }] },
    "thit-than-luoc-cuon:2": { roleType: "soup", carb: 11, fat: 1, fiber: 2.5, ingredients: [{ id: "nam-kim-cham", qty: 45, unit: "g" }, { id: "hat-sen", qty: 25, unit: "g" }] },

    // bo-xao-thien-ly
    "bo-xao-thien-ly:0": { roleType: "main", carb: 8, fat: 14, fiber: 2.8, ingredients: [{ id: "thit-bo", qty: 130, unit: "g" }, { id: "hoa-thien-ly", qty: 85, unit: "g" }, { id: "gung-toi-hanh", qty: 10, unit: "g" }] },
    "bo-xao-thien-ly:1": { roleType: "soup", carb: 5, fat: 4, fiber: 1.5, ingredients: [{ id: "trung-ga", qty: 1, unit: "quả" }, { id: "ca-chua", qty: 80, unit: "g" }, { id: "hanh-la", qty: 10, unit: "g" }] },
    "bo-xao-thien-ly:2": { roleType: "side", carb: 3, fat: 3, fiber: 0.7, ingredients: [{ id: "dau-phu-non", qty: 100, unit: "g" }, { id: "nuoc-tuong", qty: 10, unit: "ml" }, { id: "gung-toi-hanh", qty: 5, unit: "g" }] },

    // ca-loc-kho-to-nam-bo
    "ca-loc-kho-to-nam-bo:0": { roleType: "main", carb: 8, fat: 10, fiber: 0.3, ingredients: [{ id: "ca-loc", qty: 160, unit: "g" }, { id: "nuoc-mam", qty: 15, unit: "ml" }, { id: "gung-toi-hanh", qty: 10, unit: "g" }] },
    "ca-loc-kho-to-nam-bo:1": { roleType: "soup", carb: 13, fat: 2, fiber: 3.4, ingredients: [{ id: "dua-thom", qty: 50, unit: "g" }, { id: "ca-chua", qty: 50, unit: "g" }, { id: "dau-bap", qty: 40, unit: "g" }, { id: "gia-do", qty: 40, unit: "g" }, { id: "sau-chanh", qty: 1, unit: "quả" }] },
    "ca-loc-kho-to-nam-bo:2": { roleType: "side", carb: 6, fat: 1, fiber: 2.9, ingredients: [{ id: "dau-rong", qty: 50, unit: "g" }, { id: "dua-chuot", qty: 40, unit: "g" }] },

    // thit-kho-trung-cut
    "thit-kho-trung-cut:0": { roleType: "main", carb: 10, fat: 19, fiber: 0.3, ingredients: [{ id: "thit-nac-vai", qty: 130, unit: "g" }, { id: "trung-cut", qty: 4, unit: "quả" }, { id: "nuoc-dua", qty: 80, unit: "ml" }, { id: "nuoc-mam", qty: 15, unit: "ml" }] },
    "thit-kho-trung-cut:1": { roleType: "soup", carb: 6, fat: 1.5, fiber: 2.6, ingredients: [{ id: "cai-thao", qty: 120, unit: "g" }, { id: "tom-kho", qty: 10, unit: "g" }, { id: "gung-toi-hanh", qty: 8, unit: "g" }] },
    "thit-kho-trung-cut:2": { roleType: "side", carb: 5, fat: 0.3, fiber: 2.0, ingredients: [{ id: "dua-cai-chua", qty: 60, unit: "g" }] }
  };

  const BREAKFAST_DISHES = [
    {
      id: "bf-trung-op-la-banh-mi",
      name: "Trứng ốp la & Bánh mì nguyên cám rau tươi",
      roleType: "breakfast",
      role: "Bữa sáng",
      art: "trung-cuon",
      prepTime: "10 phút",
      difficulty: "Rất dễ",
      pricePerPerson: 18000,
      kcal: 365, protein: 20, carb: 36, fat: 15, fiber: 5.2, saltG: 0.7,
      desc: "2 quả trứng ốp la lòng đào kèm 2 lát bánh mì nguyên cám và cà chua dưa chuột giòn mát.",
      steps: ["Áp chảo 2 quả trứng với 1/2 thìa cà phê dầu ăn.", "Nướng giòn bánh mì nguyên cám, xếp cà chua và dưa leo cắt lát ăn kèm."],
      detailedSteps: ["Làm nóng chảo chống dính với ít dầu ăn, đập trứng ốp la lửa vừa 2–3 phút.", "Nướng sơ 2 lát bánh mì nguyên cám 2 phút cho thơm.", "Cắt lát cà chua và dưa leo, rắc nhẹ tiêu xay và dùng nóng."],
      seasoning: ["Trứng gà ta: 2 quả", "Bánh mì nguyên cám: 2 lát", "Cà chua 50g + dưa chuột 50g", "Tiêu xay, 1 nhúm muối nhỏ"],
      secretTip: "Đậy vung 45 giây cuối giúp lòng trắng chín đều mà lòng đỏ vẫn béo mịn.",
      ingredients: [{ id: "trung-ga", qty: 2, unit: "quả" }, { id: "banh-mi-den", qty: 2, unit: "lát" }, { id: "ca-chua", qty: 50, unit: "g" }, { id: "dua-chuot", qty: 50, unit: "g" }]
    },
    {
      id: "bf-yen-mach-sua-chua-chuoi",
      name: "Yến mạch sữa chua chuối & hạt điều",
      roleType: "breakfast",
      role: "Bữa sáng",
      art: "rau-kem",
      prepTime: "5 phút",
      difficulty: "Rất dễ",
      pricePerPerson: 21000,
      kcal: 390, protein: 14, carb: 56, fat: 12, fiber: 7.8, saltG: 0.15,
      desc: "Bữa sáng giàu chất xơ hòa tan, mát lành, no lâu đến trưa mà không cần bật bếp.",
      steps: ["Ngâm yến mạch với sữa tươi hoặc nước ấm 3 phút.", "Trộn sữa chua không đường, xếp chuối cắt lát và rắc hạt điều lên trên."],
      detailedSteps: ["Cho 50g yến mạch vào tô cùng 120ml sữa tươi không đường (có thể ngâm qua đêm trong tủ lạnh).", "Thêm 1 hộp sữa chua không đường, cắt lát 1 quả chuối chín và rắc 15g hạt điều giã dập."],
      seasoning: ["Yến mạch: 50g", "Sữa chua không đường: 1 hộp", "Chuối chín: 1 quả", "Sữa tươi: 120ml", "Hạt điều: 15g"],
      secretTip: "Ngâm yến mạch từ tối hôm trước (overnight oats) giúp buổi sáng chỉ mất 1 phút.",
      ingredients: [{ id: "yen-mach", qty: 50, unit: "g" }, { id: "sua-chua", qty: 1, unit: "hộp" }, { id: "chuoi", qty: 1, unit: "quả" }, { id: "sua-dau-nanh", qty: 120, unit: "ml" }, { id: "hat-dieu", qty: 15, unit: "g" }]
    },
    {
      id: "bf-chao-thit-bam-hanh-gung",
      name: "Cháo thịt nạc bằm hành gừng ấm bụng",
      roleType: "breakfast",
      role: "Bữa sáng",
      art: "canh-chua",
      prepTime: "20 phút",
      difficulty: "Dễ",
      pricePerPerson: 19000,
      kcal: 340, protein: 21, carb: 46, fat: 7, fiber: 1.5, saltG: 0.9,
      desc: "Tô cháo nóng hổi mềm sánh với thịt bằm ngọt tự nhiên, thơm gừng hành giải cảm nhẹ bụng.",
      steps: ["Nấu gạo với 600ml nước sôi mềm thành cháo (hoặc dùng cơm nguội nấu 10 phút).", "Xào sơ thịt bằm với hành tím, thả vào nồi cháo khuấy đều, rắc hành lá & gừng sợi."],
      detailedSteps: ["Vo 60g gạo nấu sôi nhỏ lửa 15–20 phút (dùng cơm nguội sẽ rút còn 8 phút).", "Ướp 70g thịt bằm với tiêu và 1/2 thìa nước mắm, xào săn rồi trút vào nồi cháo.", "Nêm nhạt vừa ăn, tắt bếp rắc hành lá, gừng sợi và tiêu xay."],
      seasoning: ["Gạo: 60g", "Thịt heo nạc bằm: 70g", "Hành lá 15g, gừng 5g", "Nước mắm 1/2 thìa canh"],
      secretTip: "Cho 1 thìa nhỏ gạo rang sơ trước khi nấu sẽ giúp nồi cháo thơm bùi như ngoài hàng.",
      ingredients: [{ id: "gao", qty: 60, unit: "g" }, { id: "thit-nac-vai", qty: 70, unit: "g" }, { id: "hanh-la", qty: 15, unit: "g" }, { id: "gung-toi-hanh", qty: 5, unit: "g" }]
    },
    {
      id: "bf-khoai-lang-trung-sua",
      name: "Khoai lang luộc, 2 trứng gà & Sữa đậu nành",
      roleType: "breakfast",
      role: "Bữa sáng",
      art: "trung-cuon",
      prepTime: "15 phút",
      difficulty: "Rất dễ",
      pricePerPerson: 20000,
      kcal: 380, protein: 22, carb: 44, fat: 13, fiber: 5.0, saltG: 0.5,
      desc: "Combo sáng siêu sạch, ít muối, giàu đạm và tinh bột hấp thu chậm cực hợp gia đình & tập luyện.",
      steps: ["Hấp hoặc luộc khoai lang cùng trứng gà (vớt trứng ở phút thứ 8).", "Uống kèm 1 ly sữa đậu nành ít đường ấm."],
      detailedSteps: ["Rửa sạch 150g khoai lang, luộc hoặc hấp 15 phút đến khi xiên đũa mềm.", "Luộc 2 quả trứng gà đúng 7–8 phút rồi thả nước mát cho dễ bóc.", "Dùng kèm 200ml sữa đậu nành ít đường."],
      seasoning: ["Khoai lang: 150g", "Trứng gà: 2 quả", "Sữa đậu nành: 200ml"],
      secretTip: "Luộc trứng với 1 nhúm muối nhỏ giúp vỏ bong sạch đẹp không rách lòng trắng.",
      ingredients: [{ id: "khoai-lang", qty: 150, unit: "g" }, { id: "trung-ga", qty: 2, unit: "quả" }, { id: "sua-dau-nanh", qty: 200, unit: "ml" }]
    },
    {
      id: "bf-pho-ga-nhanh",
      name: "Phở ức gà nấu nhanh thanh ngọt",
      roleType: "breakfast",
      role: "Bữa sáng",
      art: "ga-kho",
      prepTime: "15 phút",
      difficulty: "Dễ",
      pricePerPerson: 26000,
      kcal: 410, protein: 32, carb: 56, fat: 5.5, fiber: 2.0, saltG: 1.3,
      desc: "Tô phở gà nhà nấu ít béo, nhiều đạm nạc, thơm gừng nướng và hành lá.",
      steps: ["Luộc 100g ức gà với gừng đập dập 10 phút lấy nước dùng ngọt, xé sợi thịt.", "Trụng bánh phở, xếp thịt gà, hành lá, chan nước dùng nóng và vắt chanh."],
      detailedSteps: ["Đun sôi 450ml nước với gừng đập dập và hành tím nướng sơ, luộc chín 100g ức gà rồi xé miếng.", "Trụng nhanh 120g bánh phở vào nước sôi cho mềm.", "Xếp bánh phở, thịt gà, hành lá vào tô, chan nước dùng nêm nhẹ mắm và vắt chanh."],
      seasoning: ["Ức gà: 100g", "Bánh phở: 120g", "Hành lá 15g, gừng 8g, chanh 1/2 quả"],
      secretTip: "Chỉ cần đập dập 1 nhánh gừng nướng cháy cạnh là nước dùng dậy mùi phở thật ngay.",
      ingredients: [{ id: "uc-ga", qty: 100, unit: "g" }, { id: "banh-pho", qty: 120, unit: "g" }, { id: "hanh-la", qty: 15, unit: "g" }, { id: "gung-toi-hanh", qty: 8, unit: "g" }, { id: "sau-chanh", qty: 0.5, unit: "quả" }]
    },
    {
      id: "bf-mien-ga-nam-huong",
      name: "Miến gà nấm hương thanh nhẹ",
      roleType: "breakfast",
      role: "Bữa sáng",
      art: "canh-chua",
      prepTime: "15 phút",
      difficulty: "Dễ",
      pricePerPerson: 24000,
      kcal: 345, protein: 28, carb: 48, fat: 4.5, fiber: 2.4, saltG: 1.1,
      desc: "Sợi miến dong dai nhẹ quyện mùi nấm hương thơm dịu, rất dễ ăn buổi sáng.",
      steps: ["Ngâm nở nấm hương & miến dong; luộc ức gà với nấm lấy nước ngọt.", "Trụng miến, xếp gà xé và nấm hương, chan nước dùng nóng rắc hành lá."],
      detailedSteps: ["Ngâm 10g nấm hương và 70g miến dong trong nước ấm 5 phút.", "Luộc 90g ức gà cùng nấm hương và gừng 10 phút, vớt gà xé sợi.", "Trụng miến 30 giây, cho ra tô cùng gà, nấm, hành lá và chan nước dùng nóng."],
      seasoning: ["Ức gà: 90g", "Miến dong: 70g", "Nấm hương: 10g", "Hành lá 15g, gừng 5g"],
      secretTip: "Rửa miến đã ngâm qua nước lạnh trước khi trụng để sợi miến tơi không bị dính.",
      ingredients: [{ id: "uc-ga", qty: 90, unit: "g" }, { id: "banh-pho", qty: 70, unit: "g" }, { id: "nam-huong", qty: 10, unit: "g" }, { id: "hanh-la", qty: 15, unit: "g" }]
    },
    {
      id: "bf-com-chien-trung-rau-cu",
      name: "Cơm chiên trứng cà chua & hành lá ít dầu",
      roleType: "breakfast",
      role: "Bữa sáng",
      art: "trung-cuon",
      prepTime: "12 phút",
      difficulty: "Rất dễ",
      pricePerPerson: 16000,
      kcal: 395, protein: 16, carb: 56, fat: 11, fiber: 2.5, saltG: 0.9,
      desc: "Tận dụng cơm nguội nhanh gọn, hạt cơm tơi vàng áo trứng thơm nức.",
      steps: ["Trộn trứng sống vào cơm nguội cho áo vàng đều.", "Đảo nhanh trên chảo chống dính với ít dầu, thêm cà chua hạt lựu và hành lá."],
      detailedSteps: ["Trộn 1 quả trứng với cơm chín từ 75g gạo; chiên thêm 1 quả còn lại đánh tan.", "Đảo nhanh lửa lớn với 1 thìa cà phê dầu ăn, thêm 60g cà chua bỏ hạt cắt nhỏ và hành lá.", "Nêm nhẹ nước tương, rắc tiêu dùng nóng."],
      seasoning: ["Gạo (cơm nguội): 75g", "Trứng gà: 2 quả", "Cà chua: 60g", "Hành lá 15g, nước tương 10ml"],
      secretTip: "Trộn lòng đỏ trứng vào cơm trước khi cho lên chảo giúp hạt cơm vàng tơi mà tốn rất ít dầu.",
      ingredients: [{ id: "gao", qty: 75, unit: "g" }, { id: "trung-ga", qty: 2, unit: "quả" }, { id: "ca-chua", qty: 60, unit: "g" }, { id: "hanh-la", qty: 15, unit: "g" }, { id: "nuoc-tuong", qty: 10, unit: "ml" }]
    },
    {
      id: "bf-bun-moc-nam-thanh",
      name: "Bún mọc nấm kim châm thanh ngọt",
      roleType: "breakfast",
      role: "Bữa sáng",
      art: "canh-chua",
      prepTime: "15 phút",
      difficulty: "Dễ",
      pricePerPerson: 25000,
      kcal: 385, protein: 22, carb: 54, fat: 9, fiber: 2.8, saltG: 1.2,
      desc: "Nước dùng ngọt thanh từ mọc viên và nấm kim châm giòn sần sật, ăn sáng cực dễ vào.",
      steps: ["Đun sôi 450ml nước, vo từng viên giò sống thả vào nấu chín nổi lên.", "Thả nấm kim châm & cà chua đun 2 phút, chan vào tô bún rắc hành lá."],
      detailedSteps: ["Đun sôi nước cùng vài múi cà chua xào sơ cho lên màu đẹp.", "Viên 80g giò sống thả vào nấu 5 phút cho chín nổi, thả 50g nấm kim châm nấu thêm 2 phút.", "Trụng 120g bún tươi, chan nước dùng mọc nấm và thêm hành lá."],
      seasoning: ["Giò sống: 80g", "Bún tươi: 120g", "Nấm kim châm: 50g", "Cà chua 50g, hành lá 15g"],
      secretTip: "Nhúng thìa qua nước lạnh trước khi múc mọc giúp viên mọc tròn mịn không dính thìa.",
      ingredients: [{ id: "gio-song", qty: 80, unit: "g" }, { id: "banh-trang", qty: 120, unit: "g" }, { id: "nam-kim-cham", qty: 50, unit: "g" }, { id: "ca-chua", qty: 50, unit: "g" }, { id: "hanh-la", qty: 15, unit: "g" }]
    },
    {
      id: "bf-banh-mi-trung-cuon-xa-lach",
      name: "Bánh mì kẹp trứng cuộn & xà lách",
      roleType: "breakfast",
      role: "Bữa sáng",
      art: "trung-cuon",
      prepTime: "8 phút",
      difficulty: "Rất dễ",
      pricePerPerson: 17000,
      kcal: 355, protein: 19, carb: 35, fat: 15, fiber: 4.5, saltG: 0.75,
      desc: "Nhanh gọn 8 phút, đủ đạm, rau xanh và tinh bột cho sáng bận rộn.",
      steps: ["Đánh tan 2 trứng gà với hành lá, chiên cuộn mỏng trên chảo chống dính.", "Kẹp vào 2 lát bánh mì cùng rau xà lách và dưa chuột."],
      detailedSteps: ["Đánh đều 2 trứng với ít hành lá và tiêu, rán cuộn lửa nhỏ 3 phút.", "Xếp 40g rau xà lách, 40g dưa chuột và trứng cuộn vào giữa 2 lát bánh mì nguyên cám."],
      seasoning: ["Trứng gà: 2 quả", "Bánh mì nguyên cám: 2 lát", "Xà lách 40g, dưa chuột 40g, hành lá 10g"],
      secretTip: "Thêm 1 thìa sữa tươi khi đánh trứng giúp lớp trứng cuộn phồng mềm hơn.",
      ingredients: [{ id: "trung-ga", qty: 2, unit: "quả" }, { id: "banh-mi-den", qty: 2, unit: "lát" }, { id: "rau-song", qty: 40, unit: "g" }, { id: "dua-chuot", qty: 40, unit: "g" }]
    },
    {
      id: "bf-dau-phu-non-hap-trung",
      name: "Đậu phụ non hấp trứng xì dầu & cơm nóng",
      roleType: "breakfast",
      role: "Bữa sáng",
      art: "dau-phu",
      prepTime: "12 phút",
      difficulty: "Rất dễ",
      pricePerPerson: 18000,
      kcal: 360, protein: 21, carb: 42, fat: 11, fiber: 2.0, saltG: 0.85,
      desc: "Mềm mịn như pudding mặn, cực dễ tiêu hóa cho trẻ nhỏ, người lớn tuổi lẫn người tập gym.",
      steps: ["Xếp đậu phụ non vào bát, rưới trứng đánh tan pha chút nước ấm.", "Hấp cách thủy 10 phút, rưới xì dầu gừng hành lá ăn cùng 1 chén cơm nhỏ."],
      detailedSteps: ["Cắt 120g đậu phụ non xếp vào bát sâu lòng.", "Đánh tan 1 quả trứng với 60ml nước ấm, lọc qua rây đổ lên đậu rồi hấp lửa nhỏ 10 phút.", "Rưới 10ml nước tương + hành lá, ăn nóng cùng cơm từ 60g gạo."],
      seasoning: ["Đậu phụ non: 120g", "Trứng gà: 1 quả", "Gạo: 60g", "Nước tương 10ml, hành lá 10g"],
      secretTip: "Lọc trứng qua rây và hấp lửa nhỏ giúp mặt trứng mịn bóng không bị rỗ.",
      ingredients: [{ id: "dau-phu-non", qty: 120, unit: "g" }, { id: "trung-ga", qty: 1, unit: "quả" }, { id: "gao", qty: 60, unit: "g" }, { id: "nuoc-tuong", qty: 10, unit: "ml" }, { id: "hanh-la", qty: 10, unit: "g" }]
    },
    {
      id: "bf-chao-yen-mach-tom-rau",
      name: "Cháo yến mạch tôm tươi & rau cải chíp",
      roleType: "breakfast",
      role: "Bữa sáng",
      art: "tom-rim",
      prepTime: "12 phút",
      difficulty: "Dễ",
      pricePerPerson: 25000,
      kcal: 330, protein: 24, carb: 41, fat: 6.5, fiber: 6.2, saltG: 0.8,
      desc: "Cháo mặn yến mạch ngọt thịt tôm, nhiều chất xơ và rất nhẹ bụng.",
      steps: ["Đun sôi 400ml nước, cho tôm băm và gừng vào nấu 3 phút.", "Thả yến mạch và cải chíp thái nhỏ khuấy thêm 3 phút, nêm nhẹ mắm tiêu."],
      detailedSteps: ["Bóc vỏ 80g tôm thẻ băm nhỏ ướp tiêu; rửa sạch cắt nhỏ 60g cải chíp.", "Đun sôi nước với ít gừng, thả tôm nấu chín rồi cho 50g yến mạch khuấy đều 3 phút.", "Thêm cải chíp đun 1 phút, nêm nhẹ nước mắm và dùng nóng."],
      seasoning: ["Yến mạch: 50g", "Tôm thẻ: 80g", "Cải chíp: 60g", "Gừng 5g, nước mắm 8ml"],
      secretTip: "Cho cải chíp ở phút cuối cùng để rau giữ màu xanh giòn và vitamin.",
      ingredients: [{ id: "yen-mach", qty: 50, unit: "g" }, { id: "tom-the", qty: 80, unit: "g" }, { id: "cai-chip", qty: 60, unit: "g" }, { id: "gung-toi-hanh", qty: 5, unit: "g" }]
    },
    {
      id: "bf-banh-cuon-trung-ap-chao",
      name: "Bánh cuốn trứng áp chảo & dưa leo rau thơm",
      roleType: "breakfast",
      role: "Bữa sáng",
      art: "thit-cuon",
      prepTime: "12 phút",
      difficulty: "Dễ",
      pricePerPerson: 21000,
      kcal: 375, protein: 18, carb: 50, fat: 11, fiber: 2.3, saltG: 1.0,
      desc: "Biến tấu bánh cuốn gọn nhẹ bằng bánh tráng mỏng áp chảo trứng, giòn nhẹ bên ngoài mềm bên trong.",
      steps: ["Nhúng nhanh bánh tráng vào nước ấm, đặt lên chảo chống dính đập trứng trải đều.", "Rắc thịt bằm đã xào và hành lá, cuộn tròn ăn kèm dưa leo & nước mắm chua ngọt."],
      detailedSteps: ["Xào chín 40g thịt bằm với hành tím.", "Làm mềm 70g bánh tráng, đặt lên chảo lửa nhỏ, trải đều 1 trứng gà + thịt bằm + hành lá 2 phút rồi cuộn lại.", "Ăn cùng 50g dưa leo, 30g rau sống và nước mắm pha chanh."],
      seasoning: ["Bánh tráng: 70g", "Trứng gà: 1 quả", "Thịt nạc bằm: 40g", "Dưa chuột 50g, rau sống 30g"],
      secretTip: "Dùng chảo chống dính lửa nhỏ giúp lớp bánh tráng dẻo mềm giống bánh cuốn thật.",
      ingredients: [{ id: "banh-trang", qty: 70, unit: "g" }, { id: "trung-ga", qty: 1, unit: "quả" }, { id: "thit-nac-vai", qty: 40, unit: "g" }, { id: "dua-chuot", qty: 50, unit: "g" }, { id: "rau-song", qty: 30, unit: "g" }]
    }
  ];

  // Xây dựng DISH_CATALOG đầy đủ gồm 27 món từ MEAL_SETS + 12 món sáng
  const DISH_CATALOG = [];
  const mealSets = (window.BepData && window.BepData.MEAL_SETS) || [];
  mealSets.forEach((meal) => {
    let mealFiber = 0;
    meal.dishes.forEach((dish, idx) => {
      const key = `${meal.id}:${idx}`;
      const meta = MEAL_DISH_META[key] || { roleType: idx === 0 ? "main" : idx === 1 ? "soup" : "side", carb: 8, fat: 5, fiber: 1.5, ingredients: [] };
      dish.carb = meta.carb;
      dish.fat = meta.fat;
      dish.fiber = meta.fiber;
      dish.ingredients = meta.ingredients;
      dish.dishId = `m-${meal.id}-${idx}`;
      mealFiber += meta.fiber;
      DISH_CATALOG.push({
        id: dish.dishId,
        mealSetId: meal.id,
        dishIdx: idx,
        name: dish.name,
        role: dish.role,
        roleType: meta.roleType,
        art: dish.art || meal.heroArt,
        prepTime: dish.prepTime || "15 phút",
        difficulty: dish.difficulty || "Dễ",
        pricePerPerson: dish.pricePerPerson || 10000,
        kcal: dish.kcal || 100,
        protein: dish.protein || 5,
        carb: meta.carb,
        fat: meta.fat,
        fiber: meta.fiber,
        saltG: dish.saltG || 0.5,
        desc: dish.desc,
        steps: dish.steps,
        detailedSteps: dish.detailedSteps,
        seasoning: dish.seasoning,
        secretTip: dish.secretTip,
        gymTip: meal.gymTip,
        ingredients: meta.ingredients
      });
    });
    // Cơm ăn kèm đóng góp ~1g chất xơ
    meal.macros.fiber = Math.round((mealFiber + 1.0) * 10) / 10;
  });

  BREAKFAST_DISHES.forEach((bf) => DISH_CATALOG.push(bf));

  // Bổ sung dữ liệu chất xơ (fiber, g) cho FOOD_CALORIES khi có dữ liệu đáng tin cậy
  const FOOD_FIBER_MAP = {
    "khoai-lang": 3.9, "khoai-tay": 3.3, "khoai-mi": 2.7, "bap-luoc": 4.2,
    "com-trang": 0.6, "com-gao-lut": 2.7, "yen-mach": 5.3, "banh-mi-den": 2.5, "banh-gao-lut": 0.5,
    "dau-phu": 1.2, "pho-bo": 2.0, "pho-ga": 1.8, "bun-bo-hue": 2.5, "bun-rieu": 2.4,
    "bun-cha": 2.8, "hu-tieu": 2.0, "mi-quang": 2.5, "mien-ga": 1.5, "com-tam": 2.2,
    "com-chien": 2.0, "xoi-man": 2.1, "banh-mi": 2.6, "banh-cuon": 1.4, "banh-bao": 1.8,
    "banh-xeo": 2.8, "banh-chung": 3.0, "goi-cuon": 1.6, "nem-ran": 1.0, "chao-ga": 1.0,
    "mi-tom": 1.5, "canh-chua": 2.8, "kim-chi": 2.4, "canh-kim-chi": 2.6, "rau-xao": 3.6,
    "chuoi": 3.0, "tao": 3.8, "oi": 8.1, "dua-hau": 0.8, "xoai": 4.0, "cam": 3.6,
    "buoi": 1.3, "thanh-long": 6.0, "bo-trai": 6.7, "hat-dieu": 1.8, "sua-dau-nanh": 1.2
  };
  if (window.BepData && Array.isArray(window.BepData.FOOD_CALORIES)) {
    window.BepData.FOOD_CALORIES.forEach((f) => {
      if (FOOD_FIBER_MAP[f.id] != null) f.fiber = FOOD_FIBER_MAP[f.id];
    });
  }

  // Hồ sơ tính cách 30 chú mèo (giữ nguyên 100% ID 1..30 & file SVG gốc)
  const CAT_PROFILES_30 = {
    1: { trait: "Nhiệt huyết, cay nhẹ nhưng rất ấm áp", favFood: "Kim chi cải thảo giòn cay", quote: "Thêm chén kim chi cho bữa cơm tròn vị nhé!" },
    2: { trait: "Kỷ luật, mê vận động mỗi sáng", favFood: "Ức gà kho gừng lá chanh", quote: "Nâng tạ xong nhớ nạp đủ đạm nha!" },
    3: { trait: "Đơn giản, thực tế và siêu lành mạnh", favFood: "Ức gà áp chảo nhạt", quote: "Nấu đúng lửa 7 phút là thịt mềm mọng ngay." },
    4: { trait: "Hòa đồng, yêu hương vị truyền thống", favFood: "Phở gà thanh ngọt", quote: "Sáng làm tô phở nóng là cả ngày tràn năng lượng." },
    5: { trait: "Thư thái, luôn nhắc nghỉ ngơi đủ giấc", favFood: "Canh bí đỏ hầm mềm", quote: "Ăn ngon rồi ngủ đủ giấc mới khỏe lâu dài." },
    6: { trait: "Tỉ mỉ, yêu gian bếp gọn gàng", favFood: "Đậu phụ sốt cà chua", quote: "Kiểm tra tủ lạnh trước khi đi chợ để khỏi lãng phí!" },
    7: { trait: "Đúng giờ, gọn gàng không cầu kỳ", favFood: "Trứng gà luộc lòng đào", quote: "Đúng 7 phút là lòng đào đẹp xuất sắc." },
    8: { trait: "Mộc mạc, bền bỉ và dịu dàng", favFood: "Khoai lang luộc mật", quote: "Tinh bột chậm giúp no êm cả buổi sáng." },
    9: { trait: "Chân chất, gắn kết cả gia đình", favFood: "Cơm trắng gạo ST25", quote: "Bữa cơm nhà nóng hổi luôn là điều ấm áp nhất." },
    10: { trait: "Tươi tắn, thích ăn nhiều rau xanh", favFood: "Canh rau muống dầm sấu", quote: "Mở vung lửa lớn 2 phút là rau xanh mướt!" },
    11: { trait: "Đậm đà chất Nam Bộ, hào sảng", favFood: "Cá lóc kho tộ tiêu ớt", quote: "Nồi cá kho sôi lăn tăn thơm nức cả xóm." },
    12: { trait: "Nhanh nhẹn, thích nấu món gọn lẹ", favFood: "Tôm thẻ rim dứa", quote: "Vừa chua ngọt vừa giàu đạm, ăn cực bắt cơm!" },
    13: { trait: "Nhẹ nhàng, thích sự thanh đạm", favFood: "Đậu phụ non hấp xì dầu", quote: "Nhẹ bụng mà vẫn đủ dinh dưỡng cho cả nhà." },
    14: { trait: "Mát tính, chăm lo hệ tiêu hóa", favFood: "Sữa chua yến mạch chuối", quote: "Mỗi ngày một hộp sữa chua cho bụng êm ru." },
    15: { trait: "Vui vẻ, luôn mang năng lượng tích cực", favFood: "Chuối chín trước giờ tập", quote: "Nạp nhanh một quả chuối trước khi vận động nhé!" },
    16: { trait: "Phóng khoáng, sảng khoái ngày nắng", favFood: "Dưa hấu ướp mát", quote: "Đừng quên uống đủ nước mỗi ngày nha!" },
    17: { trait: "Năng động, thích bữa sáng tiện lợi", favFood: "Bánh mì nguyên cám kẹp trứng", quote: "8 phút là có bữa sáng đủ chất mang đi rồi." },
    18: { trait: "Tỉnh táo, hay lên kế hoạch từ sớm", favFood: "Cà phê đen ít đường", quote: "Lập thực đơn 7 ngày xong là cả tuần thảnh thơi." },
    19: { trait: "Kiên trì, bước từng bước vững chắc", favFood: "Cơm gạo lứt & rau luộc", quote: "Đều đặn mỗi ngày quan trọng hơn hoàn hảo một ngày." },
    20: { trait: "Linh hoạt, yêu thích sự đổi mới", favFood: "Thịt thăn luộc cuốn bánh tráng", quote: "Đổi món linh hoạt để bữa cơm không bao giờ ngán!" },
    21: { trait: "Điềm tĩnh, cân bằng thân và tâm", favFood: "Canh nấm kim châm hạt sen", quote: "Ăn chậm nhai kỹ để cảm nhận trọn vị cơm nhà." },
    22: { trait: "Chu đáo, luôn nhắc bạn cấp nước", favFood: "Nước lọc & canh rau ngót", quote: "Làm một ngụm nước mát nào bạn ơi!" },
    23: { trait: "Mạnh mẽ, vượt khó không bỏ cuộc", favFood: "Bò thăn xào hoa thiên lý", quote: "Hôm nay bạn đã rất nỗ lực rồi!" },
    24: { trait: "Uyển chuyển, bền sức đường dài", favFood: "Canh chua cá miền Tây", quote: "Cân bằng đạm – tinh bột – chất xơ mới bền phong độ." },
    25: { trait: "Ưa khám phá, thích đi chợ sáng sớm", favFood: "Rau củ tươi theo mùa", quote: "Đi chợ có danh sách sẵn vừa nhanh vừa tiết kiệm!" },
    26: { trait: "Đồng đội, thích nấu cho nhiều người", favFood: "Thịt kho trứng cút nước dừa", quote: "Nồi thịt kho cả nhà 4–6 người ăn đều mê tít!" },
    27: { trait: "Bản lĩnh, chinh phục từng mục tiêu nhỏ", favFood: "Trứng cuộn thịt bằm nấm hương", quote: "Mỗi bữa cơm tự nấu là một cột mốc đáng tự hào." },
    28: { trait: "Mơ mộng, ngắm bầu trời đêm đầy sao", favFood: "Cháo yến mạch tôm rau", quote: "Gian bếp nhỏ cũng có thể tỏa sáng như bầu trời sao!" },
    29: { trait: "Siêng năng mẫu mực — mốc 7 ngày bền bỉ", favFood: "Trọn thực đơn 7 ngày đủ vị", quote: "7 ngày chăm chỉ rồi, thói quen tốt đã hình thành!" },
    30: { trait: "Huyền thoại vàng — mốc 30 ngày kiên trì", favFood: "Tiệc cơm nhà đủ 30 ngày", quote: "30 ngày đồng hành cùng Bếp Nhà Mình — quá đỉnh!" }
  };

  window.Bep2Catalog = {
    CATEGORY_LABELS,
    INGREDIENT_CATALOG,
    INGREDIENT_BY_ID,
    DISH_CATALOG,
    BREAKFAST_DISHES,
    FOOD_FIBER_MAP,
    CAT_PROFILES_30,
    normText,
    normalizeUnitKey,
    findIngredientByName,
    convertToCanonical,
    formatCanonicalQty,
    formatCompactQty,
    getDefaultBuyRule,
    getBuyRule,
    computeRealisticBuy,
    getDishById: (id) => DISH_CATALOG.find((d) => d.id === id) || null,
    getDishesByRole: (roleType) => DISH_CATALOG.filter((d) => d.roleType === roleType)
  };
})();
