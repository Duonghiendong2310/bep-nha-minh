"use strict";

(function () {
  /* ============================================================
     PHẦN 2: TỦ LẠNH NHÀ MÌNH + NÚT "ĐÃ NẤU" (TRỪ KHO AN TOÀN, CHỐNG TRỪ TRÙNG)
  ============================================================ */
  const UNITS_UI = ["g", "kg", "ml", "l", "quả", "bìa", "miếng", "bó", "gói", "củ", "hộp", "lát", "chai", "phần", "khúc", "con", "vỉ", "chục"];

  let activeCatFilter = "all";
  let activeSuggestTab = "enough"; // enough | missing-few | need-buy
  let editingId = null;
  let undoClearTimer = null;
  let undoClearCount = 0;

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function openDishRecipe(dish) {
    if (!window.BepV1) return;
    if (dish.mealSetId && window.BepData) {
      const meal = window.BepData.MEAL_SETS.find((m) => m.id === dish.mealSetId);
      if (meal && meal.dishes[dish.dishIdx]) {
        window.BepV1.openRecipeModal(meal, meal.dishes[dish.dishIdx]);
        return;
      }
    }
    // Món lẻ tự đứng (ví dụ bữa sáng)
    const pseudoMeal = {
      id: dish.id,
      title: dish.name,
      region: "Bữa sáng gia đình",
      gymTip: `Món sáng ~${dish.kcal} kcal · ${dish.protein}g đạm · ${dish.carb}g tinh bột · ${dish.fat}g béo · ${dish.fiber}g chất xơ.`
    };
    window.BepV1.openRecipeModal(pseudoMeal, dish);
  }

  function evaluateDishAgainstFridge(dish, stockMap, servings = 2) {
    const cat = window.Bep2Catalog;
    const missing = [];
    const matched = [];
    const unitWarnings = [];
    let soonMatches = 0;
    let surplusMatches = 0;
    (dish.ingredients || []).forEach((req) => {
      const ing = cat.INGREDIENT_BY_ID[req.id];
      const reqConv = cat.convertToCanonical(req.id, req.qty * servings, req.unit);
      if (!reqConv.ok) {
        unitWarnings.push(reqConv.reason);
        missing.push({ id: req.id, name: ing ? ing.name : req.id, needQty: req.qty * servings, unit: req.unit, unconvertible: true });
        return;
      }
      const stock = stockMap[req.id];
      const haveQty = stock ? stock.qty : 0;
      if (haveQty > 0) {
        if (stock.hasSoon) soonMatches++;
        if (stock.hasSurplus) surplusMatches++;
      }
      if (haveQty + 0.001 >= reqConv.qty) {
        matched.push({ id: req.id, name: ing ? ing.name : req.id, needQty: reqConv.qty, haveQty, unit: reqConv.canonicalUnit });
      } else {
        const lack = Math.max(0, Math.round((reqConv.qty - haveQty) * 100) / 100);
        missing.push({ id: req.id, name: ing ? ing.name : req.id, needQty: lack, totalNeed: reqConv.qty, haveQty, unit: reqConv.canonicalUnit });
      }
    });
    const total = (dish.ingredients || []).length;
    let group = "need-buy";
    if (missing.length === 0 && total > 0) group = "enough";
    else if (missing.length <= 2) group = "missing-few";
    return { dish, total, matched, missing, unitWarnings, group, soonMatches, surplusMatches };
  }

  function getFridgeSuggestions(servings = 2) {
    const cat = window.Bep2Catalog;
    // getAvailableStockMap() đã loại toàn bộ đồ quá hạn
    const { map: stockMap, warnings: fridgeWarnings } = window.Bep2Store.getAvailableStockMap();
    const recentIds = window.Bep2Store.getRecentCookedDishIds ? window.Bep2Store.getRecentCookedDishIds(3) : new Set();
    let skippedRecentCount = 0;
    const eligible = cat.DISH_CATALOG.filter((d) => {
      if (recentIds.has(d.id)) {
        skippedRecentCount++;
        return false;
      }
      return true;
    });
    const evaluated = eligible.map((d) => evaluateDishAgainstFridge(d, stockMap, servings));
    // Ưu tiên: ít thiếu nhất -> dùng đồ sắp hết hạn -> dùng đồ dư -> khớp nhiều nguyên liệu trong tủ
    evaluated.sort((a, b) =>
      a.missing.length - b.missing.length ||
      b.soonMatches - a.soonMatches ||
      b.surplusMatches - a.surplusMatches ||
      b.matched.length - a.matched.length
    );
    return {
      enough: evaluated.filter((x) => x.group === "enough"),
      missingFew: evaluated.filter((x) => x.group === "missing-few"),
      needBuy: evaluated.filter((x) => x.group === "need-buy"),
      skippedRecentCount,
      fridgeWarnings,
      stockMap
    };
  }

  function populateIngredientDatalist() {
    const dl = document.getElementById("fridgeIngDatalist");
    if (!dl || !window.Bep2Catalog) return;
    dl.innerHTML = window.Bep2Catalog.INGREDIENT_CATALOG
      .map((x) => `<option value="${esc(x.name)}">${esc(x.name)} (${esc(x.canonicalUnit)})</option>`)
      .join("");
  }

  function updateFormUnitHint() {
    const nameInput = document.getElementById("fridgeNameInput");
    const unitSel = document.getElementById("fridgeUnitInput");
    const catSel = document.getElementById("fridgeCatInput");
    const hintEl = document.getElementById("fridgeUnitHint");
    if (!nameInput || !unitSel || !hintEl || !window.Bep2Catalog) return;

    const matched = window.Bep2Catalog.findIngredientByName(nameInput.value);
    if (matched) {
      if (!editingId && catSel) catSel.value = matched.category;
      const allowed = Object.keys(matched.unitFactors || { [matched.canonicalUnit]: 1 });
      const curUnit = unitSel.value;
      const conv = window.Bep2Catalog.convertToCanonical(matched.id, 1, curUnit);
      if (conv.ok) {
        hintEl.className = "bep2-inline-hint";
        hintEl.textContent = `Đơn vị chuẩn của ${matched.name}: "${matched.canonicalUnit}" (hỗ trợ quy đổi: ${allowed.join(", ")}).`;
      } else {
        hintEl.className = "bep2-warn-banner";
        hintEl.textContent = `⚠️ ${conv.reason}`;
      }
    } else if (nameInput.value.trim()) {
      hintEl.className = "bep2-inline-hint";
      hintEl.textContent = "Nguyên liệu ngoài từ điển mặc định — sẽ lưu đúng đơn vị bạn nhập (không tự đoán quy đổi).";
    } else {
      hintEl.className = "bep2-inline-hint";
      hintEl.textContent = "Chọn hoặc gõ tên nguyên liệu (vd: Ức gà, Cà chua, Trứng gà, Đậu phụ...).";
    }
  }

  function resetForm() {
    editingId = null;
    const f = document.getElementById("fridgeAddForm");
    if (f) f.reset();
    const btn = document.getElementById("fridgeSubmitBtn");
    if (btn) btn.textContent = "+ Thêm vào tủ";
    const cancelBtn = document.getElementById("fridgeCancelEditBtn");
    if (cancelBtn) cancelBtn.style.display = "none";
    updateFormUnitHint();
  }

  function renderFridgeView() {
    const root = document.getElementById("fridgeView");
    if (!root || !window.Bep2Store || !window.Bep2Catalog) return;

    const items = window.Bep2Store.getFridge();
    const cat = window.Bep2Catalog;

    // Thống kê nhanh
    let expiredCount = 0;
    let soonCount = 0;
    items.forEach((it) => {
      const st = window.Bep2Store.getExpiryStatus(it.expiryDate);
      if (st.expired) expiredCount++;
      else if (st.soon) soonCount++;
    });

    const statsEl = document.getElementById("fridgeSummaryPills");
    if (statsEl) {
      statsEl.innerHTML = `
        <span class="pill">🧊 ${items.length} nguyên liệu</span>
        ${soonCount ? `<span class="pill gold">⚠️ ${soonCount} sắp hết hạn</span>` : ""}
        ${expiredCount ? `<span class="bep2-badge expired">🚫 ${expiredCount} đã hết hạn (không tính tồn kho)</span>` : ""}
      `;
    }

    // Filter chips
    const filterEl = document.getElementById("fridgeCategoryChips");
    if (filterEl) {
      const counts = { all: items.length };
      items.forEach((it) => { counts[it.category] = (counts[it.category] || 0) + 1; });
      const cats = [
        ["all", "Tất cả"],
        ["rau-cu", "Rau củ"],
        ["thit-ca", "Thịt cá"],
        ["gia-vi", "Gia vị"],
        ["do-kho", "Đồ khô"],
        ["khac", "Khác"]
      ];
      filterEl.innerHTML = cats
        .map(([k, lbl]) => `<button type="button" class="chip-btn ${activeCatFilter === k ? "active" : ""}" data-fcat="${k}">${lbl} (${counts[k] || 0})</button>`)
        .join("");
      filterEl.querySelectorAll("button").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCatFilter = btn.dataset.fcat;
          renderFridgeView();
        });
      });
    }

    // Danh sách nguyên liệu trong tủ
    const listEl = document.getElementById("fridgeItemsList");
    const filtered = activeCatFilter === "all" ? items : items.filter((x) => x.category === activeCatFilter);
    if (listEl) {
      if (!filtered.length) {
        listEl.innerHTML = `<div class="bep2-info-banner" style="grid-column:1/-1;">Chưa có nguyên liệu nào trong mục này. Hãy thêm nguyên liệu có sẵn ở nhà để nhận gợi ý món nấu ngay!</div>`;
      } else {
        listEl.innerHTML = filtered.map((it) => {
          const exp = window.Bep2Store.getExpiryStatus(it.expiryDate);
          const cls = exp.expired ? "is-expired" : exp.soon ? "is-soon" : "";
          const badgeCls = exp.expired ? "expired" : exp.soon ? "soon" : exp.code === "fresh" ? "fresh" : "neutral";
          const ing = it.ingredientId ? cat.INGREDIENT_BY_ID[it.ingredientId] : null;
          let convWarn = "";
          if (ing) {
            const conv = cat.convertToCanonical(ing.id, it.qty, it.unit);
            if (!conv.ok) {
              convWarn = `<div class="bep2-warn-banner" style="margin-top:0.25rem;padding:0.35rem 0.5rem;font-size:0.74rem;">⚠️ ${esc(conv.reason)}</div>`;
            }
          }
          const catLabel = cat.CATEGORY_LABELS[it.category] || "Khác";
          return `
            <div class="bep2-fridge-item ${cls}" data-fridge-id="${esc(it.id)}">
              <div class="bep2-fridge-top">
                <span class="bep2-fridge-name">${esc(it.name)}</span>
                <span class="bep2-badge ${badgeCls}">${esc(exp.label)}</span>
              </div>
              <div class="bep2-fridge-meta">
                <strong>${esc(cat.formatCanonicalQty(it.qty, it.unit))}</strong>
                <span>· ${esc(catLabel)}</span>
                ${it.expiryDate ? `<span>· HSD: ${esc(it.expiryDate)}</span>` : ""}
              </div>
              ${convWarn}
              <div class="bep2-item-actions">
                <button type="button" class="bep2-mini-btn" data-action="edit" data-id="${esc(it.id)}">✏️ Sửa</button>
                <button type="button" class="bep2-mini-btn danger" data-action="del" data-id="${esc(it.id)}">🗑 Xóa</button>
              </div>
            </div>
          `;
        }).join("");

        listEl.querySelectorAll("button[data-action]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.dataset.id;
            if (btn.dataset.action === "del") {
              const next = window.Bep2Store.getFridge().filter((x) => x.id !== id);
              window.Bep2Store.saveFridge(next);
              if (editingId === id) resetForm();
              if (window.BepV1) window.BepV1.showToast("Đã xóa nguyên liệu khỏi Tủ lạnh.");
            } else if (btn.dataset.action === "edit") {
              const target = window.Bep2Store.getFridge().find((x) => x.id === id);
              if (!target) return;
              editingId = id;
              document.getElementById("fridgeNameInput").value = target.name;
              document.getElementById("fridgeQtyInput").value = target.qty;
              document.getElementById("fridgeUnitInput").value = target.unit;
              document.getElementById("fridgeCatInput").value = target.category || "khac";
              document.getElementById("fridgeExpiryInput").value = target.expiryDate || "";
              document.getElementById("fridgeSubmitBtn").textContent = "💾 Lưu thay đổi";
              document.getElementById("fridgeCancelEditBtn").style.display = "inline-flex";
              updateFormUnitHint();
              document.getElementById("fridgeNameInput").focus();
            }
          });
        });
      }
    }

    // Cảnh báo đơn vị không quy đổi được
    const planObj = window.Bep2Store.getWeeklyPlan();
    const servings = planObj && planObj.people ? Number(planObj.people) : 2;
    const { enough, missingFew, needBuy, skippedRecentCount, fridgeWarnings } = getFridgeSuggestions(servings);

    const warnWrap = document.getElementById("fridgeUnitWarnings");
    if (warnWrap) {
      if (fridgeWarnings.length) {
        warnWrap.style.display = "block";
        warnWrap.innerHTML = `<strong>⚠️ Lưu ý quy đổi đơn vị (không tự đoán):</strong><br>` +
          fridgeWarnings.map((w) => `• ${esc(w.item.name)} (${esc(w.item.qty)} ${esc(w.item.unit)}): ${esc(w.reason)}`).join("<br>");
      } else {
        warnWrap.style.display = "none";
      }
    }

    // Trạng thái Xóa tất cả gợi ý (không đụng tủ lạnh, nhật ký, món đã lưu; giữ qua reload)
    const suggestState = window.Bep2Store.getSuggestState ? window.Bep2Store.getSuggestState() : { cleared: false };
    const totalSuggested = enough.length + missingFew.length + needBuy.length;

    const clearBtn = document.getElementById("btnClearAllSuggestions");
    if (clearBtn) {
      clearBtn.style.display = (!suggestState.cleared && totalSuggested > 0) ? "inline-flex" : "none";
      clearBtn.onclick = () => {
        if (undoClearTimer) clearTimeout(undoClearTimer);
        undoClearCount = totalSuggested;
        undoClearTimer = setTimeout(() => {
          undoClearTimer = null;
          undoClearCount = 0;
          const bar = document.getElementById("fridgeSuggestUndoBar");
          if (bar) bar.style.display = "none";
        }, 5000);
        window.Bep2Store.saveSuggestState({
          cleared: true,
          clearedCount: totalSuggested,
          clearedAt: Date.now()
        });
      };
    }

    const undoBar = document.getElementById("fridgeSuggestUndoBar");
    if (undoBar) {
      if (undoClearTimer && suggestState.cleared) {
        undoBar.style.display = "flex";
        undoBar.style.alignItems = "center";
        undoBar.style.justifyContent = "space-between";
        undoBar.style.flexWrap = "wrap";
        undoBar.style.gap = "0.5rem";
        undoBar.innerHTML = `
          <span>Đã xóa <strong>${undoClearCount}</strong> món · <button type="button" class="bep2-mini-btn cypress" id="btnUndoClearSuggestions" style="margin-left:0.25rem;">Hoàn tác</button></span>
        `;
        const undoBtn = document.getElementById("btnUndoClearSuggestions");
        if (undoBtn) {
          undoBtn.onclick = () => {
            if (undoClearTimer) clearTimeout(undoClearTimer);
            undoClearTimer = null;
            undoClearCount = 0;
            window.Bep2Store.saveSuggestState({ cleared: false, clearedCount: 0, clearedAt: null });
          };
        }
      } else {
        undoBar.style.display = "none";
        undoBar.innerHTML = "";
      }
    }

    const tabWrap = document.getElementById("fridgeSuggestTabs");
    const suggestWrap = document.getElementById("fridgeSuggestList");

    if (suggestState.cleared) {
      if (tabWrap) tabWrap.innerHTML = "";
      if (suggestWrap) {
        suggestWrap.innerHTML = `
          <div class="bep2-info-banner" style="grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.6rem;">
            <span>Đã xóa toàn bộ danh sách gợi ý (Tủ lạnh, nhật ký và món đã lưu vẫn giữ nguyên).</span>
            <button type="button" class="btn btn-primary" id="btnRestoreSuggestions" style="padding:0.46rem 0.95rem;font-size:0.84rem;">✨ Gợi ý lại</button>
          </div>
        `;
        const restoreBtn = document.getElementById("btnRestoreSuggestions");
        if (restoreBtn) {
          restoreBtn.onclick = () => {
            if (undoClearTimer) clearTimeout(undoClearTimer);
            undoClearTimer = null;
            undoClearCount = 0;
            window.Bep2Store.saveSuggestState({ cleared: false, clearedCount: 0, clearedAt: null });
          };
        }
      }
      return;
    }

    // Tabs gợi ý 3 nhóm
    if (tabWrap) {
      const tabs = [
        ["enough", `✅ Đủ nguyên liệu (${enough.length})`],
        ["missing-few", `🟡 Thiếu ít 1–2 món (${missingFew.length})`],
        ["need-buy", `🛒 Cần mua thêm (${needBuy.length})`]
      ];
      const recentHint = skippedRecentCount > 0
        ? `<span style="font-size:0.75rem;color:var(--ink-secondary);margin-left:auto;">Đã ẩn ${skippedRecentCount} món vừa nấu trong 3 ngày</span>`
        : "";
      tabWrap.innerHTML = tabs
        .map(([k, lbl]) => `<button type="button" class="chip-btn ${activeSuggestTab === k ? "active" : ""}" data-stab="${k}">${lbl}</button>`)
        .join("") + recentHint;
      tabWrap.querySelectorAll("button").forEach((b) => {
        b.addEventListener("click", () => {
          activeSuggestTab = b.dataset.stab;
          renderFridgeView();
        });
      });
    }

    const activeList = activeSuggestTab === "enough" ? enough : activeSuggestTab === "missing-few" ? missingFew : needBuy;
    if (suggestWrap) {
      if (!activeList.length) {
        suggestWrap.innerHTML = `<div class="bep2-info-banner" style="grid-column:1/-1;">Chưa có món nào trong nhóm này cho khẩu phần ${servings} người. Hãy thêm nguyên liệu vào tủ lạnh hoặc chuyển nhóm bên trên.</div>`;
      } else {
        suggestWrap.innerHTML = activeList.slice(0, 12).map((item) => {
          const d = item.dish;
          const badge = item.group === "enough"
            ? `<span class="bep2-badge fresh">Đủ nguyên liệu</span>`
            : item.group === "missing-few"
              ? `<span class="bep2-badge soon">Thiếu ${item.missing.length} nguyên liệu</span>`
              : `<span class="bep2-badge expired">Thiếu ${item.missing.length} nguyên liệu</span>`;
          const priorityTags = [
            item.soonMatches > 0 ? `<span class="bep2-badge soon">⏰ Dùng đồ sắp hết hạn</span>` : "",
            item.surplusMatches > 0 ? `<span class="bep2-badge fresh">♻️ Dùng đồ dư</span>` : ""
          ].filter(Boolean).join(" ");
          const missingHtml = item.missing.length
            ? `<div class="bep2-missing-list"><strong>Còn thiếu (${servings} người):</strong> ${item.missing.map((m) => `${esc(m.name)} (${esc(cat.formatCanonicalQty(m.needQty, m.unit))})`).join(", ")}</div>`
            : `<div class="bep2-missing-list" style="background:var(--vg-olive-soft);color:var(--vg-cypress);">✓ Đủ toàn bộ nguyên liệu cho ${servings} người ăn — nấu ngay được!</div>`;
          const cookedToday = window.Bep2Store.hasCooked(`${window.Bep2Store.todayIso()}:dish:${d.id}`);
          return `
            <div class="bep2-suggest-card">
              <div class="bep2-suggest-head">
                <h4>${esc(d.name)}</h4>
                ${badge}
              </div>
              <div class="bep2-fridge-meta">
                <span>${esc(d.role || "")}</span> · <span>⏱ ${esc(d.prepTime)}</span> · <span>${d.kcal} kcal</span> · <span>${d.protein}g đạm</span>
                ${priorityTags ? `<div style="width:100%;display:flex;gap:0.3rem;flex-wrap:wrap;margin-top:0.2rem;">${priorityTags}</div>` : ""}
              </div>
              ${missingHtml}
              <div class="bep2-item-actions">
                <button type="button" class="bep2-mini-btn" data-sact="recipe" data-did="${esc(d.id)}">📖 Công thức</button>
                <button type="button" class="bep2-mini-btn ${cookedToday ? "cypress" : "gold"}" data-sact="cook" data-did="${esc(d.id)}">${cookedToday ? "✓ Đã nấu hôm nay" : "🍳 Đã nấu"}</button>
                <button type="button" class="bep2-mini-btn" data-sact="plan" data-did="${esc(d.id)}">+ Vào thực đơn</button>
              </div>
            </div>
          `;
        }).join("");

        suggestWrap.querySelectorAll("button[data-sact]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const dish = cat.getDishById(btn.dataset.did);
            if (!dish) return;
            if (btn.dataset.sact === "recipe") {
              openDishRecipe(dish);
            } else if (btn.dataset.sact === "cook") {
              openCookModal({
                dedupeKey: `${window.Bep2Store.todayIso()}:dish:${dish.id}`,
                dishId: dish.id,
                label: dish.name,
                servings,
                ingredients: dish.ingredients || []
              });
            } else if (btn.dataset.sact === "plan") {
              if (window.Bep2Planner && typeof window.Bep2Planner.assignDishQuick === "function") {
                window.Bep2Planner.assignDishQuick(dish.id);
              } else {
                if (window.BepV1) window.BepV1.showToast(`Đã ghi nhớ "${dish.name}" để đưa vào Thực đơn 7 ngày!`);
              }
            }
          });
        });
      }
    }
  }

  /* ============================================================
     MODAL "ĐÃ NẤU" — TRỪ NGUYÊN LIỆU TỦ LẠNH, CHO SỬA TRƯỚC KHI XÁC NHẬN,
     CHỐNG TRỪ TRÙNG THEO dedupeKey
  ============================================================ */
  let pendingCookContext = null;

  function closeCookModal() {
    const bd = document.getElementById("cookConfirmBackdrop");
    if (bd) bd.classList.remove("open");
    document.body.style.overflow = "";
    pendingCookContext = null;
  }

  function openCookModal({ dedupeKey, dishId = null, dishIds = null, label, servings = 2, ingredients = [] }) {
    const bd = document.getElementById("cookConfirmBackdrop");
    if (!bd || !window.Bep2Store || !window.Bep2Catalog) return;

    const already = window.Bep2Store.hasCooked(dedupeKey);
    const titleEl = document.getElementById("cookModalTitle");
    const subEl = document.getElementById("cookModalSub");
    const listEl = document.getElementById("cookModalRows");
    const warnEl = document.getElementById("cookModalWarn");
    const confirmBtn = document.getElementById("btnConfirmCookDeduct");

    titleEl.textContent = `Xác nhận đã nấu: ${label}`;
    subEl.textContent = `Khẩu phần ${servings} người · Bạn có thể chỉnh số lượng thực tế trước khi trừ khỏi Tủ lạnh.`;

    if (already) {
      warnEl.style.display = "block";
      warnEl.innerHTML = `<strong>✓ Đã trừ kho trước đó:</strong> Món/bữa này đã được xác nhận nấu và trừ nguyên liệu hôm nay (chống trừ trùng).`;
      listEl.innerHTML = "";
      confirmBtn.disabled = true;
      confirmBtn.textContent = "Đã trừ kho — Không trừ trùng";
      bd.classList.add("open");
      document.body.style.overflow = "hidden";
      pendingCookContext = null;
      return;
    }

    const cat = window.Bep2Catalog;
    const { map: stockMap } = window.Bep2Store.getAvailableStockMap();
    const unconvNotes = [];

    // Gộp nguyên liệu trùng nếu truyền từ 1 mâm nhiều món
    const mergedReqs = {};
    ingredients.forEach((req) => {
      const conv = cat.convertToCanonical(req.id, req.qty * servings, req.unit);
      const ing = cat.INGREDIENT_BY_ID[req.id];
      if (!conv.ok) {
        unconvNotes.push(`${ing ? ing.name : req.id}: ${conv.reason}`);
        return;
      }
      if (!mergedReqs[req.id]) {
        mergedReqs[req.id] = { id: req.id, name: ing ? ing.name : req.id, qty: 0, unit: conv.canonicalUnit };
      }
      mergedReqs[req.id].qty = Math.round((mergedReqs[req.id].qty + conv.qty) * 100) / 100;
    });

    const rows = Object.values(mergedReqs).map((req) => {
      const stock = stockMap[req.id];
      const haveQty = stock ? stock.qty : 0;
      const defaultDeduct = haveQty > 0 ? Math.min(haveQty, req.qty) : 0;
      return { ...req, haveQty, defaultDeduct };
    });

    if (unconvNotes.length) {
      warnEl.style.display = "block";
      warnEl.innerHTML = `<strong>⚠️ Không thể tự quy đổi đơn vị:</strong><br>${unconvNotes.map(esc).join("<br>")}`;
    } else if (!rows.some((r) => r.haveQty > 0)) {
      warnEl.style.display = "block";
      warnEl.innerHTML = `Hiện Tủ lạnh chưa có sẵn nguyên liệu nào khớp với món này — bạn vẫn có thể xác nhận "Đã nấu" để ghi nhận lịch sử (0 nguyên liệu bị trừ).`;
    } else {
      warnEl.style.display = "none";
    }

    listEl.innerHTML = rows.map((r, idx) => `
      <div class="bep2-cook-row">
        <div>
          <strong>${esc(r.name)}</strong>
          <div style="font-size:0.75rem;color:var(--ink-secondary);">
            Cần: ${esc(cat.formatCanonicalQty(r.qty, r.unit))} · Trong tủ: ${esc(cat.formatCanonicalQty(r.haveQty, r.unit))}
          </div>
        </div>
        <input type="number" min="0" step="any" value="${r.defaultDeduct}" data-cook-idx="${idx}" aria-label="Số lượng trừ ${esc(r.name)}" />
        <span style="font-size:0.82rem;color:var(--ink-secondary);">${esc(r.unit)}</span>
      </div>
    `).join("");

    pendingCookContext = { dedupeKey, dishId, dishIds, label, servings, rows };
    confirmBtn.disabled = false;
    confirmBtn.textContent = "✓ Xác nhận đã nấu & Trừ tủ lạnh";
    bd.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function executeCookDeduction() {
    if (!pendingCookContext) return;
    const { dedupeKey, dishId, dishIds, label, servings, rows } = pendingCookContext;
    if (window.Bep2Store.hasCooked(dedupeKey)) {
      if (window.BepV1) window.BepV1.showToast("Món này đã được trừ kho trước đó — không trừ trùng!");
      closeCookModal();
      return;
    }

    const cat = window.Bep2Catalog;
    const inputs = document.querySelectorAll("#cookModalRows input[data-cook-idx]");
    const deductions = [];
    inputs.forEach((inp) => {
      const r = rows[Number(inp.dataset.cookIdx)];
      const val = Math.max(0, Number(inp.value) || 0);
      if (r && val > 0) deductions.push({ id: r.id, name: r.name, qty: val, unit: r.unit });
    });

    // Trừ lần lượt vào các item còn hạn trong Tủ lạnh (ưu tiên item gần hết hạn nhất)
    const fridge = window.Bep2Store.getFridge();
    deductions.forEach((ded) => {
      let remain = ded.qty;
      const matching = fridge
        .filter((it) => {
          const exp = window.Bep2Store.getExpiryStatus(it.expiryDate);
          if (exp.expired) return false;
          const ingId = it.ingredientId || cat.findIngredientByName(it.name)?.id;
          return ingId === ded.id;
        })
        .sort((a, b) => {
          const da = window.Bep2Store.daysUntilExpiry(a.expiryDate);
          const db = window.Bep2Store.daysUntilExpiry(b.expiryDate);
          return (da == null ? 9999 : da) - (db == null ? 9999 : db);
        });

      matching.forEach((it) => {
        if (remain <= 0.0001) return;
        const conv = cat.convertToCanonical(ded.id, it.qty, it.unit);
        if (!conv.ok || !conv.qty) return;
        const take = Math.min(conv.qty, remain);
        const newCanonical = Math.max(0, Math.round((conv.qty - take) * 1000) / 1000);
        // Chuyển ngược về đơn vị của item (nếu factorUsed có)
        const factor = conv.factorUsed || 1;
        it.qty = Math.round((newCanonical / factor) * 100) / 100;
        if (it.qty > 0.001) it.isSurplus = true; // Đồ còn dư sau khi nấu -> ưu tiên gợi ý dùng nốt
        it.updatedAt = new Date().toISOString();
        remain = Math.max(0, Math.round((remain - take) * 1000) / 1000);
      });
    });

    const cleaned = fridge.filter((it) => Number(it.qty) > 0.001);
    window.Bep2Store.saveFridge(cleaned);
    window.Bep2Store.addCookLog({
      key: dedupeKey,
      dishId: dishId || null,
      dishIds: Array.isArray(dishIds) ? dishIds : (dishId ? [dishId] : []),
      label,
      dateKey: window.Bep2Store.todayIso(),
      servings,
      itemsDeducted: deductions,
      cookedAt: new Date().toISOString()
    });

    closeCookModal();
    if (window.BepV1) {
      window.BepV1.showToast(
        deductions.length
          ? `🍳 Đã xác nhận nấu "${label}" và trừ ${deductions.length} nguyên liệu khỏi Tủ lạnh!`
          : `🍳 Đã ghi nhận đã nấu "${label}"!`
      );
    }
  }

  function initFridgeModule() {
    populateIngredientDatalist();

    const unitSel = document.getElementById("fridgeUnitInput");
    if (unitSel && !unitSel.options.length) {
      unitSel.innerHTML = UNITS_UI.map((u) => `<option value="${u}">${u}</option>`).join("");
    }

    const nameInput = document.getElementById("fridgeNameInput");
    if (nameInput) nameInput.addEventListener("input", updateFormUnitHint);
    if (unitSel) unitSel.addEventListener("change", updateFormUnitHint);

    const cancelBtn = document.getElementById("fridgeCancelEditBtn");
    if (cancelBtn) cancelBtn.addEventListener("click", resetForm);

    const form = document.getElementById("fridgeAddForm");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = (document.getElementById("fridgeNameInput").value || "").trim();
        const qty = Number(document.getElementById("fridgeQtyInput").value);
        const unit = document.getElementById("fridgeUnitInput").value;
        const category = document.getElementById("fridgeCatInput").value || "khac";
        const expiryDate = (document.getElementById("fridgeExpiryInput").value || "").trim();

        if (!name || !Number.isFinite(qty) || qty <= 0) {
          if (window.BepV1) window.BepV1.showToast("Vui lòng nhập tên nguyên liệu và số lượng > 0.");
          return;
        }

        const cat = window.Bep2Catalog;
        const matched = cat.findIngredientByName(name);
        if (matched) {
          const conv = cat.convertToCanonical(matched.id, qty, unit);
          if (!conv.ok) {
            if (window.BepV1) window.BepV1.showToast(`⚠️ ${conv.reason}`);
            updateFormUnitHint();
            return;
          }
        }

        const list = window.Bep2Store.getFridge();
        if (editingId) {
          const idx = list.findIndex((x) => x.id === editingId);
          if (idx >= 0) {
            list[idx] = {
              ...list[idx],
              name,
              ingredientId: matched ? matched.id : null,
              qty,
              unit,
              category,
              expiryDate,
              updatedAt: new Date().toISOString()
            };
          }
          window.Bep2Store.saveFridge(list);
          resetForm();
          if (window.BepV1) window.BepV1.showToast(`Đã cập nhật "${name}" trong Tủ lạnh!`);
        } else {
          list.unshift({
            id: window.Bep2Store.uid("fr"),
            ingredientId: matched ? matched.id : null,
            name,
            qty,
            unit,
            category,
            expiryDate,
            updatedAt: new Date().toISOString()
          });
          window.Bep2Store.saveFridge(list);
          resetForm();
          if (window.BepV1) window.BepV1.showToast(`🧊 Đã thêm "${name}" vào Tủ lạnh!`);
        }
      });
    }

    const backBtn = document.getElementById("btnBackFromFridge");
    if (backBtn) backBtn.addEventListener("click", () => window.BepV1 && window.BepV1.setActiveView("home", "top"));

    const cookClose = document.getElementById("cookCloseBtn");
    const cookCancel = document.getElementById("btnCancelCookDeduct");
    const cookConfirm = document.getElementById("btnConfirmCookDeduct");
    const cookBd = document.getElementById("cookConfirmBackdrop");
    if (cookClose) cookClose.addEventListener("click", closeCookModal);
    if (cookCancel) cookCancel.addEventListener("click", closeCookModal);
    if (cookConfirm) cookConfirm.addEventListener("click", executeCookDeduction);
    if (cookBd) cookBd.addEventListener("click", (e) => { if (e.target === cookBd) closeCookModal(); });

    window.Bep2Bus.on("fridge:changed", renderFridgeView);
    window.Bep2Bus.on("cooked:confirmed", renderFridgeView);
    window.Bep2Bus.on("suggest:changed", renderFridgeView);
    window.Bep2Bus.on("plan:changed", renderFridgeView);
    window.Bep2Bus.on("view:changed", (v) => { if (v === "fridge") renderFridgeView(); });

    updateFormUnitHint();
    renderFridgeView();
  }

  window.Bep2Fridge = {
    render: renderFridgeView,
    getFridgeSuggestions,
    evaluateDishAgainstFridge,
    openDishRecipe
  };
  window.Bep2Cook = {
    openCookModal,
    closeCookModal
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initFridgeModule);
  } else {
    initFridgeModule();
  }
})();
