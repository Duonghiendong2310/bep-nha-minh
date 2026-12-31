"use strict";

(function () {
  /* ============================================================
     BẾP NHÀ MÌNH 2.0 — STORE, EVENT BUS & BACKUP JSON V3 (TƯƠNG THÍCH V2)
     Giữ nguyên 100% 12 key localStorage cũ, mở rộng thêm key v2 độc lập.
  ============================================================ */
  const V2_KEYS = {
    FRIDGE: "bepAmFridgeItems",
    COOK_LOGS: "bepAmCookLogs",
    WEEKLY_PLAN: "bepAmWeeklyPlan",
    SHOPPING: "bepAmShoppingList",
    FAVORITES: "bepAmFavoriteDishes",
    CAT_HOUSE: "bepAmCatHouse",
    ING_RULES: "bepAmIngRules",
    SUGGEST_STATE: "bepAmSuggestState"
  };

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed == null ? fallback : parsed;
    } catch (e) {
      return fallback;
    }
  }

  function writeJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  // Event bus nhẹ để 5 phần đồng bộ thời gian thực
  const listeners = {};
  const Bus = {
    on(event, fn) {
      if (!listeners[event]) listeners[event] = [];
      listeners[event].push(fn);
    },
    emit(event, payload) {
      (listeners[event] || []).forEach((fn) => {
        try { fn(payload); } catch (err) { console.error("Bep2Bus error:", event, err); }
      });
    }
  };

  function uid(prefix = "id") {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  }

  function todayIso() {
    if (window.BepV1 && typeof window.BepV1.getTodayKey === "function") {
      return window.BepV1.getTodayKey();
    }
    const d = new Date();
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
  }

  function addDaysIso(days, baseIso) {
    const base = String(baseIso || todayIso()).split("-").map(Number);
    const utc = Date.UTC(base[0], (base[1] || 1) - 1, (base[2] || 1) + Number(days || 0));
    const d = new Date(utc);
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getUTCFullYear()}-${p(d.getUTCMonth() + 1)}-${p(d.getUTCDate())}`;
  }

  function daysUntilExpiry(expiryDate) {
    if (!expiryDate) return null;
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(expiryDate).trim());
    if (!m) return null;
    const t = todayIso().split("-").map(Number);
    const todayUtc = Date.UTC(t[0], t[1] - 1, t[2]);
    const expUtc = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    return Math.round((expUtc - todayUtc) / 86400000);
  }

  function getExpiryStatus(expiryDate) {
    const diff = daysUntilExpiry(expiryDate);
    if (diff === null) return { code: "none", label: "Không rõ hạn", expired: false, soon: false, days: null };
    if (diff < 0) return { code: "expired", label: `Hết hạn ${Math.abs(diff)} ngày`, expired: true, soon: false, days: diff };
    if (diff === 0) return { code: "today", label: "Dùng ngay hôm nay", expired: false, soon: true, days: 0 };
    if (diff <= 2) return { code: "soon", label: `Còn ${diff} ngày`, expired: false, soon: true, days: diff };
    return { code: "fresh", label: `Còn ${diff} ngày`, expired: false, soon: false, days: diff };
  }

  // State accessors
  const Store = {
    KEYS: V2_KEYS,
    uid,
    todayIso,
    addDaysIso,
    daysUntilExpiry,
    getExpiryStatus,
    readJson,
    writeJson,

    getFridge() {
      const list = readJson(V2_KEYS.FRIDGE, []);
      return Array.isArray(list) ? list : [];
    },
    saveFridge(list) {
      writeJson(V2_KEYS.FRIDGE, Array.isArray(list) ? list : []);
      Bus.emit("fridge:changed", list);
    },

    getCookLogs() {
      const list = readJson(V2_KEYS.COOK_LOGS, []);
      return Array.isArray(list) ? list : [];
    },
    hasCooked(dedupeKey) {
      return this.getCookLogs().some((x) => x.key === dedupeKey);
    },
    addCookLog(entry) {
      const list = this.getCookLogs();
      if (list.some((x) => x.key === entry.key)) return false;
      list.unshift(entry);
      writeJson(V2_KEYS.COOK_LOGS, list.slice(0, 200));
      Bus.emit("cooked:confirmed", entry);
      return true;
    },
    // Trả về Set các dishId đã nấu trong N ngày gần nhất (mặc định 3 ngày: hôm nay, hôm qua, hôm kia)
    getRecentCookedDishIds(days = 3) {
      const logs = this.getCookLogs();
      const cutoff = addDaysIso(-(Math.max(1, Number(days) || 3) - 1));
      const set = new Set();
      logs.forEach((entry) => {
        const dk = String(entry.dateKey || "").slice(0, 10);
        if (dk && dk < cutoff) return;
        if (Array.isArray(entry.dishIds)) {
          entry.dishIds.forEach((id) => { if (id) set.add(id); });
        }
        if (entry.dishId) set.add(entry.dishId);
        // Khôi phục từ key dạng YYYY-MM-DD:dish:<dishId>
        const m = /:dish:([a-z0-9_-]+)$/i.exec(String(entry.key || ""));
        if (m) set.add(m[1]);
      });
      return set;
    },

    getIngredientRules() {
      const obj = readJson(V2_KEYS.ING_RULES, {});
      return obj && typeof obj === "object" && !Array.isArray(obj) ? obj : {};
    },
    saveIngredientRule(ingId, rule) {
      if (!ingId) return;
      const all = this.getIngredientRules();
      if (rule == null) {
        delete all[ingId];
      } else {
        all[ingId] = { ...rule };
      }
      writeJson(V2_KEYS.ING_RULES, all);
      Bus.emit("rules:changed", { ingId, rule });
    },

    getSuggestState() {
      const def = { cleared: false, clearedCount: 0, clearedAt: null };
      const data = readJson(V2_KEYS.SUGGEST_STATE, def);
      return Object.assign(def, data && typeof data === "object" ? data : {});
    },
    saveSuggestState(state) {
      const next = Object.assign({ cleared: false, clearedCount: 0, clearedAt: null }, state || {});
      writeJson(V2_KEYS.SUGGEST_STATE, next);
      Bus.emit("suggest:changed", next);
    },

    getWeeklyPlan() {
      return readJson(V2_KEYS.WEEKLY_PLAN, null);
    },
    saveWeeklyPlan(plan) {
      writeJson(V2_KEYS.WEEKLY_PLAN, plan);
      Bus.emit("plan:changed", plan);
    },

    getShopping() {
      const def = { items: [], manualItems: [], checkedIds: [], importedBatches: [], lastSyncedAt: null };
      const data = readJson(V2_KEYS.SHOPPING, def);
      return Object.assign(def, data || {});
    },
    saveShopping(data) {
      writeJson(V2_KEYS.SHOPPING, data);
      Bus.emit("shopping:changed", data);
    },

    getFavorites() {
      const list = readJson(V2_KEYS.FAVORITES, []);
      return Array.isArray(list) ? list : [];
    },
    toggleFavorite(type, id) {
      const list = this.getFavorites();
      const idx = list.findIndex((x) => x.type === type && x.id === id);
      let added = false;
      if (idx >= 0) {
        list.splice(idx, 1);
      } else {
        list.unshift({ type, id, savedAt: new Date().toISOString() });
        added = true;
      }
      writeJson(V2_KEYS.FAVORITES, list);
      Bus.emit("favorites:changed", { list, type, id, added });
      return added;
    },
    isFavorite(type, id) {
      return this.getFavorites().some((x) => x.type === type && x.id === id);
    },

    getCatHouse() {
      const def = {
        roomCatIds: [],
        unlockedDecor: ["mat-cream"],
        placedDecor: ["mat-cream"],
        dailyMissionProgress: {},
        dailyMissionClaims: {},
        unlockedBadges: [],
        claimedBadgeIds: [],
        points: 0
      };
      const data = readJson(V2_KEYS.CAT_HOUSE, def);
      return Object.assign(def, data || {});
    },
    saveCatHouse(data) {
      writeJson(V2_KEYS.CAT_HOUSE, data);
      Bus.emit("cats:changed", data);
    },

    // Helper: Tính tồn kho tủ lạnh khả dụng (LOẠI TRỪ hoàn toàn món đã quá hạn) theo canonicalId
    // Đồng thời đánh dấu đồ sắp hết hạn (hasSoon) và đồ dư trong tủ (hasSurplus).
    getAvailableStockMap() {
      const map = {};
      const warnings = [];
      const fridge = this.getFridge();
      fridge.forEach((item) => {
        const exp = getExpiryStatus(item.expiryDate);
        if (exp.expired) return; // Loại đồ quá hạn
        const cat = window.Bep2Catalog;
        const ingId = item.ingredientId || (cat && cat.findIngredientByName(item.name)?.id) || null;
        if (!ingId) return;
        const conv = cat.convertToCanonical(ingId, item.qty, item.unit);
        if (!conv.ok) {
          warnings.push({ item, reason: conv.reason });
          return;
        }
        if (!map[ingId]) {
          map[ingId] = { qty: 0, unit: conv.canonicalUnit, items: [], hasSoon: false, hasSurplus: false, minDays: null };
        }
        map[ingId].qty = Math.round((map[ingId].qty + conv.qty) * 1000) / 1000;
        map[ingId].items.push(item);
        if (exp.soon) map[ingId].hasSoon = true;
        if (item.isSurplus || conv.qty > 0) {
          if (item.isSurplus) map[ingId].hasSurplus = true;
        }
        if (exp.days !== null && (map[ingId].minDays === null || exp.days < map[ingId].minDays)) {
          map[ingId].minDays = exp.days;
        }
      });
      return { map, warnings };
    }
  };

  /* ============================================================
     SAO LƯU JSON V3 (TƯƠNG THÍCH NGƯỢC V2)
     Gắn thay thế nút Xuất / Nhập file hiện có mà giữ nguyên toàn bộ 12 key v1.
  ============================================================ */
  function buildBackupV3Payload() {
    return {
      app: "BepAm",
      version: 3,
      exportedAt: new Date().toISOString(),
      // 12 key v1 giữ nguyên tên field của backup v2
      profile: readJson("bepAmUserProfile", null),
      foodLog: readJson("bepAmFoodLogByDate", {}),
      weightLog: readJson("bepAmWeightLog", {}),
      waterLog: readJson("bepAmWaterByDate", {}),
      cats: readJson("bepAmCatCollection", { ownedIds: [], claimedDates: [], consolationDates: [], fishCount: 0 }),
      customFoods: readJson("bepAmCustomFoods", []),
      recentFoods: readJson("bepAmRecentFoods", []),
      savedMeals: readJson("bepAmSavedMeals", []),
      recipeProgress: readJson("bepAmRecipeProgress", {}),
      prefs: readJson("bepAmPrefs", {}),
      subscription: readJson("bepAmSubscription", null),
      // Dữ liệu mới v2
      v2: {
        fridge: Store.getFridge(),
        cookLogs: Store.getCookLogs(),
        weeklyPlan: Store.getWeeklyPlan(),
        shopping: Store.getShopping(),
        favorites: Store.getFavorites(),
        catHouse: Store.getCatHouse(),
        ingRules: Store.getIngredientRules()
      }
    };
  }

  function restoreBackupV2orV3(data) {
    if (!data || typeof data !== "object" || data.app !== "BepAm") {
      return { ok: false, message: "File không đúng định dạng sao lưu của Bếp Nhà Mình!" };
    }
    // Khôi phục v1 (cả v2 và v3 đều có)
    if (data.profile && typeof data.profile === "object") {
      const prof = { ...data.profile };
      if (Number(prof.age) > 0 && Number(prof.age) < 18) {
        if (prof.goal === "cut") prof.goal = "maintain";
        prof.manualCalorieAdjust = 0;
      }
      writeJson("bepAmUserProfile", prof);
    }
    if (data.foodLog && typeof data.foodLog === "object") writeJson("bepAmFoodLogByDate", data.foodLog);
    if (data.weightLog && typeof data.weightLog === "object") writeJson("bepAmWeightLog", data.weightLog);
    if (data.waterLog && typeof data.waterLog === "object") writeJson("bepAmWaterByDate", data.waterLog);
    if (data.cats && typeof data.cats === "object") {
      writeJson("bepAmCatCollection", {
        ownedIds: Array.isArray(data.cats.ownedIds) ? data.cats.ownedIds : [],
        claimedDates: Array.isArray(data.cats.claimedDates) ? data.cats.claimedDates : [],
        consolationDates: Array.isArray(data.cats.consolationDates) ? data.cats.consolationDates : [],
        fishCount: Number(data.cats.fishCount) || 0
      });
    }
    if (Array.isArray(data.customFoods)) writeJson("bepAmCustomFoods", data.customFoods);
    if (Array.isArray(data.recentFoods)) writeJson("bepAmRecentFoods", data.recentFoods);
    if (Array.isArray(data.savedMeals)) writeJson("bepAmSavedMeals", data.savedMeals);
    if (data.recipeProgress && typeof data.recipeProgress === "object") writeJson("bepAmRecipeProgress", data.recipeProgress);
    if (data.prefs && typeof data.prefs === "object") writeJson("bepAmPrefs", data.prefs);
    if (data.subscription && typeof data.subscription === "object") writeJson("bepAmSubscription", data.subscription);

    // Khôi phục v2 (chỉ khi file là v3 có block v2; file v2 cũ giữ nguyên state v2 hoặc không lỗi)
    if (data.v2 && typeof data.v2 === "object") {
      if (Array.isArray(data.v2.fridge)) writeJson(V2_KEYS.FRIDGE, data.v2.fridge);
      if (Array.isArray(data.v2.cookLogs)) writeJson(V2_KEYS.COOK_LOGS, data.v2.cookLogs);
      if (data.v2.weeklyPlan) writeJson(V2_KEYS.WEEKLY_PLAN, data.v2.weeklyPlan);
      if (data.v2.shopping) writeJson(V2_KEYS.SHOPPING, data.v2.shopping);
      if (Array.isArray(data.v2.favorites)) writeJson(V2_KEYS.FAVORITES, data.v2.favorites);
      if (data.v2.catHouse) writeJson(V2_KEYS.CAT_HOUSE, data.v2.catHouse);
      if (data.v2.ingRules && typeof data.v2.ingRules === "object") writeJson(V2_KEYS.ING_RULES, data.v2.ingRules);
    }
    Bus.emit("backup:restored", data);
    return { ok: true, version: data.version || 2 };
  }

  function wireBackupV3Buttons() {
    const oldExport = document.getElementById("btnExportBackup");
    const oldImportBtn = document.getElementById("btnImportBackup");
    const oldImportInput = document.getElementById("importBackupInput");
    if (!oldExport || !oldImportBtn || !oldImportInput) return;

    // Clone để gỡ listener v1 tránh tải 2 file cùng lúc
    const newExport = oldExport.cloneNode(true);
    oldExport.parentNode.replaceChild(newExport, oldExport);
    newExport.addEventListener("click", () => {
      const payload = buildBackupV3Payload();
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `bep-nha-minh-backup-v3-${todayIso()}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      if (window.BepV1) window.BepV1.showToast("Đã xuất file sao lưu v3 (gồm cả Tủ lạnh, Thực đơn, Đi chợ, Dinh dưỡng & Nhà mèo)!");
    });

    const newImportInput = oldImportInput.cloneNode(true);
    oldImportInput.parentNode.replaceChild(newImportInput, oldImportInput);
    const newImportBtn = oldImportBtn.cloneNode(true);
    oldImportBtn.parentNode.replaceChild(newImportBtn, oldImportBtn);

    newImportBtn.addEventListener("click", () => {
      newImportInput.value = "";
      newImportInput.click();
    });

    newImportInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(String(reader.result || ""));
          if (!data || data.app !== "BepAm") {
            if (window.BepV1) window.BepV1.showToast("File không đúng định dạng sao lưu của Bếp Nhà Mình!");
            return;
          }
          const daysCnt = data.foodLog ? Object.keys(data.foodLog).length : 0;
          const catCnt = data.cats && Array.isArray(data.cats.ownedIds) ? data.cats.ownedIds.length : 0;
          const fridgeCnt = data.v2 && Array.isArray(data.v2.fridge) ? data.v2.fridge.length : 0;
          if (!confirm(`Khôi phục bản sao lưu v${data.version || 2} (${daysCnt} ngày nhật ký, ${catCnt} mèo, ${fridgeCnt} nguyên liệu tủ lạnh)?`)) {
            return;
          }
          const res = restoreBackupV2orV3(data);
          if (res.ok) {
            if (window.BepV1) window.BepV1.showToast("Đã khôi phục dữ liệu thành công! Đang đồng bộ giao diện...");
            setTimeout(() => location.reload(), 400);
          } else if (window.BepV1) {
            window.BepV1.showToast(res.message);
          }
        } catch (err) {
          if (window.BepV1) window.BepV1.showToast("Không đọc được file JSON, vui lòng kiểm tra lại.");
        }
      };
      reader.readAsText(file);
    });
  }

  window.Bep2Store = Store;
  window.Bep2Bus = Bus;
  window.Bep2Backup = { buildBackupV3Payload, restoreBackupV2orV3 };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", wireBackupV3Buttons);
  } else {
    wireBackupV3Buttons();
  }
})();
