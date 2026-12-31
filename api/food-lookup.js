"use strict";

/* ============================================================
   VERCEL SERVERLESS FUNCTION: POST /api/food-lookup
   - API key chỉ đọc từ biến môi trường Vercel (process.env.GEMINI_API_KEY).
   - Kiểm tra Origin, validate tên món ngắn (<= 80 ký tự), rate-limit IP & ngày.
   - Thứ tự tra cứu: Open Food Facts (đồ đóng gói) -> 1 model AI rẻ có tra web.
   - Chỉ trả JSON chuẩn; không bịa số, không trả món gần giống.
============================================================ */

const memoryCounters = {
  day: "",
  total: 0,
  byIp: new Map()
};

function getUtcDay() {
  return new Date().toISOString().slice(0, 10);
}

function normalizeViExact(str) {
  return String(str || "")
    .normalize("NFC")
    .toLowerCase()
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/(^|[\s,.;:!?()\/\-])mỳ(?=$|[\s,.;:!?()\/\-])/g, "$1mì");
}

function stripDiacritics(str) {
  return normalizeViExact(str)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d");
}

function getClientIp(req) {
  const xff = req.headers["x-forwarded-for"];
  if (typeof xff === "string" && xff.trim()) {
    return xff.split(",")[0].trim();
  }
  return (req.socket && req.socket.remoteAddress) || "unknown";
}

function checkOrigin(req) {
  const host = String(req.headers.host || "").toLowerCase();
  const originHeader = String(req.headers.origin || "").trim();
  const refererHeader = String(req.headers.referer || "").trim();

  let requestOrigin = originHeader;
  if (!requestOrigin && refererHeader) {
    try {
      requestOrigin = new URL(refererHeader).origin;
    } catch {
      requestOrigin = "";
    }
  }

  // Không có Origin/Referer -> từ chối gọi trực tiếp từ script ngoài
  if (!requestOrigin) return { ok: false, origin: "" };

  const allowedEnv = String(process.env.ALLOWED_ORIGIN || "")
    .split(",")
    .map((s) => s.trim().replace(/\/+$/, ""))
    .filter(Boolean);

  const cleanReqOrigin = requestOrigin.replace(/\/+$/, "");

  // Cho phép same-origin khớp host hiện tại (Vercel prod/preview hoặc localhost khi test cục bộ)
  if (host) {
    if (cleanReqOrigin === `https://${host}`) return { ok: true, origin: cleanReqOrigin };
    if ((host.startsWith("localhost:") || host.startsWith("127.0.0.1:")) && cleanReqOrigin === `http://${host}`) {
      return { ok: true, origin: cleanReqOrigin };
    }
  }

  if (allowedEnv.includes(cleanReqOrigin)) {
    return { ok: true, origin: cleanReqOrigin };
  }
  return { ok: false, origin: cleanReqOrigin };
}

