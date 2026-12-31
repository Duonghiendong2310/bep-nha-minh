"use strict";

(function () {
  /* ============================================================
     PHẦN 5B: NHÀ MÈO (GIỮ TRỌN 30 MÈO GỐC, TÍNH CÁCH, NHIỆM VỤ HẰNG NGÀY,
     PHÒNG MÈO, TRANG TRÍ PHÒNG & HUY HIỆU — CHỐNG NHẬN THƯỞNG TRÙNG)
  ============================================================ */
  const DECOR_CATALOG = [
    { id: "mat-cream", name: "Thảm kem ấm", icon: "🧶", cost: 0 },
    { id: "bowl-fish", name: "Bát cá gỗ", icon: "🥣", cost: 10 },
    { id: "plant-olive", name: "Chậu cây ô-liu", icon: "🌿", cost: 15 },
    { id: "cushion-gold", name: "Đệm vàng hướng dương", icon: "🛋️", cost: 20 },
    { id: "scratch-tower", name: "Cây cào móng gỗ", icon: "🪵", cost: 30 },
    { id: "starry-window", name: "Cửa sổ đêm sao", icon: "🌌", cost: 40 }
  ];

  const DAILY_MISSIONS = [
    { id: "m_fridge", title: "Cập nhật nguyên liệu Tủ lạnh", desc: "Thêm hoặc chỉnh nguyên liệu trong Tủ lạnh hôm nay", rewardFish: 1, rewardPts: 10 },
    { id: "m_cook", title: "Xác nhận Đã nấu 1 bữa", desc: "Dùng nút 🍳 Đã nấu để trừ kho Tủ lạnh hôm nay", rewardFish: 1, rewardPts: 15 },
    { id: "m_plan", title: "Lập / chỉnh Thực đơn 7 ngày", desc: "Đổi, khóa món hoặc lưu Thực đơn 7 ngày hôm nay", rewardFish: 0, rewardPts: 10 },
    { id: "m_shop", title: "Xác nhận nhập hàng Đi chợ", desc: "Tick đã mua và bấm Xác nhận nhập hàng vào Tủ lạnh", rewardFish: 1, rewardPts: 15 },
    { id: "m_nutr", title: "Ghi nhật ký Dinh dưỡng", desc: "Ghi ít nhất 1 món vào nhật ký ăn uống hôm nay", rewardFish: 0, rewardPts: 10 }
  ];

  const BADGES_CATALOG = [
    { id: "b_first_fridge", icon: "🧊", title: "Quản gia Tủ lạnh", desc: "Có từ 3 nguyên liệu trong Tủ lạnh", rewardPts: 10, check: () => window.Bep2Store.getFridge().length >= 3 },
    { id: "b_first_cook", icon: "🍳", title: "Đầu bếp cơm nhà", desc: "Xác nhận Đã nấu ít nhất 1 lần", rewardPts: 15, check: () => window.Bep2Store.getCookLogs().length >= 1 },
    { id: "b_planner", icon: "📅", title: "Bậc thầy Thực đơn", desc: "Lưu ít nhất 1 bản Thực đơn 7 ngày", rewardPts: 15, check: () => ((window.Bep2Store.getWeeklyPlan()?.savedPlans) || []).length >= 1 },
    { id: "b_shopper", icon: "🛒", title: "Đi chợ thông minh", desc: "Xác nhận nhập hàng Đi chợ ít nhất 1 lần", rewardPts: 15, check: () => ((window.Bep2Store.getShopping()?.importedBatches) || []).length >= 1 },
    { id: "b_cats_5", icon: "🐱", title: "Bạn của loài mèo", desc: "Sưu tập từ 5 chú mèo trở lên", rewardPts: 20, check: () => (getCatCollectionData().ownedIds || []).length >= 5 },
    { id: "b_cats_15", icon: "👑", title: "Chủ nhà mèo thực thụ", desc: "Sưu tập từ 15 chú mèo trở lên", rewardPts: 30, check: () => (getCatCollectionData().ownedIds || []).length >= 15 }
  ];

  let catOwnerFilter = "all"; // all | owned | locked
  let selectedCatId = null;

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getCatsList() {
    if (window.BepV1 && window.BepV1.getState().catsCatalog && window.BepV1.getState().catsCatalog.length) {
      return window.BepV1.getState().catsCatalog;
    }
    return [];
  }

  function getCatCollectionData() {
    const def = { ownedIds: [], claimedDates: [], consolationDates: [], fishCount: 0 };
    if (window.BepV1 && window.BepV1.getState().catCollection) {
      return window.BepV1.getState().catCollection;
    }
    return window.Bep2Store.readJson("bepAmCatCollection", def);
  }

  function saveCatCollectionData(col) {
    if (window.BepV1) {
      window.BepV1.getState().catCollection = col;
      window.BepV1.saveStore("bepAmCatCollection", col);
      window.BepV1.renderCatCollection();
    } else {
      window.Bep2Store.writeJson("bepAmCatCollection", col);
    }
  }

  function markDailyAction(missionId) {
    const today = window.Bep2Store.todayIso();
    const house = window.Bep2Store.getCatHouse();
    if (!house.dailyMissionProgress) house.dailyMissionProgress = {};
    if (!Array.isArray(house.dailyMissionProgress[today])) house.dailyMissionProgress[today] = [];
    if (!house.dailyMissionProgress[today].includes(missionId)) {
      house.dailyMissionProgress[today].push(missionId);
      window.Bep2Store.saveCatHouse(house);
    }
  }

  function isMissionDoneToday(missionId) {
    const today = window.Bep2Store.todayIso();
    const house = window.Bep2Store.getCatHouse();
    if ((house.dailyMissionProgress?.[today] || []).includes(missionId)) return true;

    // Kiểm tra trạng thái thực tế từ dữ liệu 5 phần
    if (missionId === "m_fridge") {
      return window.Bep2Store.getFridge().some((x) => String(x.updatedAt || "").startsWith(today));
    }
    if (missionId === "m_cook") {
      return window.Bep2Store.getCookLogs().some((x) => x.dateKey === today);
    }
    if (missionId === "m_shop") {
      return (window.Bep2Store.getShopping().importedBatches || []).some((b) => String(b.at || "").startsWith(today));
    }
    if (missionId === "m_nutr") {
      const logMap = window.Bep2Store.readJson("bepAmFoodLogByDate", {});
      return Array.isArray(logMap[today]) && logMap[today].length > 0;
    }
    return false;
  }

  function grantFishAndMaybeExchangeCat(fishGain) {
    if (!fishGain || fishGain <= 0) return null;
    const col = getCatCollectionData();
    col.fishCount = (Number(col.fishCount) || 0) + fishGain;
    let bonusCat = null;
    if (col.fishCount >= 3) {
      const ownedSet = new Set(col.ownedIds || []);
      const commons = getCatsList().filter((c) => c.type === "common" && !ownedSet.has(c.id));
      const pool = commons.length ? commons : getCatsList().filter((c) => !ownedSet.has(c.id));
      if (pool.length) {
        bonusCat = pool[Math.floor(Math.random() * pool.length)];
        col.ownedIds = Array.from(new Set([...(col.ownedIds || []), bonusCat.id]));
        col.fishCount -= 3;
      }
    }
    saveCatCollectionData(col);
    return bonusCat;
  }

  function claimDailyMission(missionId) {
    const mission = DAILY_MISSIONS.find((m) => m.id === missionId);
    if (!mission) return { ok: false, reason: "Không tìm thấy nhiệm vụ." };
    const today = window.Bep2Store.todayIso();
    const house = window.Bep2Store.getCatHouse();
    if (!house.dailyMissionClaims) house.dailyMissionClaims = {};
    if (!Array.isArray(house.dailyMissionClaims[today])) house.dailyMissionClaims[today] = [];

    // CHỐNG NHẬN THƯỞNG TRÙNG THEO NGÀY + MISSION ID
    if (house.dailyMissionClaims[today].includes(missionId)) {
      if (window.BepV1) window.BepV1.showToast("Bạn đã nhận thưởng nhiệm vụ này hôm nay rồi (chống nhận trùng)!");
      return { ok: false, duplicate: true };
    }
    if (!isMissionDoneToday(missionId)) {
      if (window.BepV1) window.BepV1.showToast("Hãy hoàn thành nhiệm vụ trước khi nhận thưởng nhé!");
      return { ok: false, incomplete: true };
    }

    house.dailyMissionClaims[today].push(missionId);
    house.points = (Number(house.points) || 0) + mission.rewardPts;
    window.Bep2Store.saveCatHouse(house);

    const bonusCat = grantFishAndMaybeExchangeCat(mission.rewardFish);
    if (window.BepV1) {
      if (bonusCat) {
        window.BepV1.showToast(`🎉 Nhận +${mission.rewardPts} điểm & đủ 3 cá khô đổi ngay ${bonusCat.name}!`);
      } else {
        window.BepV1.showToast(`🎁 Đã nhận thưởng "${mission.title}": +${mission.rewardPts} điểm${mission.rewardFish ? ` & +${mission.rewardFish} cá khô` : ""}!`);
      }
    }
    renderCatHouse();
    return { ok: true, bonusCat };
  }

  function claimBadge(badgeId) {
    const badge = BADGES_CATALOG.find((b) => b.id === badgeId);
    if (!badge) return { ok: false };
    const house = window.Bep2Store.getCatHouse();
    if (!Array.isArray(house.claimedBadgeIds)) house.claimedBadgeIds = [];

    // CHỐNG NHẬN THƯỞNG TRÙNG THEO BADGE ID
    if (house.claimedBadgeIds.includes(badgeId)) {
      if (window.BepV1) window.BepV1.showToast("Huy hiệu này đã được nhận thưởng trước đó (chống nhận trùng)!");
      return { ok: false, duplicate: true };
    }
    if (!badge.check()) {
      if (window.BepV1) window.BepV1.showToast("Chưa đủ điều kiện mở khóa huy hiệu này.");
      return { ok: false, incomplete: true };
    }

    house.claimedBadgeIds.push(badgeId);
    house.unlockedBadges = Array.from(new Set([...(house.unlockedBadges || []), badgeId]));
    house.points = (Number(house.points) || 0) + badge.rewardPts;
    window.Bep2Store.saveCatHouse(house);
    if (window.BepV1) window.BepV1.showToast(`🏅 Đã nhận huy hiệu "${badge.title}" (+${badge.rewardPts} điểm Bếp)!`);
    renderCatHouse();
    return { ok: true };
  }

  function toggleDecor(decorId) {
    const item = DECOR_CATALOG.find((d) => d.id === decorId);
    if (!item) return;
    const house = window.Bep2Store.getCatHouse();
    const unlocked = new Set(house.unlockedDecor || ["mat-cream"]);
    const placed = new Set(house.placedDecor || ["mat-cream"]);

    if (!unlocked.has(decorId)) {
      if ((Number(house.points) || 0) < item.cost) {
        if (window.BepV1) window.BepV1.showToast(`Cần ${item.cost} điểm Bếp để mở "${item.name}" (hiện có ${house.points || 0} điểm).`);
        return;
      }
      house.points = (Number(house.points) || 0) - item.cost;
      unlocked.add(decorId);
      placed.add(decorId);
      house.unlockedDecor = Array.from(unlocked);
      house.placedDecor = Array.from(placed);
      window.Bep2Store.saveCatHouse(house);
      if (window.BepV1) window.BepV1.showToast(`✨ Đã mở khóa và đặt "${item.name}" vào Phòng mèo!`);
      renderCatHouse();
      return;
    }

    if (placed.has(decorId)) placed.delete(decorId);
    else placed.add(decorId);
    house.placedDecor = Array.from(placed);
    window.Bep2Store.saveCatHouse(house);
    renderCatHouse();
  }

  function toggleCatInRoom(catId) {
    const col = getCatCollectionData();
    if (!(col.ownedIds || []).includes(catId)) return;
    const house = window.Bep2Store.getCatHouse();
    const list = Array.isArray(house.roomCatIds) ? [...house.roomCatIds] : [];
    const idx = list.indexOf(catId);
    if (idx >= 0) {
      list.splice(idx, 1);
    } else {
      if (list.length >= 6) list.shift();
      list.push(catId);
    }
    house.roomCatIds = list;
    window.Bep2Store.saveCatHouse(house);
    renderCatHouse();
  }

  function renderCatProfileCard(catId) {
    const box = document.getElementById("catProfileDetailBox");
    if (!box) return;
    const cats = getCatsList();
    const cat = cats.find((c) => c.id === Number(catId));
    if (!cat) return;

    const col = getCatCollectionData();
    const owned = (col.ownedIds || []).includes(cat.id);
    const prof = (window.Bep2Catalog && window.Bep2Catalog.CAT_PROFILES_30[cat.id]) || {
      trait: "Dễ thương, yêu thích bữa cơm gia đình",
      favFood: "Cơm nhà nóng hổi",
      quote: "Meow! Chúc cả nhà ăn ngon miệng!"
    };
    const rarity = cat.type === "rare" ? "Hiếm" : cat.type === "day7" ? "Mốc 7 ngày" : cat.type === "day30" ? "Mốc 30 ngày" : "Thường";
    const house = window.Bep2Store.getCatHouse();
    const inRoom = (house.roomCatIds || []).includes(cat.id);

    box.style.display = "block";
    box.innerHTML = `
      <div style="display:flex;gap:0.85rem;align-items:center;flex-wrap:wrap;">
        <img src="cats/${esc(cat.file)}" alt="${esc(owned ? cat.name : "Mèo bí ẩn")}" style="width:64px;height:64px;object-fit:contain;${owned ? "" : "filter:grayscale(1) brightness(0.45);opacity:0.65;"}" />
        <div style="flex:1;min-width:190px;">
          <div style="display:flex;align-items:center;gap:0.4rem;flex-wrap:wrap;">
            <strong style="font-size:1rem;color:var(--vg-midnight);">${owned ? esc(cat.name) : `Mèo #${cat.id} (Chưa sở hữu)`}</strong>
            <span class="bep2-badge ${owned ? "fresh" : "neutral"}">${owned ? "Đã sở hữu" : "Chưa sở hữu"} · ${rarity}</span>
          </div>
          <div style="font-size:0.82rem;color:var(--ink-secondary);margin-top:0.25rem;">
            <strong>Tính cách:</strong> ${esc(prof.trait)}<br>
            <strong>Món yêu thích:</strong> ${esc(prof.favFood)}
            ${owned ? `<br><em>“${esc(prof.quote)}”</em>` : `<br><small>Mở khóa bằng Chốt ngày, đủ 3 cá khô từ Nhiệm vụ hằng ngày hoặc mốc 7/30 ngày.</small>`}
          </div>
        </div>
        ${owned ? `<button type="button" class="btn ${inRoom ? "btn-secondary" : "btn-gold"}" id="btnToggleRoomCat" style="padding:0.45rem 0.85rem;font-size:0.8rem;">${inRoom ? "Rời phòng mèo" : "🏠 Mời vào phòng"}</button>` : ""}
      </div>
    `;
    const rBtn = document.getElementById("btnToggleRoomCat");
    if (rBtn) rBtn.addEventListener("click", () => toggleCatInRoom(cat.id));
  }

  function enhanceExistingCatGrid() {
    const grid = document.getElementById("catGrid");
    if (!grid) return;
    const col = getCatCollectionData();
    const ownedSet = new Set(col.ownedIds || []);

    grid.querySelectorAll(".cat-cell").forEach((cell) => {
      const id = Number(cell.dataset.catId);
      const isOwned = ownedSet.has(id);
      if (catOwnerFilter === "owned") cell.style.display = isOwned ? "" : "none";
      else if (catOwnerFilter === "locked") cell.style.display = isOwned ? "none" : "";
      else cell.style.display = "";

      if (!cell.dataset.bep2Bound) {
        cell.dataset.bep2Bound = "1";
        cell.style.cursor = "pointer";
        cell.addEventListener("click", () => {
          selectedCatId = id;
          renderCatProfileCard(id);
        });
      }
    });
  }

  function renderCatHouse() {
    const ext = document.getElementById("catHouseExtensions");
    if (!ext || !window.Bep2Store) return;

    const col = getCatCollectionData();
    const cats = getCatsList();
    const ownedIds = col.ownedIds || [];
    const ownedSet = new Set(ownedIds);
    const house = window.Bep2Store.getCatHouse();
    const today = window.Bep2Store.todayIso();
    const claimedToday = new Set(house.dailyMissionClaims?.[today] || []);
    const claimedBadges = new Set(house.claimedBadgeIds || []);

    // Tự động chọn tối đa 3 mèo đầu tiên vào phòng nếu phòng trống mà người dùng đã có mèo
    if (!house.roomCatIds.length && ownedIds.length) {
      house.roomCatIds = ownedIds.slice(0, 3);
      window.Bep2Store.saveCatHouse(house);
    }

    const roomCats = (house.roomCatIds || [])
      .filter((id) => ownedSet.has(id))
      .map((id) => cats.find((c) => c.id === id))
      .filter(Boolean);

    const placedDecorItems = DECOR_CATALOG.filter((d) => (house.placedDecor || []).includes(d.id));
    const hasStarry = (house.placedDecor || []).includes("starry-window");

    ext.innerHTML = `
      <div class="glass-surface bep2-card" style="margin-top:0.85rem;">
        <div class="bep2-card-title">
          <span>🐾 Bộ lọc &amp; Tính cách 30 mèo</span>
          <span class="pill gold">⭐ ${house.points || 0} điểm Bếp · 🐟 ${col.fishCount || 0}/3 cá khô</span>
        </div>
        <div class="bep2-chips" id="catOwnerFilterChips">
          <button type="button" class="chip-btn ${catOwnerFilter === "all" ? "active" : ""}" data-cf="all">Tất cả (30)</button>
          <button type="button" class="chip-btn ${catOwnerFilter === "owned" ? "active" : ""}" data-cf="owned">Đã sở hữu (${ownedSet.size})</button>
          <button type="button" class="chip-btn ${catOwnerFilter === "locked" ? "active" : ""}" data-cf="locked">Chưa sở hữu (${Math.max(0, 30 - ownedSet.size)})</button>
        </div>
        <div id="catProfileDetailBox" class="bep2-info-banner" style="display:none;margin-top:0;"></div>
      </div>

      <!-- NHIỆM VỤ HẰNG NGÀY (LIÊN KẾT 4 PHẦN KIA + CHỐNG NHẬN TRÙNG) -->
      <div class="glass-surface bep2-card">
        <h3 class="bep2-card-title">
          <span>🎯 Nhiệm vụ hằng ngày (${today})</span>
          <small style="font-size:0.78rem;font-family:inherit;color:var(--ink-secondary);">Mỗi nhiệm vụ nhận tối đa 1 lần/ngày</small>
        </h3>
        <div id="catDailyMissionsList">
          ${DAILY_MISSIONS.map((m) => {
            const done = isMissionDoneToday(m.id);
            const claimed = claimedToday.has(m.id);
            const rewardTxt = `+${m.rewardPts} điểm${m.rewardFish ? ` · +${m.rewardFish} cá khô` : ""}`;
            return `
              <div class="bep2-mission-row">
                <div>
                  <strong style="font-size:0.88rem;color:var(--vg-midnight);">${esc(m.title)}</strong>
                  <div style="font-size:0.77rem;color:var(--ink-secondary);">${esc(m.desc)} · <span style="color:var(--vg-ochre-deep);font-weight:600;">${rewardTxt}</span></div>
                </div>
                <button type="button" class="bep2-mini-btn ${claimed ? "cypress" : done ? "gold" : ""}" data-claim-mission="${esc(m.id)}" ${claimed || !done ? "disabled" : ""} style="${claimed || !done ? "opacity:0.65;cursor:not-allowed;" : ""}">
                  ${claimed ? "✓ Đã nhận" : done ? "🎁 Nhận thưởng" : "Chưa xong"}
                </button>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <!-- PHÒNG MÈO & TRANG TRÍ PHÒNG -->
      <div class="glass-surface bep2-card">
        <h3 class="bep2-card-title">
          <span>🏠 Phòng mèo &amp; Trang trí phòng</span>
          <span class="pill">Đang ở phòng: ${roomCats.length}/6 mèo</span>
        </h3>
        <div class="bep2-cat-room-stage ${hasStarry ? "has-starry-window" : ""}" id="catRoomStage">
          <div class="bep2-room-decor-bar">
            ${placedDecorItems.map((d) => `<span class="bep2-badge neutral">${d.icon} ${esc(d.name)}</span>`).join("")}
          </div>
          <div class="bep2-room-cats">
            ${roomCats.length
              ? roomCats.map((c) => `<div class="bep2-room-cat-item"><img src="cats/${esc(c.file)}" alt="${esc(c.name)}" /><span>${esc(c.name)}</span></div>`).join("")
              : `<div style="font-size:0.84rem;color:var(--ink-secondary);text-align:center;padding:1rem 0;">Chưa có mèo nào trong phòng. Hãy hoàn thành nhiệm vụ hoặc Chốt ngày để đón mèo đầu tiên, rồi bấm vào mèo để mời vào phòng!</div>`
            }
          </div>
        </div>
        <div style="margin-top:0.75rem;">
          <div style="font-size:0.8rem;font-weight:700;color:var(--vg-midnight);margin-bottom:0.4rem;">Đồ trang trí phòng (mở bằng điểm Bếp):</div>
          <div style="display:flex;flex-wrap:wrap;gap:0.45rem;" id="catDecorButtons">
            ${DECOR_CATALOG.map((d) => {
              const isUnlocked = (house.unlockedDecor || []).includes(d.id);
              const isPlaced = (house.placedDecor || []).includes(d.id);
              return `
                <button type="button" class="bep2-mini-btn ${isPlaced ? "cypress" : isUnlocked ? "gold" : ""}" data-decor-id="${esc(d.id)}">
                  ${d.icon} ${esc(d.name)} ${isUnlocked ? (isPlaced ? "✓ Đang đặt" : "Đặt vào") : `(${d.cost}đ)`}
                </button>
              `;
            }).join("")}
          </div>
        </div>
      </div>

      <!-- HUY HIỆU & PHẦN THƯỞNG (CHỐNG NHẬN TRÙNG) -->
      <div class="glass-surface bep2-card">
        <h3 class="bep2-card-title"><span>🏅 Huy hiệu &amp; Phần thưởng</span></h3>
        <div class="bep2-badge-grid" id="catBadgesGrid">
          ${BADGES_CATALOG.map((b) => {
            const ok = b.check();
            const claimed = claimedBadges.has(b.id);
            return `
              <div class="bep2-badge-card ${ok || claimed ? "unlocked" : ""}">
                <div style="font-size:1.15rem;">${b.icon} <strong style="font-size:0.88rem;color:var(--vg-midnight);">${esc(b.title)}</strong></div>
                <div style="font-size:0.76rem;color:var(--ink-secondary);">${esc(b.desc)}</div>
                <div style="margin-top:auto;padding-top:0.35rem;display:flex;justify-content:space-between;align-items:center;">
                  <small style="color:var(--vg-ochre-deep);font-weight:700;">+${b.rewardPts} điểm</small>
                  <button type="button" class="bep2-mini-btn ${claimed ? "cypress" : ok ? "gold" : ""}" data-claim-badge="${esc(b.id)}" ${claimed || !ok ? "disabled" : ""} style="${claimed || !ok ? "opacity:0.65;cursor:not-allowed;" : ""}">
                    ${claimed ? "✓ Đã nhận" : ok ? "Nhận thưởng" : "Chưa đạt"}
                  </button>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;

    // Bind events
    ext.querySelectorAll("#catOwnerFilterChips button").forEach((b) => {
      b.addEventListener("click", () => {
        catOwnerFilter = b.dataset.cf;
        renderCatHouse();
      });
    });
    ext.querySelectorAll("[data-claim-mission]").forEach((b) => {
      b.addEventListener("click", () => claimDailyMission(b.dataset.claimMission));
    });
    ext.querySelectorAll("[data-decor-id]").forEach((b) => {
      b.addEventListener("click", () => toggleDecor(b.dataset.decorId));
    });
    ext.querySelectorAll("[data-claim-badge]").forEach((b) => {
      b.addEventListener("click", () => claimBadge(b.dataset.claimBadge));
    });

    enhanceExistingCatGrid();
    if (selectedCatId) renderCatProfileCard(selectedCatId);
  }

  function initCatHouseModule() {
    // Liên kết sự kiện từ 4 phần còn lại để tự ghi nhận tiến độ nhiệm vụ hằng ngày
    window.Bep2Bus.on("fridge:changed", () => { markDailyAction("m_fridge"); renderCatHouse(); });
    window.Bep2Bus.on("cooked:confirmed", () => { markDailyAction("m_cook"); renderCatHouse(); });
    window.Bep2Bus.on("plan:changed", () => { markDailyAction("m_plan"); renderCatHouse(); });
    window.Bep2Bus.on("shopping:imported", () => { markDailyAction("m_shop"); renderCatHouse(); });
    window.Bep2Bus.on("nutrition:logged", () => { markDailyAction("m_nutr"); renderCatHouse(); });
    window.Bep2Bus.on("part5:subtab", (tab) => { if (tab === "cats") renderCatHouse(); });

    // Quan sát khi #catGrid được v1 render lại để gắn click xem tính cách 30 mèo
    const grid = document.getElementById("catGrid");
    if (grid && typeof MutationObserver !== "undefined") {
      new MutationObserver(() => enhanceExistingCatGrid()).observe(grid, { childList: true });
    }

    renderCatHouse();
  }

  window.Bep2Cats = {
    render: renderCatHouse,
    claimDailyMission,
    claimBadge,
    toggleDecor,
    toggleCatInRoom,
    renderCatProfileCard
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initCatHouseModule);
  } else {
    initCatHouseModule();
  }
})();
