"use strict";

(function () {
  /* ============================================================
     BẾP NHÀ MÌNH — HÀM CHUẨN HÓA & SO KHỚP TÊN CHUNG (TỦ LẠNH + DINH DƯỠNG)
     - NFC, chữ thường, bỏ khoảng trắng thừa, GIỮ DẤU tiếng Việt.
     - Đổi "mỳ" -> "mì" theo nguyên từ.
     - Tách số lượng (2, 1.5, 1,5) và đơn vị (g, kg, gói, tô, chén, quả, củ, con, lát, ly...).
     - Khớp CHÍNH XÁC tên hoặc tên gọi khác — KHÔNG khớp một phần chuỗi.
  ============================================================ */

  const UNIT_LIST = [
    "gram", "gr", "kg", "g", "ml", "lít", "lit", "l",
    "gói", "tô", "chén", "bát", "quả", "trái", "củ", "con", "lát", "ly", "cốc",
    "bìa", "bó", "hộp", "lon", "chai", "ổ", "cái", "chiếc", "miếng", "khúc",
    "đĩa", "phần", "suất", "cuốn", "muỗng", "thìa", "nắm", "múi", "vỉ", "chục", "cây", "bắp", "nải"
  ];

  const UNIT_CANON_MAP = {
    gram: "g", gr: "g", g: "g",
    kg: "kg",
    ml: "ml", "lít": "l", lit: "l", l: "l"
  };

  function normalizeName(raw) {
    return String(raw || "")
      .normalize("NFC")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim()
      // Đổi mỳ -> mì theo nguyên từ (an toàn với ký tự tiếng Việt có dấu)
      .replace(/(^|[\s,.;:!?()\/\-])mỳ(?=$|[\s,.;:!?()\/\-])/g, "$1mì");
  }

  function stripDiacritics(str) {
    return normalizeName(str)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  const UNIT_PATTERN = UNIT_LIST.map((u) => u.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
  const RE_LEAD_ATTACHED_UNIT = /^(\d+(?:[.,]\d+)?)\s*(gram|gr|kg|g|ml|lít|lit|l)(?=\s|$)\s*(.*)$/i;
  const RE_TRAIL_ATTACHED_UNIT = /^(.*?)\s+(\d+(?:[.,]\d+)?)\s*(gram|gr|kg|g|ml|lít|lit|l)$/i;
  const RE_LEAD_COUNT_UNIT = new RegExp(`^(\\d+(?:[.,]\\d+)?)\\s+(${UNIT_PATTERN})(?=\\s|$)\\s*(.*)$`, "i");
  const RE_LEAD_QTY_ONLY = /^(\d+(?:[.,]\d+)?)\s+(.+)$/;

  function parseNumber(s) {
    const n = parseFloat(String(s).replace(",", "."));
    return Number.isFinite(n) ? n : 1;
  }

  function parseQtyUnitName(raw) {
    const normalized = normalizeName(raw);
    if (!normalized) {
      return { raw: "", normalized: "", qty: 1, hasQty: false, unit: null, exactGrams: null, exactMl: null, name: "" };
    }

    let qty = 1;
    let hasQty = false;
    let unit = null;
    let exactGrams = null;
    let exactMl = null;
    let name = normalized;

    let m = normalized.match(RE_LEAD_ATTACHED_UNIT);
    if (m && m[3]) {
      qty = Math.max(0.01, parseNumber(m[1]));
      hasQty = true;
      unit = UNIT_CANON_MAP[m[2]] || m[2];
      name = m[3].trim();
    } else if ((m = normalized.match(RE_TRAIL_ATTACHED_UNIT)) && m[1]) {
      qty = Math.max(0.01, parseNumber(m[2]));
      hasQty = true;
      unit = UNIT_CANON_MAP[m[3]] || m[3];
      name = m[1].trim();
    } else if ((m = normalized.match(RE_LEAD_COUNT_UNIT)) && m[3]) {
      qty = Math.max(0.01, parseNumber(m[1]));
      hasQty = true;
      unit = UNIT_CANON_MAP[m[2]] || m[2];
      name = m[3].trim();
    } else if ((m = normalized.match(RE_LEAD_QTY_ONLY))) {
      qty = Math.max(0.01, parseNumber(m[1]));
      hasQty = true;
      name = m[2].trim();
    }

    if (unit === "g") exactGrams = qty;
    else if (unit === "kg") exactGrams = qty * 1000;
    else if (unit === "ml") exactMl = qty;
    else if (unit === "l") exactMl = qty * 1000;

    return { raw: String(raw || ""), normalized, qty, hasQty, unit, exactGrams, exactMl, name };
  }

  function buildExactCandidates(item) {
    const exactAccented = new Set();
    const exactAscii = new Set();

    const addAccented = (s) => {
      const n = normalizeName(s);
      if (n) exactAccented.add(n);
    };

    if (item.name) {
      addAccented(item.name);
      // Tách tên có dấu "/" như "Mì tôm / Mì gói" thành từng tên đầy đủ
      if (item.name.includes("/")) {
        item.name.split("/").forEach((part) => {
          const p = part.trim();
          // Chỉ thêm vế đủ nghĩa (>= 2 từ hoặc không phải chỉ 1 tính từ ghép như "luộc", "rim", "đen", "lát")
          if (p.split(/\s+/).length >= 2) addAccented(p);
        });
      }
      // Bỏ phần ngoặc giải thích cuối như "Thịt kho tàu (thịt kho trứng)"
      const parenMatch = item.name.match(/^(.+?)\s*\(([^)]+)\)\s*$/);
      if (parenMatch) {
        addAccented(parenMatch[1]);
        parenMatch[2].split("/").forEach((p) => {
          if (p.trim().split(/\s+/).length >= 2) addAccented(p);
        });
      }
    }

    if (Array.isArray(item.exactAliases)) {
      item.exactAliases.forEach(addAccented);
    }

    // Chỉ dùng khóa không dấu (keys / asciiAliases) khi người dùng nhập hoàn toàn không dấu
    const asciiSource = Array.isArray(item.keys) ? item.keys : (Array.isArray(item.aliases) ? item.aliases : []);
    asciiSource.forEach((k) => {
      const n = normalizeName(k);
      if (!n) return;
      if (n !== stripDiacritics(n)) {
        exactAccented.add(n);
      } else {
        exactAscii.add(n);
      }
    });
    // Cũng cho phép khớp chính xác bản không dấu của mọi exactAccented khi input hoàn toàn không dấu
    exactAccented.forEach((s) => exactAscii.add(stripDiacritics(s)));

    return { exactAccented, exactAscii };
  }

  /**
   * Khớp CHÍNH XÁC tên hoặc tên gọi khác — KHÔNG khớp một phần chuỗi.
   * - Giữ nguyên dấu tiếng Việt khi input có dấu.
   * - Chỉ tra bảng không dấu (vẫn khớp chính xác 100%) nếu input hoàn toàn không dấu.
   */
  function matchExact(rawQuery, items, opts = {}) {
    const parsed = parseQtyUnitName(rawQuery);
    const targets = [];
    if (parsed.name) targets.push(parsed.name);
    if (parsed.normalized && parsed.normalized !== parsed.name) targets.push(parsed.normalized);
    if (!targets.length || !Array.isArray(items)) {
      return { item: null, parsed };
    }

    // Vòng 1: Khớp chính xác có dấu (ưu tiên tuyệt đối)
    for (const target of targets) {
      for (const item of items) {
        const { exactAccented } = buildExactCandidates(item);
        if (exactAccented.has(target)) {
          return { item, parsed, matchedBy: target };
        }
      }
    }

    // Vòng 2: Chỉ khi người dùng gõ hoàn toàn KHÔNG DẤU mới cho khớp chính xác không dấu
    if (opts.allowUnaccentedExact !== false) {
      for (const target of targets) {
        if (target === stripDiacritics(target)) {
          for (const item of items) {
            const { exactAscii } = buildExactCandidates(item);
            if (exactAscii.has(target)) {
              return { item, parsed, matchedBy: target };
            }
          }
        }
      }
    }

    return { item: null, parsed };
  }

  window.Bep2Matcher = {
    normalizeName,
    stripDiacritics,
    parseQtyUnitName,
    matchExact
  };
})();