async function checkRateLimit(ip) {
  const day = getUtcDay();
  const dailyLimit = Math.max(1, Number(process.env.DAILY_LOOKUP_LIMIT) || 100);
  const ipLimit = Math.max(1, Number(process.env.IP_DAILY_LIMIT) || 15);

  // Hỗ trợ Upstash Redis REST nếu cấu hình trong Vercel env (bền vững qua cold-start)
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (redisUrl && redisToken) {
    try {
      const totalKey = `bep:lookup:total:${day}`;
      const ipKey = `bep:lookup:ip:${day}:${ip}`;
      const r = await fetch(`${redisUrl.replace(/\/+$/, "")}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${redisToken}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify([
          ["INCR", totalKey],
          ["EXPIRE", totalKey, 90000],
          ["INCR", ipKey],
          ["EXPIRE", ipKey, 90000]
        ])
      });
      if (r.ok) {
        const arr = await r.json();
        const totalCnt = Number(arr?.[0]?.result) || 0;
        const ipCnt = Number(arr?.[2]?.result) || 0;
        if (totalCnt > dailyLimit || ipCnt > ipLimit) {
          return { ok: false, reason: "rate_limited" };
        }
        return { ok: true };
      }
    } catch {
      // Fall back to in-memory limiter below
    }
  }

  if (memoryCounters.day !== day) {
    memoryCounters.day = day;
    memoryCounters.total = 0;
    memoryCounters.byIp = new Map();
  }
  const curIp = memoryCounters.byIp.get(ip) || 0;
  if (memoryCounters.total >= dailyLimit || curIp >= ipLimit) {
    return { ok: false, reason: "rate_limited" };
  }
  memoryCounters.total += 1;
  memoryCounters.byIp.set(ip, curIp + 1);
  return { ok: true };
}

async function fetchJsonWithTimeout(url, options = {}, timeoutMs = 6000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...options, signal: ctrl.signal });
    let data = null;
    try { data = await res.json(); } catch {}
    if (!res.ok) {
      const rawCode = data && data.error && (data.error.status || data.error.code);
      const safeCode = typeof rawCode === "string" || typeof rawCode === "number"
        ? String(rawCode).replace(/[^A-Za-z0-9_.-]/g, "").slice(0, 40)
        : `HTTP_${res.status}`;
      return { ok: false, status: res.status, errorStatus: safeCode, timeout: false };
    }
    return { ok: true, status: res.status, data };
  } catch (err) {
    const isTimeout = err && err.name === "AbortError";
    return { ok: false, status: 0, errorStatus: isTimeout ? "TIMEOUT" : "NETWORK_ERROR", timeout: isTimeout };
  } finally {
    clearTimeout(timer);
  }
}

function tokensOf(str) {
  return stripDiacritics(str)
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 2);
}

// Bước 1: Tra Open Food Facts cho đồ đóng gói (khớp chặt, không lấy sản phẩm lệch)
async function lookupOpenFoodFacts(query) {
  const url =
    "https://world.openfoodfacts.org/cgi/search.pl?search_terms=" +
    encodeURIComponent(query) +
    "&search_simple=1&action=process&json=1&page_size=6&fields=product_name,product_name_vi,brands,serving_size,serving_quantity,nutriments";

  const resp = await fetchJsonWithTimeout(url, {
    headers: { "User-Agent": "BepNhaMinh/2.0 (nutrition-lookup)" }
  }, 4500);
  if (!resp.ok) {
    return { status: "error", upstreamStatus: resp.status, errorCode: resp.errorStatus };
  }
  if (!resp.data || !Array.isArray(resp.data.products)) {
    return { status: "not_found" };
  }

  const qTokens = tokensOf(query);
  if (!qTokens.length) return { status: "not_found" };

  for (const p of resp.data.products) {
    const title = String(p.product_name_vi || p.product_name || "").trim();
    const brands = String(p.brands || "").trim();
    const nutr = p.nutriments || {};
    const kcal100 = Number(nutr["energy-kcal_100g"] ?? nutr["energy-kcal"]);
    if (!title || !Number.isFinite(kcal100) || kcal100 <= 0 || kcal100 > 950) continue;

    // Khớp chặt: mọi từ khóa trong query phải có trong tên sản phẩm hoặc thương hiệu
    const pTokens = new Set(tokensOf(`${title} ${brands}`));
    const allMatch = qTokens.every((t) => pTokens.has(t));
    if (!allMatch) continue;

    const servingQty = Number(p.serving_quantity);
    const useServing = Number.isFinite(servingQty) && servingQty >= 5 && servingQty <= 1000;
    const gramsPerUnit = useServing ? Math.round(servingQty) : 100;
    const factor = gramsPerUnit / 100;

    const p100 = Number(nutr.proteins_100g) || 0;
    const c100 = Number(nutr.carbohydrates_100g) || 0;
    const f100 = Number(nutr.fat_100g) || 0;
    const salt100 = Number(nutr.salt_100g ?? (nutr.sodium_100g != null ? Number(nutr.sodium_100g) * 2.5 : 0)) || 0;

    return {
      status: "found",
      item: {
        name: brands && !title.toLowerCase().includes(brands.toLowerCase()) ? `${title} (${brands})` : title,
        serving: p.serving_size ? String(p.serving_size).slice(0, 40) : `${gramsPerUnit}g`,
        gramsPerUnit,
        kcal: Math.round(kcal100 * factor),
        protein: Math.round(p100 * factor * 10) / 10,
        carb: Math.round(c100 * factor * 10) / 10,
        fat: Math.round(f100 * factor * 10) / 10,
        salt: Math.round(salt100 * factor * 100) / 100,
        source: "Open Food Facts"
      }
    };
  }
  return { status: "not_found" };
}

function validateModelItem(obj) {
  if (!obj || typeof obj !== "object" || obj.found !== true) return null;
  const name = String(obj.name || "").trim().slice(0, 90);
  const serving = String(obj.serving || "").trim().slice(0, 50);
  const source = String(obj.source || "Tra cứu web").trim().slice(0, 80);
  const kcal = Number(obj.kcal);
  const protein = Number(obj.protein);
  const carb = Number(obj.carb);
  const fat = Number(obj.fat);
  const salt = Number(obj.salt);
  const gramsPerUnit = Number(obj.gramsPerUnit);

  if (!name || !serving) return null;
  if (!Number.isFinite(kcal) || kcal < 0 || kcal > 3000) return null;
  if (!Number.isFinite(protein) || protein < 0 || protein > 300) return null;
  if (!Number.isFinite(carb) || carb < 0 || carb > 400) return null;
  if (!Number.isFinite(fat) || fat < 0 || fat > 300) return null;
  if (!Number.isFinite(salt) || salt < 0 || salt > 30) return null;

  return {
    name,
    serving,
    gramsPerUnit: Number.isFinite(gramsPerUnit) && gramsPerUnit >= 5 && gramsPerUnit <= 2000 ? Math.round(gramsPerUnit) : 100,
    kcal: Math.round(kcal),
    protein: Math.round(protein * 10) / 10,
    carb: Math.round(carb * 10) / 10,
    fat: Math.round(fat * 10) / 10,
    salt: Math.round(salt * 100) / 100,
    source
  };
}

async function callGeminiOnce({ url, apiKey, prompt, useGoogleSearch }) {
  const payload = {
    contents: [{ role: "user", parts: [{ text: prompt }] }],
    generationConfig: {
      maxOutputTokens: 1024
    }
  };
  if (useGoogleSearch) {
    payload.tools = [{ google_search: {} }];
  }

  const resp = await fetchJsonWithTimeout(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey
    },
    body: JSON.stringify(payload)
  }, 12000);

  if (!resp.ok || !resp.data) {
    return {
      status: "error",
      upstreamStatus: resp.status || 0,
      errorCode: resp.errorStatus || (resp.timeout ? "TIMEOUT" : "UPSTREAM_ERROR"),
      timeout: !!resp.timeout
    };
  }

  const parts = resp.data.candidates?.[0]?.content?.parts || [];
  // Bỏ qua các part suy nghĩ (thought: true) để không làm hỏng JSON kết quả
  const text = parts
    .filter((p) => !p.thought && typeof p.text === "string")
    .map((p) => p.text)
    .join("\n")
    .replace(/```(?:json)?/gi, "")
    .trim();

  if (!text) {
    return { status: "error", upstreamStatus: 502, errorCode: "EMPTY_MODEL_RESPONSE" };
  }

  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    return { status: "error", upstreamStatus: 502, errorCode: "BAD_MODEL_JSON" };
  }
  try {
    const parsed = JSON.parse(jsonMatch[0]);
    if (parsed && parsed.found === false) {
      return { status: "not_found" };
    }
    const item = validateModelItem(parsed);
    if (item) {
      if (!useGoogleSearch) item.source = "AI ước tính (Gemini)";
      return { status: "found", item };
    }
    return { status: "error", upstreamStatus: 502, errorCode: "INVALID_MODEL_FIELDS" };
  } catch {
    return { status: "error", upstreamStatus: 502, errorCode: "JSON_PARSE_ERROR" };
  }
}

// Bước 2: Dùng 1 model rẻ (Gemini 3.5 Flash-Lite).
// Thử Google Search grounding trước; nếu key gói miễn phí bị 429 (0 lượt Search Grounding/ngày) thì tự fallback sang Gemini 3.5 Flash-Lite chuẩn (500 lượt/ngày miễn phí).
async function lookupGeminiWeb(query) {
  const apiKey = String(process.env.GEMINI_API_KEY || "").trim();
  if (!apiKey) return { status: "error", upstreamStatus: 503, errorCode: "MISSING_API_KEY" };

  const model = String(process.env.GEMINI_MODEL || "gemini-3.5-flash-lite").trim();
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;

  const prompt = [
    `Tra cứu thông tin dinh dưỡng cho ĐÚNG món ăn/thực phẩm: "${query}".`,
    "Quy tắc bắt buộc:",
    "- KHÔNG bịa số. KHÔNG thay bằng món khác hoặc món gần giống.",
    "- Nếu đây là tên vô nghĩa, không phải món ăn/thực phẩm, hoặc không có dữ liệu dinh dưỡng rõ ràng cho đúng món này, trả về đúng JSON: {\"found\":false}",
    "- Nếu có dữ liệu rõ ràng, CHỈ trả về 1 object JSON thuần (không markdown, không giải thích):",
    "{\"found\":true,\"name\":\"Tên món tiếng Việt\",\"serving\":\"1 phần (vd: 1 gói 75g / 100g / 1 tô)\",\"gramsPerUnit\":100,\"kcal\":0,\"protein\":0,\"carb\":0,\"fat\":0,\"salt\":0,\"source\":\"Tên nguồn tham khảo\"}"
  ].join("\n");

  const useSearchByDefault = String(process.env.GEMINI_USE_SEARCH || "auto").toLowerCase() !== "false";
  if (useSearchByDefault) {
    const grounded = await callGeminiOnce({ url, apiKey, prompt, useGoogleSearch: true });
    if (grounded.status !== "error" || grounded.upstreamStatus !== 429) {
      return grounded;
    }
    // Gói miễn phí Gemini 3.x có 0 lượt Google Search Grounding/ngày -> fallback sang gọi model không kèm tool search
  }
  return callGeminiOnce({ url, apiKey, prompt, useGoogleSearch: false });
}

module.exports = async function handler(req, res) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Cache-Control", "no-store");

  const originCheck = checkOrigin(req);
  if (originCheck.ok && originCheck.origin) {
    res.setHeader("Access-Control-Allow-Origin", originCheck.origin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  }

  if (req.method === "OPTIONS") {
    return res.status(originCheck.ok ? 204 : 403).end();
  }
  if (req.method !== "POST") {
    return res.status(405).json({ found: false, error: "method_not_allowed" });
  }
  if (!originCheck.ok) {
    return res.status(403).json({ found: false, error: "origin_not_allowed" });
  }

  const body = typeof req.body === "string" ? (() => { try { return JSON.parse(req.body); } catch { return {}; } })() : (req.body || {});
  const rawQuery = typeof body.query === "string" ? body.query : "";
  const query = normalizeViExact(rawQuery);
  if (!query || query.length < 2 || query.length > 80) {
    return res.status(400).json({ found: false, error: "invalid_query", message: "Tên món cần từ 2 đến 80 ký tự." });
  }

  const ip = getClientIp(req);
  const limit = await checkRateLimit(ip);
  if (!limit.ok) {
    return res.status(429).json({
      found: false,
      error: "rate_limited",
      message: "Đã hết lượt tra cứu tự động hôm nay. Bạn có thể nhập tay ở bên dưới."
    });
  }

  // 1. Đồ đóng gói: Open Food Facts trước
  const offRes = await lookupOpenFoodFacts(query);
  if (offRes.status === "found" && offRes.item) {
    return res.status(200).json({ found: true, estimated: true, item: offRes.item });
  }

  // 2. Model rẻ có tra web (chỉ khi có GEMINI_API_KEY trong env Vercel)
  if (!String(process.env.GEMINI_API_KEY || "").trim()) {
    return res.status(503).json({
      found: false,
      error: "lookup_error",
      errorCode: "MISSING_API_KEY",
      message: "Lỗi kết nối tra cứu (chưa cấu hình khóa AI trên máy chủ). Hãy nhập tay bên dưới."
    });
  }

  const aiRes = await lookupGeminiWeb(query);
  if (aiRes.status === "found" && aiRes.item) {
    return res.status(200).json({ found: true, estimated: true, item: aiRes.item });
  }

  if (aiRes.status === "error") {
    const httpOut = aiRes.timeout ? 504 : 502;
    const codeTag = aiRes.upstreamStatus ? `${aiRes.upstreamStatus}/${aiRes.errorCode}` : aiRes.errorCode;
    return res.status(httpOut).json({
      found: false,
      error: "lookup_error",
      upstreamStatus: aiRes.upstreamStatus || 0,
      errorCode: aiRes.errorCode || "UPSTREAM_ERROR",
      message: `Lỗi kết nối tra cứu (${codeTag}). Bạn có thể nhập tay bên dưới.`
    });
  }

  return res.status(200).json({
    found: false,
    error: "not_found",
    message: "Không tìm thấy món này trong dữ liệu tra cứu. Hãy nhập tay bên dưới."
  });
};
