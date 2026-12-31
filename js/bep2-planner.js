"use strict";

(function () {
  /* ============================================================
     PHẦN 3: THỰC ĐƠN 7 NGÀY (GHÉP TỪ MÓN LẺ, HẠN CHẾ LẶP, KHÓA/ĐỔI MÓN, PDF)
     Tận dụng cấu trúc in/xuất PDF của Cẩm nang 7 ngày hiện tại.
  ============================================================ */
  const DAYS_VN = ["Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7", "Chủ Nhật"];
  const RICE_PRICE_PER_PERSON_MEAL = 3000;
  const RICE_GRAMS_PER_PERSON_MEAL = 75;

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function collectDayDishIds(dayObj, targetSet) {
    if (!dayObj) return;
    if (dayObj.breakfast && dayObj.breakfast.dishId) targetSet.add(dayObj.breakfast.dishId);
    ["lunch", "dinner"].forEach((slot) => {
      if (!dayObj[slot]) return;
      ["mainId", "soupId", "sideId"].forEach((f) => {
        if (dayObj[slot][f]) targetSet.add(dayObj[slot][f]);
      });
    });
  }

  function pickNonRepeatingDish(roleType, usedCountMap, avoidIds, fridgeStockMap) {
    const pool = window.Bep2Catalog.getDishesByRole(roleType);
    if (!pool.length) return null;
    // Điểm thấp hơn = ưu tiên hơn:
    // - Tránh tuyệt đối món trong cửa sổ 3 ngày (avoidIds: +40)
    // - Ưu tiên mạnh nguyên liệu sắp hết hạn (-2.4) và đồ dư trong tủ (-1.6)
    const scored = pool.map((d) => {
      const used = usedCountMap[d.id] || 0;
      const inAvoid = avoidIds.has(d.id) ? 40 : 0;
      let fridgeBonus = 0;
      if (fridgeStockMap && d.ingredients && d.ingredients.length) {
        let hits = 0;
        let soonHits = 0;
        let surplusHits = 0;
        d.ingredients.forEach((ing) => {
          const st = fridgeStockMap[ing.id];
          if (st && st.qty > 0) {
            hits++;
            if (st.hasSoon) soonHits++;
            if (st.hasSurplus) surplusHits++;
          }
        });
        fridgeBonus = (hits / d.ingredients.length) * 0.8 + soonHits * 2.4 + surplusHits * 1.6;
      }
      const score = used * 3 + inAvoid - fridgeBonus + Math.random() * 0.2;
      return { dish: d, score };
    });
    scored.sort((a, b) => a.score - b.score);
    const chosen = scored[0].dish;
    usedCountMap[chosen.id] = (usedCountMap[chosen.id] || 0) + 1;
    return chosen.id;
  }

  function createEmptyPlan(people = 2) {
    return {
      name: "Thực đơn tuần nhà mình",
      people: Math.max(1, Math.min(10, Number(people) || 2)),
      days: DAYS_VN.map((label, idx) => ({
        dayIdx: idx,
        label,
        breakfast: { dishId: null, locked: false },
        lunch: { mainId: null, soupId: null, sideId: null, locked: { main: false, soup: false, side: false } },
        dinner: { mainId: null, soupId: null, sideId: null, locked: { main: false, soup: false, side: false } }
      })),
      savedPlans: []
    };
  }

  function fillPlanUnlocked(plan) {
    const { map: stockMap } = window.Bep2Store.getAvailableStockMap();
    const recentCooked = window.Bep2Store.getRecentCookedDishIds ? window.Bep2Store.getRecentCookedDishIds(3) : new Set();
    const used = {};
    // Đếm các món đã khóa trước để chống lặp
    plan.days.forEach((d) => {
      if (d.breakfast.locked && d.breakfast.dishId) used[d.breakfast.dishId] = (used[d.breakfast.dishId] || 0) + 1;
      ["lunch", "dinner"].forEach((slot) => {
        ["main", "soup", "side"].forEach((k) => {
          const id = d[slot][`${k}Id`];
          if (d[slot].locked && d[slot].locked[k] && id) used[id] = (used[id] || 0) + 1;
        });
      });
    });

    plan.days.forEach((d, idx) => {
      const avoidDay = new Set();
      // Không lặp món trong 3 ngày (so với 2 ngày trước đó + món đã nấu trong 3 ngày gần nhất cho đầu tuần)
      if (idx > 0) collectDayDishIds(plan.days[idx - 1], avoidDay);
      if (idx > 1) collectDayDishIds(plan.days[idx - 2], avoidDay);
      if (idx <= 2) recentCooked.forEach((id) => avoidDay.add(id));

      if (!d.breakfast.locked || !d.breakfast.dishId) {
        d.breakfast.dishId = pickNonRepeatingDish("breakfast", used, avoidDay, stockMap);
      }
      if (d.breakfast.dishId) avoidDay.add(d.breakfast.dishId);

      ["lunch", "dinner"].forEach((slot) => {
        if (!d[slot].locked) d[slot].locked = { main: false, soup: false, side: false };
        ["main", "soup", "side"].forEach((part) => {
          const field = `${part}Id`;
          if (!d[slot].locked[part] || !d[slot][field]) {
            const chosen = pickNonRepeatingDish(part, used, avoidDay, stockMap);
            d[slot][field] = chosen;
            if (chosen) avoidDay.add(chosen);
          } else if (d[slot][field]) {
            avoidDay.add(d[slot][field]);
          }
        });
      });
    });
    return plan;
  }

  function ensureWeeklyPlan() {
    let plan = window.Bep2Store.getWeeklyPlan();
    if (!plan || !Array.isArray(plan.days) || plan.days.length !== 7) {
      plan = fillPlanUnlocked(createEmptyPlan(2));
      window.Bep2Store.saveWeeklyPlan(plan);
    }
    if (!Array.isArray(plan.savedPlans)) plan.savedPlans = [];
    return plan;
  }

  function getSlotDishes(dayObj, slotName) {
    const cat = window.Bep2Catalog;
    if (slotName === "breakfast") {
      const d = cat.getDishById(dayObj.breakfast.dishId);
      return d ? [d] : [];
    }
    const slot = dayObj[slotName];
    return [slot.mainId, slot.soupId, slot.sideId].map((id) => cat.getDishById(id)).filter(Boolean);
  }

  function getSlotIngredients(dayObj, slotName) {
    const dishes = getSlotDishes(dayObj, slotName);
    const list = [];
    dishes.forEach((d) => {
      (d.ingredients || []).forEach((ing) => list.push(ing));
    });
    // Trưa & Tối cơm nhà có thêm gạo ăn kèm (75g/người)
    if (slotName === "lunch" || slotName === "dinner") {
      list.push({ id: "gao", qty: RICE_GRAMS_PER_PERSON_MEAL, unit: "g" });
    }
    return list;
  }

  function calcDayStats(dayObj, people) {
    const allDishes = [
      ...getSlotDishes(dayObj, "breakfast"),
      ...getSlotDishes(dayObj, "lunch"),
      ...getSlotDishes(dayObj, "dinner")
    ];
    const perPersonCost = allDishes.reduce((s, d) => s + (d.pricePerPerson || 0), 0) + RICE_PRICE_PER_PERSON_MEAL * 2;
    const perPersonKcal = allDishes.reduce((s, d) => s + (d.kcal || 0), 0) + 400; // +2 chén cơm trưa/tối
    const perPersonP = Math.round(allDishes.reduce((s, d) => s + (d.protein || 0), 0) + 8);
    const perPersonFiber = Math.round((allDishes.reduce((s, d) => s + (d.fiber || 0), 0) + 1.2) * 10) / 10;
    return {
      dayCost: perPersonCost * people,
      perPersonCost,
      perPersonKcal,
      perPersonP,
      perPersonFiber
    };
  }

  function aggregatePlanIngredients(plan) {
    const cat = window.Bep2Catalog;
    const merged = {};
    const warnings = [];
    const people = Number(plan.people) || 4;

    plan.days.forEach((d) => {
      ["breakfast", "lunch", "dinner"].forEach((slot) => {
        const ings = getSlotIngredients(d, slot);
        ings.forEach((req) => {
          const entry = cat.INGREDIENT_BY_ID[req.id];
          const conv = cat.convertToCanonical(req.id, req.qty * people, req.unit);
          if (!conv.ok) {
            warnings.push(`${entry ? entry.name : req.id}: ${conv.reason}`);
            return;
          }
          if (!merged[req.id]) {
            merged[req.id] = {
              id: req.id,
              name: entry ? entry.name : req.id,
              category: entry ? entry.category : "khac",
              qty: 0,
              unit: conv.canonicalUnit,
              estPrice: 0
            };
          }
          merged[req.id].qty = Math.round((merged[req.id].qty + conv.qty) * 100) / 100;
        });
      });
    });

    Object.values(merged).forEach((item) => {
      const entry = cat.INGREDIENT_BY_ID[item.id];
      const unitPrice = entry ? entry.pricePerUnit : 0;
      const factor = entry && entry.canonicalUnit === "g" ? 0.001 : entry && entry.canonicalUnit === "ml" ? 0.001 : 1;
      item.estPrice = Math.round((item.qty * factor * unitPrice) / 1000) * 1000;
    });

    return { items: Object.values(merged), warnings };
  }

  function swapSingleDish(dayIdx, slotName, part) {
    const plan = ensureWeeklyPlan();
    const day = plan.days[dayIdx];
    if (!day) return;

    const used = {};
    plan.days.forEach((d) => {
      if (d.breakfast.dishId) used[d.breakfast.dishId] = (used[d.breakfast.dishId] || 0) + 1;
      ["lunch", "dinner"].forEach((sl) => {
        ["mainId", "soupId", "sideId"].forEach((f) => {
          if (d[sl][f]) used[d[sl][f]] = (used[d[sl][f]] || 0) + 1;
        });
      });
    });

    const avoid = new Set();
    for (let offset = -2; offset <= 2; offset++) {
      const nb = plan.days[dayIdx + offset];
      if (nb && offset !== 0) collectDayDishIds(nb, avoid);
    }
    if (dayIdx <= 2 && window.Bep2Store.getRecentCookedDishIds) {
      window.Bep2Store.getRecentCookedDishIds(3).forEach((id) => avoid.add(id));
    }
    if (slotName === "breakfast") {
      if (day.breakfast.locked) {
        if (window.BepV1) window.BepV1.showToast("Món sáng đang khóa — hãy mở khóa trước khi đổi.");
        return;
      }
      if (day.breakfast.dishId) avoid.add(day.breakfast.dishId);
      const { map: stockMap } = window.Bep2Store.getAvailableStockMap();
      day.breakfast.dishId = pickNonRepeatingDish("breakfast", used, avoid, stockMap);
    } else {
      if (day[slotName].locked && day[slotName].locked[part]) {
        if (window.BepV1) window.BepV1.showToast("Món này đang khóa — hãy mở khóa trước khi đổi.");
        return;
      }
      const field = `${part}Id`;
      if (day[slotName][field]) avoid.add(day[slotName][field]);
      const otherSlot = slotName === "lunch" ? "dinner" : "lunch";
      if (day[otherSlot][field]) avoid.add(day[otherSlot][field]);
      const { map: stockMap } = window.Bep2Store.getAvailableStockMap();
      day[slotName][field] = pickNonRepeatingDish(part, used, avoid, stockMap);
    }

    window.Bep2Store.saveWeeklyPlan(plan);
    if (window.BepV1) window.BepV1.showToast("Đã đổi món mới (ưu tiên không trùng lặp)!");
  }

  function toggleLockDish(dayIdx, slotName, part) {
    const plan = ensureWeeklyPlan();
    const day = plan.days[dayIdx];
    if (!day) return;
    if (slotName === "breakfast") {
      day.breakfast.locked = !day.breakfast.locked;
    } else {
      if (!day[slotName].locked) day[slotName].locked = { main: false, soup: false, side: false };
      day[slotName].locked[part] = !day[slotName].locked[part];
    }
    window.Bep2Store.saveWeeklyPlan(plan);
  }

  function assignDishQuick(dishId) {
    const dish = window.Bep2Catalog.getDishById(dishId);
    if (!dish) return;
    const plan = ensureWeeklyPlan();
    // Chọn ngày đầu tiên chưa khóa cho role tương ứng (mặc định Thứ 2)
    let placedDay = null;
    for (const d of plan.days) {
      if (dish.roleType === "breakfast" && !d.breakfast.locked) {
        d.breakfast.dishId = dish.id;
        d.breakfast.locked = true;
        placedDay = `${d.label} (Sáng)`;
        break;
      }
      if (["main", "soup", "side"].includes(dish.roleType)) {
        for (const slot of ["lunch", "dinner"]) {
          if (!d[slot].locked || !d[slot].locked[dish.roleType]) {
            d[slot][`${dish.roleType}Id`] = dish.id;
            if (!d[slot].locked) d[slot].locked = { main: false, soup: false, side: false };
            d[slot].locked[dish.roleType] = true;
            placedDay = `${d.label} (${slot === "lunch" ? "Trưa" : "Tối"})`;
            break;
          }
        }
        if (placedDay) break;
      }
    }
    if (!placedDay) {
      // Nếu tất cả đều khóa, đặt vào Thứ 2
      if (dish.roleType === "breakfast") plan.days[0].breakfast.dishId = dish.id;
      else plan.days[0].lunch[`${dish.roleType}Id`] = dish.id;
      placedDay = "Thứ 2";
    }
    window.Bep2Store.saveWeeklyPlan(plan);
    if (window.BepV1) {
      window.BepV1.showToast(`📅 Đã đưa "${dish.name}" vào ${placedDay} và khóa giữ món!`);
      window.BepV1.setActiveView("planner");
    }
  }

  /* ============================================================
     IN / XUẤT PDF THỰC ĐƠN 7 NGÀY (TẬN DỤNG CẨM NANG 7 NGÀY HIỆN TẠI)
  ============================================================ */
  function buildWeeklyPlanPrintableHtml(plan) {
    const fmt = (n) => (window.BepV1 ? window.BepV1.formatVND(n) : `${n}đ`);
    const cat = window.Bep2Catalog;
    const agg = aggregatePlanIngredients(plan);
    const totalWeekCost = plan.days.reduce((s, d) => s + calcDayStats(d, plan.people).dayCost, 0);

    const dayHtml = plan.days.map((d) => {
      const st = calcDayStats(d, plan.people);
      const bf = getSlotDishes(d, "breakfast").map((x) => x.name).join(", ");
      const lu = getSlotDishes(d, "lunch").map((x) => x.name).join(" · ");
      const di = getSlotDishes(d, "dinner").map((x) => x.name).join(" · ");
      return `
        <section class="day">
          <div class="day-head">
            <h3>${esc(d.label)}</h3>
            <span class="badge">~${fmt(st.dayCost)} (${plan.people} người) · ${st.perPersonKcal} kcal/người · ${st.perPersonP}g đạm</span>
          </div>
          <div class="meal-row"><strong>🌅 Sáng:</strong> ${esc(bf)}</div>
          <div class="meal-row"><strong>☀️ Trưa:</strong> ${esc(lu)} + Cơm nhà</div>
          <div class="meal-row"><strong>🌙 Tối:</strong> ${esc(di)} + Cơm nhà</div>
        </section>
      `;
    }).join("");

    const groups = { "thit-ca": [], "rau-cu": [], "gia-vi": [], "do-kho": [], "khac": [] };
    agg.items.forEach((it) => { (groups[it.category] || groups.khac).push(it); });
    const ingRows = Object.entries(groups)
      .filter(([, arr]) => arr.length)
      .map(([k, arr]) => `<tr><td><strong>${esc(cat.CATEGORY_LABELS[k] || "Khác")}</strong></td><td>${arr.map((it) => `${esc(it.name)} (${esc(cat.formatCanonicalQty(it.qty, it.unit))})`).join(" · ")}</td></tr>`)
      .join("");

    return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8" />
<title>${esc(plan.name || "Thực đơn 7 ngày")} — Bếp Nhà Mình 2.0</title>
<style>
  @page { size: A4; margin: 13mm; }
  body { font-family: "Segoe UI", Arial, sans-serif; color: #162642; background: #fffdf8; margin: 0; padding: 20px; line-height: 1.48; }
  .wrap { max-width: 820px; margin: 0 auto; }
  header { border-bottom: 2px solid #e3aa36; padding-bottom: 10px; margin-bottom: 14px; }
  h1 { margin: 0 0 4px; font-size: 21px; color: #162642; }
  .sub { font-size: 12.5px; color: #43526b; }
  .day { border: 1px solid #dfd3b5; border-radius: 10px; padding: 10px 13px; margin-bottom: 9px; page-break-inside: avoid; background: #fff; }
  .day-head { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; flex-wrap: wrap; margin-bottom: 5px; }
  .day-head h3 { margin: 0; font-size: 14.5px; }
  .badge { font-size: 11.5px; font-weight: 700; color: #8c5a10; background: #fae7ae; padding: 2px 8px; border-radius: 999px; }
  .meal-row { font-size: 12.5px; margin: 2.5px 0; }
  table { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 12px; }
  th, td { border: 1px solid #dfd3b5; padding: 6px 8px; text-align: left; vertical-align: top; }
  th { background: #faf5e8; }
  .print-bar { margin-bottom: 12px; text-align: right; }
  .print-bar button { background: #162642; color: #fff; border: none; padding: 8px 14px; border-radius: 8px; cursor: pointer; font-weight: 600; }
  @media print { body { padding: 0; background: #fff; } .print-bar { display: none; } }
</style>
</head>
<body>
<div class="wrap">
  <div class="print-bar"><button onclick="window.print()">🖨️ In / Lưu thành PDF</button></div>
  <header>
    <h1>Bếp Nhà Mình 2.0 — ${esc(plan.name || "Thực đơn 7 ngày")}</h1>
    <div class="sub">Khẩu phần: <strong>${plan.people} người</strong> · Chi phí dự kiến cả tuần (21 bữa): <strong>~${fmt(totalWeekCost)}</strong> · Ghép từ món lẻ hạn chế trùng lặp.</div>
  </header>
  ${dayHtml}
  <section class="day">
    <h3 style="margin:0 0 6px;">🛒 Tổng hợp nguyên liệu 7 ngày (${plan.people} người)</h3>
    <table><thead><tr><th style="width:120px;">Nhóm</th><th>Nguyên liệu &amp; định lượng</th></tr></thead><tbody>${ingRows}</tbody></table>
  </section>
</div>
</body>
</html>`;
  }

  function printWeeklyPlanPdf() {
    const plan = ensureWeeklyPlan();
    const docHtml = buildWeeklyPlanPrintableHtml(plan);
    const win = window.open("", "_blank");
    if (!win) {
      downloadWeeklyPlanHtml();
      return;
    }
    win.document.open();
    win.document.write(docHtml);
    win.document.close();
    win.focus();
    setTimeout(() => { try { win.print(); } catch (e) {} }, 300);
  }

  function downloadWeeklyPlanHtml() {
    const plan = ensureWeeklyPlan();
    const docHtml = buildWeeklyPlanPrintableHtml(plan);
    const blob = new Blob([docHtml], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Thuc-Don-7-Ngay-Bep-Nha-Minh.html`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    if (window.BepV1) window.BepV1.showToast("Đã tải file Thực đơn 7 ngày — mở lên và chọn In → Lưu PDF!");
  }

  function renderPlannerView() {
    const root = document.getElementById("plannerView");
    if (!root || !window.Bep2Store || !window.Bep2Catalog) return;
    const plan = ensureWeeklyPlan();
    const fmt = (n) => (window.BepV1 ? window.BepV1.formatVND(n) : `${n}đ`);
    const cat = window.Bep2Catalog;

    const peopleSel = document.getElementById("plannerPeopleSelect");
    if (peopleSel) peopleSel.value = String(plan.people);
    const nameInp = document.getElementById("plannerNameInput");
    if (nameInp && document.activeElement !== nameInp) nameInp.value = plan.name || "";

    const totalWeekCost = plan.days.reduce((s, d) => s + calcDayStats(d, plan.people).dayCost, 0);
    const avgKcal = Math.round(plan.days.reduce((s, d) => s + calcDayStats(d, plan.people).perPersonKcal, 0) / 7);
    const agg = aggregatePlanIngredients(plan);

    const summaryEl = document.getElementById("plannerSummaryPills");
    if (summaryEl) {
      summaryEl.innerHTML = `
        <span class="pill">👥 ${plan.people} người</span>
        <span class="pill gold">💰 ~${fmt(totalWeekCost)} / tuần</span>
        <span class="pill cypress">🔥 ~${avgKcal} kcal / người / ngày</span>
        <span class="pill">🧺 ${agg.items.length} nguyên liệu</span>
      `;
    }

    const daysWrap = document.getElementById("plannerDaysGrid");
    if (daysWrap) {
      const renderDishLine = (dayIdx, slotName, part, dishId, isLocked, labelPrefix) => {
        const dish = cat.getDishById(dishId);
        const title = dish ? dish.name : "(Chưa chọn)";
        return `
          <div class="bep2-dish-line">
            <span class="bep2-dish-line-name" data-pact="recipe" data-did="${esc(dishId || "")}">
              <small style="color:var(--ink-muted);">${labelPrefix}</small> ${esc(title)}
            </span>
            <button type="button" class="bep2-icon-btn ${isLocked ? "locked" : ""}" data-pact="lock" data-day="${dayIdx}" data-slot="${slotName}" data-part="${part}" title="${isLocked ? "Mở khóa món" : "Khóa món muốn giữ"}">${isLocked ? "🔒" : "🔓"}</button>
            <button type="button" class="bep2-icon-btn" data-pact="swap" data-day="${dayIdx}" data-slot="${slotName}" data-part="${part}" title="Đổi món khác">↻</button>
          </div>
        `;
      };

      daysWrap.innerHTML = plan.days.map((d, dayIdx) => {
        const st = calcDayStats(d, plan.people);
        const today = window.Bep2Store.todayIso();
        const cookBtn = (slotName, slotLabel) => {
          const dk = `${today}:plan:d${dayIdx}:${slotName}`;
          const done = window.Bep2Store.hasCooked(dk);
          return `<button type="button" class="bep2-mini-btn ${done ? "cypress" : "gold"}" style="padding:0.16rem 0.5rem;font-size:0.71rem;" data-pact="cook" data-day="${dayIdx}" data-slot="${slotName}">${done ? "✓ Đã nấu" : "🍳 Đã nấu"}</button>`;
        };
        return `
          <div class="bep2-day-card">
            <div class="bep2-day-head">
              <h3>${esc(d.label)}</h3>
              <span class="pill gold" style="font-size:0.74rem;padding:0.2rem 0.55rem;">~${fmt(st.dayCost)}</span>
            </div>

            <div class="bep2-meal-slot">
              <div class="bep2-slot-label"><span>🌅 Bữa sáng</span>${cookBtn("breakfast", "Sáng")}</div>
              ${renderDishLine(dayIdx, "breakfast", "breakfast", d.breakfast.dishId, !!d.breakfast.locked, "")}
            </div>

            <div class="bep2-meal-slot">
              <div class="bep2-slot-label"><span>☀️ Bữa trưa</span>${cookBtn("lunch", "Trưa")}</div>
              ${renderDishLine(dayIdx, "lunch", "main", d.lunch.mainId, !!(d.lunch.locked && d.lunch.locked.main), "Mặn:")}
              ${renderDishLine(dayIdx, "lunch", "soup", d.lunch.soupId, !!(d.lunch.locked && d.lunch.locked.soup), "Canh:")}
              ${renderDishLine(dayIdx, "lunch", "side", d.lunch.sideId, !!(d.lunch.locked && d.lunch.locked.side), "Kèm:")}
            </div>

            <div class="bep2-meal-slot">
              <div class="bep2-slot-label"><span>🌙 Bữa tối</span>${cookBtn("dinner", "Tối")}</div>
              ${renderDishLine(dayIdx, "dinner", "main", d.dinner.mainId, !!(d.dinner.locked && d.dinner.locked.main), "Mặn:")}
              ${renderDishLine(dayIdx, "dinner", "soup", d.dinner.soupId, !!(d.dinner.locked && d.dinner.locked.soup), "Canh:")}
              ${renderDishLine(dayIdx, "dinner", "side", d.dinner.sideId, !!(d.dinner.locked && d.dinner.locked.side), "Kèm:")}
            </div>

            <div style="font-size:0.76rem;color:var(--ink-secondary);display:flex;justify-content:space-between;">
              <span>~${st.perPersonKcal} kcal · ${st.perPersonP}g đạm · ${st.perPersonFiber}g xơ / người</span>
              <span>${fmt(st.perPersonCost)}/người</span>
            </div>
          </div>
        `;
      }).join("");

      daysWrap.querySelectorAll("[data-pact]").forEach((el) => {
        el.addEventListener("click", () => {
          const act = el.dataset.pact;
          if (act === "recipe") {
            const dish = cat.getDishById(el.dataset.did);
            if (dish && window.Bep2Fridge) window.Bep2Fridge.openDishRecipe(dish);
          } else if (act === "lock") {
            toggleLockDish(Number(el.dataset.day), el.dataset.slot, el.dataset.part);
          } else if (act === "swap") {
            swapSingleDish(Number(el.dataset.day), el.dataset.slot, el.dataset.part);
          } else if (act === "cook") {
            const dayIdx = Number(el.dataset.day);
            const slot = el.dataset.slot;
            const dObj = plan.days[dayIdx];
            const slotLabel = slot === "breakfast" ? "Sáng" : slot === "lunch" ? "Trưa" : "Tối";
            if (window.Bep2Cook) {
              window.Bep2Cook.openCookModal({
                dedupeKey: `${window.Bep2Store.todayIso()}:plan:d${dayIdx}:${slot}`,
                label: `${dObj.label} — Bữa ${slotLabel}`,
                servings: plan.people,
                dishIds: getSlotDishes(dObj, slot).map((d) => d.id),
                ingredients: getSlotIngredients(dObj, slot)
              });
            }
          }
        });
      });
    }

    // Tổng hợp nguyên liệu tuần
    const aggWrap = document.getElementById("plannerAggIngredients");
    if (aggWrap) {
      aggWrap.innerHTML = agg.items.map((it) => `
        <span class="bep2-badge neutral" style="padding:0.28rem 0.65rem;font-size:0.78rem;">
          ${esc(it.name)}: <strong>${esc(cat.formatCanonicalQty(it.qty, it.unit))}</strong>
        </span>
      `).join("");
    }

    // Danh sách thực đơn đã lưu
    const savedWrap = document.getElementById("plannerSavedList");
    if (savedWrap) {
      if (!plan.savedPlans.length) {
        savedWrap.innerHTML = `<span style="font-size:0.82rem;color:var(--ink-secondary);">Chưa lưu bản thực đơn nào. Bấm "💾 Lưu bản này" để lưu dùng lại sau.</span>`;
      } else {
        savedWrap.innerHTML = plan.savedPlans.map((sp) => `
          <div style="display:inline-flex;align-items:center;gap:0.35rem;background:rgba(255,253,247,0.9);border:1px solid rgba(45,83,138,0.2);border-radius:999px;padding:0.25rem 0.55rem;font-size:0.8rem;">
            <button type="button" class="bep2-mini-btn" style="border:none;background:none;padding:0;" data-sp-act="load" data-sp-id="${esc(sp.id)}">📂 ${esc(sp.name)} (${sp.people}n)</button>
            <button type="button" class="bep2-mini-btn danger" style="border:none;background:none;padding:0 0.2rem;" data-sp-act="del" data-sp-id="${esc(sp.id)}">✕</button>
          </div>
        `).join("");
        savedWrap.querySelectorAll("button[data-sp-act]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const p = ensureWeeklyPlan();
            const spId = btn.dataset.spId;
            if (btn.dataset.spAct === "del") {
              p.savedPlans = p.savedPlans.filter((x) => x.id !== spId);
              window.Bep2Store.saveWeeklyPlan(p);
            } else if (btn.dataset.spAct === "load") {
              const found = p.savedPlans.find((x) => x.id === spId);
              if (!found) return;
              p.name = found.name;
              p.people = found.people;
              p.days = JSON.parse(JSON.stringify(found.days));
              window.Bep2Store.saveWeeklyPlan(p);
              if (window.BepV1) window.BepV1.showToast(`Đã mở lại "${found.name}"!`);
            }
          });
        });
      }
    }
  }

  function initPlannerModule() {
    const peopleSel = document.getElementById("plannerPeopleSelect");
    if (peopleSel) {
      peopleSel.addEventListener("change", () => {
        const plan = ensureWeeklyPlan();
        plan.people = Math.max(1, Math.min(10, Number(peopleSel.value) || 4));
        window.Bep2Store.saveWeeklyPlan(plan);
        if (window.BepV1) window.BepV1.setServings(plan.people);
      });
    }

    const nameInp = document.getElementById("plannerNameInput");
    if (nameInp) {
      nameInp.addEventListener("change", () => {
        const plan = ensureWeeklyPlan();
        plan.name = nameInp.value.trim() || "Thực đơn tuần nhà mình";
        window.Bep2Store.saveWeeklyPlan(plan);
      });
    }

    const regenBtn = document.getElementById("btnPlannerRegen");
    if (regenBtn) {
      regenBtn.addEventListener("click", () => {
        const plan = ensureWeeklyPlan();
        fillPlanUnlocked(plan);
        window.Bep2Store.saveWeeklyPlan(plan);
        if (window.BepV1) window.BepV1.showToast("🎲 Đã tạo mới các món chưa khóa (hạn chế trùng lặp)!");
      });
    }

    const saveBtn = document.getElementById("btnPlannerSaveCopy");
    if (saveBtn) {
      saveBtn.addEventListener("click", () => {
        const plan = ensureWeeklyPlan();
        const title = (document.getElementById("plannerNameInput")?.value || "").trim() || `Thực đơn ${window.Bep2Store.todayIso()}`;
        plan.name = title;
        const copy = {
          id: window.Bep2Store.uid("plan"),
          name: title,
          people: plan.people,
          days: JSON.parse(JSON.stringify(plan.days)),
          savedAt: new Date().toISOString()
        };
        plan.savedPlans = [copy, ...(plan.savedPlans || []).filter((x) => x.name !== title)].slice(0, 8);
        window.Bep2Store.saveWeeklyPlan(plan);
        if (window.BepV1) window.BepV1.showToast(`💾 Đã lưu "${title}"!`);
      });
    }

    const toShopBtn = document.getElementById("btnPlannerToShopping");
    if (toShopBtn) {
      toShopBtn.addEventListener("click", () => {
        if (window.Bep2Shopping && typeof window.Bep2Shopping.syncFromWeeklyPlan === "function") {
          window.Bep2Shopping.syncFromWeeklyPlan();
        }
        if (window.BepV1) window.BepV1.setActiveView("shopping");
      });
    }

    const pdfBtn = document.getElementById("btnPlannerPrintPdf");
    if (pdfBtn) pdfBtn.addEventListener("click", printWeeklyPlanPdf);

    const dlBtn = document.getElementById("btnPlannerDownloadHtml");
    if (dlBtn) dlBtn.addEventListener("click", downloadWeeklyPlanHtml);

    const openClassicBtn = document.getElementById("btnOpenClassicHandbook");
    if (openClassicBtn) {
      openClassicBtn.addEventListener("click", () => {
        const plan = ensureWeeklyPlan();
        if (window.BepV1) window.BepV1.openHandbookModal(plan.name, "Cả gia đình & tập gym");
      });
    }

    const backBtn = document.getElementById("btnBackFromPlanner");
    if (backBtn) backBtn.addEventListener("click", () => window.BepV1 && window.BepV1.setActiveView("home", "top"));

    window.Bep2Bus.on("plan:changed", renderPlannerView);
    window.Bep2Bus.on("cooked:confirmed", renderPlannerView);
    window.Bep2Bus.on("view:changed", (v) => { if (v === "planner") renderPlannerView(); });

    renderPlannerView();
  }

  window.Bep2Planner = {
    ensureWeeklyPlan,
    aggregatePlanIngredients,
    assignDishQuick,
    swapSingleDish,
    toggleLockDish,
    buildWeeklyPlanPrintableHtml,
    printWeeklyPlanPdf,
    render: renderPlannerView
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPlannerModule);
  } else {
    initPlannerModule();
  }
})();
