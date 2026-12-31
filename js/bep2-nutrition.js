"use strict";

(function () {
  /* ============================================================
     PHẦN 5A: DINH DƯỠNG — TRA CỨU TỪNG MÓN THEO KHẨU PHẦN, CHẤT XƠ,
     VÀ CHUYỂN TAB CON (DINH DƯỠNG | NHÀ MÈO)
  ============================================================ */
  let activeSubTab = "nutrition"; // nutrition | cats
  let activePortion = 1;

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getAllNutritionItems() {
    const items = [];
    if (window.Bep2Catalog) {
      window.Bep2Catalog.DISH_CATALOG.forEach((d) => {
        items.push({
          key: `dish:${d.id}`,
          source: "dish",
          id: d.id,
          name: `${d.name} (${d.role || "Món nhà"})`,
          baseLabel: "1 phần",
          kcal: d.kcal,
          p: d.protein,
          c: d.carb,
          f: d.fat,
          fiber: d.fiber != null ? d.fiber : null,
          salt: d.saltG || 0.6,
          price: d.pricePerPerson || 0
        });
      });
    }
    if (window.BepData && Array.isArray(window.BepData.FOOD_CALORIES)) {
      window.BepData.FOOD_CALORIES.forEach((f) => {
        items.push({
          key: `food:${f.id}`,
          source: "food",
          id: f.id,
          name: `${f.name} (${f.unit})`,
          baseLabel: f.unit,
          kcal: f.kcal,
          p: f.p,
          c: f.c,
          f: f.f,
          fiber: f.fiber != null ? f.fiber : null,
          salt: typeof f.salt === "number" ? f.salt : (window.BepData.FOOD_SALT_MAP[f.id] || 0.4),
          price: f.price || 0
        });
      });
    }
    return items;
  }

  function renderDishNutritionCard() {
    const sel = document.getElementById("nutrDishSelect");
    const out = document.getElementById("nutrDishStats");
    if (!sel || !out) return;

    const all = getAllNutritionItems();
    if (!sel.options.length && all.length) {
      sel.innerHTML = all.map((x) => `<option value="${esc(x.key)}">${esc(x.name)}</option>`).join("");
    }
    const chosen = all.find((x) => x.key === sel.value) || all[0];
    if (!chosen) return;

    const mult = activePortion;
    const kcal = Math.round((chosen.kcal || 0) * mult);
    const p = Math.round((chosen.p || 0) * mult * 10) / 10;
    const c = Math.round((chosen.c || 0) * mult * 10) / 10;
    const f = Math.round((chosen.f || 0) * mult * 10) / 10;
    const fb = chosen.fiber != null ? Math.round(chosen.fiber * mult * 10) / 10 : null;
    const salt = Math.round((chosen.salt || 0) * mult * 10) / 10;

    out.innerHTML = `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(105px,1fr));gap:0.5rem;margin-top:0.6rem;">
        <div class="bep2-fridge-item" style="padding:0.55rem 0.7rem;text-align:center;">
          <small style="font-size:0.72rem;color:var(--ink-secondary);">Năng lượng</small>
          <strong style="font-size:1.02rem;color:var(--vg-midnight);">${kcal} kcal</strong>
        </div>
        <div class="bep2-fridge-item" style="padding:0.55rem 0.7rem;text-align:center;">
          <small style="font-size:0.72rem;color:var(--ink-secondary);">Protein (Đạm)</small>
          <strong style="font-size:1.02rem;color:var(--vg-cobalt);">${p} g</strong>
        </div>
        <div class="bep2-fridge-item" style="padding:0.55rem 0.7rem;text-align:center;">
          <small style="font-size:0.72rem;color:var(--ink-secondary);">Carbohydrate</small>
          <strong style="font-size:1.02rem;color:var(--vg-ochre-deep);">${c} g</strong>
        </div>
        <div class="bep2-fridge-item" style="padding:0.55rem 0.7rem;text-align:center;">
          <small style="font-size:0.72rem;color:var(--ink-secondary);">Chất béo</small>
          <strong style="font-size:1.02rem;color:var(--vg-sienna);">${f} g</strong>
        </div>
        ${fb != null ? `
        <div class="bep2-fridge-item" style="padding:0.55rem 0.7rem;text-align:center;">
          <small style="font-size:0.72rem;color:var(--ink-secondary);">Chất xơ</small>
          <strong style="font-size:1.02rem;color:var(--vg-cypress);">${fb} g</strong>
        </div>` : ""}
      </div>
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:0.5rem;margin-top:0.65rem;">
        <span style="font-size:0.8rem;color:var(--ink-secondary);">Khẩu phần: <strong>${mult}x</strong> (${esc(chosen.baseLabel)}) · 🧂 ~${salt}g muối${fb == null ? " · Chất xơ: chưa có dữ liệu" : ""}</span>
        <button type="button" class="btn btn-cypress" id="btnLogDishNutr" style="padding:0.45rem 0.9rem;font-size:0.82rem;">+ Ghi vào nhật ký hôm nay</button>
      </div>
    `;

    const logBtn = document.getElementById("btnLogDishNutr");
    if (logBtn) {
      logBtn.addEventListener("click", () => {
        if (window.BepV1) {
          window.BepV1.addItemsToSelectedDate([{
            foodId: chosen.id,
            label: `${mult}x ${chosen.name}`,
            kcal, p, c, f,
            fiber: fb,
            salt,
            price: Math.round((chosen.price || 0) * mult)
          }]);
          window.BepV1.showToast(`Đã ghi "${chosen.name}" (${mult}x · ${kcal} kcal) vào nhật ký!`);
          renderDailyFiberBadge();
          window.Bep2Bus.emit("nutrition:logged", { kcal, p, fiber: fb });
        }
      });
    }
  }

  function renderDailyFiberBadge() {
    const el = document.getElementById("dailyFiberNote");
    if (!el || !window.BepV1) return;
    const key = window.BepV1.getSelectedDateKey();
    const map = window.Bep2Store.readJson("bepAmFoodLogByDate", {});
    const list = Array.isArray(map[key]) ? map[key] : [];
    let totalFiber = 0;
    let hasData = false;
    list.forEach((item) => {
      if (typeof item.fiber === "number") {
        totalFiber += item.fiber;
        hasData = true;
      } else if (item.foodId && window.Bep2Catalog && window.Bep2Catalog.FOOD_FIBER_MAP[item.foodId] != null) {
        totalFiber += window.Bep2Catalog.FOOD_FIBER_MAP[item.foodId];
        hasData = true;
      }
    });
    if (hasData) {
      el.style.display = "inline-flex";
      el.textContent = `🌿 Chất xơ hôm nay: ${Math.round(totalFiber * 10) / 10}g`;
    } else {
      el.style.display = "none";
    }
  }

  function switchPart5SubTab(tab) {
    activeSubTab = tab;
    const nutBtn = document.getElementById("subtabNutritionBtn");
    const catBtn = document.getElementById("subtabCatsBtn");
    if (nutBtn) nutBtn.classList.toggle("active", tab === "nutrition");
    if (catBtn) catBtn.classList.toggle("active", tab === "cats");

    const catHouseSection = document.getElementById("catHouseWrap");
    const gymContainer = document.querySelector("#muc-gym .container");
    if (!gymContainer) return;

    // Ẩn/hiện khối Dinh dưỡng vs Nhà mèo gọn gàng, không phá DOM cũ
    const keepVisibleIds = new Set(["part5SubtabsBar", "gymTopBarRow", "part5PageTitle"]);
    Array.from(gymContainer.children).forEach((child) => {
      if (keepVisibleIds.has(child.id) || child.classList.contains("gym-top-bar") || child.classList.contains("section-header")) {
        return;
      }
      if (child.id === "catHouseWrap") {
        child.style.display = tab === "cats" ? "block" : "none";
      } else {
        child.style.display = tab === "nutrition" ? "" : "none";
      }
    });

    // Di chuyển #catCollectionCard gốc vào trong #catHouseWrap khi ở tab Nhà mèo (giữ nguyên toàn bộ 30 mèo & listener cũ!)
    const catCard = document.getElementById("catCollectionCard");
    const catHost = document.getElementById("catCollectionHost");
    const weightGrid = document.getElementById("weightAndCatGrid");
    if (catCard && catHost && weightGrid) {
      if (tab === "cats" && catCard.parentNode !== catHost) {
        catHost.appendChild(catCard);
      } else if (tab === "nutrition" && catCard.parentNode !== weightGrid) {
        weightGrid.appendChild(catCard);
      }
    }

    if (tab === "cats" && window.Bep2Cats && typeof window.Bep2Cats.render === "function") {
      window.Bep2Cats.render();
    }
    if (window.Bep2Bus) window.Bep2Bus.emit("part5:subtab", tab);
  }

  function initNutritionModule() {
    const sel = document.getElementById("nutrDishSelect");
    if (sel) sel.addEventListener("change", renderDishNutritionCard);

    document.querySelectorAll("#nutrPortionChips button[data-nmult]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activePortion = Number(btn.dataset.nmult) || 1;
        document.querySelectorAll("#nutrPortionChips button").forEach((b) => b.classList.toggle("active", b === btn));
        renderDishNutritionCard();
      });
    });

    const nutBtn = document.getElementById("subtabNutritionBtn");
    const catBtn = document.getElementById("subtabCatsBtn");
    if (nutBtn) nutBtn.addEventListener("click", () => switchPart5SubTab("nutrition"));
    if (catBtn) catBtn.addEventListener("click", () => switchPart5SubTab("cats"));

    // Theo dõi thêm món trong nhật ký để cập nhật chất xơ & báo Nhà mèo
    const addFoodBtn = document.getElementById("btnAddFood");
    if (addFoodBtn) {
      addFoodBtn.addEventListener("click", () => {
        setTimeout(() => {
          renderDailyFiberBadge();
          window.Bep2Bus.emit("nutrition:logged", {});
        }, 120);
      });
    }
    const addWaterBtn = document.getElementById("btnAddWater");
    if (addWaterBtn) {
      addWaterBtn.addEventListener("click", () => {
        setTimeout(() => window.Bep2Bus.emit("water:logged", {}), 80);
      });
    }

    window.Bep2Bus.on("view:changed", (v) => {
      if (v === "gym") {
        renderDishNutritionCard();
        renderDailyFiberBadge();
      }
    });

    renderDishNutritionCard();
    renderDailyFiberBadge();
  }

  window.Bep2Nutrition = {
    renderDishNutritionCard,
    renderDailyFiberBadge,
    switchSubTab: switchPart5SubTab
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initNutritionModule);
  } else {
    initNutritionModule();
  }
})();
