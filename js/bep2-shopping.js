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

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function estimatePrice(ingId, qty, unit) {
    const cat = window.Bep2Catalog;
    const entry = ingId ? cat.INGREDIENT_BY_ID[ingId] : null;
    if (!entry) return 0;
    const conv = cat.convertToCanonical(ingId, qty, unit);
    if (!conv.ok) return 0;
    const factor = entry.canonicalUnit === "g" || entry.canonicalUnit === "ml" ? 0.001 : 1;
    return Math.round((conv.qty * factor * entry.pricePerUnit) / 1000) * 1000;
  }

  function syncFromWeeklyPlan(silent = false) {
    if (!window.Bep2Planner || !window.Bep2Store || !window.Bep2Catalog) return;
    const plan = window.Bep2Planner.ensureWeeklyPlan();
    const agg = window.Bep2Planner.aggregatePlanIngredients(plan);
    const { map: stockMap, warnings: stockWarnings } = window.Bep2Store.getAvailableStockMap();
    const cur = window.Bep2Store.getShopping();

    const prevChecked = new Set(cur.checkedIds || []);
    const autoItems = [];
    const coveredItems = [];

    agg.items.forEach((req) => {
      const have = stockMap[req.id] ? stockMap[req.id].qty : 0;
      const buyQty = Math.max(0, Math.round((req.qty - have) * 100) / 100);
      const itemId = `auto:${req.id}`;
      if (buyQty <= 0.001) {
        coveredItems.push({ ...req, haveQty: have });
      } else {
        autoItems.push({
          id: itemId,
          ingredientId: req.id,
          name: req.name,
          category: req.category || "khac",
          totalNeed: req.qty,
          haveQty: have,
          qty: buyQty,
          unit: req.unit,
          estPrice: estimatePrice(req.id, buyQty, req.unit),
          source: "plan"
        });
      }
    });

    const validIds = new Set([...autoItems.map((x) => x.id), ...(cur.manualItems || []).map((x) => x.id)]);
    const next = {
      ...cur,
      items: autoItems,
      coveredItems,
      warnings: [...(agg.warnings || []), ...(stockWarnings || []).map((w) => `${w.item.name}: ${w.reason}`)],
      checkedIds: Array.from(prevChecked).filter((id) => validIds.has(id)),
      importedIds: (cur.importedIds || []).filter((id) => validIds.has(id)),
      lastSyncedAt: new Date().toISOString()
    };
    window.Bep2Store.saveShopping(next);
    if (!silent && window.BepV1) {
      window.BepV1.showToast(`🛒 Đã cập nhật danh sách đi chợ (${autoItems.length} món cần mua, đã trừ ${coveredItems.length} món đủ trong tủ lạnh)!`);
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
      if (ingId) {
        const conv = cat.convertToCanonical(ingId, it.qty, it.unit);
        if (!conv.ok) {
          warnings.push(`${it.name}: ${conv.reason}`);
          return;
        }
        // Cộng dồn nếu đã có item còn hạn cùng ingredientId & đơn vị chuẩn
        const existing = fridge.find((f) => {
          const exp = window.Bep2Store.getExpiryStatus(f.expiryDate);
          return !exp.expired && f.ingredientId === ingId && cat.normalizeUnitKey(f.unit) === conv.canonicalUnit;
        });
        if (existing) {
          existing.qty = Math.round((Number(existing.qty) + conv.qty) * 100) / 100;
          existing.updatedAt = new Date().toISOString();
        } else {
          fridge.unshift({
            id: window.Bep2Store.uid("fr"),
            ingredientId: ingId,
            name: it.name,
            qty: conv.qty,
            unit: conv.canonicalUnit,
            category: it.category || "khac",
            expiryDate: "",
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
          expiryDate: "",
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
          : `✅ Đã nhập ${importedCount} nguyên liệu đã mua vào Tủ lạnh!`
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

  function renderShoppingView() {
    const root = document.getElementById("shoppingView");
    if (!root || !window.Bep2Store || !window.Bep2Catalog) return;

    let shop = window.Bep2Store.getShopping();
    if (!shop.lastSyncedAt && window.Bep2Planner) {
      shop = syncFromWeeklyPlan(true) || shop;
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
        <span class="pill">🛒 ${allItems.length} món cần mua</span>
        <span class="pill cypress">✓ Đã mua: ${checkedCount}/${allItems.length}</span>
        <span class="pill gold">💰 Dự kiến: ~${fmt(totalCost)}</span>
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
      if (!allItems.length) {
        listEl.innerHTML = `<div class="bep2-info-banner">Danh sách đi chợ đang trống — bấm "🔄 Đồng bộ từ Thực đơn 7 ngày" hoặc tự thêm nguyên liệu bên trên!</div>`;
      } else {
        const grouped = {};
        SHOP_CATS.forEach(([k]) => { grouped[k] = []; });
        allItems.forEach((it) => {
          const k = grouped[it.category] ? it.category : "khac";
          grouped[k].push(it);
        });

        listEl.innerHTML = SHOP_CATS
          .filter(([k]) => grouped[k].length)
          .map(([k, label]) => {
            const rows = grouped[k].map((it) => {
              const isChecked = checkedSet.has(it.id);
              const isImported = importedSet.has(it.id);
              const subParts = [
                `Mua: <strong>${esc(cat.formatCanonicalQty(it.qty, it.unit))}</strong>`
              ];
              if (it.haveQty > 0) {
                subParts.push(`đã trừ ${esc(cat.formatCanonicalQty(it.haveQty, it.unit))} tủ lạnh`);
              }
              if (it.estPrice > 0) subParts.push(`~${fmt(it.estPrice)}`);
              if (isImported) subParts.push(`<span class="bep2-badge fresh">Đã nhập tủ</span>`);

              return `
                <div class="bep2-shop-row ${isChecked ? "checked" : ""}" data-sid="${esc(it.id)}">
                  <input type="checkbox" ${isChecked ? "checked" : ""} data-sact="toggle" data-sid="${esc(it.id)}" aria-label="Đánh dấu đã mua ${esc(it.name)}" style="width:18px;height:18px;cursor:pointer;accent-color:var(--vg-cypress);" />
                  <div class="bep2-shop-main">
                    <div class="bep2-shop-name">${esc(it.name)}</div>
                    <div class="bep2-shop-sub">${subParts.join(" · ")}</div>
                  </div>
                  <div style="display:flex;gap:0.3rem;flex-shrink:0;">
                    <button type="button" class="bep2-mini-btn" data-sact="edit" data-sid="${esc(it.id)}">✏️</button>
                    <button type="button" class="bep2-mini-btn danger" data-sact="del" data-sid="${esc(it.id)}">🗑</button>
                  </div>
                </div>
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
          }
        });
      }
    }

    const coveredEl = document.getElementById("shopCoveredNote");
    if (coveredEl) {
      const cov = shop.coveredItems || [];
      if (cov.length) {
        coveredEl.style.display = "block";
        coveredEl.innerHTML = `<strong>✅ Đã đủ trong Tủ lạnh (${cov.length} nguyên liệu — không cần mua):</strong> ${cov.map((c) => `${esc(c.name)} (${esc(cat.formatCanonicalQty(c.qty, c.unit))})`).join(", ")}.`;
      } else {
        coveredEl.style.display = "none";
      }
    }
  }

  function initShoppingModule() {
    const unitSel = document.getElementById("shopUnitInput");
    if (unitSel && !unitSel.options.length) {
      const units = ["g", "kg", "ml", "l", "quả", "bìa", "bó", "gói", "củ", "hộp", "lát", "chai", "phần"];
      unitSel.innerHTML = units.map((u) => `<option value="${u}">${u}</option>`).join("");
    }

    const nameInp = document.getElementById("shopNameInput");
    if (nameInp) {
      nameInp.addEventListener("input", () => {
        const matched = window.Bep2Catalog.findIngredientByName(nameInp.value);
        if (matched && !editingShopId) {
          document.getElementById("shopCatInput").value = matched.category;
          document.getElementById("shopUnitInput").value = matched.canonicalUnit;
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
              arr[idx] = { ...arr[idx], name, ingredientId: matched ? matched.id : arr[idx].ingredientId, qty, unit, category, estPrice };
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
