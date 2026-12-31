"use strict";

(function () {
  /* ============================================================
     PHẦN 4: DANH SÁCH ĐI CHỢ
     - Tự sinh từ Thực đơn 7 ngày, gộp trùng, trừ tồn kho còn hạn trong Tủ lạnh.
     - Phân loại 4 nhóm: Thịt cá, Rau củ, Gia vị, Đồ khô (+ Khác nếu nhập tay).
     - Tick đã mua KHÔNG tự động sửa Tủ lạnh.
     - Chỉ nhập vào Tủ lạnh khi người dùng bấm "Xác nhận nhập hàng" (chống nhập trùng).
  ============================================================ */
  const SHOP_CATS = [
    ["thit-ca", "🥩 Thịt cá & Đạm"],
    ["rau-cu", "🥬 Rau củ & Trái cây"],
    ["gia-vi", "🧂 Gia vị"],
    ["do-kho", "🌾 Đồ khô & Sữa"],
    ["khac", "📦 Khác"]
  ];

  let editingShopId = null;
  let editingRuleIngId = null;
  let shopUndoTimer = null;
  let shopUndoSnapshot = null;
  let shopUndoCount = 0;

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function estimatePrice(ingId, qty, unit) {
    const cat = window.Bep2Catalog;
    if (!ingId || !cat) return 0;
    const rule = cat.getBuyRule(ingId);
    const normU = cat.normalizeUnitKey(unit);
    if (normU === "g" || normU === "ml") {
      if (rule.sellUnit === normU) return Math.round(((Number(qty) / 1000) * rule.price) / 500) * 500;
    }
    if (normU === rule.sellUnit) {
      return Math.round(Number(qty) * rule.price);
    }
    const conv = cat.convertToCanonical(ingId, qty, unit);
    if (!conv.ok) return 0;
    const calc = cat.computeRealisticBuy(ingId, conv.qty);
    return calc.estPrice;
  }

  function syncFromWeeklyPlan(silent = false) {
    if (!window.Bep2Planner || !window.Bep2Store || !window.Bep2Catalog) return;
    const cur = window.Bep2Store.getShopping();
    // Nếu người dùng đã bấm "Xóa tất cả", không tự tạo lại khi chạy ngầm/tải lại — chỉ tạo lại khi bấm Đồng bộ
    if (silent && cur.clearedByUser) return cur;

    if (shopUndoTimer) {
      clearTimeout(shopUndoTimer);
      shopUndoTimer = null;
      shopUndoSnapshot = null;
      shopUndoCount = 0;
    }

    const plan = window.Bep2Planner.ensureWeeklyPlan();
    const agg = window.Bep2Planner.aggregatePlanIngredients(plan);
    const { map: stockMap, warnings: stockWarnings } = window.Bep2Store.getAvailableStockMap();

    const prevChecked = new Set(cur.checkedIds || []);
    const autoItems = [];
    const coveredItems = [];

    agg.items.forEach((req) => {
      const have = stockMap[req.id] ? stockMap[req.id].qty : 0;
      const netNeed = Math.max(0, Math.round((req.qty - have) * 100) / 100);
      const itemId = `auto:${req.id}`;
      if (netNeed <= 0.001) {
        coveredItems.push({ ...req, haveQty: have });
      } else {
        const calc = window.Bep2Catalog.computeRealisticBuy(req.id, netNeed);
        autoItems.push({
          id: itemId,
          ingredientId: req.id,
          name: req.name,
          category: req.category || "khac",
          totalNeed: req.qty,
          haveQty: have,
          netNeed: calc.needCanonical,
          qty: calc.buySellQty,
          unit: calc.sellUnit,
          buyCanonical: calc.buyCanonical,
          canonicalUnit: calc.canonicalUnit,
          surplusCanonical: calc.surplusCanonical,
          estPrice: calc.estPrice,
          summaryText: calc.summaryText,
          shelfDays: calc.rule.shelfDays,
          source: "plan"
        });
      }
    });

    const validIds = new Set([...autoItems.map((x) => x.id), ...(cur.manualItems || []).map((x) => x.id)]);
    const next = {
      ...cur,
      clearedByUser: false,
      people: Number(plan.people) || 2,
      items: autoItems,
      coveredItems,
      warnings: [...(agg.warnings || []), ...(stockWarnings || []).map((w) => `${w.item.name}: ${w.reason}`)],
      checkedIds: Array.from(prevChecked).filter((id) => validIds.has(id)),
      importedIds: (cur.importedIds || []).filter((id) => validIds.has(id)),
      lastSyncedAt: new Date().toISOString()
    };
    window.Bep2Store.saveShopping(next);
    if (!silent && window.BepV1) {
      window.BepV1.showToast(`🛒 Đã cập nhật danh sách đi chợ cho ${next.people} người (${autoItems.length} món cần mua, đã trừ ${coveredItems.length} món đủ trong tủ lạnh)!`);
    }
    return next;
  }

  function getAllActiveItems(shop) {
    return [...(shop.items || []), ...(shop.manualItems || [])];
  }

  function confirmImportToFridge() {
    const shop = window.Bep2Store.getShopping();
    const allItems = getAllActiveItems(shop);
    const checkedSet = new Set(shop.checkedIds || []);
    const importedSet = new Set(shop.importedIds || []);

    const toImport = allItems.filter((it) => checkedSet.has(it.id) && !importedSet.has(it.id));
    if (!toImport.length) {
      if (window.BepV1) {
        window.BepV1.showToast(
          checkedSet.size
            ? "Các món đã tick đều đã được nhập vào Tủ lạnh trước đó — không nhập trùng!"
            : "Hãy đánh dấu (tick) các món đã mua trước khi xác nhận nhập hàng vào Tủ lạnh."
        );
      }
      return { imported: 0, warnings: [] };
    }

    const cat = window.Bep2Catalog;
    const fridge = window.Bep2Store.getFridge();
    const warnings = [];
    let importedCount = 0;

    toImport.forEach((it) => {
      const ingId = it.ingredientId || cat.findIngredientByName(it.name)?.id || null;
      const rule = ingId ? cat.getBuyRule(ingId) : cat.getBuyRule(null, null, it);
      const defaultExpiry = window.Bep2Store.addDaysIso ? window.Bep2Store.addDaysIso(it.shelfDays || rule.shelfDays || 3) : "";
      const hasSurplus = Number(it.surplusCanonical) > 0.001;

      if (ingId) {
        let addQty = Number(it.buyCanonical);
        let targetUnit = it.canonicalUnit || (cat.INGREDIENT_BY_ID[ingId] && cat.INGREDIENT_BY_ID[ingId].canonicalUnit);
        if (!Number.isFinite(addQty) || addQty <= 0 || !targetUnit) {
          const conv = cat.convertToCanonical(ingId, it.qty, it.unit);
          if (!conv.ok) {
            warnings.push(`${it.name}: ${conv.reason}`);
            return;
          }
          addQty = conv.qty;
          targetUnit = conv.canonicalUnit;
        }
        // Cộng dồn nếu đã có item còn hạn cùng ingredientId & đơn vị chuẩn
        const existing = fridge.find((f) => {
          const exp = window.Bep2Store.getExpiryStatus(f.expiryDate);
          return !exp.expired && f.ingredientId === ingId && cat.normalizeUnitKey(f.unit) === targetUnit;
        });
        if (existing) {
          existing.qty = Math.round((Number(existing.qty) + addQty) * 100) / 100;
          if (!existing.expiryDate && defaultExpiry) existing.expiryDate = defaultExpiry;
          if (hasSurplus) existing.isSurplus = true;
          existing.updatedAt = new Date().toISOString();
        } else {
          fridge.unshift({
            id: window.Bep2Store.uid("fr"),
            ingredientId: ingId,
            name: it.name,
            qty: Math.round(addQty * 100) / 100,
            unit: targetUnit,
            category: it.category || "khac",
            expiryDate: defaultExpiry,
            isSurplus: hasSurplus,
            updatedAt: new Date().toISOString()
          });
        }
      } else {
        fridge.unshift({
          id: window.Bep2Store.uid("fr"),
          ingredientId: null,
          name: it.name,
          qty: Number(it.qty) || 1,
          unit: it.unit || "phần",
          category: it.category || "khac",
          expiryDate: defaultExpiry,
          isSurplus: hasSurplus,
          updatedAt: new Date().toISOString()
        });
      }
      importedSet.add(it.id);
      importedCount++;
    });

    window.Bep2Store.saveFridge(fridge);
    shop.importedIds = Array.from(importedSet);
    shop.importedBatches = [
      { id: window.Bep2Store.uid("imp"), count: importedCount, at: new Date().toISOString() },
      ...(shop.importedBatches || [])
    ].slice(0, 50);
    window.Bep2Store.saveShopping(shop);
    window.Bep2Bus.emit("shopping:imported", { count: importedCount });

    if (window.BepV1) {
      window.BepV1.showToast(
        warnings.length
          ? `Đã nhập ${importedCount} món vào Tủ lạnh (${warnings.length} món không quy đổi được đơn vị — xem cảnh báo).`
          : `✅ Đã nhập ${importedCount} nguyên liệu đã mua vào Tủ lạnh (kèm hạn bảo quản)!`
      );
    }
    return { imported: importedCount, warnings };
  }

  function resetShopForm() {
    editingShopId = null;
    const f = document.getElementById("shopAddForm");
    if (f) f.reset();
    const btn = document.getElementById("shopSubmitBtn");
    if (btn) btn.textContent = "+ Thêm vào danh sách";
    const cancel = document.getElementById("shopCancelEditBtn");
    if (cancel) cancel.style.display = "none";
  }

  function renderRuleEditorHtml(ingId, itemName) {
    const cat = window.Bep2Catalog;
    const entry = cat.INGREDIENT_BY_ID[ingId];
    const rule = cat.getBuyRule(ingId);
    const canon = entry ? entry.canonicalUnit : "g";
    const sellUnits = ["g", "con", "bó", "quả", "củ", "vỉ", "miếng", "gói", "chai", "hộp", "ml"];
    const priceLabel = rule.sellUnit === "g" ? "Giá (đ/kg)" : rule.sellUnit === "ml" ? "Giá (đ/lít)" : `Giá (đ/${rule.sellUnit})`;
    const eggQuick = ingId === "trung-ga" || ingId === "trung-cut"
      ? `<div style="grid-column:1/-1;display:flex;gap:0.35rem;flex-wrap:wrap;align-items:center;font-size:0.75rem;">
           <span>Chọn nhanh vỉ trứng:</span>
           <button type="button" class="bep2-mini-btn" data-eggpack="6">Vỉ 6 quả</button>
           <button type="button" class="bep2-mini-btn" data-eggpack="10">Vỉ 10 quả</button>
         </div>`
      : "";
    return `
      <div class="bep2-rule-editor" data-rule-ing="${esc(ingId)}" style="margin:0.4rem 0 0.65rem;padding:0.75rem;border-radius:14px;background:rgba(255,253,248,0.96);border:1px solid rgba(45,83,138,0.22);display:grid;grid-template-columns:repeat(auto-fit,minmax(118px,1fr));gap:0.5rem;">
        <div style="grid-column:1/-1;font-size:0.8rem;font-weight:700;color:var(--vg-cobalt-deep);">⚙️ Quy tắc mua: ${esc(itemName)}</div>
        ${eggQuick}
        <label style="font-size:0.74rem;display:flex;flex-direction:column;gap:0.16rem;">
          Đơn vị bán
          <select id="ruleSellUnit" style="padding:0.36rem 0.5rem;border-radius:9px;border:1px solid rgba(45,83,138,0.24);font-family:inherit;font-size:0.8rem;">
            ${sellUnits.map((u) => `<option value="${u}" ${rule.sellUnit === u ? "selected" : ""}>${u}</option>`).join("")}
          </select>
        </label>
        <label style="font-size:0.74rem;display:flex;flex-direction:column;gap:0.16rem;">
          Mua tối thiểu
          <input type="number" id="ruleMinBuy" min="0.1" step="any" value="${rule.minBuy}" style="padding:0.36rem 0.5rem;border-radius:9px;border:1px solid rgba(45,83,138,0.24);font-family:inherit;font-size:0.8rem;" />
        </label>
        <label style="font-size:0.74rem;display:flex;flex-direction:column;gap:0.16rem;">
          Bước tăng
          <input type="number" id="ruleStep" min="0.1" step="any" value="${rule.step}" style="padding:0.36rem 0.5rem;border-radius:9px;border:1px solid rgba(45,83,138,0.24);font-family:inherit;font-size:0.8rem;" />
        </label>
        <label style="font-size:0.74rem;display:flex;flex-direction:column;gap:0.16rem;">
          1 đv = (${esc(canon)})
          <input type="number" id="rulePackSize" min="0.1" step="any" value="${rule.packSize}" style="padding:0.36rem 0.5rem;border-radius:9px;border:1px solid rgba(45,83,138,0.24);font-family:inherit;font-size:0.8rem;" />
        </label>
        <label style="font-size:0.74rem;display:flex;flex-direction:column;gap:0.16rem;">
          ${esc(priceLabel)}
          <input type="number" id="rulePrice" min="0" step="1000" value="${rule.price}" style="padding:0.36rem 0.5rem;border-radius:9px;border:1px solid rgba(45,83,138,0.24);font-family:inherit;font-size:0.8rem;" />
        </label>
        <label style="font-size:0.74rem;display:flex;flex-direction:column;gap:0.16rem;">
          Hạn bảo quản (ngày)
          <input type="number" id="ruleShelfDays" min="1" max="365" step="1" value="${rule.shelfDays}" style="padding:0.36rem 0.5rem;border-radius:9px;border:1px solid rgba(45,83,138,0.24);font-family:inherit;font-size:0.8rem;" />
        </label>
        <div style="grid-column:1/-1;display:flex;gap:0.4rem;flex-wrap:wrap;margin-top:0.15rem;">
          <button type="button" class="bep2-mini-btn cypress" id="btnSaveIngRule">💾 Lưu quy tắc</button>
          <button type="button" class="bep2-mini-btn" id="btnResetIngRule">↺ Mặc định</button>
          <button type="button" class="bep2-mini-btn" id="btnCloseIngRule">Đóng</button>
        </div>
      </div>
    `;
  }

  function clearAllShoppingItems() {
    const cur = window.Bep2Store.getShopping();
    const allItems = getAllActiveItems(cur);
    if (!allItems.length) return;

    if (shopUndoTimer) clearTimeout(shopUndoTimer);
    shopUndoCount = allItems.length;
    shopUndoSnapshot = {
      items: JSON.parse(JSON.stringify(cur.items || [])),
      manualItems: JSON.parse(JSON.stringify(cur.manualItems || [])),
      checkedIds: [...(cur.checkedIds || [])],
      importedIds: [...(cur.importedIds || [])],
      coveredItems: JSON.parse(JSON.stringify(cur.coveredItems || [])),
      warnings: [...(cur.warnings || [])]
    };
    editingShopId = null;
    editingRuleIngId = null;

    shopUndoTimer = setTimeout(() => {
      shopUndoTimer = null;
      shopUndoSnapshot = null;
      shopUndoCount = 0;
      const bar = document.getElementById("shopClearUndoBar");
      if (bar) bar.remove();
    }, 5000);

    // Chỉ xóa danh sách đi chợ, không đụng tủ lạnh, thực đơn 7 ngày, nhật ký
    window.Bep2Store.saveShopping({
      ...cur,
      items: [],
      manualItems: [],
      checkedIds: [],
      importedIds: [],
      coveredItems: [],
      warnings: [],
      clearedByUser: true,
      lastSyncedAt: cur.lastSyncedAt || new Date().toISOString()
    });
  }

  function undoClearAllShopping() {
    if (!shopUndoSnapshot) return;
    const snap = shopUndoSnapshot;
    if (shopUndoTimer) clearTimeout(shopUndoTimer);
    shopUndoTimer = null;
    shopUndoSnapshot = null;
    shopUndoCount = 0;

    const cur = window.Bep2Store.getShopping();
    window.Bep2Store.saveShopping({
      ...cur,
      ...snap,
      clearedByUser: false
    });
  }

  function renderShoppingView() {
    const root = document.getElementById("shoppingView");
    if (!root || !window.Bep2Store || !window.Bep2Catalog) return;

    let shop = window.Bep2Store.getShopping();
    if (!shop.clearedByUser && !shop.lastSyncedAt && window.Bep2Planner) {
      shop = syncFromWeeklyPlan(true) || shop;
    }

    const plan = window.Bep2Planner ? window.Bep2Planner.ensureWeeklyPlan() : null;
    const shopPeopleSel = document.getElementById("shopPeopleSelect");
    if (shopPeopleSel && plan) {
      shopPeopleSel.value = String(plan.people || 2);
    }

    const fmt = (n) => (window.BepV1 ? window.BepV1.formatVND(n) : `${n}đ`);
    const cat = window.Bep2Catalog;
    const allItems = getAllActiveItems(shop);
    const checkedSet = new Set(shop.checkedIds || []);
    const importedSet = new Set(shop.importedIds || []);

    const totalCost = allItems.reduce((s, it) => s + (Number(it.estPrice) || 0), 0);
    const checkedCount = allItems.filter((it) => checkedSet.has(it.id)).length;
    const pendingImportCount = allItems.filter((it) => checkedSet.has(it.id) && !importedSet.has(it.id)).length;

    const pillsEl = document.getElementById("shopSummaryPills");
    if (pillsEl) {
      pillsEl.innerHTML = `
        <span class="pill">👨‍👩‍👧 ${plan ? plan.people : (shop.people || 2)} người ăn</span>
        <span class="pill">🛒 ${allItems.length} món cần mua</span>
        <span class="pill cypress">✓ Đã mua: ${checkedCount}/${allItems.length}</span>
        <span class="pill gold">💰 Dự kiến (theo lượng mua): ${totalCost > 0 ? `~${fmt(totalCost)}` : "0đ"}</span>
      `;
    }

    const warnEl = document.getElementById("shopWarnings");
    if (warnEl) {
      if (shop.warnings && shop.warnings.length) {
        warnEl.style.display = "block";
        warnEl.innerHTML = `<strong>⚠️ Lưu ý đơn vị chưa quy đổi được (không tự đoán):</strong><br>${shop.warnings.map(esc).join("<br>")}`;
      } else {
        warnEl.style.display = "none";
      }
    }

    const importBtn = document.getElementById("btnConfirmImportFridge");
    if (importBtn) {
      importBtn.textContent = pendingImportCount
        ? `📥 Xác nhận nhập ${pendingImportCount} món đã mua vào Tủ lạnh`
        : "📥 Xác nhận nhập hàng vào Tủ lạnh";
    }

    const listEl = document.getElementById("shopGroupsList");
    if (listEl) {
      const undoBarHtml = (shopUndoTimer && shopUndoSnapshot)
        ? `<div id="shopClearUndoBar" class="bep2-info-banner" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.7rem;">
             <span>Đã xóa <strong>${shopUndoCount}</strong> món · <button type="button" class="bep2-mini-btn cypress" id="btnUndoClearShopping" style="margin-left:0.25rem;">Hoàn tác</button></span>
           </div>`
        : "";

      if (!allItems.length) {
        listEl.innerHTML = `${undoBarHtml}<div class="bep2-info-banner">Danh sách đi chợ đang trống — bấm "🔄 Đồng bộ từ Thực đơn 7 ngày" để tạo lại danh sách hoặc tự thêm nguyên liệu bên trên!</div>`;
        const undoBtn = document.getElementById("btnUndoClearShopping");
        if (undoBtn) undoBtn.addEventListener("click", undoClearAllShopping);
      } else {
        const grouped = {};
        SHOP_CATS.forEach(([k]) => { grouped[k] = []; });
        allItems.forEach((it) => {
          const k = grouped[it.category] ? it.category : "khac";
          grouped[k].push(it);
        });

        const clearBarHtml = `
          <div style="display:flex;justify-content:flex-end;margin-bottom:0.55rem;">
            <button type="button" class="bep2-mini-btn danger" id="btnClearAllShopping">🗑️ Xóa tất cả</button>
          </div>
        `;

        listEl.innerHTML = undoBarHtml + clearBarHtml + SHOP_CATS
          .filter(([k]) => grouped[k].length)
          .map(([k, label]) => {
            const rows = grouped[k].map((it) => {
              const isChecked = checkedSet.has(it.id);
              const isImported = importedSet.has(it.id);
              const subParts = [];
              if (it.summaryText) {
                subParts.push(`<strong>${esc(it.summaryText)}</strong>`);
              } else {
                subParts.push(`Mua: <strong>${esc(cat.formatCanonicalQty(it.qty, it.unit))}</strong>`);
              }
              if (it.haveQty > 0) {
                subParts.push(`đã trừ ${esc(cat.formatCompactQty(it.haveQty, it.canonicalUnit || it.unit))} tủ lạnh`);
              }
              if (it.estPrice > 0) subParts.push(`~${fmt(it.estPrice)}`);
              if (it.shelfDays) subParts.push(`hạn ~${it.shelfDays} ngày`);
              if (isImported) subParts.push(`<span class="bep2-badge fresh">Đã nhập tủ</span>`);

              const ruleBtn = it.ingredientId
                ? `<button type="button" class="bep2-mini-btn" data-sact="rule" data-ingid="${esc(it.ingredientId)}" title="Sửa đơn vị bán, mua tối thiểu, bước tăng, giá, hạn">⚙️</button>`
                : "";
              const editorHtml = it.ingredientId && editingRuleIngId === it.ingredientId
                ? renderRuleEditorHtml(it.ingredientId, it.name)
                : "";

              return `
                <div class="bep2-shop-row ${isChecked ? "checked" : ""}" data-sid="${esc(it.id)}">
                  <input type="checkbox" ${isChecked ? "checked" : ""} data-sact="toggle" data-sid="${esc(it.id)}" aria-label="Đánh dấu đã mua ${esc(it.name)}" style="width:18px;height:18px;cursor:pointer;accent-color:var(--vg-cypress);" />
                  <div class="bep2-shop-main">
                    <div class="bep2-shop-name">${esc(it.name)}</div>
                    <div class="bep2-shop-sub">${subParts.join(" · ")}</div>
                  </div>
                  <div style="display:flex;gap:0.3rem;flex-shrink:0;">
                    ${ruleBtn}
                    <button type="button" class="bep2-mini-btn" data-sact="edit" data-sid="${esc(it.id)}">✏️</button>
                    <button type="button" class="bep2-mini-btn danger" data-sact="del" data-sid="${esc(it.id)}">🗑</button>
                  </div>
                </div>
                ${editorHtml}
              `;
            }).join("");

            const catTotal = grouped[k].reduce((s, x) => s + (Number(x.estPrice) || 0), 0);
            return `
              <div class="bep2-shop-group">
                <h4><span>${label} (${grouped[k].length})</span><small style="color:var(--ink-secondary);font-weight:600;">~${fmt(catTotal)}</small></h4>
                ${rows}
              </div>
            `;
          }).join("");

        const clearAllBtn = document.getElementById("btnClearAllShopping");
        if (clearAllBtn) clearAllBtn.addEventListener("click", clearAllShoppingItems);
        const undoBtn = document.getElementById("btnUndoClearShopping");
        if (undoBtn) undoBtn.addEventListener("click", undoClearAllShopping);

        listEl.querySelectorAll("[data-sact]").forEach((el) => {
          const act = el.dataset.sact;
          const sid = el.dataset.sid;
          if (act === "toggle") {
            el.addEventListener("change", () => {
              const cur = window.Bep2Store.getShopping();
              const set = new Set(cur.checkedIds || []);
              if (el.checked) set.add(sid);
              else set.delete(sid);
              cur.checkedIds = Array.from(set);
              // Lưu ý: KHÔNG tự động cập nhật Tủ lạnh ở đây!
              window.Bep2Store.saveShopping(cur);
            });
          } else if (act === "del") {
            el.addEventListener("click", () => {
              const cur = window.Bep2Store.getShopping();
              cur.items = (cur.items || []).filter((x) => x.id !== sid);
              cur.manualItems = (cur.manualItems || []).filter((x) => x.id !== sid);
              cur.checkedIds = (cur.checkedIds || []).filter((x) => x !== sid);
              cur.importedIds = (cur.importedIds || []).filter((x) => x !== sid);
              window.Bep2Store.saveShopping(cur);
              if (editingShopId === sid) resetShopForm();
            });
          } else if (act === "edit") {
            el.addEventListener("click", () => {
              const target = allItems.find((x) => x.id === sid);
              if (!target) return;
              editingShopId = sid;
              document.getElementById("shopNameInput").value = target.name;
              document.getElementById("shopQtyInput").value = target.qty;
              document.getElementById("shopUnitInput").value = target.unit;
              document.getElementById("shopCatInput").value = target.category || "khac";
              document.getElementById("shopPriceInput").value = target.estPrice || "";
              document.getElementById("shopSubmitBtn").textContent = "💾 Lưu thay đổi";
              document.getElementById("shopCancelEditBtn").style.display = "inline-flex";
              document.getElementById("shopNameInput").focus();
            });
          } else if (act === "rule") {
            el.addEventListener("click", () => {
              const ingId = el.dataset.ingid;
              editingRuleIngId = editingRuleIngId === ingId ? null : ingId;
              renderShoppingView();
            });
          }
        });

        // Wire inline rule editor events
        const editorBox = listEl.querySelector(".bep2-rule-editor");
        if (editorBox) {
          const ingId = editorBox.dataset.ruleIng;
          editorBox.querySelectorAll("[data-eggpack]").forEach((b) => {
            b.addEventListener("click", () => {
              const sz = Number(b.dataset.eggpack) || 10;
              const uEl = document.getElementById("ruleSellUnit");
              const pEl = document.getElementById("rulePackSize");
              const prEl = document.getElementById("rulePrice");
              if (uEl) uEl.value = "vỉ";
              if (pEl) pEl.value = String(sz);
              if (prEl) prEl.value = String(ingId === "trung-ga" ? sz * 4000 : sz * 1000);
            });
          });
          const saveBtn = document.getElementById("btnSaveIngRule");
          if (saveBtn) {
            saveBtn.addEventListener("click", () => {
              const nextRule = {
                sellUnit: document.getElementById("ruleSellUnit").value,
                minBuy: Math.max(0.1, Number(document.getElementById("ruleMinBuy").value) || 1),
                step: Math.max(0.1, Number(document.getElementById("ruleStep").value) || 1),
                packSize: Math.max(0.1, Number(document.getElementById("rulePackSize").value) || 1),
                price: Math.max(0, Number(document.getElementById("rulePrice").value) || 0),
                shelfDays: Math.max(1, Math.round(Number(document.getElementById("ruleShelfDays").value) || 3))
              };
              window.Bep2Store.saveIngredientRule(ingId, nextRule);
              editingRuleIngId = null;
              syncFromWeeklyPlan(true);
              if (window.BepV1) window.BepV1.showToast("✓ Đã lưu quy tắc mua & cập nhật lại danh sách đi chợ!");
            });
          }
          const resetBtn = document.getElementById("btnResetIngRule");
          if (resetBtn) {
            resetBtn.addEventListener("click", () => {
              window.Bep2Store.saveIngredientRule(ingId, null);
              editingRuleIngId = null;
              syncFromWeeklyPlan(true);
              if (window.BepV1) window.BepV1.showToast("↺ Đã khôi phục quy tắc mặc định.");
            });
          }
          const closeBtn = document.getElementById("btnCloseIngRule");
          if (closeBtn) {
            closeBtn.addEventListener("click", () => {
              editingRuleIngId = null;
              renderShoppingView();
            });
          }
        }
      }
    }

    const coveredEl = document.getElementById("shopCoveredNote");
    if (coveredEl) {
      const cov = shop.coveredItems || [];
      if (cov.length) {
        coveredEl.style.display = "block";
        coveredEl.innerHTML = `<strong>✅ Đã đủ trong Tủ lạnh (${cov.length} nguyên liệu — không cần mua):</strong> ${cov.map((c) => `${esc(c.name)} (${esc(cat.formatCompactQty(c.qty, c.unit))})`).join(", ")}.`;
      } else {
        coveredEl.style.display = "none";
      }
    }
  }

  function initShoppingModule() {
    const unitSel = document.getElementById("shopUnitInput");
    if (unitSel && !unitSel.options.length) {
      const units = ["g", "kg", "ml", "l", "con", "quả", "bìa", "miếng", "bó", "gói", "củ", "vỉ", "hộp", "lát", "chai", "phần"];
      unitSel.innerHTML = units.map((u) => `<option value="${u}">${u}</option>`).join("");
    }

    const shopPeopleSel = document.getElementById("shopPeopleSelect");
    if (shopPeopleSel) {
      shopPeopleSel.addEventListener("change", () => {
        if (!window.Bep2Planner) return;
        const plan = window.Bep2Planner.ensureWeeklyPlan();
        plan.people = Math.max(1, Math.min(10, Number(shopPeopleSel.value) || 2));
        window.Bep2Store.saveWeeklyPlan(plan);
      });
    }

    const nameInp = document.getElementById("shopNameInput");
    if (nameInp) {
      nameInp.addEventListener("input", () => {
        const matched = window.Bep2Catalog.findIngredientByName(nameInp.value);
        if (matched && !editingShopId) {
          document.getElementById("shopCatInput").value = matched.category;
          const rule = window.Bep2Catalog.getBuyRule(matched.id);
          document.getElementById("shopUnitInput").value = rule.sellUnit || matched.canonicalUnit;
        }
      });
    }

    const form = document.getElementById("shopAddForm");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = (document.getElementById("shopNameInput").value || "").trim();
        const qty = Number(document.getElementById("shopQtyInput").value);
        const unit = document.getElementById("shopUnitInput").value || "g";
        const category = document.getElementById("shopCatInput").value || "khac";
        const priceRaw = document.getElementById("shopPriceInput").value;

        if (!name || !Number.isFinite(qty) || qty <= 0) {
          if (window.BepV1) window.BepV1.showToast("Vui lòng nhập tên và số lượng > 0.");
          return;
        }

        const matched = window.Bep2Catalog.findIngredientByName(name);
        if (matched) {
          const conv = window.Bep2Catalog.convertToCanonical(matched.id, qty, unit);
          if (!conv.ok) {
            if (window.BepV1) window.BepV1.showToast(`⚠️ ${conv.reason}`);
            return;
          }
        }

        const estPrice = priceRaw !== "" ? Math.max(0, Number(priceRaw) || 0) : estimatePrice(matched?.id, qty, unit);
        const cur = window.Bep2Store.getShopping();

        if (editingShopId) {
          const updateIn = (arr) => {
            const idx = (arr || []).findIndex((x) => x.id === editingShopId);
            if (idx >= 0) {
              arr[idx] = { ...arr[idx], name, ingredientId: matched ? matched.id : arr[idx].ingredientId, qty, unit, category, estPrice, summaryText: "" };
              return true;
            }
            return false;
          };
          if (!updateIn(cur.items)) updateIn(cur.manualItems);
          window.Bep2Store.saveShopping(cur);
          resetShopForm();
          if (window.BepV1) window.BepV1.showToast(`Đã sửa "${name}" trong danh sách đi chợ.`);
        } else {
          cur.manualItems = cur.manualItems || [];
          cur.manualItems.unshift({
            id: window.Bep2Store.uid("man"),
            ingredientId: matched ? matched.id : null,
            name,
            category,
            qty,
            unit,
            haveQty: 0,
            estPrice,
            source: "manual"
          });
          window.Bep2Store.saveShopping(cur);
          resetShopForm();
          if (window.BepV1) window.BepV1.showToast(`🛒 Đã thêm "${name}" vào danh sách đi chợ.`);
        }
      });
    }

    const cancelBtn = document.getElementById("shopCancelEditBtn");
    if (cancelBtn) cancelBtn.addEventListener("click", resetShopForm);

    const syncBtn = document.getElementById("btnShopSyncPlan");
    if (syncBtn) syncBtn.addEventListener("click", () => syncFromWeeklyPlan(false));

    const importBtn = document.getElementById("btnConfirmImportFridge");
    if (importBtn) importBtn.addEventListener("click", confirmImportToFridge);

    const backBtn = document.getElementById("btnBackFromShopping");
    if (backBtn) backBtn.addEventListener("click", () => window.BepV1 && window.BepV1.setActiveView("home", "top"));

    window.Bep2Bus.on("shopping:changed", renderShoppingView);
    window.Bep2Bus.on("plan:changed", () => syncFromWeeklyPlan(true));
    window.Bep2Bus.on("fridge:changed", () => syncFromWeeklyPlan(true));
    window.Bep2Bus.on("rules:changed", () => syncFromWeeklyPlan(true));
    window.Bep2Bus.on("view:changed", (v) => { if (v === "shopping") renderShoppingView(); });

    renderShoppingView();
  }

  window.Bep2Shopping = {
    syncFromWeeklyPlan,
    confirmImportToFridge,
    render: renderShoppingView
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initShoppingModule);
  } else {
    initShoppingModule();
  }
})();
