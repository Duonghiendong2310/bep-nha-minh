"use strict";

(function () {
  /* ============================================================
     PHẦN 1: TRANG CHỦ — LƯU YÊU THÍCH, ĐÃ NẤU & 4 THẺ ĐIỀU HƯỚNG NHANH
  ============================================================ */
  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getCurrentHeroMeal() {
    if (!window.BepData || !window.BepData.MEAL_SETS.length) return null;
    const idx = window.BepV1 ? window.BepV1.getState().heroMealIndex : 0;
    return window.BepData.MEAL_SETS[idx % window.BepData.MEAL_SETS.length] || window.BepData.MEAL_SETS[0];
  }

  function getMealAllIngredients(meal) {
    const list = [];
    if (!meal) return list;
    (meal.dishes || []).forEach((d) => {
      (d.ingredients || []).forEach((ing) => list.push(ing));
    });
    list.push({ id: "gao", qty: 75, unit: "g" });
    return list;
  }

  function syncHeroButtons() {
    const meal = getCurrentHeroMeal();
    if (!meal || !window.Bep2Store) return;

    const favBtn = document.getElementById("heroFavBtn");
    if (favBtn) {
      const isFav = window.Bep2Store.isFavorite("meal", meal.id);
      favBtn.textContent = isFav ? "♥ Đã yêu thích" : "♡ Lưu yêu thích";
      favBtn.classList.toggle("active", isFav);
    }

    const cookBtn = document.getElementById("heroCookedBtn");
    if (cookBtn) {
      const dk = `${window.Bep2Store.todayIso()}:meal:${meal.id}`;
      const cooked = window.Bep2Store.hasCooked(dk);
      cookBtn.textContent = cooked ? "✓ Đã nấu hôm nay" : "🍳 Đã nấu";
    }
  }

  function renderFavoritesStrip() {
    const wrap = document.getElementById("homeFavoritesWrap");
    const listEl = document.getElementById("homeFavoritesList");
    if (!wrap || !listEl || !window.Bep2Store) return;

    const favs = window.Bep2Store.getFavorites();
    if (!favs.length) {
      wrap.style.display = "none";
      return;
    }

    wrap.style.display = "block";
    listEl.innerHTML = favs.map((f) => {
      let title = f.id;
      let sub = "";
      if (f.type === "meal" && window.BepData) {
        const m = window.BepData.MEAL_SETS.find((x) => x.id === f.id);
        if (m) {
          title = m.title;
          sub = `${m.time} · ${m.macros.kcal} kcal · ${m.macros.protein}g đạm`;
        }
      } else if (window.Bep2Catalog) {
        const d = window.Bep2Catalog.getDishById(f.id);
        if (d) {
          title = d.name;
          sub = `${d.prepTime} · ${d.kcal} kcal · ${d.protein}g đạm`;
        }
      }
      return `
        <div class="bep2-fridge-item" style="padding:0.65rem 0.85rem;">
          <div class="bep2-fridge-name" style="font-size:0.86rem;">♥ ${esc(title)}</div>
          <div class="bep2-fridge-meta" style="font-size:0.76rem;">${esc(sub)}</div>
          <div class="bep2-item-actions">
            <button type="button" class="bep2-mini-btn" data-fav-act="open" data-ftype="${esc(f.type)}" data-fid="${esc(f.id)}">📖 Công thức</button>
            <button type="button" class="bep2-mini-btn danger" data-fav-act="rm" data-ftype="${esc(f.type)}" data-fid="${esc(f.id)}">Bỏ lưu</button>
          </div>
        </div>
      `;
    }).join("");

    listEl.querySelectorAll("button[data-fav-act]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ftype = btn.dataset.ftype;
        const fid = btn.dataset.fid;
        if (btn.dataset.favAct === "rm") {
          window.Bep2Store.toggleFavorite(ftype, fid);
        } else if (btn.dataset.favAct === "open") {
          if (ftype === "meal" && window.BepData) {
            const m = window.BepData.MEAL_SETS.find((x) => x.id === fid);
            if (m && window.BepV1) window.BepV1.openRecipeModal(m, m.dishes[0]);
          } else if (window.Bep2Catalog && window.Bep2Fridge) {
            const d = window.Bep2Catalog.getDishById(fid);
            if (d) window.Bep2Fridge.openDishRecipe(d);
          }
        }
      });
    });
  }

  function renderHomeHub() {
    const hub = document.getElementById("homeHubCards");
    if (!hub || !window.Bep2Store) return;

    const fridge = window.Bep2Store.getFridge();
    const soonCnt = fridge.filter((it) => window.Bep2Store.getExpiryStatus(it.expiryDate).soon).length;
    const plan = window.Bep2Planner ? window.Bep2Planner.ensureWeeklyPlan() : null;
    const shop = window.Bep2Store.getShopping();
    const shopItems = [...(shop.items || []), ...(shop.manualItems || [])];
    const shopPending = shopItems.filter((it) => !(shop.checkedIds || []).includes(it.id)).length;
    const cats = window.Bep2Store.readJson("bepAmCatCollection", { ownedIds: [] });
    const ownedCats = Array.isArray(cats.ownedIds) ? cats.ownedIds.length : 0;

    const fridgeMeta = fridge.length
      ? `${fridge.length} nguyên liệu${soonCnt ? ` · ${soonCnt} sắp hết hạn` : ""}`
      : "Nhập nguyên liệu để gợi ý món";
    const planMeta = plan
      ? `7 ngày · Sáng/Trưa/Tối · ${plan.people} người`
      : "Lập lịch ăn Thứ 2 → Chủ nhật";
    const shopMeta = shopItems.length
      ? `${shopPending} món chưa mua / ${shopItems.length} tổng`
      : "Tự gom từ thực đơn & trừ tủ lạnh";
    const gymMeta = `Dinh dưỡng · ${ownedCats}/30 mèo đã mở`;

    hub.innerHTML = `
      <button type="button" class="bep2-hub-tile" data-go-view="fridge">
        <strong>🧊 Tủ lạnh nhà mình</strong>
        <span>${esc(fridgeMeta)}</span>
      </button>
      <button type="button" class="bep2-hub-tile" data-go-view="planner">
        <strong>📅 Thực đơn 7 ngày</strong>
        <span>${esc(planMeta)}</span>
      </button>
      <button type="button" class="bep2-hub-tile" data-go-view="shopping">
        <strong>🛒 Danh sách đi chợ</strong>
        <span>${esc(shopMeta)}</span>
      </button>
      <button type="button" class="bep2-hub-tile" data-go-view="gym">
        <strong>📊 Dinh dưỡng &amp; Nhà mèo</strong>
        <span>${esc(gymMeta)}</span>
      </button>
    `;

    hub.querySelectorAll("button[data-go-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (window.BepV1) window.BepV1.setActiveView(btn.dataset.goView);
      });
    });
  }

  function initHomeModule() {
    const favBtn = document.getElementById("heroFavBtn");
    if (favBtn) {
      favBtn.addEventListener("click", () => {
        const meal = getCurrentHeroMeal();
        if (!meal) return;
        const added = window.Bep2Store.toggleFavorite("meal", meal.id);
        if (window.BepV1) {
          window.BepV1.showToast(added ? `♥ Đã lưu "${meal.title}" vào món yêu thích!` : "Đã bỏ khỏi danh sách yêu thích.");
        }
      });
    }

    const cookBtn = document.getElementById("heroCookedBtn");
    if (cookBtn) {
      cookBtn.addEventListener("click", () => {
        const meal = getCurrentHeroMeal();
        if (!meal || !window.Bep2Cook) return;
        const servings = window.BepV1 ? window.BepV1.getServings() : 4;
        window.Bep2Cook.openCookModal({
          dedupeKey: `${window.Bep2Store.todayIso()}:meal:${meal.id}`,
          label: meal.title,
          servings,
          ingredients: getMealAllIngredients(meal)
        });
      });
    }

    const swapBtn = document.getElementById("heroQuickSwap");
    if (swapBtn) {
      swapBtn.addEventListener("click", () => {
        setTimeout(syncHeroButtons, 10);
      });
    }

    window.Bep2Bus.on("favorites:changed", () => { syncHeroButtons(); renderFavoritesStrip(); });
    window.Bep2Bus.on("cooked:confirmed", syncHeroButtons);
    window.Bep2Bus.on("fridge:changed", renderHomeHub);
    window.Bep2Bus.on("plan:changed", renderHomeHub);
    window.Bep2Bus.on("shopping:changed", renderHomeHub);
    window.Bep2Bus.on("cats:changed", renderHomeHub);
    window.Bep2Bus.on("view:changed", (v) => {
      if (v === "home") {
        syncHeroButtons();
        renderHomeHub();
        renderFavoritesStrip();
      }
    });

    syncHeroButtons();
    renderHomeHub();
    renderFavoritesStrip();
  }

  window.Bep2Home = {
    syncHeroButtons,
    renderHomeHub,
    renderFavoritesStrip
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHomeModule);
  } else {
    initHomeModule();
  }
})();
