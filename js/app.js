    (function () {
      "use strict";

      function formatVND(amount) {
        return Math.round(amount).toLocaleString("vi-VN") + "đ";
      }

      /* Safe localStorage helpers (tự động lưu & khôi phục toàn bộ lịch sử người dùng) */
      function loadStore(key, fallback) {
        try {
          const raw = localStorage.getItem(key);
          return raw ? JSON.parse(raw) : fallback;
        } catch (e) {
          return fallback;
        }
      }
      function saveStore(key, value) {
        try {
          localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {}
      }

      const userPrefs = loadStore("bepAmPrefs", {
        activeView: "home",
        servings: "4",
        activeFilter: "all",
        currentMealPos: 0,
        selectedDateKey: null
      });
      let recipeProgress = loadStore("bepAmRecipeProgress", {});

      /* ============================================================
         2. SMOOTH GLASS CURSOR GLOW & SCROLL REVEAL
      ============================================================ */
      document.querySelectorAll(".glass-surface").forEach((el) => {
        el.addEventListener("pointermove", (e) => {
          const rect = el.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / rect.width) * 100;
          const y = ((e.clientY - rect.top) / rect.height) * 100;
          el.style.setProperty("--mx", x.toFixed(1) + "%");
          el.style.setProperty("--my", y.toFixed(1) + "%");
        });
      });

      const header = document.getElementById("siteHeader");
      window.addEventListener("scroll", () => {
        header.classList.toggle("scrolled", window.scrollY > 18);
      }, { passive: true });

      const revealEls = document.querySelectorAll(".reveal");
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              io.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12 });
        revealEls.forEach((el) => io.observe(el));
      } else {
        revealEls.forEach((el) => el.classList.add("visible"));
      }

      /* Mobile Navigation */
      const menuToggle = document.getElementById("menuToggle");
      const navLinks = document.getElementById("navLinks");
      menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("mobile-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
      });
      navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          navLinks.classList.remove("mobile-open");
          menuToggle.setAttribute("aria-expanded", "false");
        });
      });

      /* Toast helper */
      const toastEl = document.getElementById("toast");
      let toastTimer = null;
      function showToast(msg) {
        toastEl.textContent = msg;
        toastEl.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3000);
      }

      function triggerGlassFlash(el) {
        el.classList.remove("glass-flash");
        void el.offsetWidth;
        el.classList.add("glass-flash");
        setTimeout(() => el.classList.remove("glass-flash"), 900);
      }

      /* ============================================================
         3. HERO QUICK DISH SWAPPER & RECIPE MODAL CONTROLLER
      ============================================================ */
      const heroCard = document.getElementById("heroShowcaseCard");
      const heroPriceBadge = document.getElementById("heroPriceBadge");
      const heroArtWrap = document.getElementById("heroArtWrap");

      const recipeBackdrop = document.getElementById("recipeModalBackdrop");
      const recipeCloseBtn = document.getElementById("recipeCloseBtn");

      function formatBoldKimChi(text) {
        return String(text || "").replace(
          /Mua kim chi liên hệ Đông 0378097413/gi,
          '<strong style="color: #9e3218; font-weight: 800;">Mua kim chi liên hệ Đông 0378097413</strong>'
        );
      }

      const kimchiOnlyArtEl = document.getElementById("kimchiOnlyArt");
      if (kimchiOnlyArtEl) kimchiOnlyArtEl.innerHTML = DISH_ART["kim-chi"];

      function openRecipeModal(meal, dish) {
        const people = Number(servingsSelect.value) || 4;
        const dishTotal = dish.pricePerPerson * people;

        document.getElementById("recipeModalArt").innerHTML = DISH_ART[dish.art] || DISH_ART["ga-kho"];
        document.getElementById("recipeModalRole").textContent = `${dish.role} · ${meal.region || "Cơm nhà Việt"}`;
        document.getElementById("recipeModalTitle").textContent = dish.name;
        document.getElementById("recipeModalDesc").innerHTML = formatBoldKimChi(dish.desc);

        const baseCarb = dish.carb != null ? dish.carb : null;
        const baseFat = dish.fat != null ? dish.fat : null;
        const baseFiber = dish.fiber != null ? dish.fiber : null;
        const renderRecipeMeta = (mult) => {
          const k = Math.round((dish.kcal || 0) * mult);
          const p = Math.round((dish.protein || 0) * mult * 10) / 10;
          const c = baseCarb != null ? Math.round(baseCarb * mult * 10) / 10 : null;
          const f = baseFat != null ? Math.round(baseFat * mult * 10) / 10 : null;
          const fb = baseFiber != null ? Math.round(baseFiber * mult * 10) / 10 : null;
          const salt = Math.round((dish.saltG || 0.6) * mult * 10) / 10;
          const cost = Math.round((dish.pricePerPerson || 0) * mult);
          document.getElementById("recipeModalMeta").innerHTML = `
            <span class="pill gold">~${formatVND(cost)} (${mult} phần)</span>
            <span class="pill cypress">${k} kcal · Đạm ${p}g</span>
            ${c != null ? `<span class="pill cobalt">Tinh bột ${c}g</span>` : ""}
            ${f != null ? `<span class="pill">Chất béo ${f}g</span>` : ""}
            ${fb != null ? `<span class="pill cypress">Chất xơ ${fb}g</span>` : ""}
            <span class="pill">🧂 ${salt}g muối</span>
            <span class="pill">⏱ ${dish.prepTime || "15 phút"} · ${dish.difficulty || "Dễ"}</span>
            <div style="width:100%;display:flex;align-items:center;gap:0.35rem;flex-wrap:wrap;margin-top:0.25rem;">
              <small style="color:var(--ink-secondary);font-weight:600;">Khẩu phần:</small>
              ${[0.5, 1, 1.5, 2, people].filter((v, i, a) => a.indexOf(v) === i).map((m) =>
                `<button type="button" class="bep2-mini-btn ${m === mult ? "gold" : ""}" data-rmult="${m}">${m}x</button>`
              ).join("")}
            </div>
          `;
          document.querySelectorAll("#recipeModalMeta [data-rmult]").forEach((b) => {
            b.addEventListener("click", () => renderRecipeMeta(Number(b.dataset.rmult)));
          });
        };
        renderRecipeMeta(1);

        const recipeKey = `${meal.id}::${dish.name}`;
        const savedChecks = recipeProgress[recipeKey] || { ing: [], step: [] };

        const seasoningList = document.getElementById("recipeSeasoningList");
        seasoningList.innerHTML = (dish.seasoning || [])
          .map((item, idx) => {
            const isChecked = savedChecks.ing.includes(idx);
            return `
              <li class="recipe-check-item ${isChecked ? "checked" : ""}" data-ing-idx="${idx}">
                <input type="checkbox" ${isChecked ? "checked" : ""} />
                <span>${formatBoldKimChi(item)}</span>
              </li>
            `;
          })
          .join("");

        seasoningList.querySelectorAll(".recipe-check-item").forEach((li) => {
          li.addEventListener("click", (e) => {
            const cb = li.querySelector("input");
            if (e.target !== cb) cb.checked = !cb.checked;
            li.classList.toggle("checked", cb.checked);
            const idx = Number(li.dataset.ingIdx);
            const cur = recipeProgress[recipeKey] || { ing: [], step: [] };
            cur.ing = cb.checked ? Array.from(new Set([...cur.ing, idx])) : cur.ing.filter((x) => x !== idx);
            recipeProgress[recipeKey] = cur;
            saveStore("bepAmRecipeProgress", recipeProgress);
          });
        });

        const stepsEl = document.getElementById("recipeStepsFull");
        stepsEl.innerHTML = (dish.detailedSteps || dish.steps || [])
          .map((step, i) => {
            const isDone = savedChecks.step.includes(i);
            const formattedStep = formatBoldKimChi(
              String(step).replace(/^([^:]{2,48}:)/, '<strong style="color: var(--vg-prussian);">$1</strong>')
            );
            return `
              <li class="recipe-step-card ${isDone ? "checked" : ""}" data-step-idx="${i}">
                <span class="recipe-step-badge">${i + 1}</span>
                <span>${formattedStep}</span>
              </li>
            `;
          })
          .join("");

        stepsEl.querySelectorAll(".recipe-step-card").forEach((li) => {
          li.addEventListener("click", () => {
            const nowDone = li.classList.toggle("checked");
            const idx = Number(li.dataset.stepIdx);
            const cur = recipeProgress[recipeKey] || { ing: [], step: [] };
            cur.step = nowDone ? Array.from(new Set([...cur.step, idx])) : cur.step.filter((x) => x !== idx);
            recipeProgress[recipeKey] = cur;
            saveStore("bepAmRecipeProgress", recipeProgress);
          });
        });

        document.getElementById("recipeSecretTip").innerHTML = formatBoldKimChi(dish.secretTip || meal.tasteTip);
        document.getElementById("recipeGymTip").innerHTML = formatBoldKimChi(meal.gymTip);

        recipeBackdrop.classList.add("open");
        document.body.style.overflow = "hidden";
      }

      function closeRecipeModal() {
        recipeBackdrop.classList.remove("open");
        document.body.style.overflow = "";
      }

      recipeCloseBtn.addEventListener("click", closeRecipeModal);
      recipeBackdrop.addEventListener("click", (e) => {
        if (e.target === recipeBackdrop) closeRecipeModal();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && recipeBackdrop.classList.contains("open")) {
          closeRecipeModal();
        }
      });

      let heroIndex = 0;
      function renderHeroMeal(index) {
        const meal = MEAL_SETS[index % MEAL_SETS.length];
        heroArtWrap.innerHTML = DISH_ART[meal.heroArt] || DISH_ART["ga-kho"];
        document.getElementById("heroDishTitle").textContent = meal.title;
        heroPriceBadge.textContent = `~${formatVND(meal.pricePerPerson)} / người`;
        const timeEl = document.getElementById("heroTimeBadge");
        const kcalEl = document.getElementById("heroKcalBadge");
        if (timeEl) timeEl.textContent = `⏱ ${meal.time}`;
        if (kcalEl) kcalEl.textContent = `${meal.macros.kcal} kcal`;
      }

      document.getElementById("heroQuickSwap").addEventListener("click", () => {
        heroIndex = (heroIndex + 1) % MEAL_SETS.length;
        triggerGlassFlash(heroCard);
        renderHeroMeal(heroIndex);
      });

      document.getElementById("heroViewRecipe").addEventListener("click", () => {
        const meal = MEAL_SETS[heroIndex % MEAL_SETS.length];
        openRecipeModal(meal, meal.dishes[0]);
      });

      renderHeroMeal(0);

      /* ============================================================
         4. VIEW SWITCHER (TRANG CHỦ · GỢI Ý MÂM CƠM · GÓC TẬP GYM ĐỘC LẬP)
            & INTERACTIVE GOAL CARDS (#muc-tieu)
      ============================================================ */
      const homeViewEl = document.getElementById("homeView");
      const mealsViewEl = document.getElementById("mealsView");
      const gymViewEl = document.getElementById("gymView");
      const kimchiViewEl = document.getElementById("kimchiView");
      const navHomeMeals = document.getElementById("navHomeMeals");
      const navGymView = document.getElementById("navGymView");
      const navKimchiView = document.getElementById("navKimchiView");
      const headerCtaBtn = document.getElementById("headerCtaBtn");

      function setActiveView(viewName, scrollTargetId = null, skipScroll = false) {
        const fridgeViewEl = document.getElementById("fridgeView");
        const plannerViewEl = document.getElementById("plannerView");
        const shoppingViewEl = document.getElementById("shoppingView");

        homeViewEl.classList.toggle("view-hidden", viewName !== "home");
        mealsViewEl.classList.toggle("view-hidden", viewName !== "meals");
        gymViewEl.classList.toggle("view-hidden", viewName !== "gym");
        if (kimchiViewEl) kimchiViewEl.classList.toggle("view-hidden", viewName !== "kimchi");
        if (fridgeViewEl) fridgeViewEl.classList.toggle("view-hidden", viewName !== "fridge");
        if (plannerViewEl) plannerViewEl.classList.toggle("view-hidden", viewName !== "planner");
        if (shoppingViewEl) shoppingViewEl.classList.toggle("view-hidden", viewName !== "shopping");

        document.querySelectorAll("#navLinks a[data-view]").forEach((a) => {
          a.classList.toggle("nav-active", a.dataset.view === viewName);
        });
        navHomeMeals.classList.toggle("nav-active", viewName === "meals");
        navGymView.classList.toggle("nav-active", viewName === "gym");
        if (navKimchiView) navKimchiView.classList.toggle("nav-active", viewName === "kimchi");

        userPrefs.activeView = viewName;
        saveStore("bepAmPrefs", userPrefs);

        if (viewName === "gym") {
          headerCtaBtn.textContent = "Mâm cơm";
          headerCtaBtn.setAttribute("href", "#tinh-nang");
          headerCtaBtn.dataset.view = "meals";
          gymViewEl.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
          calculateTDEE(false);
          renderFoodLog();
          if (!skipScroll) window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (viewName === "meals") {
          headerCtaBtn.textContent = "Tính calo";
          headerCtaBtn.setAttribute("href", "#muc-gym");
          headerCtaBtn.dataset.view = "gym";
          mealsViewEl.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
          renderActiveMeal();
          if (!skipScroll) window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (["fridge", "planner", "shopping", "kimchi"].includes(viewName)) {
          headerCtaBtn.textContent = "Mâm cơm";
          headerCtaBtn.setAttribute("href", "#tinh-nang");
          headerCtaBtn.dataset.view = "meals";
          if (!skipScroll) window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          headerCtaBtn.textContent = "Mâm cơm";
          headerCtaBtn.setAttribute("href", "#tinh-nang");
          headerCtaBtn.dataset.view = "meals";
          homeViewEl.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
          if (!skipScroll) {
            if (scrollTargetId && scrollTargetId !== "top") {
              const targetEl = document.getElementById(scrollTargetId);
              if (targetEl) {
                requestAnimationFrame(() => targetEl.scrollIntoView({ behavior: "smooth" }));
              }
            } else {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }
        }
        if (window.Bep2Bus) window.Bep2Bus.emit("view:changed", viewName);
      }

      document.getElementById("btnBackToHome").addEventListener("click", () => {
        setActiveView("home", "top");
      });

      document.getElementById("btnBackFromMeals").addEventListener("click", () => {
        setActiveView("home", "top");
      });

      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", (e) => {
          const href = anchor.getAttribute("href");
          if (!href || href === "#") return;
          const targetId = href.slice(1);
          if (targetId === "muc-gym") {
            e.preventDefault();
            setActiveView("gym");
          } else if (targetId === "tinh-nang") {
            e.preventDefault();
            setActiveView("meals");
          } else if (targetId === "muc-kimchi") {
            e.preventDefault();
            setActiveView("kimchi");
          } else if (targetId === "muc-tu-lanh") {
            e.preventDefault();
            setActiveView("fridge");
          } else if (targetId === "muc-thuc-don") {
            e.preventDefault();
            setActiveView("planner");
          } else if (targetId === "muc-di-cho") {
            e.preventDefault();
            setActiveView("shopping");
          } else if (["top", "muc-tieu", "cta"].includes(targetId)) {
            e.preventDefault();
            setActiveView("home", targetId);
          }
        });
      });

      function applyMealFilter(filterKey, resetPos = true) {
        activeFilter = filterKey;
        document.querySelectorAll("#mealFilters .chip-btn").forEach((b) => {
          b.classList.toggle("active", b.dataset.filter === filterKey);
        });
        filteredMeals = activeFilter === "all"
          ? [...MEAL_SETS]
          : MEAL_SETS.filter((m) => m.categories.includes(activeFilter));
        if (resetPos || currentMealPos >= filteredMeals.length) {
          currentMealPos = 0;
        }
        userPrefs.activeFilter = activeFilter;
        userPrefs.currentMealPos = currentMealPos;
        saveStore("bepAmPrefs", userPrefs);
        triggerGlassFlash(mealTrayCard);
        renderActiveMeal();
      }

      document.querySelectorAll("[data-goal-action]").forEach((card) => {
        card.addEventListener("click", () => {
          document.querySelectorAll("[data-goal-action]").forEach((c) => c.classList.remove("selected"));
          card.classList.add("selected");
          const [kind, val] = card.dataset.goalAction.split(":");
          const under18 = (Number(document.getElementById("ageInput")?.value) || 28) < 18;
          if (under18 && val === "cut") {
            showToast("Người dưới 18 tuổi không áp dụng chế độ giảm cân / cắt calo.");
            setActiveView(kind === "gym" ? "gym" : "meals");
            if (kind === "filter") applyMealFilter("all");
            return;
          }
          if (kind === "filter") {
            setActiveView("meals");
            applyMealFilter(val);
            showToast("Đã lọc mâm cơm Việt theo mục tiêu bạn chọn!");
          } else if (kind === "gym") {
            document.getElementById("goalInput").value = val;
            setActiveView("gym");
            calculateTDEE(true);
            showToast(val === "cut" ? "Đã mở Góc Tập Gym chế độ Giảm mỡ (Cut)!" : "Đã mở Góc Tập Gym chế độ Tăng cơ (Bulk)!");
          }
        });
      });

      /* ============================================================
         5. INTERACTIVE DAILY MEAL GENERATOR & WEEKLY SAVER
      ============================================================ */
      let currentTargetKcal = 2150;
      let currentTargetSaltG = 3.5;
      let currentBmrKcal = 1645;
      let currentTargetProteinG = 122;
      let manualCalorieAdjust = 0;
      let hasSavedTdeeProfile = false;

      let activeFilter = userPrefs.activeFilter || "all";
      let filteredMeals = activeFilter === "all"
        ? [...MEAL_SETS]
        : MEAL_SETS.filter((m) => m.categories.includes(activeFilter));
      if (!filteredMeals.length) {
        activeFilter = "all";
        filteredMeals = [...MEAL_SETS];
      }
      let currentMealPos = Math.min(Number(userPrefs.currentMealPos) || 0, filteredMeals.length - 1);
      let savedMeals = loadStore("bepAmSavedMeals", []);

      const servingsSelect = document.getElementById("servingsSelect");
      const mealTrayCard = document.getElementById("mealTrayCard");

      if (userPrefs.servings) {
        servingsSelect.value = String(userPrefs.servings);
      }
      document.querySelectorAll("#mealFilters .chip-btn").forEach((b) => {
        b.classList.toggle("active", b.dataset.filter === activeFilter);
      });

      function formatQty(val) {
        if (Number.isInteger(val)) return String(val);
        return val.toFixed(1).replace(/\.0$/, "");
      }

      function renderActiveMeal() {
        const meal = filteredMeals[currentMealPos] || MEAL_SETS[0];
        const people = Number(servingsSelect.value) || 4;
        const totalMealCost = meal.pricePerPerson * people;

        document.getElementById("trayTitle").textContent = meal.title;
        document.getElementById("traySummaryNote").textContent = meal.subtitle;
        document.getElementById("trayCostLabel").textContent = `Ước tính cho ${people} người · ${meal.time}`;
        document.getElementById("trayTotalCost").textContent = formatVND(totalMealCost);
        document.getElementById("trayUnitCost").textContent = `${formatVND(meal.pricePerPerson)} / người`;
        document.getElementById("trayBadges").innerHTML = meal.tags
          .map((t) => `<span class="pill ${t.style}">${t.label}</span>`)
          .join("");

        const trayDishesEl = document.getElementById("trayDishes");
        trayDishesEl.innerHTML = meal.dishes
          .map((d, dishIdx) => {
            const dishTotal = d.pricePerPerson * people;
            const artSvg = DISH_ART[d.art] || DISH_ART["ga-kho"];
            return `
              <div class="dish-box dish-box-compact">
                <div class="dish-art-stage" aria-hidden="true">${artSvg}</div>
                <div class="dish-top-meta">
                  <span class="dish-role">${d.role}</span>
                  <span class="dish-price-tag" title="${formatVND(d.pricePerPerson)} / người">${formatVND(dishTotal)}</span>
                </div>
                <h4>${d.name}</h4>
                <div class="dish-meta-line">
                  <span>⏱ ${d.prepTime || "15 phút"}</span>
                  <span>·</span>
                  <span>${d.kcal} kcal</span>
                  <span>·</span>
                  <span>${formatVND(d.pricePerPerson)}/người</span>
                </div>
                <button type="button" class="dish-recipe-btn" data-dish-idx="${dishIdx}">
                  Xem công thức
                </button>
              </div>
            `;
          })
          .join("");

        trayDishesEl.querySelectorAll(".dish-recipe-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            const idx = Number(btn.dataset.dishIdx);
            openRecipeModal(meal, meal.dishes[idx]);
          });
        });

        document.getElementById("trayTasteTip").innerHTML = formatBoldKimChi(meal.tasteTip);
        document.getElementById("trayGymTip").innerHTML = formatBoldKimChi(meal.gymTip);

        document.getElementById("sideKcal").textContent = meal.macros.kcal;
        document.getElementById("sideProtein").textContent = meal.macros.protein + "g";
        document.getElementById("sideCarb").textContent = meal.macros.carb + "g";
        document.getElementById("sideFat").textContent = meal.macros.fat + "g";
        document.getElementById("servingLabel").textContent = `${people} người`;

        // Hiển thị gam muối của mâm cơm so với lượng muối tối đa mỗi ngày của dân gym
        const mealSalt = meal.saltG || 1.7;
        const gymSaltCap = typeof currentTargetSaltG === "number" ? currentTargetSaltG : 3.5;
        const saltSharePct = Math.round((mealSalt / Math.max(1, gymSaltCap)) * 100);
        const sideSaltBar = document.getElementById("sideSaltBar");
        document.getElementById("sideSalt").textContent = `${mealSalt.toFixed(1).replace(/\.0$/, "")}g`;
        document.getElementById("sideSaltShare").textContent = `~${saltSharePct}% mức ${gymSaltCap.toFixed(1).replace(/\.0$/, "")}g/ngày`;
        document.getElementById("sideGymSaltActive").textContent = `Định mức ăn nhạt hiện tại của bạn: ${gymSaltCap.toFixed(1).replace(/\.0$/, "")}g muối (~${Math.round(gymSaltCap * 400).toLocaleString("vi-VN")}mg Natri) / ngày`;
        if (sideSaltBar) {
          sideSaltBar.style.width = Math.min(100, saltSharePct) + "%";
          sideSaltBar.classList.toggle("over", saltSharePct > 65);
        }

        let ingSum = 0;
        document.getElementById("ingredientList").innerHTML = meal.ingredientsPerPerson
          .map((item) => {
            const total = item.amount * people;
            const linePrice = item.price * people;
            ingSum += linePrice;
            let display = `${formatQty(total)} ${item.unit}`;
            if (item.unit === "g" && total >= 1000) {
              display = `${(total / 1000).toFixed(2).replace(/\.?0+$/, "")} kg`;
            }
            return `<li><span>${item.name}</span><span class="ing-right"><b>${display}</b><span class="ing-price">${formatVND(linePrice)}</span></span></li>`;
          })
          .join("");

        document.getElementById("sideTotalPrice").textContent = formatVND(ingSum);
        document.getElementById("mealCounterText").textContent = `Mâm ${currentMealPos + 1} / ${filteredMeals.length}`;
        renderSavedMeals();
      }

      function renderSavedMeals() {
        const listEl = document.getElementById("savedMealList");
        const people = Number(servingsSelect.value) || 4;
        const savedCostRow = document.getElementById("savedCostRow");
        document.getElementById("savedCountPill").textContent = `${savedMeals.length} mâm`;
        if (!savedMeals.length) {
          listEl.innerHTML = `<li style="font-size: 0.84rem; color: var(--ink-muted);">Chưa lưu mâm nào. Hãy nhấn "+ Lưu vào thực đơn tuần" nhé!</li>`;
          savedCostRow.style.display = "none";
          return;
        }
        let weekTotal = 0;
        listEl.innerHTML = savedMeals
          .map((item, idx) => {
            const unitPrice = item.pricePerPerson || 42000;
            const trayTotal = unitPrice * people;
            weekTotal += trayTotal;
            return `
              <li class="saved-item">
                <span><strong>${item.title}</strong><br><small style="color:var(--ink-muted)">${item.kcal} kcal · ~${formatVND(trayTotal)} (${people} người)</small></span>
                <button type="button" aria-label="Xóa món này" data-remove-saved="${idx}">✕</button>
              </li>
            `;
          })
          .join("");

        savedCostRow.style.display = "flex";
        document.getElementById("savedCostLabel").textContent = `Tổng dự trù (${people} người)`;
        document.getElementById("savedTotalCost").textContent = formatVND(weekTotal);

        listEl.querySelectorAll("[data-remove-saved]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const idx = Number(btn.dataset.removeSaved);
            savedMeals.splice(idx, 1);
            try { localStorage.setItem("bepAmSavedMeals", JSON.stringify(savedMeals)); } catch (e) {}
            renderSavedMeals();
          });
        });
      }

      document.getElementById("mealFilters").addEventListener("click", (e) => {
        const btn = e.target.closest(".chip-btn");
        if (!btn) return;
        applyMealFilter(btn.dataset.filter);
      });

      servingsSelect.addEventListener("change", () => {
        userPrefs.servings = servingsSelect.value;
        saveStore("bepAmPrefs", userPrefs);
        renderActiveMeal();
      });

      document.getElementById("btnNextMeal").addEventListener("click", () => {
        currentMealPos = (currentMealPos + 1) % filteredMeals.length;
        userPrefs.currentMealPos = currentMealPos;
        saveStore("bepAmPrefs", userPrefs);
        triggerGlassFlash(mealTrayCard);
        renderActiveMeal();
      });

      document.getElementById("btnSaveMeal").addEventListener("click", () => {
        const meal = filteredMeals[currentMealPos];
        if (savedMeals.some((m) => m.id === meal.id)) {
          showToast("Mâm cơm này đã có trong thực đơn tuần của bạn rồi!");
          return;
        }
        savedMeals.push({ id: meal.id, title: meal.title, kcal: meal.macros.kcal, pricePerPerson: meal.pricePerPerson });
        try { localStorage.setItem("bepAmSavedMeals", JSON.stringify(savedMeals)); } catch (e) {}
        renderSavedMeals();
        showToast("Đã lưu vào thực đơn tuần của gia đình!");
      });

      renderActiveMeal();
      renderSavedMeals();

      /* ============================================================
         6. TDEE & CALORIE CALCULATOR (MIFFLIN-ST JEOR + AUTO-SAVE)
      ============================================================ */
      const tdeeForm = document.getElementById("tdeeForm");
      const tdeeResultCard = document.getElementById("tdeeResultCard");
      const profileSavedPill = document.getElementById("profileSavedPill");

      function isUnder18Age() {
        const v = Number(document.getElementById("ageInput")?.value);
        return Number.isFinite(v) && v > 0 && v < 18;
      }

      // Khôi phục hồ sơ TDEE người dùng đã lưu từ lần truy cập trước
      const savedProfile = loadStore("bepAmUserProfile", null);
      if (savedProfile) {
        hasSavedTdeeProfile = true;
        const gRadio = tdeeForm.querySelector(`input[name="gender"][value="${savedProfile.gender}"]`);
        if (gRadio) gRadio.checked = true;
        if (savedProfile.age) document.getElementById("ageInput").value = savedProfile.age;
        if (savedProfile.weight) document.getElementById("weightInput").value = savedProfile.weight;
        if (savedProfile.height) document.getElementById("heightInput").value = savedProfile.height;
        if (savedProfile.activity) document.getElementById("activityInput").value = String(savedProfile.activity);
        let restoredGoal = savedProfile.goal || "maintain";
        let restoredAdjust = typeof savedProfile.manualCalorieAdjust === "number" ? savedProfile.manualCalorieAdjust : 0;
        // Bảo vệ người dưới 18 tuổi: tự động chuyển mục tiêu "cut" đã lưu & bỏ cắt giảm calo
        if (Number(savedProfile.age) > 0 && Number(savedProfile.age) < 18) {
          let changed = false;
          if (restoredGoal === "cut") { restoredGoal = "maintain"; changed = true; }
          if (restoredAdjust !== 0) { restoredAdjust = 0; changed = true; }
          if (changed) {
            saveStore("bepAmUserProfile", { ...savedProfile, goal: restoredGoal, manualCalorieAdjust: 0 });
          }
        }
        document.getElementById("goalInput").value = restoredGoal;
        if (savedProfile.proteinPerKg) document.getElementById("proteinPerKgInput").value = String(savedProfile.proteinPerKg);
        manualCalorieAdjust = restoredAdjust;
        if (profileSavedPill) profileSavedPill.textContent = "✓ Đã khôi phục hồ sơ";
      }

      function persistTDEEProfile() {
        hasSavedTdeeProfile = true;
        const rawAge = Number(document.getElementById("ageInput").value) || 28;
        const under18 = rawAge < 18;
        let goalVal = document.getElementById("goalInput").value;
        if (under18 && goalVal === "cut") {
          goalVal = "maintain";
          document.getElementById("goalInput").value = "maintain";
        }
        if (under18) manualCalorieAdjust = 0;
        const profile = {
          gender: tdeeForm.querySelector('input[name="gender"]:checked').value,
          age: rawAge,
          weight: Number(document.getElementById("weightInput").value) || 68,
          height: Number(document.getElementById("heightInput").value) || 172,
          activity: document.getElementById("activityInput").value,
          goal: goalVal,
          proteinPerKg: Number(document.getElementById("proteinPerKgInput").value) || 1.8,
          manualCalorieAdjust
        };
        saveStore("bepAmUserProfile", profile);
        if (profileSavedPill) profileSavedPill.textContent = "✓ Đã tự động lưu";
      }

      function calculateTDEE(withFlash = true) {
        const gender = tdeeForm.querySelector('input[name="gender"]:checked').value;
        const age = Math.max(6, Math.min(80, Number(document.getElementById("ageInput").value) || 28));
        const weight = Math.max(20, Math.min(160, Number(document.getElementById("weightInput").value) || 68));
        const height = Math.max(100, Math.min(220, Number(document.getElementById("heightInput").value) || 172));
        const activity = Number(document.getElementById("activityInput").value) || 1.55;
        const goalEl = document.getElementById("goalInput");
        const cutOpt = goalEl ? goalEl.querySelector('option[value="cut"]') : null;
        const under18 = age < 18;

        // Khóa / mở tùy chọn giảm cân ở mọi nơi
        if (cutOpt) cutOpt.disabled = under18;
        const mealCutBtn = document.querySelector('#mealFilters [data-filter="cut"]');
        if (mealCutBtn) {
          mealCutBtn.style.display = under18 ? "none" : "";
          mealCutBtn.disabled = under18;
        }
        const under18Box = document.getElementById("under18NutritionNotice");
        if (under18Box) under18Box.style.display = under18 ? "block" : "none";

        if (under18) {
          if (goalEl && goalEl.value === "cut") {
            goalEl.value = "maintain";
            persistTDEEProfile();
          }
          if (activeFilter === "cut") applyMealFilter("all", false);
          manualCalorieAdjust = 0;

          // KHÔNG dùng công thức Mifflin-St Jeor để đặt mục tiêu calo cho người dưới 18 tuổi
          currentBmrKcal = 0;
          currentTargetKcal = 0;
          currentTargetProteinG = 0;
          currentTargetSaltG = 4.0;

          document.getElementById("bmrVal").textContent = "—";
          document.getElementById("tdeeVal").textContent = "—";
          document.getElementById("targetVal").textContent = "Không áp mức calo";
          document.getElementById("tdeeGoalTag").textContent = "Phát triển cân bằng (<18t)";

          document.getElementById("proteinOut").textContent = "Đủ đạm theo bữa ăn gia đình";
          document.getElementById("carbOut").textContent = "Đủ tinh bột cho học tập & vận động";
          document.getElementById("fatOut").textContent = "Chất béo lành mạnh vừa đủ";
          document.getElementById("saltTargetOut").textContent = "Ăn nhạt vừa phải (≤ 4g muối/ngày)";

          document.getElementById("proteinBar").style.width = "60%";
          document.getElementById("carbBar").style.width = "65%";
          document.getElementById("fatBar").style.width = "50%";
          document.getElementById("saltTargetBar").style.width = "75%";

          const gymPlanEl = document.getElementById("gymMealPlan");
          if (gymPlanEl) {
            gymPlanEl.innerHTML = `<div class="bep2-info-banner">🌱 <strong>Gợi ý cho lứa tuổi dưới 18:</strong> Ăn đủ 3 bữa chính đa dạng (thịt/cá/trứng/đậu + rau xanh + tinh bột + trái cây tươi), uống đủ nước và ngủ đủ giấc — không áp dụng chế độ cắt giảm calo hay giảm cân.</div>`;
          }

          if (typeof renderActiveMeal === "function") renderActiveMeal();
          if (typeof renderFoodLog === "function") renderFoodLog();
          if (typeof renderWeightTracker === "function") renderWeightTracker();
          if (typeof renderCatCollection === "function") renderCatCollection();
          if (window.Bep2Bus) window.Bep2Bus.emit("nutrition:changed", { under18: true });
          return;
        }

        const goal = goalEl.value;
        const proteinPerKg = Math.max(1.6, Math.min(2.2, Number(document.getElementById("proteinPerKgInput").value) || 1.8));

        const bmr = Math.round(10 * weight + 6.25 * height - 5 * age + (gender === "male" ? 5 : -161));
        const tdee = Math.round(bmr * activity);

        let target = tdee;
        let goalLabel = "Giữ cân";
        let fatRatio = 0.28;

        if (goal === "cut") {
          target = Math.max(bmr, tdee - 400);
          goalLabel = "Giảm mỡ";
          fatRatio = 0.25;
        } else if (goal === "bulk") {
          target = tdee + 300;
          goalLabel = "Tăng cơ";
          fatRatio = 0.28;
        }

        if (manualCalorieAdjust !== 0) {
          target = Math.max(bmr, target + manualCalorieAdjust);
        }

        currentBmrKcal = bmr;
        currentTargetKcal = target;
        currentTargetSaltG = goal === "cut" ? 3.5 : goal === "bulk" ? 4.8 : 4.2;
        const sodiumMg = Math.round(currentTargetSaltG * 400);

        // Bước 3: Đạm = cân nặng x g/kg (1.6-2.2), Béo 25-30% calo, còn lại là Tinh bột
        const proteinG = Math.round(weight * proteinPerKg);
        const fatG = Math.round((target * fatRatio) / 9);
        const carbG = Math.max(0, Math.round((target - proteinG * 4 - fatG * 9) / 4));
        currentTargetProteinG = proteinG;

        document.getElementById("bmrVal").textContent = bmr.toLocaleString("vi-VN");
        document.getElementById("tdeeVal").textContent = tdee.toLocaleString("vi-VN");
        document.getElementById("targetVal").textContent = target.toLocaleString("vi-VN");
        document.getElementById("tdeeGoalTag").textContent = manualCalorieAdjust ? `${goalLabel} (${manualCalorieAdjust > 0 ? "+" : ""}${manualCalorieAdjust})` : goalLabel;

        const pPct = Math.min(60, Math.round(((proteinG * 4) / Math.max(1, target)) * 100));
        const fPct = Math.round(fatRatio * 100);
        const cPct = Math.max(0, 100 - pPct - fPct);

        document.getElementById("proteinOut").textContent = `${proteinG}g (${proteinPerKg}g/kg · ${pPct}%)`;
        document.getElementById("carbOut").textContent = `${carbG}g (${cPct}%)`;
        document.getElementById("fatOut").textContent = `${fatG}g (${fPct}%)`;
        document.getElementById("saltTargetOut").textContent = `${currentTargetSaltG.toFixed(1).replace(/\.0$/, "")}g (~${sodiumMg.toLocaleString("vi-VN")}mg Natri)`;

        document.getElementById("proteinBar").style.width = Math.min(100, pPct * 1.9) + "%";
        document.getElementById("carbBar").style.width = Math.min(100, cPct * 1.65) + "%";
        document.getElementById("fatBar").style.width = Math.min(100, fPct * 2.1) + "%";
        document.getElementById("saltTargetBar").style.width = Math.min(100, Math.round((currentTargetSaltG / 5) * 100)) + "%";

        renderGymMealPlan(target, goal);
        if (typeof renderActiveMeal === "function") {
          renderActiveMeal();
        }

        if (typeof renderFoodLog === "function") {
          renderFoodLog();
        }

        if (typeof renderWeightTracker === "function") {
          renderWeightTracker();
        }

        if (window.Bep2Bus) window.Bep2Bus.emit("nutrition:changed", { under18: false });

        if (withFlash) {
          triggerGlassFlash(tdeeResultCard);
        }
      }

      let activeGymPlanIdx = Number(userPrefs.gymPlanIdx) || 0;

      function buildEasyGymDayPlan(target, goal, dayIdx) {
        const tier = target < 1750 ? "low" : target > 2350 ? "high" : "mid";
        const riceTxt = tier === "low" ? "1 chén cơm gạo lứt (120g)" : tier === "high" ? "2 chén cơm trắng (280g)" : (goal === "cut" ? "1 chén cơm (150g)" : "1.5 chén cơm (210g)");
        const meatG = tier === "low" ? 130 : tier === "high" ? 200 : 160;
        const eggCount = tier === "low" ? 2 : tier === "high" ? 3 : 2;
        const sweetPotatoCount = tier === "high" ? 2 : 1;

        const breakfastKcal = Math.round(target * 0.25);
        const lunchKcal = Math.round(target * 0.34);
        const snackKcal = Math.round(target * 0.14);
        const dinnerKcal = target - breakfastKcal - lunchKcal - snackKcal;

        const plans = [
          [
            {
              tag: "Sáng · 07:00",
              time: "07:00",
              prep: "⚡ Luộc trứng 7p · Khoai 15p · Không dầu muối",
              desc: `${eggCount} quả trứng gà luộc (cho vào nước lạnh đun sôi 7p rồi ngâm mát dễ bóc) + ${sweetPotatoCount} củ khoai lang luộc + 1 quả chuối chín`,
              kcal: breakfastKcal,
              p: Math.round(eggCount * 6.3 + sweetPotatoCount * 2 + 1.3),
              c: Math.round(sweetPotatoCount * 26 + 27),
              f: Math.round(eggCount * 5 + 1),
              price: eggCount * 4000 + sweetPotatoCount * 4000 + 3000
            },
            {
              tag: "Trưa · 12:00",
              time: "12:00",
              prep: "⚡ Áp chảo lửa vừa 3p/mặt · Nêm nhạt",
              desc: `${meatG}g ức gà cắt mỏng 1.5cm áp chảo gừng tiêu (1 thìa dầu) + rau muống luộc mở vung 2p + ${riceTxt}`,
              kcal: lunchKcal,
              p: Math.round(meatG * 0.31 + 5),
              c: tier === "high" ? 78 : tier === "low" ? 42 : 58,
              f: 8,
              price: Math.round(meatG * 95) + 5000
            },
            {
              tag: "Trước tập · 16:30",
              time: "16:30",
              prep: "⚡ Ăn liền trước tập 45–60p",
              desc: goal === "bulk" ? "1 củ khoai lang luộc + 1 hộp sữa tươi không đường" : "1 hộp sữa chua không đường + 1 quả chuối chín",
              kcal: snackKcal,
              p: goal === "bulk" ? 8 : 6,
              c: 34,
              f: 4,
              price: 11000
            },
            {
              tag: "Tối · 19:30",
              time: "19:30",
              prep: "⚡ Siêu dễ 15p · Nêm 1/2 thìa mắm",
              desc: `1.5 bìa đậu phụ áp chảo sốt cà chua hành lá + 1 trứng luộc + canh rau ngót vò mềm nấu thịt bằm + ${riceTxt}`,
              kcal: dinnerKcal,
              p: 35,
              c: tier === "high" ? 76 : tier === "low" ? 44 : 58,
              f: 15,
              price: 25000
            }
          ],
          [
            {
              tag: "Sáng · 07:00",
              time: "07:00",
              prep: "⚡ 1 chảo lửa nhỏ 4p · 1/2 thìa dầu",
              desc: `1 ổ bánh mì kẹp ${eggCount} trứng ốp la đậy vung 2p + dưa leo cắt lát + 1 hộp sữa tươi không đường`,
              kcal: breakfastKcal,
              p: Math.round(eggCount * 6.3 + 10),
              c: 52,
              f: 14,
              price: 8000 + eggCount * 4000 + 8000
            },
            {
              tag: "Trưa · 12:00",
              time: "12:00",
              prep: "⚡ Luộc liu riu 12p + ủ 5p cho mềm",
              desc: `${meatG}g thịt thăn heo luộc hành gừng thái mỏng chấm mắm nhạt + dưa leo mát giòn + ${riceTxt}`,
              kcal: lunchKcal,
              p: Math.round(meatG * 0.27 + 4),
              c: tier === "high" ? 78 : tier === "low" ? 42 : 58,
              f: 12,
              price: Math.round(meatG * 150) + 6000
            },
            {
              tag: "Trước tập · 16:30",
              time: "16:30",
              prep: "⚡ Ăn liền trước tập 45–60p",
              desc: "1 ly sữa đậu nành ít đường + 1 quả chuối (hoặc 1 quả ổi tươi)",
              kcal: snackKcal,
              p: 9,
              c: 34,
              f: 4,
              price: 11000
            },
            {
              tag: "Tối · 19:30",
              time: "19:30",
              prep: "⚡ Rang nhanh 5p · Canh bí 7p",
              desc: `${Math.round(meatG * 0.75)}g thịt nạc bằm rang hành tiêu (2/3 thìa mắm) + canh bí xanh nấu gừng + ${riceTxt}`,
              kcal: dinnerKcal,
              p: Math.round(meatG * 0.22 + 5),
              c: tier === "high" ? 76 : tier === "low" ? 44 : 58,
              f: 13,
              price: Math.round(meatG * 0.75 * 145) + 7000
            }
          ],
          [
            {
              tag: "Sáng · 07:00",
              time: "07:00",
              prep: "⚡ Luộc chung 1 nồi · 15p không dầu",
              desc: `${sweetPotatoCount} củ khoai lang cắt đôi + ${eggCount} quả trứng gà luộc (cho trứng sau 8p) + 1 quả ổi hoặc táo`,
              kcal: breakfastKcal,
              p: Math.round(eggCount * 6.3 + 4),
              c: Math.round(sweetPotatoCount * 26 + 22),
              f: Math.round(eggCount * 5),
              price: sweetPotatoCount * 4000 + eggCount * 4000 + 6000
            },
            {
              tag: "Trưa · 12:00",
              time: "12:00",
              prep: "⚡ Thấm khô cá · Áp chảo 4p/mặt",
              desc: `${meatG}g phi lê cá basa / cá lóc áp chảo gừng nghệ tiêu + cải chíp luộc 2p + ${riceTxt}`,
              kcal: lunchKcal,
              p: Math.round(meatG * 0.21 + 5),
              c: tier === "high" ? 78 : tier === "low" ? 42 : 58,
              f: 10,
              price: Math.round(meatG * 105) + 7000
            },
            {
              tag: "Trước tập · 16:30",
              time: "16:30",
              prep: "⚡ Mua sẵn ngoài chợ · Ăn trước tập",
              desc: "1 trái bắp (ngô) luộc + 1 hộp sữa chua không đường",
              kcal: snackKcal,
              p: 9,
              c: 39,
              f: 5,
              price: 15000
            },
            {
              tag: "Tối · 19:30",
              time: "19:30",
              prep: "⚡ Rim lửa lớn 3p · Không quá lửa",
              desc: `${Math.round(meatG * 0.8)}g tôm thẻ rút chỉ lưng luộc/rim nhạt hành tiêu + canh mướp mồng tơi 3p + ${riceTxt}`,
              kcal: dinnerKcal,
              p: Math.round(meatG * 0.19 + 5),
              c: tier === "high" ? 76 : tier === "low" ? 44 : 58,
              f: 6,
              price: Math.round(meatG * 0.8 * 210) + 7000
            }
          ]
        ];

        return plans[dayIdx % plans.length];
      }

      function renderGymMealPlan(target, goal) {
        const meals = buildEasyGymDayPlan(target, goal, activeGymPlanIdx);
        const totalCost = meals.reduce((a, b) => a + b.price, 0);
        const totalP = meals.reduce((a, b) => a + b.p, 0);

        document.querySelectorAll("#gymPlanTabs .plan-day-btn").forEach((btn) => {
          btn.classList.toggle("active", Number(btn.dataset.gymDay) === activeGymPlanIdx);
        });

        document.getElementById("planHeading").textContent = `Lịch ăn dễ nấu khớp ${target.toLocaleString("vi-VN")} kcal:`;
        const listEl = document.getElementById("dailyPlanList");
        listEl.innerHTML = meals
          .map((m, idx) => `
            <li class="plan-meal-card">
              <div class="plan-meal-main">
                <div class="plan-meal-head">
                  <span class="meal-time-tag">${m.tag}</span>
                  <span class="plan-meal-prep">${m.prep}</span>
                </div>
                <div class="plan-meal-desc">${m.desc}</div>
                <div class="plan-meal-meta">~${m.kcal} kcal · ${m.p}g đạm · ước tính ~${formatVND(m.price)}</div>
              </div>
              <button type="button" class="plan-log-btn" data-log-plan-idx="${idx}" title="Ghi bữa này vào Nhật ký Calo">+ Ghi</button>
            </li>
          `)
          .join("");

        document.getElementById("planBudgetNote").textContent =
          `✦ 100% nguyên liệu bán sẵn ngoài chợ/siêu thị · Tổng ước tính ~${formatVND(totalCost)}/ngày (~${totalP}g đạm). Nhấn "+ Ghi" để cộng thẳng vào Nhật ký Calo bên dưới.`;

        listEl.querySelectorAll("[data-log-plan-idx]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const m = meals[Number(btn.dataset.logPlanIdx)];
            if (!m || typeof addItemsToSelectedDate !== "function") return;
            const prevTime = mealTimeInput.value;
            mealTimeInput.value = m.time;
            addItemsToSelectedDate([{
              foodId: "gym-plan-" + activeGymPlanIdx + "-" + btn.dataset.logPlanIdx,
              label: `${m.tag.split("·")[0].trim()}: ${m.desc}`,
              kcal: m.kcal,
              p: m.p,
              c: m.c,
              f: m.f,
              salt: m.salt != null ? m.salt : estimateSaltForMeal(m.tag),
              price: m.price
            }]);
            if (!userEditedTime) mealTimeInput.value = getCurrentHHMM();
            else mealTimeInput.value = prevTime;
            showToast(`Đã ghi bữa ${m.tag} (+${m.kcal} kcal) vào Nhật ký!`);
          });
        });
      }

      document.getElementById("gymPlanTabs").addEventListener("click", (e) => {
        const btn = e.target.closest(".plan-day-btn");
        if (!btn) return;
        activeGymPlanIdx = Number(btn.dataset.gymDay);
        userPrefs.gymPlanIdx = activeGymPlanIdx;
        saveStore("bepAmPrefs", userPrefs);
        renderGymMealPlan(currentTargetKcal, document.getElementById("goalInput").value);
      });

      tdeeForm.addEventListener("submit", (e) => {
        e.preventDefault();
        persistTDEEProfile();
        calculateTDEE(true);
        showToast("Đã lưu hồ sơ TDEE & đồng bộ mục tiêu Calo cho các lần sau!");
      });

      tdeeForm.querySelectorAll("input, select").forEach((ctrl) => {
        ctrl.addEventListener("change", () => {
          persistTDEEProfile();
          calculateTDEE(false);
        });
        ctrl.addEventListener("input", () => {
          persistTDEEProfile();
        });
      });

      function estimateSaltForMeal(tag) {
        if (tag.includes("Sáng")) return 0.7;
        if (tag.includes("Trước tập")) return 0.25;
        return 1.5;
      }

      function getUnitSalt(food) {
        if (typeof food.salt === "number") return food.salt;
        if (FOOD_SALT_MAP[food.id] != null) return FOOD_SALT_MAP[food.id];
        return 0.4;
      }

      // Món ăn đã từng tra cứu online & lưu riêng của người dùng
      let customFoods = loadStore("bepAmCustomFoods", []);

      function normalizeVi(str) {
        return str
          .toLowerCase()
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/đ/g, "d")
          .replace(/\s+/g, " ")
          .trim();
      }


      function extractQtyAndFoodName(raw) {
        const clean = normalizeVi(raw);
        const gramMatch = clean.match(/(\d+(?:[.,]\d+)?)\s*(g|gr|gram)\b/);
        const kgMatch = clean.match(/(\d+(?:[.,]\d+)?)\s*kg\b/);
        const mlMatch = clean.match(/(\d+(?:[.,]\d+)?)\s*ml\b/);

        let exactGrams = null;
        let qty = 1;
        let unitLabel = "phần";
        let unitGrams = 150;

        if (gramMatch) {
          exactGrams = parseFloat(gramMatch[1].replace(",", "."));
          unitLabel = "g";
        } else if (kgMatch) {
          exactGrams = parseFloat(kgMatch[1].replace(",", ".")) * 1000;
          unitLabel = "kg";
        } else if (mlMatch) {
          exactGrams = parseFloat(mlMatch[1].replace(",", "."));
          unitLabel = "ml";
        } else {
          const lead = clean.match(/^(\d+(?:[.,]\d+)?)\s+([a-z]+)\b/);
          const numOnly = clean.match(/^(\d+(?:[.,]\d+)?)\b/);
          if (lead && UNIT_DEFAULT_GRAMS[lead[2]]) {
            qty = Math.max(0.1, parseFloat(lead[1].replace(",", ".")));
            unitGrams = UNIT_DEFAULT_GRAMS[lead[2]];
            const rawUnitMatch = raw.trim().match(/^\d+(?:[.,]\d+)?\s+(\S+)/);
            unitLabel = rawUnitMatch ? rawUnitMatch[1].toLowerCase() : lead[2];
          } else if (numOnly) {
            qty = Math.max(0.1, parseFloat(numOnly[1].replace(",", ".")));
          }
        }

        // Remove leading quantity/unit from original Vietnamese text to keep clean search query
        let foodName = raw.trim()
          .replace(/^\d+(?:[.,]\d+)?\s*(g|gr|gram|kg|ml)\b/i, "")
          .replace(/\b\d+(?:[.,]\d+)?\s*(g|gr|gram|kg|ml)\b/gi, "")
          .trim();

        const leadRaw = foodName.match(/^(\d+(?:[.,]\d+)?)\s+(\S+)\s+(.+)$/);
        if (leadRaw && UNIT_DEFAULT_GRAMS[normalizeVi(leadRaw[2])]) {
          foodName = leadRaw[3].trim();
        } else {
          foodName = foodName.replace(/^\d+(?:[.,]\d+)?\s*/, "").trim();
        }

        return {
          qty,
          unitLabel,
          unitGrams,
          exactGrams,
          foodName: foodName || raw.trim()
        };
      }

      function hasWholePhrase(text, phrase) {
        const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        return new RegExp(`(?:^|\\s)${escaped}(?:\\s|$)`).test(text);
      }

      function parseSingleFoodPhrase(raw) {
        if (!raw || !String(raw).trim()) return null;
        // Thứ tự bắt buộc: dữ liệu có sẵn -> đã lưu
        const allFoods = [...FOOD_CALORIES, ...customFoods];

        let matchedFood = null;
        let parsed = null;
        if (window.Bep2Matcher) {
          const res = window.Bep2Matcher.matchExact(raw, allFoods);
          matchedFood = res.item;
          parsed = res.parsed;
        }
        if (!matchedFood || !parsed) return null;

        let factor = 1;
        let labelQty = "";
        let totalGrams = matchedFood.gramsPerUnit;

        if (parsed.exactGrams != null) {
          const grams = parsed.exactGrams;
          factor = grams / matchedFood.gramsPerUnit;
          totalGrams = Math.round(grams);
          labelQty = parsed.unit === "kg"
            ? `${formatQty(grams / 1000)}kg ${matchedFood.name}`
            : `${formatQty(grams)}g ${matchedFood.name}`;
        } else if (parsed.exactMl != null) {
          const ml = parsed.exactMl;
          factor = ml / matchedFood.gramsPerUnit;
          totalGrams = Math.round(ml);
          labelQty = parsed.unit === "l"
            ? `${formatQty(ml / 1000)}l ${matchedFood.name}`
            : `${formatQty(ml)}ml ${matchedFood.name}`;
        } else {
          factor = Math.max(0.1, parsed.qty || 1);
          totalGrams = Math.round(matchedFood.gramsPerUnit * factor);
          labelQty = matchedFood.unit === "100g"
            ? `${formatQty(totalGrams)}g ${matchedFood.name}`
            : `${formatQty(factor)} ${matchedFood.unit} ${matchedFood.name} (~${totalGrams}g)`;
        }

        return {
          foodId: matchedFood.id,
          label: labelQty,
          kcal: Math.round(matchedFood.kcal * factor),
          p: +(matchedFood.p * factor).toFixed(1),
          c: +(matchedFood.c * factor).toFixed(1),
          f: +(matchedFood.f * factor).toFixed(1),
          salt: +(getUnitSalt(matchedFood) * factor).toFixed(2),
          price: Math.round((matchedFood.price || 0) * factor),
          source: matchedFood.source || null,
          desc: matchedFood.desc || null
        };
      }

      function parseFoodInputText(text) {
        const parts = String(text || "").split(/(?:(?<!\d),|,(?!\d)|[+;])+/).map((s) => s.trim()).filter(Boolean);
        const results = [];
        for (const p of parts) {
          const parsed = parseSingleFoodPhrase(p);
          if (parsed) results.push(parsed);
        }
        return results;
      }

      /* ============================================================
         6B-2. TRA CỨU MÓN ĂN QUA SERVERLESS FUNCTION (/api/food-lookup)
         - Chỉ gọi khi người dùng bấm "+ Cộng vào nhật ký", không gọi khi gõ.
         - Hiện "ước tính", cho sửa, chỉ lưu & cộng vào nhật ký sau khi xác nhận.
      ============================================================ */
      let isLookingUpOnline = false;

      async function callServerFoodLookup(queryName) {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 16000);
        const isStaticPages = /\.github\.io$/i.test(window.location.hostname);
        const apiUrl = isStaticPages
          ? "https://bep-nha-minh-gamma.vercel.app/api/food-lookup"
          : "/api/food-lookup";
        try {
          const res = await fetch(apiUrl, {
            method: "POST",
            credentials: isStaticPages ? "omit" : "same-origin",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ query: queryName }),
            signal: ctrl.signal
          });
          let data = null;
          try { data = await res.json(); } catch {}
          if (!res.ok || (data && data.error === "lookup_error")) {
            return {
              ok: false,
              errorType: "connection",
              status: res.status,
              message: (data && data.message) || `Lỗi kết nối tra cứu (HTTP ${res.status}). Bạn có thể nhập tay bên dưới.`
            };
          }
          if (data && data.found && data.item) {
            return { ok: true, found: true, estimated: true, item: data.item };
          }
          return {
            ok: true,
            found: false,
            errorType: "not_found",
            message: (data && data.message) || "Không tìm thấy món này. Hãy nhập tay bên dưới."
          };
        } catch (err) {
          return {
            ok: false,
            offline: true,
            errorType: "connection",
            message: "Lỗi kết nối tra cứu (mất mạng hoặc quá thời gian chờ). Bạn có thể nhập tay bên dưới."
          };
        } finally {
          clearTimeout(timer);
        }
      }

      const quickCalInput = document.getElementById("quickCalInput");
      const calLogCard = document.getElementById("calLogCard");
      const diaryDatePicker = document.getElementById("diaryDatePicker");
      const mealTimeInput = document.getElementById("mealTimeInput");
      const liveClockLabel = document.getElementById("liveClockLabel");

      /* Date & Time Helpers (Local timezone safe) */
      function pad2(n) {
        return String(n).padStart(2, "0");
      }
      function toDateKey(dateObj) {
        return `${dateObj.getFullYear()}-${pad2(dateObj.getMonth() + 1)}-${pad2(dateObj.getDate())}`;
      }
      function parseDateKey(key) {
        const [y, m, d] = key.split("-").map(Number);
        return new Date(y, m - 1, d);
      }
      function formatDateVN(key) {
        const d = parseDateKey(key);
        const daysVN = ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
        return `${daysVN[d.getDay()]}, ${pad2(d.getDate())}/${pad2(d.getMonth() + 1)}/${d.getFullYear()}`;
      }
      function formatShortDateVN(key) {
        const [y, m, d] = key.split("-");
        return `${d}/${m}/${y}`;
      }
      function getCurrentHHMM() {
        const now = new Date();
        return `${pad2(now.getHours())}:${pad2(now.getMinutes())}`;
      }

      const todayKey = toDateKey(new Date());
      let selectedDateKey = todayKey;
      let calendarYear = Number(selectedDateKey.split("-")[0]) || new Date().getFullYear();
      let calendarMonth = (Number(selectedDateKey.split("-")[1]) || (new Date().getMonth() + 1)) - 1;
      let isMonthPickerOpen = false;
      let isFullYearOpen = false;
      let userEditedTime = false;

      let recentFoods = loadStore("bepAmRecentFoods", [
        "3 củ khoai",
        "2 quả trứng luộc",
        "1.5 chén cơm trắng",
        "200g ức gà",
        "1 tô phở bò",
        "1 ly cà phê sữa"
      ]);

      function renderQuickExampleChips() {
        const container = document.getElementById("quickExampleChips");
        container.innerHTML = recentFoods
          .slice(0, 6)
          .map((txt) => `<button type="button" class="example-chip" data-example="${txt.replace(/"/g, "&quot;")}">${txt}</button>`)
          .join("");
      }

      function rememberRecentFood(phrase) {
        const clean = phrase.trim();
        if (!clean) return;
        recentFoods = [clean, ...recentFoods.filter((x) => x.toLowerCase() !== clean.toLowerCase())].slice(0, 6);
        saveStore("bepAmRecentFoods", recentFoods);
        renderQuickExampleChips();
      }
      renderQuickExampleChips();

      diaryDatePicker.value = selectedDateKey;
      mealTimeInput.value = getCurrentHHMM();

      function updateLiveClock() {
        const now = new Date();
        const hhmm = `${pad2(now.getHours())}:${pad2(now.getMinutes())}`;
        const ss = pad2(now.getSeconds());
        liveClockLabel.textContent = `⏱ Bây giờ: ${hhmm}:${ss} · ${formatShortDateVN(toDateKey(now))}`;
        if (!userEditedTime) {
          mealTimeInput.value = hhmm;
        }
      }
      updateLiveClock();
      setInterval(updateLiveClock, 1000);

      mealTimeInput.addEventListener("input", () => {
        userEditedTime = true;
      });
      document.getElementById("btnNowTime").addEventListener("click", () => {
        userEditedTime = false;
        mealTimeInput.value = getCurrentHHMM();
      });

      /* Date-Keyed Food Diary Storage + Migrate old single-day storage */
      let foodLogByDate = {};
      try {
        foodLogByDate = JSON.parse(localStorage.getItem("bepAmFoodLogByDate") || "{}");
        const legacy = JSON.parse(localStorage.getItem("bepAmFoodLog") || "[]");
        if (Array.isArray(legacy) && legacy.length && !foodLogByDate[todayKey]) {
          foodLogByDate[todayKey] = legacy.map((it) => ({
            ...it,
            time: it.time || getCurrentHHMM(),
            dateKey: todayKey
          }));
          localStorage.setItem("bepAmFoodLogByDate", JSON.stringify(foodLogByDate));
          localStorage.removeItem("bepAmFoodLog");
        }
      } catch (e) {
        foodLogByDate = {};
      }

      function saveFoodLogStorage() {
        try {
          localStorage.setItem("bepAmFoodLogByDate", JSON.stringify(foodLogByDate));
        } catch (e) {}
      }

      function getLogForDate(key) {
        return Array.isArray(foodLogByDate[key]) ? foodLogByDate[key] : [];
      }

      function renderPreviewItem(item) {
        const titleEl = document.getElementById("calPreviewTitle");
        const kcalEl = document.getElementById("calPreviewKcal");
        const macrosEl = document.getElementById("calPreviewMacros");

        titleEl.textContent = item.label;
        kcalEl.textContent = `${item.kcal.toLocaleString("vi-VN")} kcal`;
        const priceHtml = item.price > 0 ? `<span style="color: var(--vg-ochre-deep);">Ước tính: <strong>~${formatVND(item.price)}</strong></span>` : "";
        const sourceHtml = item.source ? `<div style="width:100%; margin-top: 0.25rem;"><span class="online-badge">🌐 ${item.source}</span></div>` : "";
        const descHtml = item.desc ? `<div class="cal-online-desc" style="width:100%;"><strong>Giới thiệu:</strong> ${item.desc}</div>` : "";

        macrosEl.innerHTML = `
          <span>Đạm: <strong>${Number(item.p).toFixed(1).replace(/\.0$/, "")}g</strong></span>
          <span>Tinh bột: <strong>${Number(item.c).toFixed(1).replace(/\.0$/, "")}g</strong></span>
          <span>Chất béo: <strong>${Number(item.f).toFixed(1).replace(/\.0$/, "")}g</strong></span>
          <span>🧂 Muối: <strong>${Number(item.salt || 0).toFixed(2).replace(/\.?0+$/, "") || "0"}g</strong></span>
          ${priceHtml}
          ${sourceHtml}
          ${descHtml}
        `;
      }

      function renderFoodConfirmEditor({ rawText, parsed, foundItem, noticeText, isEstimated, errorType }) {
        const titleEl = document.getElementById("calPreviewTitle");
        const kcalEl = document.getElementById("calPreviewKcal");
        const macrosEl = document.getElementById("calPreviewMacros");
        const escHtml = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

        const baseName = foundItem ? foundItem.name : (parsed.name || rawText);
        const displayNameDefault = baseName.charAt(0).toUpperCase() + baseName.slice(1);
        const defaultServing = foundItem
          ? foundItem.serving
          : (parsed.exactGrams ? `${formatQty(parsed.exactGrams)}g` : (parsed.exactMl ? `${formatQty(parsed.exactMl)}ml` : (parsed.unit ? `1 ${parsed.unit}` : "1 phần")));
        const defaultGrams = foundItem
          ? (Number(foundItem.gramsPerUnit) || 100)
          : (parsed.exactGrams || parsed.exactMl || 100);

        const factor = foundItem
          ? (parsed.exactGrams ? parsed.exactGrams / Math.max(1, defaultGrams) : (parsed.exactMl ? parsed.exactMl / Math.max(1, defaultGrams) : (parsed.qty || 1)))
          : 1;

        const valKcal = foundItem ? Math.round(foundItem.kcal * factor) : "";
        const valP = foundItem ? +(foundItem.protein * factor).toFixed(1) : "";
        const valC = foundItem ? +(foundItem.carb * factor).toFixed(1) : "";
        const valF = foundItem ? +(foundItem.fat * factor).toFixed(1) : "";
        const valSalt = foundItem ? +(foundItem.salt * factor).toFixed(2) : "";

        if (foundItem) {
          titleEl.textContent = `${displayNameDefault} (ước tính)`;
          kcalEl.textContent = `~${valKcal} kcal`;
        } else if (errorType === "connection") {
          titleEl.textContent = `Lỗi kết nối tra cứu — Nhập tay "${rawText}"`;
          kcalEl.textContent = "Lỗi kết nối";
        } else {
          titleEl.textContent = `Không tìm thấy món "${rawText}"`;
          kcalEl.textContent = "Nhập tay";
        }

        const badgeHtml = foundItem
          ? `<div style="width:100%;margin-bottom:0.4rem;"><span class="online-badge">🌐 Ước tính · Nguồn: ${escHtml(foundItem.source)} — Kiểm tra/sửa rồi xác nhận</span></div>`
          : `<div style="width:100%;margin-bottom:0.4rem;color:var(--vg-sienna);font-size:0.8rem;">${escHtml(noticeText || (errorType === "connection" ? "Lỗi kết nối tra cứu. Bạn có thể nhập tay bên dưới." : "Không tìm thấy món này — hãy nhập tay (không tự bịa số)."))}</div>`;

        macrosEl.innerHTML = `
          ${badgeHtml}
          <div style="width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0.45rem;" id="lookupConfirmForm">
            <label style="grid-column:1/-1;font-size:0.76rem;color:var(--ink-secondary);display:flex;flex-direction:column;gap:0.18rem;">
              Tên món
              <input type="text" id="lcName" value="${escHtml(displayNameDefault)}" maxlength="90" style="width:100%;box-sizing:border-box;padding:0.42rem 0.6rem;border-radius:10px;border:1px solid rgba(45,83,138,0.24);font-family:inherit;font-size:0.84rem;" />
            </label>
            <label style="font-size:0.76rem;color:var(--ink-secondary);display:flex;flex-direction:column;gap:0.18rem;">
              Khẩu phần
              <input type="text" id="lcServing" value="${escHtml(defaultServing)}" maxlength="50" style="width:100%;box-sizing:border-box;padding:0.42rem 0.6rem;border-radius:10px;border:1px solid rgba(45,83,138,0.24);font-family:inherit;font-size:0.84rem;" />
            </label>
            <label style="font-size:0.76rem;color:var(--ink-secondary);display:flex;flex-direction:column;gap:0.18rem;">
              Calo (kcal) *
              <input type="number" id="lcKcal" min="0" max="5000" step="any" placeholder="Nhập kcal" value="${valKcal}" style="width:100%;box-sizing:border-box;padding:0.42rem 0.6rem;border-radius:10px;border:1px solid rgba(45,83,138,0.24);font-family:inherit;font-size:0.84rem;" />
            </label>
            <label style="font-size:0.76rem;color:var(--ink-secondary);display:flex;flex-direction:column;gap:0.18rem;">
              Đạm / Protein (g)
              <input type="number" id="lcProtein" min="0" max="300" step="0.1" placeholder="0" value="${valP}" style="width:100%;box-sizing:border-box;padding:0.42rem 0.6rem;border-radius:10px;border:1px solid rgba(45,83,138,0.24);font-family:inherit;font-size:0.84rem;" />
            </label>
            <label style="font-size:0.76rem;color:var(--ink-secondary);display:flex;flex-direction:column;gap:0.18rem;">
              Tinh bột / Carb (g)
              <input type="number" id="lcCarb" min="0" max="400" step="0.1" placeholder="0" value="${valC}" style="width:100%;box-sizing:border-box;padding:0.42rem 0.6rem;border-radius:10px;border:1px solid rgba(45,83,138,0.24);font-family:inherit;font-size:0.84rem;" />
            </label>
            <label style="font-size:0.76rem;color:var(--ink-secondary);display:flex;flex-direction:column;gap:0.18rem;">
              Chất béo / Fat (g)
              <input type="number" id="lcFat" min="0" max="300" step="0.1" placeholder="0" value="${valF}" style="width:100%;box-sizing:border-box;padding:0.42rem 0.6rem;border-radius:10px;border:1px solid rgba(45,83,138,0.24);font-family:inherit;font-size:0.84rem;" />
            </label>
            <label style="font-size:0.76rem;color:var(--ink-secondary);display:flex;flex-direction:column;gap:0.18rem;">
              Muối (g)
              <input type="number" id="lcSalt" min="0" max="30" step="0.05" placeholder="0" value="${valSalt}" style="width:100%;box-sizing:border-box;padding:0.42rem 0.6rem;border-radius:10px;border:1px solid rgba(45,83,138,0.24);font-family:inherit;font-size:0.84rem;" />
            </label>
            <div style="grid-column:1/-1;display:flex;gap:0.45rem;flex-wrap:wrap;margin-top:0.2rem;">
              <button type="button" class="btn btn-cypress" id="btnConfirmLookupFood" style="padding:0.46rem 0.95rem;font-size:0.82rem;">✓ Xác nhận &amp; Cộng vào nhật ký</button>
              <button type="button" class="btn btn-secondary" id="btnCancelLookupFood" style="padding:0.46rem 0.85rem;font-size:0.82rem;">Hủy</button>
            </div>
          </div>
        `;

        const cancelBtn = document.getElementById("btnCancelLookupFood");
        if (cancelBtn) {
          cancelBtn.addEventListener("click", () => updateLiveCalPreview());
        }

        const confirmBtn = document.getElementById("btnConfirmLookupFood");
        if (confirmBtn) {
          confirmBtn.addEventListener("click", () => {
            const finalName = (document.getElementById("lcName").value || "").trim();
            const finalServing = (document.getElementById("lcServing").value || "1 phần").trim();
            const rawKcalStr = document.getElementById("lcKcal").value.trim();
            const kcalVal = rawKcalStr === "" ? NaN : Number(rawKcalStr);
            if (!finalName) {
              showToast("Vui lòng nhập tên món.");
              return;
            }
            if (!Number.isFinite(kcalVal) || kcalVal < 0 || kcalVal > 5000) {
              showToast("Vui lòng nhập số kcal hợp lệ (0–5000).");
              return;
            }
            const pVal = Math.max(0, Number(document.getElementById("lcProtein").value) || 0);
            const cVal = Math.max(0, Number(document.getElementById("lcCarb").value) || 0);
            const fVal = Math.max(0, Number(document.getElementById("lcFat").value) || 0);
            const saltVal = Math.max(0, Number(document.getElementById("lcSalt").value) || 0);

            const normFn = window.Bep2Matcher ? window.Bep2Matcher.normalizeName : (s) => String(s || "").trim().toLowerCase();
            const aliasesSet = new Set([normFn(finalName)]);
            if (parsed.name) aliasesSet.add(normFn(parsed.name));
            const cleanAsciiKey = normalizeVi(parsed.name || finalName);

            const baseFactor = Math.max(0.1, factor || 1);
            const entry = {
              id: "saved-" + cleanAsciiKey.replace(/[^a-z0-9]+/g, "-"),
              name: finalName,
              unit: finalServing,
              gramsPerUnit: defaultGrams,
              kcal: Math.round(kcalVal / baseFactor),
              p: +(pVal / baseFactor).toFixed(1),
              c: +(cVal / baseFactor).toFixed(1),
              f: +(fVal / baseFactor).toFixed(1),
              salt: +(saltVal / baseFactor).toFixed(2),
              price: 0,
              exactAliases: Array.from(aliasesSet),
              keys: [cleanAsciiKey],
              source: foundItem ? `Ước tính · ${foundItem.source}` : "Tự nhập & đã lưu"
            };
            customFoods = [entry, ...customFoods.filter((c) => c.id !== entry.id)].slice(0, 80);
            saveStore("bepAmCustomFoods", customFoods);

            const logLabel = parsed.hasQty ? `${rawText} (${finalName})` : `${finalServing} ${finalName}`;
            addItemsToSelectedDate([{
              foodId: entry.id,
              label: isEstimated ? `${logLabel} (ước tính)` : logLabel,
              kcal: Math.round(kcalVal),
              p: +pVal.toFixed(1),
              c: +cVal.toFixed(1),
              f: +fVal.toFixed(1),
              salt: +saltVal.toFixed(2),
              price: 0,
              source: entry.source
            }]);
            rememberRecentFood(rawText);
            quickCalInput.value = "";
            updateLiveCalPreview();
            if (window.Bep2Nutrition) window.Bep2Nutrition.renderDailyFiberBadge();
            if (window.Bep2Bus) window.Bep2Bus.emit("nutrition:logged", { kcal: Math.round(kcalVal) });
            showToast(`✓ Đã xác nhận & lưu "${finalName}" (+${Math.round(kcalVal)} kcal). Lần sau sẽ dùng dữ liệu đã lưu!`);
          });
        }
      }

      async function handleOnlineLookupFlow(rawText) {
        if (isLookingUpOnline) return;
        const parsed = window.Bep2Matcher
          ? window.Bep2Matcher.parseQtyUnitName(rawText)
          : { name: rawText.trim(), qty: 1, hasQty: false, unit: null, exactGrams: null, exactMl: null };
        const queryName = (parsed.name || rawText).trim();
        if (!queryName || queryName.length < 2) {
          showToast("Hãy nhập tên món từ 2 ký tự trở lên.");
          return;
        }

        const submitBtn = document.querySelector('#quickCalForm button[type="submit"]');
        const prevBtnText = submitBtn ? submitBtn.textContent : "+ Cộng vào nhật ký";
        const titleEl = document.getElementById("calPreviewTitle");
        const kcalEl = document.getElementById("calPreviewKcal");
        const macrosEl = document.getElementById("calPreviewMacros");

        isLookingUpOnline = true;
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "Đang tra cứu...";
        }
        titleEl.textContent = `Đang tra cứu "${queryName}"...`;
        kcalEl.textContent = "...";
        macrosEl.innerHTML = `<span class="online-badge">⏳ Đang tra cứu...</span>`;

        try {
          const resp = await callServerFoodLookup(queryName);
          if (resp.ok && resp.found && resp.item) {
            renderFoodConfirmEditor({ rawText, parsed, foundItem: resp.item, isEstimated: true });
          } else {
            renderFoodConfirmEditor({
              rawText,
              parsed,
              foundItem: null,
              noticeText: resp.message,
              isEstimated: false,
              errorType: resp.errorType || (resp.ok ? "not_found" : "connection")
            });
          }
        } finally {
          isLookingUpOnline = false;
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = prevBtnText;
          }
        }
      }

      function updateLiveCalPreview() {
        const rawVal = quickCalInput.value.trim();
        const titleEl = document.getElementById("calPreviewTitle");
        const kcalEl = document.getElementById("calPreviewKcal");
        const macrosEl = document.getElementById("calPreviewMacros");

        if (!rawVal) {
          titleEl.textContent = "Nhập món ăn để xem calo ngay";
          kcalEl.textContent = "0 kcal";
          macrosEl.innerHTML = `<span>Gõ số lượng + tên món ăn ở ô trên hoặc nhấn gợi ý nhanh.</span>`;
          return;
        }

        const parsedList = parseFoodInputText(rawVal);

        if (!parsedList.length) {
          // KHÔNG gọi mạng khi đang gõ — chỉ tra khi người dùng bấm "+ Cộng vào nhật ký"
          titleEl.textContent = `Chưa có sẵn "${rawVal}"`;
          kcalEl.textContent = "Tra khi bấm cộng";
          macrosEl.innerHTML = `<span>Bấm <strong>"+ Cộng vào nhật ký"</strong> để tra cứu trên mạng hoặc nhập tay.</span>`;
          return;
        }

        if (parsedList.length === 1) {
          renderPreviewItem(parsedList[0]);
          return;
        }

        const sumKcal = parsedList.reduce((a, b) => a + b.kcal, 0);
        const sumP = parsedList.reduce((a, b) => a + b.p, 0);
        const sumC = parsedList.reduce((a, b) => a + b.c, 0);
        const sumF = parsedList.reduce((a, b) => a + b.f, 0);
        const sumSalt = parsedList.reduce((a, b) => a + (b.salt || 0), 0);
        const sumPrice = parsedList.reduce((a, b) => a + b.price, 0);

        titleEl.textContent = parsedList.map((i) => i.label).join(" + ");
        kcalEl.textContent = `${sumKcal.toLocaleString("vi-VN")} kcal`;
        macrosEl.innerHTML = `
          <span>Đạm: <strong>${sumP.toFixed(1).replace(/\.0$/, "")}g</strong></span>
          <span>Tinh bột: <strong>${sumC.toFixed(1).replace(/\.0$/, "")}g</strong></span>
          <span>Chất béo: <strong>${sumF.toFixed(1).replace(/\.0$/, "")}g</strong></span>
          <span>🧂 Muối: <strong>${sumSalt.toFixed(2).replace(/\.?0+$/, "") || "0"}g</strong></span>
          ${sumPrice > 0 ? `<span style="color: var(--vg-ochre-deep);">Ước tính: <strong>~${formatVND(sumPrice)}</strong></span>` : ""}
        `;
      }

      /* ============================================================
         6C. VIETNAMESE HOLIDAYS, FIREWORKS ENGINE & COMPACT CALENDAR
      ============================================================ */
      const FIXED_VN_HOLIDAYS = {
        "01-01": { name: "Tết Dương Lịch", icon: "🎉", wish: "Chúc mừng năm mới an khang, mạnh khỏe và tập luyện bền bỉ!" },
        "02-14": { name: "Lễ Tình Nhân 14/2", icon: "💝", wish: "Chúc một ngày Valentine ngọt ngào, ấm áp bên người thương!" },
        "03-08": { name: "Quốc tế Phụ nữ 8/3", icon: "💐", wish: "Chúc mừng ngày 8/3! Chúc phái đẹp luôn rạng rỡ và khỏe mạnh!" },
        "04-30": { name: "Giải phóng miền Nam 30/4", icon: "🇻🇳", wish: "Kỷ niệm 30/4 — Chúc kỳ nghỉ lễ sum vầy và nhiều niềm vui!" },
        "05-01": { name: "Quốc tế Lao động 1/5", icon: "✨", wish: "Chúc mừng ngày 1/5! Nghỉ ngơi thật thư giãn bên gia đình nhé!" },
        "06-01": { name: "Quốc tế Thiếu nhi 1/6", icon: "🎈", wish: "Chúc các bé 1/6 vui khỏe, hay ăn chóng lớn!" },
        "06-28": { name: "Ngày Gia đình Việt Nam 28/6", icon: "🏡", wish: "Chúc mừng Ngày Gia đình Việt Nam — Mâm cơm nhà luôn ấm áp sum vầy!" },
        "09-02": { name: "Quốc khánh Việt Nam 2/9", icon: "🇻🇳", wish: "Chào mừng Quốc khánh 2/9! Tự hào Việt Nam, nghỉ lễ thật trọn vẹn!" },
        "10-20": { name: "Ngày Phụ nữ Việt Nam 20/10", icon: "🌸", wish: "Chúc mừng 20/10! Mọi người phụ nữ Việt luôn hạnh phúc và xinh đẹp!" },
        "11-20": { name: "Ngày Nhà giáo Việt Nam 20/11", icon: "🌺", wish: "Tri ân thầy cô nhân ngày Nhà giáo Việt Nam 20/11!" },
        "12-24": { name: "Đêm Giáng Sinh (Noel)", icon: "🎄", wish: "Chúc Đêm Giáng Sinh an lành và ấm áp bên mâm cơm gia đình!" },
        "12-25": { name: "Lễ Giáng Sinh 25/12", icon: "🎄", wish: "Giáng Sinh an lành, ấm áp và tràn đầy tiếng cười!" }
      };

      // Các ngày lễ Âm lịch Việt Nam quy đổi chuẩn sang Dương lịch (2025 - 2028)
      const LUNAR_VN_HOLIDAYS = {
        "2025-01-28": { name: "Đêm Giao Thừa Ất Tỵ", icon: "🎆", wish: "Chào đón Giao Thừa Ất Tỵ thật rực rỡ bên gia đình!" },
        "2025-01-29": { name: "Mùng 1 Tết Nguyên Đán", icon: "🧧", wish: "Chúc Mừng Năm Mới Ất Tỵ! Vạn sự như ý, dồi dào sức khỏe!" },
        "2025-01-30": { name: "Mùng 2 Tết Nguyên Đán", icon: "🧧", wish: "Mùng 2 Tết vui vầy sum họp bên gia đình!" },
        "2025-01-31": { name: "Mùng 3 Tết Nguyên Đán", icon: "🧧", wish: "Mùng 3 Tết an khang, tràn đầy năng lượng!" },
        "2025-04-07": { name: "Giỗ Tổ Hùng Vương (10/3 ÂL)", icon: "🇻🇳", wish: "Uống nước nhớ nguồn — Giỗ Tổ Hùng Vương 10/3 Âm lịch!" },
        "2025-10-06": { name: "Tết Trung Thu (15/8 ÂL)", icon: "🏮", wish: "Chúc Tết Trung Thu đoàn viên, trăng tròn viên mãn!" },

        "2026-02-10": { name: "Ông Công Ông Táo (23 Chạp)", icon: "🎏", wish: "Tết Ông Công Ông Táo ấm cúng, chuẩn bị đón Xuân Bính Ngọ!" },
        "2026-02-16": { name: "Đêm Giao Thừa Bính Ngọ", icon: "🎆", wish: "Chào đón Giao Thừa Bính Ngọ rực rỡ pháo hoa!" },
        "2026-02-17": { name: "Mùng 1 Tết Nguyên Đán", icon: "🧧", wish: "Chúc Mừng Năm Mới Bính Ngọ! Mã đáo thành công, sức khỏe dồi dào!" },
        "2026-02-18": { name: "Mùng 2 Tết Nguyên Đán", icon: "🧧", wish: "Mùng 2 Tết sum vầy, cơm nhà ấm cúng!" },
        "2026-02-19": { name: "Mùng 3 Tết Nguyên Đán", icon: "🧧", wish: "Mùng 3 Tết ngập tràn niềm vui và may mắn!" },
        "2026-04-26": { name: "Giỗ Tổ Hùng Vương (10/3 ÂL)", icon: "🇻🇳", wish: "Giỗ Tổ Hùng Vương 10/3 Âm lịch — Hướng về cội nguồn dân tộc!" },
        "2026-09-25": { name: "Tết Trung Thu (15/8 ÂL)", icon: "🏮", wish: "Chúc mừng Tết Trung Thu đoàn viên, phá cỗ thật vui!" },

        "2027-01-30": { name: "Ông Công Ông Táo (23 Chạp)", icon: "🎏", wish: "Tết Ông Công Ông Táo ấm áp, đón xuân Đinh Mùi!" },
        "2027-02-05": { name: "Đêm Giao Thừa Đinh Mùi", icon: "🎆", wish: "Chào đón Giao Thừa Đinh Mùi rực rỡ!" },
        "2027-02-06": { name: "Mùng 1 Tết Nguyên Đán", icon: "🧧", wish: "Chúc Mừng Năm Mới Đinh Mùi! Bình an, hạnh phúc và khỏe đẹp!" },
        "2027-02-07": { name: "Mùng 2 Tết Nguyên Đán", icon: "🧧", wish: "Mùng 2 Tết vui vẻ bên người thân!" },
        "2027-02-08": { name: "Mùng 3 Tết Nguyên Đán", icon: "🧧", wish: "Mùng 3 Tết tràn đầy năng lượng tích cực!" },
        "2027-04-16": { name: "Giỗ Tổ Hùng Vương (10/3 ÂL)", icon: "🇻🇳", wish: "Giỗ Tổ Hùng Vương 10/3 Âm lịch!" },
        "2027-09-15": { name: "Tết Trung Thu (15/8 ÂL)", icon: "🏮", wish: "Chúc Tết Trung Thu trăng rằm sum vầy!" },

        "2028-01-19": { name: "Ông Công Ông Táo (23 Chạp)", icon: "🎏", wish: "Tết Ông Công Ông Táo ấm cúng!" },
        "2028-01-26": { name: "Mùng 1 Tết Nguyên Đán", icon: "🧧", wish: "Chúc Mừng Năm Mới Mậu Thân an khang thịnh vượng!" },
        "2028-01-27": { name: "Mùng 2 Tết Nguyên Đán", icon: "🧧", wish: "Mùng 2 Tết sum họp gia đình!" },
        "2028-01-28": { name: "Mùng 3 Tết Nguyên Đán", icon: "🧧", wish: "Mùng 3 Tết vui khỏe bình an!" },
        "2028-04-04": { name: "Giỗ Tổ Hùng Vương (10/3 ÂL)", icon: "🇻🇳", wish: "Giỗ Tổ Hùng Vương 10/3 Âm lịch!" },
        "2028-10-03": { name: "Tết Trung Thu (15/8 ÂL)", icon: "🏮", wish: "Chúc Tết Trung Thu sum vầy viên mãn!" }
      };

      function getVietnameseHoliday(dateKey) {
        if (LUNAR_VN_HOLIDAYS[dateKey]) return LUNAR_VN_HOLIDAYS[dateKey];
        const mmdd = dateKey.slice(5);
        return FIXED_VN_HOLIDAYS[mmdd] || null;
      }

      /* Fireworks Canvas Animation */
      const fwCanvas = document.getElementById("fireworksCanvas");
      const fwCtx = fwCanvas.getContext("2d");
      const holidayBannerEl = document.getElementById("holidayBanner");
      let fwParticles = [];
      let fwRockets = [];
      let fwAnimId = null;
      let fwBannerTimer = null;

      function resizeFireworksCanvas() {
        fwCanvas.width = window.innerWidth;
        fwCanvas.height = window.innerHeight;
      }
      window.addEventListener("resize", resizeFireworksCanvas);

      function spawnBurst(x, y) {
        const colors = ["#FFD54F", "#FF5252", "#64B5F6", "#FF9800", "#FFF8E1", "#FF80AB", "#69F0AE"];
        const mainColor = colors[Math.floor(Math.random() * colors.length)];
        const count = 58 + Math.floor(Math.random() * 24);
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
          const speed = 2.2 + Math.random() * 4.8;
          fwParticles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            decay: 0.013 + Math.random() * 0.012,
            size: 2 + Math.random() * 2.4,
            color: Math.random() > 0.35 ? mainColor : colors[Math.floor(Math.random() * colors.length)]
          });
        }
      }

      function animateFireworks() {
        fwCtx.globalCompositeOperation = "destination-out";
        fwCtx.fillStyle = "rgba(0, 0, 0, 0.18)";
        fwCtx.fillRect(0, 0, fwCanvas.width, fwCanvas.height);
        fwCtx.globalCompositeOperation = "lighter";

        for (let i = fwRockets.length - 1; i >= 0; i--) {
          const r = fwRockets[i];
          r.x += r.vx;
          r.y += r.vy;
          r.vy += 0.12;

          fwCtx.beginPath();
          fwCtx.arc(r.x, r.y, 3, 0, Math.PI * 2);
          fwCtx.fillStyle = "#FFF8E1";
          fwCtx.fill();

          if (r.vy >= 0 || r.y <= r.targetY) {
            spawnBurst(r.x, r.y);
            fwRockets.splice(i, 1);
          }
        }

        for (let i = fwParticles.length - 1; i >= 0; i--) {
          const p = fwParticles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.vx *= 0.982;
          p.vy = p.vy * 0.982 + 0.065;
          p.alpha -= p.decay;

          if (p.alpha <= 0.02) {
            fwParticles.splice(i, 1);
            continue;
          }

          fwCtx.save();
          fwCtx.globalAlpha = Math.max(0, p.alpha);
          fwCtx.beginPath();
          fwCtx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          fwCtx.fillStyle = p.color;
          fwCtx.shadowColor = p.color;
          fwCtx.shadowBlur = 10;
          fwCtx.fill();
          fwCtx.restore();
        }

        if (fwRockets.length > 0 || fwParticles.length > 0) {
          fwAnimId = requestAnimationFrame(animateFireworks);
        } else {
          fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
          fwCanvas.style.display = "none";
          fwAnimId = null;
        }
      }

      function launchFireworks(holiday) {
        holidayBannerEl.textContent = `🎆 ${holiday.icon} ${holiday.name} — ${holiday.wish}`;
        holidayBannerEl.classList.add("show");
        clearTimeout(fwBannerTimer);
        fwBannerTimer = setTimeout(() => holidayBannerEl.classList.remove("show"), 3800);

        if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          return;
        }

        resizeFireworksCanvas();
        fwCanvas.style.display = "block";

        const waveCount = 6;
        for (let i = 0; i < waveCount; i++) {
          setTimeout(() => {
            const startX = fwCanvas.width * (0.18 + Math.random() * 0.64);
            const targetY = fwCanvas.height * (0.16 + Math.random() * 0.34);
            const speedY = -(9.5 + Math.random() * 3.8);
            fwRockets.push({
              x: startX,
              y: fwCanvas.height + 8,
              vx: (Math.random() - 0.5) * 2.2,
              vy: speedY,
              targetY
            });
            if (!fwAnimId) {
              fwAnimId = requestAnimationFrame(animateFireworks);
            }
          }, i * 280);
        }
      }

      function isLeapYear(y) {
        return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
      }

      const MONTH_NAMES_VN = [
        "Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4",
        "Tháng 5", "Tháng 6", "Tháng 7", "Tháng 8",
        "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"
      ];
      const WEEKDAYS_VN = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

      function buildMonthMarkup(year, monthIdx) {
        const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
        const firstWeekday = (new Date(year, monthIdx, 1).getDay() + 6) % 7;
        let monthLogged = 0;
        let cellsHtml = "";
        const holidaysInMonth = [];

        for (let e = 0; e < firstWeekday; e++) {
          cellsHtml += `<span class="day-cell empty" aria-hidden="true"></span>`;
        }

        for (let day = 1; day <= daysInMonth; day++) {
          const key = `${year}-${pad2(monthIdx + 1)}-${pad2(day)}`;
          const items = getLogForDate(key);
          const dayKcal = items.reduce((a, b) => a + b.kcal, 0);
          const holiday = getVietnameseHoliday(key);
          if (holiday) holidaysInMonth.push({ key, day, ...holiday });

          let statusCls = "";
          if (items.length > 0) {
            monthLogged++;
            const ratio = dayKcal / Math.max(1, currentTargetKcal);
            if (ratio > 1.05) statusCls = "has-over";
            else if (ratio >= 0.8) statusCls = "has-ok";
            else statusCls = "has-low";
          }

          const holidayCls = holiday ? "is-holiday" : "";
          const todayCls = key === todayKey ? "is-today" : "";
          const selectedCls = key === selectedDateKey ? "is-selected" : "";
          const holidayNote = holiday ? ` · ★ ${holiday.icon} ${holiday.name}` : "";
          const tooltip = items.length
            ? `${formatShortDateVN(key)} · ${dayKcal.toLocaleString("vi-VN")} kcal (${items.length} món)${holidayNote}`
            : `${formatShortDateVN(key)} · Chưa ghi món${holidayNote}`;

          cellsHtml += `<button type="button" class="day-cell ${statusCls} ${holidayCls} ${todayCls} ${selectedCls}" data-date-key="${key}" title="${tooltip}" aria-label="${tooltip}">${day}</button>`;
        }

        return {
          daysInMonth,
          monthLogged,
          holidaysInMonth,
          html: `
            <div class="month-card-title">
              <strong>${MONTH_NAMES_VN[monthIdx]} / ${year}</strong>
              <span>${monthLogged}/${daysInMonth} ngày đã ghi</span>
            </div>
            <div class="month-weekdays">${WEEKDAYS_VN.map((w) => `<span>${w}</span>`).join("")}</div>
            <div class="month-days-grid">${cellsHtml}</div>
          `
        };
      }

      function bindCalendarDayEvents(container) {
        container.querySelectorAll(".day-cell[data-date-key]").forEach((cell) => {
          cell.addEventListener("click", () => {
            const key = cell.dataset.dateKey;
            const holiday = getVietnameseHoliday(key);
            if (holiday) {
              launchFireworks(holiday);
            }
            selectDiaryDate(key, true);
          });
          cell.addEventListener("mouseenter", () => {
            document.getElementById("calendarHoverHint").textContent = cell.title;
          });
        });
      }

      function renderYearCalendar() {
        const totalDaysInYear = isLeapYear(calendarYear) ? 366 : 365;
        document.getElementById("calYearLabel").textContent = String(calendarYear);
        document.getElementById("pickerYearText").textContent = String(calendarYear);
        document.getElementById("yearStatDaysLabel").textContent = `Đã ghi năm ${calendarYear}`;
        document.getElementById("calCurrentMonthLabel").textContent = `${MONTH_NAMES_VN[calendarMonth]} / ${calendarYear}`;

        // Compute yearly stats across all 12 months & build picker counts
        let loggedDaysCount = 0;
        let onTargetDaysCount = 0;
        let sumLoggedKcal = 0;
        const monthCounts = [];

        for (let m = 0; m < 12; m++) {
          const daysInM = new Date(calendarYear, m + 1, 0).getDate();
          let mLogged = 0;
          for (let d = 1; d <= daysInM; d++) {
            const key = `${calendarYear}-${pad2(m + 1)}-${pad2(d)}`;
            const items = getLogForDate(key);
            if (items.length > 0) {
              loggedDaysCount++;
              mLogged++;
              const kcal = items.reduce((a, b) => a + b.kcal, 0);
              sumLoggedKcal += kcal;
              const ratio = kcal / Math.max(1, currentTargetKcal);
              if (ratio >= 0.8 && ratio <= 1.05) onTargetDaysCount++;
            }
          }
          monthCounts.push({ logged: mLogged, total: daysInM });
        }

        // Render 12-month picker drawer (only visible when toggled open)
        const pickerDrawer = document.getElementById("monthPickerDrawer");
        const pickerGrid = document.getElementById("monthPickerGrid");
        const togglePickerBtn = document.getElementById("btnToggleMonthPicker");
        pickerDrawer.classList.toggle("hidden", !isMonthPickerOpen);
        togglePickerBtn.setAttribute("aria-expanded", String(isMonthPickerOpen));

        pickerGrid.innerHTML = MONTH_NAMES_VN.map((mName, idx) => `
          <button type="button" class="month-pick-btn ${idx === calendarMonth ? "active" : ""}" data-pick-month="${idx}">
            <strong>${mName}</strong>
            <small>${monthCounts[idx].logged}/${monthCounts[idx].total} ngày ghi</small>
          </button>
        `).join("");

        pickerGrid.querySelectorAll("[data-pick-month]").forEach((btn) => {
          btn.addEventListener("click", () => {
            calendarMonth = Number(btn.dataset.pickMonth);
            isMonthPickerOpen = false;
            isFullYearOpen = false;
            renderYearCalendar();
          });
        });

        // Toggle compact single-month vs full 12-month view
        const compactWrap = document.getElementById("calCompactWrap");
        const singleBox = document.getElementById("calSingleMonthBox");
        const fullGrid = document.getElementById("yearMonthsGrid");
        const btnToggleFull = document.getElementById("btnToggleFullYear");

        if (isFullYearOpen) {
          compactWrap.classList.add("view-hidden");
          fullGrid.classList.remove("hidden");
          btnToggleFull.textContent = "Thu gọn về 1 tháng";
          fullGrid.innerHTML = MONTH_NAMES_VN.map((_, idx) => {
            const built = buildMonthMarkup(calendarYear, idx);
            return `<div class="month-card">${built.html}</div>`;
          }).join("");
          bindCalendarDayEvents(fullGrid);
        } else {
          compactWrap.classList.remove("view-hidden");
          fullGrid.classList.add("hidden");
          btnToggleFull.textContent = "Xem cả 12 tháng";
          const builtSingle = buildMonthMarkup(calendarYear, calendarMonth);
          singleBox.innerHTML = builtSingle.html;
          bindCalendarDayEvents(singleBox);

          const holidaysStrip = document.getElementById("monthHolidaysStrip");
          if (builtSingle.holidaysInMonth.length) {
            holidaysStrip.style.display = "flex";
            holidaysStrip.innerHTML = builtSingle.holidaysInMonth
              .map((h) => `<button type="button" class="holiday-chip" data-holiday-key="${h.key}"><span>${h.icon}</span><span>${pad2(h.day)}/${pad2(calendarMonth + 1)} · ${h.name}</span></button>`)
              .join("");
            holidaysStrip.querySelectorAll("[data-holiday-key]").forEach((btn) => {
              btn.addEventListener("click", () => {
                const key = btn.dataset.holidayKey;
                const hol = getVietnameseHoliday(key);
                if (hol) launchFireworks(hol);
                selectDiaryDate(key, true);
              });
            });
          } else {
            holidaysStrip.style.display = "none";
            holidaysStrip.innerHTML = "";
          }
        }

        // Streak & summary stats
        let streak = 0;
        const cursor = parseDateKey(todayKey);
        if (getLogForDate(toDateKey(cursor)).length === 0) {
          cursor.setDate(cursor.getDate() - 1);
        }
        while (getLogForDate(toDateKey(cursor)).length > 0 && streak < 400) {
          streak++;
          cursor.setDate(cursor.getDate() - 1);
        }

        const avgKcal = loggedDaysCount > 0 ? Math.round(sumLoggedKcal / loggedDaysCount) : 0;
        document.getElementById("statLoggedDays").textContent = `${loggedDaysCount} / ${totalDaysInYear}`;
        document.getElementById("statOnTargetDays").textContent = `${onTargetDaysCount} ngày`;
        document.getElementById("statStreakDays").textContent = `${streak} ngày`;
        document.getElementById("statAvgKcal").textContent = `${avgKcal.toLocaleString("vi-VN")} kcal`;
      }

      function selectDiaryDate(dateKey, scrollToDiary = false) {
        selectedDateKey = dateKey;
        diaryDatePicker.value = dateKey;
        userPrefs.selectedDateKey = dateKey;
        saveStore("bepAmPrefs", userPrefs);
        const [yr, mo] = dateKey.split("-").map(Number);
        calendarYear = yr;
        calendarMonth = mo - 1;
        renderFoodLog();
        if (scrollToDiary) {
          triggerGlassFlash(calLogCard);
          calLogCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      }

      function renderFoodLog() {
        const listEl = document.getElementById("foodLogList");
        const dayItems = getLogForDate(selectedDateKey);

        const isToday = selectedDateKey === todayKey;
        document.getElementById("logCardHeading").textContent = isToday
          ? "Nhật ký Calo hôm nay"
          : `Nhật ký ngày ${formatShortDateVN(selectedDateKey)}`;
        document.getElementById("selectedDateReadable").textContent = formatDateVN(selectedDateKey);

        const diaryHolidayEl = document.getElementById("diaryHolidayBanner");
        const activeHoliday = getVietnameseHoliday(selectedDateKey);
        if (activeHoliday) {
          diaryHolidayEl.textContent = `🎆 ${activeHoliday.icon} ${activeHoliday.name} — ${activeHoliday.wish}`;
          diaryHolidayEl.classList.add("show");
        } else {
          diaryHolidayEl.classList.remove("show");
          diaryHolidayEl.textContent = "";
        }

        const totalKcal = dayItems.reduce((a, b) => a + b.kcal, 0);
        const totalP = dayItems.reduce((a, b) => a + b.p, 0);
        const totalC = dayItems.reduce((a, b) => a + b.c, 0);
        const totalF = dayItems.reduce((a, b) => a + b.f, 0);
        const totalSalt = dayItems.reduce((a, b) => a + (Number(b.salt) || 0), 0);
        const totalPrice = dayItems.reduce((a, b) => a + (b.price || 0), 0);

        document.getElementById("logTotalKcal").textContent = `${totalKcal.toLocaleString("vi-VN")} kcal`;
        document.getElementById("logTargetKcal").textContent = `${currentTargetKcal.toLocaleString("vi-VN")} kcal`;

        const diff = currentTargetKcal - totalKcal;
        const remainEl = document.getElementById("logRemainText");
        const barEl = document.getElementById("logProgressBar");
        const pct = Math.min(100, Math.round((totalKcal / Math.max(1, currentTargetKcal)) * 100));

        barEl.style.width = pct + "%";
        if (diff >= 0) {
          remainEl.textContent = `Còn lại ${diff.toLocaleString("vi-VN")} kcal`;
          remainEl.style.color = "var(--vg-cypress)";
          barEl.classList.remove("over");
        } else {
          remainEl.textContent = `Vượt ${Math.abs(diff).toLocaleString("vi-VN")} kcal mục tiêu`;
          remainEl.style.color = "var(--vg-sienna)";
          barEl.classList.add("over");
        }

        // Cập nhật thanh tiến độ Lượng muối nạp vào hôm nay
        const saltFmt = totalSalt.toFixed(1).replace(/\.0$/, "");
        const saltTargetFmt = currentTargetSaltG.toFixed(1).replace(/\.0$/, "");
        const saltDiff = currentTargetSaltG - totalSalt;
        const saltStatusEl = document.getElementById("logSaltStatus");
        const saltBarEl = document.getElementById("logSaltBar");
        const saltPct = Math.min(100, Math.round((totalSalt / Math.max(0.5, currentTargetSaltG)) * 100));

        document.getElementById("logTotalSalt").textContent = `${saltFmt}g`;
        document.getElementById("logTargetSalt").textContent = `${saltTargetFmt}g`;
        saltBarEl.style.width = saltPct + "%";
        if (saltDiff >= 0) {
          saltStatusEl.textContent = `Còn ${saltDiff.toFixed(1).replace(/\.0$/, "")}g`;
          saltStatusEl.style.color = "var(--vg-cobalt)";
          saltBarEl.classList.remove("over");
        } else {
          saltStatusEl.textContent = `Dư ${Math.abs(saltDiff).toFixed(1).replace(/\.0$/, "")}g (hạn chế mặn)`;
          saltStatusEl.style.color = "var(--vg-sienna)";
          saltBarEl.classList.add("over");
        }

        document.getElementById("logSumP").textContent = `${Math.round(totalP)}g`;
        document.getElementById("logSumC").textContent = `${Math.round(totalC)}g`;
        document.getElementById("logSumF").textContent = `${Math.round(totalF)}g`;
        document.getElementById("logSumCost").textContent = formatVND(totalPrice);

        if (!dayItems.length) {
          listEl.innerHTML = `<li style="font-size: 0.86rem; color: var(--ink-muted); padding: 0.6rem 0;">Chưa có món nào trong ngày ${formatShortDateVN(selectedDateKey)}. Hãy nhập món và bấm <strong>"+ Cộng vào nhật ký"</strong> nhé!</li>`;
        } else {
          listEl.innerHTML = dayItems
            .map((item, idx) => `
              <li class="food-log-item" style="flex-direction: column; align-items: stretch;">
                <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.6rem;">
                  <div>
                    <div><span class="log-time-badge">⏱ ${item.time || "12:00"}</span><strong>${item.label}</strong></div>
                    <small>Đạm ${item.p}g · Tinh bột ${item.c}g · Béo ${item.f}g · 🧂 ${Number(item.salt || 0).toFixed(1).replace(/\.0$/, "")}g</small>
                  </div>
                  <div class="food-log-right">
                    ${Number(item.p) >= 5 ? `<button type="button" class="swap-inline-btn" data-swap-log="${idx}">Đổi</button>` : ""}
                    <strong>${item.kcal} kcal</strong>
                    <button type="button" aria-label="Xóa món" data-remove-log="${idx}">✕</button>
                  </div>
                </div>
                <div class="swap-panel" id="swapPanel-${idx}" style="display: none;"></div>
              </li>
            `)
            .join("");

          listEl.querySelectorAll("[data-remove-log]").forEach((btn) => {
            btn.addEventListener("click", () => {
              const items = getLogForDate(selectedDateKey);
              items.splice(Number(btn.dataset.removeLog), 1);
              if (items.length) {
                foodLogByDate[selectedDateKey] = items;
              } else {
                delete foodLogByDate[selectedDateKey];
              }
              saveFoodLogStorage();
              renderFoodLog();
            });
          });

          listEl.querySelectorAll("[data-swap-log]").forEach((btn) => {
            btn.addEventListener("click", () => {
              const idx = Number(btn.dataset.swapLog);
              const panel = document.getElementById(`swapPanel-${idx}`);
              if (!panel) return;
              if (panel.style.display === "flex") {
                panel.style.display = "none";
                return;
              }
              const items = getLogForDate(selectedDateKey);
              const orig = items[idx];
              if (!orig) return;
              const targetP = Math.max(5, Number(orig.p) || 15);
              panel.innerHTML = PROTEIN_SWAP_OPTIONS.map((opt, oIdx) => {
                const ratio = targetP / opt.p;
                const qty = opt.unit === "g" ? Math.max(30, Math.round((ratio * opt.baseQty) / 10) * 10) : Math.max(0.5, Math.round(ratio * opt.baseQty * 2) / 2);
                const mult = qty / opt.baseQty;
                const newKcal = Math.round(opt.kcal * mult);
                const newP = Math.round(opt.p * mult * 10) / 10;
                return `<button type="button" class="swap-opt-btn" data-do-swap="${oIdx}"><strong>${qty}${opt.unit === "g" ? "g" : " " + opt.unit} ${opt.name}</strong><br><small>${newP}g đạm · ${newKcal} kcal</small></button>`;
              }).join("");
              panel.style.display = "flex";
              panel.querySelectorAll("[data-do-swap]").forEach((sBtn) => {
                sBtn.addEventListener("click", () => {
                  const opt = PROTEIN_SWAP_OPTIONS[Number(sBtn.dataset.doSwap)];
                  const ratio = targetP / opt.p;
                  const qty = opt.unit === "g" ? Math.max(30, Math.round((ratio * opt.baseQty) / 10) * 10) : Math.max(0.5, Math.round(ratio * opt.baseQty * 2) / 2);
                  const mult = qty / opt.baseQty;
                  items[idx] = {
                    ...orig,
                    foodId: opt.id,
                    label: `${qty}${opt.unit === "g" ? "g" : " " + opt.unit} ${opt.name}`,
                    kcal: Math.round(opt.kcal * mult),
                    p: Math.round(opt.p * mult * 10) / 10,
                    c: Math.round(opt.c * mult * 10) / 10,
                    f: Math.round(opt.f * mult * 10) / 10,
                    salt: Math.round(opt.salt * mult * 100) / 100,
                    price: Math.round(opt.price * mult)
                  };
                  foodLogByDate[selectedDateKey] = items;
                  saveFoodLogStorage();
                  renderFoodLog();
                  showToast(`Đã đổi sang ${items[idx].label} (${items[idx].kcal} kcal)!`);
                });
              });
            });
          });
        }

        if (typeof renderGymGapCard === "function") renderGymGapCard(totalKcal, totalP);
        if (typeof renderTopFrequentFoods === "function") renderTopFrequentFoods();
        if (typeof renderWaterTracker === "function") renderWaterTracker();
        if (typeof renderCatCollection === "function") renderCatCollection(totalKcal, totalP);
        renderYearCalendar();
      }

      function addItemsToSelectedDate(items) {
        const chosenTime = mealTimeInput.value || getCurrentHHMM();
        const existing = getLogForDate(selectedDateKey);
        items.forEach((it) => {
          existing.unshift({ ...it, time: chosenTime, dateKey: selectedDateKey });
        });
        foodLogByDate[selectedDateKey] = existing;
        saveFoodLogStorage();
        triggerGlassFlash(calLogCard);
        renderFoodLog();
      }

      diaryDatePicker.addEventListener("change", () => {
        if (diaryDatePicker.value) selectDiaryDate(diaryDatePicker.value, false);
      });

      document.getElementById("btnPrevDay").addEventListener("click", () => {
        const d = parseDateKey(selectedDateKey);
        d.setDate(d.getDate() - 1);
        selectDiaryDate(toDateKey(d), false);
      });

      document.getElementById("btnNextDay").addEventListener("click", () => {
        const d = parseDateKey(selectedDateKey);
        d.setDate(d.getDate() + 1);
        selectDiaryDate(toDateKey(d), false);
      });

      document.getElementById("btnJumpToday").addEventListener("click", () => {
        selectDiaryDate(todayKey, false);
      });

      document.getElementById("btnPrevMonth").addEventListener("click", () => {
        if (calendarMonth === 0) {
          calendarMonth = 11;
          calendarYear--;
        } else {
          calendarMonth--;
        }
        renderYearCalendar();
      });

      document.getElementById("btnNextMonth").addEventListener("click", () => {
        if (calendarMonth === 11) {
          calendarMonth = 0;
          calendarYear++;
        } else {
          calendarMonth++;
        }
        renderYearCalendar();
      });

      document.getElementById("btnToggleMonthPicker").addEventListener("click", () => {
        isMonthPickerOpen = !isMonthPickerOpen;
        renderYearCalendar();
      });

      document.getElementById("btnToggleFullYear").addEventListener("click", () => {
        isFullYearOpen = !isFullYearOpen;
        isMonthPickerOpen = false;
        renderYearCalendar();
      });

      document.getElementById("btnCalJumpToday").addEventListener("click", () => {
        const nowD = new Date();
        calendarYear = nowD.getFullYear();
        calendarMonth = nowD.getMonth();
        isMonthPickerOpen = false;
        isFullYearOpen = false;
        selectDiaryDate(todayKey, false);
      });

      document.getElementById("btnPrevYear").addEventListener("click", () => {
        calendarYear--;
        renderYearCalendar();
      });

      document.getElementById("btnNextYear").addEventListener("click", () => {
        calendarYear++;
        renderYearCalendar();
      });

      quickCalInput.addEventListener("input", updateLiveCalPreview);

      document.getElementById("quickExampleChips").addEventListener("click", (e) => {
        const chip = e.target.closest(".example-chip");
        if (!chip) return;
        quickCalInput.value = chip.dataset.example;
        updateLiveCalPreview();
      });

      document.getElementById("quickCalForm").addEventListener("submit", async (e) => {
        e.preventDefault();
        if (isLookingUpOnline) return;
        const rawText = quickCalInput.value.trim();
        if (!rawText) {
          showToast("Hãy nhập tên món ăn trước khi cộng vào nhật ký!");
          return;
        }
        const parsed = parseFoodInputText(rawText);
        if (!parsed.length) {
          await handleOnlineLookupFlow(rawText);
          return;
        }
        addItemsToSelectedDate(parsed);
        rememberRecentFood(rawText);
        quickCalInput.value = "";
        updateLiveCalPreview();
        if (window.Bep2Nutrition) window.Bep2Nutrition.renderDailyFiberBadge();
        if (window.Bep2Bus) window.Bep2Bus.emit("nutrition:logged", {});
        const addedKcal = parsed.reduce((a, b) => a + b.kcal, 0);
        showToast(`Đã lưu +${addedKcal} kcal lúc ${mealTimeInput.value || getCurrentHHMM()} ngày ${formatShortDateVN(selectedDateKey)}!`);
      });

      document.getElementById("btnQuickAddSalt").addEventListener("click", () => {
        addItemsToSelectedDate([{
          foodId: "muoi-an-quick",
          label: "0.5g Muối ăn / Gia vị chấm",
          kcal: 0,
          p: 0,
          c: 0,
          f: 0,
          salt: 0.5,
          price: 0
        }]);
        showToast("Đã cộng +0.5g muối vào Nhật ký hôm nay!");
      });

      document.getElementById("btnClearFoodLog").addEventListener("click", () => {
        delete foodLogByDate[selectedDateKey];
        saveFoodLogStorage();
        renderFoodLog();
        showToast(`Đã xóa nhật ký ngày ${formatShortDateVN(selectedDateKey)}!`);
      });

      /* ============================================================
         6D. 7 BƯỚC NÂNG CẤP GÓC GYM (BÙ ĐẠM, GHI NHANH, ĐỔI MÓN, CÂN NẶNG, SAO LƯU, MÈO)
      ============================================================ */
      const PROTEIN_SWAP_OPTIONS = [
        { id: "uc-ga", name: "Ức gà", unit: "g", baseQty: 100, kcal: 165, p: 31, c: 0, f: 3.6, salt: 0.55, price: 9500 },
        { id: "ca-loc", name: "Cá lóc", unit: "g", baseQty: 100, kcal: 150, p: 20, c: 2.5, f: 5.3, salt: 0.95, price: 10500 },
        { id: "tom-tuoi", name: "Tôm thẻ", unit: "g", baseQty: 100, kcal: 105, p: 22, c: 1, f: 1.2, salt: 0.65, price: 21000 },
        { id: "trung-ga", name: "Trứng luộc", unit: "quả", baseQty: 1, kcal: 72, p: 6.3, c: 0.5, f: 5, salt: 0.18, price: 4000 },
        { id: "dau-phu", name: "Đậu phụ", unit: "bìa", baseQty: 1, kcal: 82, p: 8.5, c: 2, f: 4.5, salt: 0.15, price: 4000 }
      ];

      // Bước 1: Còn thiếu bao nhiêu (Calo & Đạm + gợi ý 2-3 món bù đạm không vượt calo)
      document.getElementById("btnNeedTdee").addEventListener("click", () => {
        tdeeForm.scrollIntoView({ behavior: "smooth", block: "center" });
      });

      function renderGymGapCard(totalKcal, totalP) {
        const needBtn = document.getElementById("btnNeedTdee");
        if (needBtn) needBtn.style.display = hasSavedTdeeProfile ? "none" : "inline-flex";

        const kcalText = document.getElementById("gapKcalText");
        const kcalBar = document.getElementById("gapKcalBar");
        const pText = document.getElementById("gapProteinText");
        const pBar = document.getElementById("gapProteinBar");
        const sugBox = document.getElementById("gapProteinSuggest");

        if (isUnder18Age()) {
          kcalText.textContent = `Đã ghi: ${Math.round(totalKcal).toLocaleString("vi-VN")} kcal (không đặt giới hạn <18t)`;
          kcalText.style.color = "var(--vg-cypress)";
          kcalBar.style.width = Math.min(100, totalKcal > 0 ? 55 : 0) + "%";
          kcalBar.classList.remove("over");
          pText.textContent = `Đạm đã ghi: ${Math.round(totalP)} g`;
          pText.style.color = "var(--vg-cobalt)";
          pBar.style.width = Math.min(100, totalP > 0 ? 55 : 0) + "%";
          sugBox.innerHTML = `<span style="color:var(--vg-cypress);font-weight:600;">🌱 Chế độ phát triển (<18 tuổi): ăn đủ 3 bữa cân bằng, không cắt giảm calo.</span>`;
          return;
        }

        const remKcal = currentTargetKcal - totalKcal;
        const remP = Math.round(currentTargetProteinG - totalP);

        kcalText.textContent = remKcal >= 0 ? `Còn ${remKcal.toLocaleString("vi-VN")} kcal` : `Vượt ${Math.abs(remKcal).toLocaleString("vi-VN")} kcal`;
        kcalText.style.color = remKcal >= 0 ? "var(--vg-cypress)" : "var(--vg-sienna)";
        kcalBar.style.width = Math.min(100, Math.round((totalKcal / Math.max(1, currentTargetKcal)) * 100)) + "%";
        kcalBar.classList.toggle("over", remKcal < 0);

        pText.textContent = remP > 0 ? `Còn ${remP} g đạm` : `Đủ đạm (${Math.round(totalP)}/${currentTargetProteinG}g)`;
        pText.style.color = remP > 0 ? "var(--vg-cobalt)" : "var(--vg-cypress)";
        pBar.style.width = Math.min(100, Math.round((totalP / Math.max(1, currentTargetProteinG)) * 100)) + "%";

        if (remP <= 0) {
          sugBox.innerHTML = `<span style="color:var(--vg-cypress);font-weight:600;">✓ Hôm nay đã đủ đạm mục tiêu.</span>`;
          return;
        }
        if (remKcal < 65) {
          sugBox.innerHTML = `<span>Calo còn ít — ưu tiên đạm siêu nạc (lòng trắng trứng / ức gà).</span>`;
          return;
        }

        const candidates = FOOD_CALORIES
          .filter((f) => f.p >= 6 && f.kcal <= remKcal && f.kcal > 0 && (f.p / f.kcal) >= 0.08)
          .sort((a, b) => (b.p / b.kcal) - (a.p / a.kcal))
          .slice(0, 3);

        if (!candidates.length) {
          sugBox.innerHTML = `<span>Gợi ý: 1 quả trứng luộc (72 kcal · 6.3g đạm).</span>`;
          return;
        }

        sugBox.innerHTML = `<span>Bù đạm gợi ý:</span>` + candidates.map((f) =>
          `<button type="button" class="gap-chip" data-gap-add="${f.id}">+ ${f.unit === "100g" ? "100g " : "1 " + f.unit + " "}${f.name} (${f.p}g P · ${f.kcal} kcal)</button>`
        ).join("");

        sugBox.querySelectorAll("[data-gap-add]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const food = FOOD_CALORIES.find((x) => x.id === btn.dataset.gapAdd);
            if (!food) return;
            addItemsToSelectedDate([{
              foodId: food.id,
              label: `${food.unit === "100g" ? "100g" : "1 " + food.unit} ${food.name}`,
              kcal: food.kcal, p: food.p, c: food.c, f: food.f,
              salt: getUnitSalt(food), price: food.price
            }]);
            showToast(`Đã cộng ${food.name} (+${food.p}g đạm)!`);
          });
        });
      }

      // Bước 2: Ghi nhanh (Ăn lại như hôm qua + 5 món hay ghi nhất)
      document.getElementById("btnCopyYesterday").addEventListener("click", () => {
        const d = parseDateKey(selectedDateKey);
        d.setDate(d.getDate() - 1);
        const yKey = toDateKey(d);
        const yItems = getLogForDate(yKey);
        if (!yItems.length) {
          showToast(`Ngày ${formatShortDateVN(yKey)} chưa có món nào để chép.`);
          return;
        }
        if (!confirm(`Cộng toàn bộ ${yItems.length} món từ ngày ${formatShortDateVN(yKey)} vào ngày ${formatShortDateVN(selectedDateKey)}?`)) return;
        const copied = yItems.map((it) => ({ ...it, dateKey: selectedDateKey }));
        const cur = getLogForDate(selectedDateKey);
        foodLogByDate[selectedDateKey] = [...copied, ...cur];
        saveFoodLogStorage();
        renderFoodLog();
        showToast(`Đã cộng ${copied.length} món từ hôm qua!`);
      });

      function renderTopFrequentFoods() {
        const box = document.getElementById("topFrequentFoods");
        if (!box) return;
        const counts = new Map();
        Object.values(foodLogByDate).forEach((arr) => {
          if (!Array.isArray(arr)) return;
          arr.forEach((it) => {
            const key = it.label;
            if (!key) return;
            const prev = counts.get(key) || { count: 0, item: it };
            prev.count += 1;
            prev.item = it;
            counts.set(key, prev);
          });
        });
        let top5 = Array.from(counts.values())
          .sort((a, b) => b.count - a.count)
          .slice(0, 5)
          .map((x) => x.item);

        if (top5.length < 5) {
          const defaults = ["uc-ga", "trung-ga", "com-trang", "khoai-lang", "chuoi"];
          defaults.forEach((id) => {
            if (top5.length >= 5) return;
            const f = FOOD_CALORIES.find((x) => x.id === id);
            if (!f) return;
            const lbl = `${f.unit === "100g" ? "100g" : "1 " + f.unit} ${f.name}`;
            if (!top5.some((t) => t.label === lbl)) {
              top5.push({ foodId: f.id, label: lbl, kcal: f.kcal, p: f.p, c: f.c, f: f.f, salt: getUnitSalt(f), price: f.price });
            }
          });
        }

        box.innerHTML = top5.map((it, i) =>
          `<button type="button" class="freq-chip" data-freq-idx="${i}">+ ${it.label}</button>`
        ).join("");
        box.querySelectorAll("[data-freq-idx]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const it = top5[Number(btn.dataset.freqIdx)];
            if (!it) return;
            addItemsToSelectedDate([{ ...it }]);
            showToast(`Đã cộng ${it.label} (+${it.kcal} kcal)!`);
          });
        });
      }

      // Bước 5: Theo dõi cân nặng + đường trung bình 7 ngày + gợi ý chỉnh 100-200 kcal (không dưới BMR)
      let weightLog = loadStore("bepAmWeightLog", {});

      document.getElementById("weightForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const val = Number(document.getElementById("weightLogInput").value);
        if (!val || val < 30 || val > 200) return;
        weightLog[selectedDateKey] = Math.round(val * 10) / 10;
        saveStore("bepAmWeightLog", weightLog);
        document.getElementById("weightLogInput").value = "";
        renderWeightTracker();
        showToast(`Đã lưu cân nặng ${weightLog[selectedDateKey]} kg ngày ${formatShortDateVN(selectedDateKey)}!`);
      });

      function renderWeightTracker() {
        const chartBox = document.getElementById("weightChartBox");
        const pill = document.getElementById("weightLatestPill");
        const sugBox = document.getElementById("weightSuggestBox");
        const entries = Object.keys(weightLog)
          .filter((k) => Number(weightLog[k]) > 0)
          .sort()
          .map((date) => ({ date, kg: Number(weightLog[date]) }));

        if (!entries.length) {
          pill.textContent = "Chưa ghi";
          chartBox.innerHTML = `<div style="font-size:0.8rem;color:var(--ink-muted);padding:1.2rem 0.5rem;text-align:center;">Nhập cân nặng mỗi sáng để vẽ đường trung bình 7 ngày.</div>`;
          sugBox.style.display = "none";
          return;
        }

        const withAvg = entries.map((e, i) => {
          const slice = entries.slice(Math.max(0, i - 6), i + 1);
          const avg = slice.reduce((s, x) => s + x.kg, 0) / slice.length;
          return { ...e, avg: Math.round(avg * 100) / 100 };
        });

        const recent = withAvg.slice(-21);
        const latest = recent[recent.length - 1];
        pill.textContent = `${latest.kg} kg (TB7: ${latest.avg.toFixed(1)})`;

        const vals = recent.flatMap((r) => [r.kg, r.avg]);
        const minV = Math.min(...vals) - 0.5;
        const maxV = Math.max(...vals) + 0.5;
        const span = Math.max(0.5, maxV - minV);
        const W = 320, H = 108, padX = 16, padY = 14;
        const xAt = (i) => recent.length === 1 ? W / 2 : padX + (i / (recent.length - 1)) * (W - padX * 2);
        const yAt = (v) => H - padY - ((v - minV) / span) * (H - padY * 2);

        const avgLine = recent.map((r, i) => `${xAt(i).toFixed(1)},${yAt(r.avg).toFixed(1)}`).join(" ");
        const dots = recent.map((r, i) => `<circle cx="${xAt(i).toFixed(1)}" cy="${yAt(r.kg).toFixed(1)}" r="3.2" fill="#4B7BB5"><title>${formatShortDateVN(r.date)}: ${r.kg}kg (TB7: ${r.avg.toFixed(1)}kg)</title></circle>`).join("");

        chartBox.innerHTML = `
          <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:110px;display:block;" aria-label="Biểu đồ cân nặng và trung bình 7 ngày">
            <polyline fill="none" stroke="#2F5446" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" points="${avgLine}" />
            ${dots}
            <text x="6" y="11" font-size="9" fill="#5B667A">${maxV.toFixed(1)}kg</text>
            <text x="6" y="${H - 3}" font-size="9" fill="#5B667A">${minV.toFixed(1)}kg</text>
            <text x="${W - 95}" y="11" font-size="9" fill="#2F5446" font-weight="700">— TB 7 ngày</text>
          </svg>
        `;

        // Sau 2-3 tuần (>= 14 ngày giữa mốc đầu và cuối), gợi ý chỉnh 100-200 kcal (không dưới BMR)
        const firstDate = parseDateKey(entries[0].date);
        const lastDate = parseDateKey(latest.date);
        const dayDiff = Math.round((lastDate - firstDate) / 86400000);
        const goal = document.getElementById("goalInput").value;
        sugBox.style.display = "none";

        if (!isUnder18Age() && dayDiff >= 14 && withAvg.length >= 6) {
          const oldEntry = withAvg.find((e) => Math.round((lastDate - parseDateKey(e.date)) / 86400000) <= 21 && Math.round((lastDate - parseDateKey(e.date)) / 86400000) >= 13) || withAvg[0];
          const delta = latest.avg - oldEntry.avg;
          let suggestDelta = 0;
          let reason = "";

          if (goal === "cut" && delta > -0.15) {
            const proposed = currentTargetKcal - 150;
            if (proposed >= currentBmrKcal) {
              suggestDelta = -150;
              reason = `Sau ${dayDiff} ngày, cân TB 7 ngày chưa giảm (${oldEntry.avg.toFixed(1)} → ${latest.avg.toFixed(1)} kg). Gợi ý giảm 150 kcal (còn ${proposed.toLocaleString("vi-VN")} kcal, vẫn ≥ BMR).`;
            }
          } else if (goal === "bulk" && delta < 0.15) {
            suggestDelta = 150;
            reason = `Sau ${dayDiff} ngày, cân TB 7 ngày chưa tăng (${oldEntry.avg.toFixed(1)} → ${latest.avg.toFixed(1)} kg). Gợi ý tăng 150 kcal (lên ${(currentTargetKcal + 150).toLocaleString("vi-VN")} kcal).`;
          }

          if (suggestDelta !== 0) {
            sugBox.style.display = "block";
            sugBox.innerHTML = `
              <div>${reason}</div>
              <div style="margin-top:0.45rem;display:flex;gap:0.45rem;">
                <button type="button" class="btn btn-cypress" id="btnApproveCalAdjust" style="padding:0.35rem 0.75rem;font-size:0.76rem;">Đồng ý chỉnh</button>
                <button type="button" class="btn btn-secondary" id="btnDismissCalAdjust" style="padding:0.35rem 0.75rem;font-size:0.76rem;">Giữ nguyên</button>
              </div>
            `;
            document.getElementById("btnApproveCalAdjust").addEventListener("click", () => {
              manualCalorieAdjust += suggestDelta;
              persistTDEEProfile();
              calculateTDEE(true);
              sugBox.style.display = "none";
              showToast(`Đã cập nhật mục tiêu thành ${currentTargetKcal.toLocaleString("vi-VN")} kcal!`);
            });
            document.getElementById("btnDismissCalAdjust").addEventListener("click", () => {
              sugBox.style.display = "none";
            });
          }
        }
      }

      // Bước 7: Bộ sưu tập mèo (nạp từ cats/cats.json, ảnh cats/cat-XX.svg, không tự vẽ lại)
      const FALLBACK_CATS_LIST = [
        { id: 1, name: "Mèo Kim Chi", file: "cat-01.svg", type: "common" },
        { id: 2, name: "Mèo Tạ Đôi", file: "cat-02.svg", type: "common" },
        { id: 3, name: "Mèo Ức Gà", file: "cat-03.svg", type: "common" },
        { id: 4, name: "Mèo Phở", file: "cat-04.svg", type: "common" },
        { id: 5, name: "Mèo Ngủ Bù", file: "cat-05.svg", type: "common" },
        { id: 6, name: "Mèo Đầu Bếp", file: "cat-06.svg", type: "common" },
        { id: 7, name: "Mèo Trứng Luộc", file: "cat-07.svg", type: "common" },
        { id: 8, name: "Mèo Khoai Lang", file: "cat-08.svg", type: "common" },
        { id: 9, name: "Mèo Cơm Trắng", file: "cat-09.svg", type: "common" },
        { id: 10, name: "Mèo Rau Muống", file: "cat-10.svg", type: "common" },
        { id: 11, name: "Mèo Cá Lóc", file: "cat-11.svg", type: "common" },
        { id: 12, name: "Mèo Tôm", file: "cat-12.svg", type: "common" },
        { id: 13, name: "Mèo Đậu Phụ", file: "cat-13.svg", type: "common" },
        { id: 14, name: "Mèo Sữa Chua", file: "cat-14.svg", type: "common" },
        { id: 15, name: "Mèo Chuối", file: "cat-15.svg", type: "common" },
        { id: 16, name: "Mèo Dưa Hấu", file: "cat-16.svg", type: "common" },
        { id: 17, name: "Mèo Bánh Mì", file: "cat-17.svg", type: "common" },
        { id: 18, name: "Mèo Cà Phê", file: "cat-18.svg", type: "common" },
        { id: 19, name: "Mèo Chạy Bộ", file: "cat-19.svg", type: "common" },
        { id: 20, name: "Mèo Nhảy Dây", file: "cat-20.svg", type: "common" },
        { id: 21, name: "Mèo Yoga", file: "cat-21.svg", type: "common" },
        { id: 22, name: "Mèo Bình Nước", file: "cat-22.svg", type: "common" },
        { id: 23, name: "Mèo Võ Sĩ", file: "cat-23.svg", type: "rare" },
        { id: 24, name: "Mèo Bơi Lội", file: "cat-24.svg", type: "rare" },
        { id: 25, name: "Mèo Đạp Xe", file: "cat-25.svg", type: "rare" },
        { id: 26, name: "Mèo Bóng Rổ", file: "cat-26.svg", type: "rare" },
        { id: 27, name: "Mèo Leo Núi", file: "cat-27.svg", type: "rare" },
        { id: 28, name: "Mèo Phi Hành Gia", file: "cat-28.svg", type: "rare" },
        { id: 29, name: "Mèo Siêng Năng 7 Ngày", file: "cat-29.svg", type: "day7" },
        { id: 30, name: "Mèo Vàng 30 Ngày", file: "cat-30.svg", type: "day30" }
      ];
      let catsCatalog = FALLBACK_CATS_LIST;
      let catCollection = loadStore("bepAmCatCollection", { ownedIds: [], claimedDates: [], consolationDates: [], fishCount: 0 });
      if (!Array.isArray(catCollection.consolationDates)) catCollection.consolationDates = [];
      if (typeof catCollection.fishCount !== "number") catCollection.fishCount = 0;

      fetch("cats/cats.json")
        .then((r) => (r.ok ? r.json() : null))
        .then((list) => {
          if (Array.isArray(list) && list.length) {
            catsCatalog = list;
            renderCatCollection();
          }
        })
        .catch(() => {});

      function getTodayTotalsForCats() {
        const items = getLogForDate(todayKey);
        return {
          count: items.length,
          kcal: items.reduce((s, x) => s + (Number(x.kcal) || 0), 0),
          p: items.reduce((s, x) => s + (Number(x.p) || 0), 0)
        };
      }

      function isTodayCatQualified(todayTot) {
        if (isUnder18Age()) {
          return todayTot.count >= 2;
        }
        const minKcal = currentTargetKcal * 0.9;
        const maxKcal = Math.max(currentTargetKcal * 1.05, currentTargetKcal + 100);
        const minP = currentTargetProteinG * 0.75;
        return todayTot.kcal >= minKcal && todayTot.kcal <= maxKcal && todayTot.p >= minP;
      }

      function renderCatCollection() {
        const ownedSet = new Set(catCollection.ownedIds || []);
        const total = catsCatalog.length || 30;
        const countStr = `${ownedSet.size}/${total}`;
        document.getElementById("catCountBadge").textContent = countStr;
        document.getElementById("catOwnedInline").textContent = countStr;
        const fishTxt = document.getElementById("fishCountText");
        if (fishTxt) fishTxt.textContent = `${catCollection.fishCount || 0}/3`;

        const grid = document.getElementById("catGrid");
        grid.innerHTML = catsCatalog.map((cat) => {
          const owned = ownedSet.has(cat.id);
          const extraCls = cat.type === "rare" ? "rare" : (cat.type === "day7" || cat.type === "day30") ? "special" : "";
          return `
            <div class="cat-cell ${owned ? extraCls : "locked"}" data-cat-id="${cat.id}" title="${owned ? cat.name : "Chưa mở khóa"}">
              <img src="cats/${cat.file}" alt="${owned ? cat.name : "Mèo bí ẩn"}" loading="lazy" />
              <span>${owned ? cat.name : `#${cat.id}`}</span>
            </div>
          `;
        }).join("");

        grid.querySelectorAll(".cat-cell:not(.locked)").forEach((cell) => {
          cell.addEventListener("click", () => {
            const cat = catsCatalog.find((c) => c.id === Number(cell.dataset.catId));
            const note = document.getElementById("catRewardNote");
            if (!cat || !note) return;
            const rarity = cat.type === "rare" ? "Hiếm" : cat.type === "day7" ? "Mốc 7 ngày" : cat.type === "day30" ? "Mốc 30 ngày" : "Thường";
            note.style.display = "flex";
            note.innerHTML = `<img src="cats/${cat.file}" alt="${cat.name}" style="width:44px;height:44px;flex-shrink:0;" /><span><strong>${cat.name}</strong> · Hạng: <em>${rarity}</em> (đã sưu tập #${cat.id}/30)</span>`;
          });
        });

        const btnClaim = document.getElementById("btnClaimCat");
        const statusEl = document.getElementById("catClaimStatus");
        const alreadyClaimedToday = (catCollection.claimedDates || []).includes(todayKey);
        const alreadyConsolationToday = (catCollection.consolationDates || []).includes(todayKey);
        const todayTot = getTodayTotalsForCats();
        const kcalPct = Math.round((todayTot.kcal / Math.max(1, currentTargetKcal)) * 100);
        const pPct = Math.round((todayTot.p / Math.max(1, currentTargetProteinG)) * 100);
        const qualified = isTodayCatQualified(todayTot);

        btnClaim.disabled = false;
        btnClaim.style.opacity = "1";

        if (alreadyClaimedToday) {
          btnClaim.style.opacity = "0.72";
          btnClaim.textContent = "✓ Đã chốt hôm nay";
          statusEl.textContent = `Đã đạt ${(catCollection.claimedDates || []).length} ngày · Hẹn mai chốt tiếp!`;
        } else if (alreadyConsolationToday) {
          btnClaim.style.opacity = "0.72";
          btnClaim.textContent = "✓ Đã nhận cá khô";
          statusEl.textContent = `Đang có ${catCollection.fishCount || 0}/3 cá khô (đủ 3 đổi 1 mèo thường).`;
        } else if (selectedDateKey !== todayKey) {
          btnClaim.style.opacity = "0.78";
          btnClaim.textContent = "Về hôm nay để chốt";
          statusEl.textContent = "Chuyển về ngày hôm nay để chốt nhận thưởng.";
        } else if (ownedSet.size >= total) {
          btnClaim.style.opacity = "0.78";
          btnClaim.textContent = "Đủ 30/30 mèo!";
          statusEl.textContent = "Bạn đã sưu tập trọn bộ 30 mèo!";
        } else if (qualified) {
          btnClaim.textContent = "🎁 Chốt ngày";
          statusEl.textContent = `Đạt chuẩn hôm nay (${kcalPct}% calo · ${pPct}% đạm)!`;
        } else if (todayTot.count > 0) {
          btnClaim.textContent = "Chốt ngày (an ủi)";
          statusEl.textContent = `Chưa đạt chuẩn (${kcalPct}% calo · ${pPct}% đạm) · Nhận +1 cá khô an ủi`;
        } else {
          btnClaim.style.opacity = "0.78";
          btnClaim.textContent = "Chốt ngày";
          statusEl.textContent = "Ghi ít nhất 1 món hôm nay để chốt ngày.";
        }
      }

      const rewardPopupBackdrop = document.getElementById("rewardPopupBackdrop");

      function playRewardChime(level) {
        try {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (!AudioCtx) return;
          const ctx = new AudioCtx();
          const notes = level === "special"
            ? [523.25, 659.25, 783.99, 1046.5]
            : level === "fish"
              ? [440, 554.37]
              : [523.25, 659.25, 783.99];
          notes.forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "triangle";
            osc.frequency.value = freq;
            const start = ctx.currentTime + idx * 0.1;
            gain.gain.setValueAtTime(0.001, start);
            gain.gain.exponentialRampToValueAtTime(0.14, start + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.001, start + 0.32);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(start);
            osc.stop(start + 0.35);
          });
        } catch (e) {}
      }

      function launchRewardFireworks(bursts = 4) {
        resizeFireworksCanvas();
        fwCanvas.classList.add("active");
        for (let i = 0; i < bursts; i++) {
          setTimeout(() => {
            const rx = fwCanvas.width * (0.18 + Math.random() * 0.64);
            const ry = fwCanvas.height * (0.16 + Math.random() * 0.38);
            spawnBurst(rx, ry);
            if (!fwAnimId) animateFireworks();
          }, i * 240);
        }
      }

      function showRewardCelebration({ imgSrc, title, badge, message, level = "cat" }) {
        const stage = document.getElementById("rewardStage");
        stage.className = "reward-stage" + (level === "rare" ? " rare" : level === "special" ? " special" : "");
        document.getElementById("rewardPopupBadge").textContent = badge;
        const imgEl = document.getElementById("rewardPopupImg");
        imgEl.src = imgSrc;
        imgEl.alt = title;
        document.getElementById("rewardPopupTitle").textContent = title;
        document.getElementById("rewardPopupMsg").textContent = message;
        rewardPopupBackdrop.classList.add("open");
        document.body.style.overflow = "hidden";
        launchRewardFireworks(level === "special" ? 7 : level === "rare" ? 6 : level === "fish" ? 2 : 4);
        playRewardChime(level);
      }

      function closeRewardCelebration() {
        rewardPopupBackdrop.classList.remove("open");
        document.body.style.overflow = "";
      }

      document.getElementById("rewardCloseBtn").addEventListener("click", closeRewardCelebration);
      document.getElementById("rewardOkBtn").addEventListener("click", closeRewardCelebration);
      rewardPopupBackdrop.addEventListener("click", (e) => {
        if (e.target === rewardPopupBackdrop) closeRewardCelebration();
      });

      document.getElementById("btnClaimCat").addEventListener("click", () => {
        if (selectedDateKey !== todayKey) {
          selectDiaryDate(todayKey, false);
          showToast("Đã chuyển về ngày hôm nay — bạn bấm Chốt ngày lần nữa nhé!");
          return;
        }
        if ((catCollection.claimedDates || []).includes(todayKey)) {
          showToast("Hôm nay bạn đã chốt ngày nhận mèo rồi, hẹn mai nhé!");
          return;
        }
        if ((catCollection.consolationDates || []).includes(todayKey)) {
          showToast(`Hôm nay bạn đã nhận cá khô an ủi rồi (${catCollection.fishCount || 0}/3), hẹn mai nhé!`);
          return;
        }

        const todayTot = getTodayTotalsForCats();
        const ownedSet = new Set(catCollection.ownedIds || []);
        const rewardNote = document.getElementById("catRewardNote");

        if (isTodayCatQualified(todayTot)) {
          const nextDayNum = (catCollection.claimedDates || []).length + 1;
          let picked = null;

          if (nextDayNum === 7) {
            picked = catsCatalog.find((c) => c.type === "day7" && !ownedSet.has(c.id)) || null;
          } else if (nextDayNum === 30) {
            picked = catsCatalog.find((c) => c.type === "day30" && !ownedSet.has(c.id)) || null;
          }

          if (!picked) {
            const commons = catsCatalog.filter((c) => c.type === "common" && !ownedSet.has(c.id));
            const rares = catsCatalog.filter((c) => c.type === "rare" && !ownedSet.has(c.id));
            let pool = [];
            if (commons.length && rares.length) {
              pool = Math.random() < 0.2 ? rares : commons;
            } else {
              pool = commons.length ? commons : rares;
            }
            if (!pool.length) {
              pool = catsCatalog.filter((c) => !ownedSet.has(c.id));
            }
            if (pool.length) {
              picked = pool[Math.floor(Math.random() * pool.length)];
            }
          }

          if (!picked) {
            showToast("Bạn đã sưu tập đủ tất cả mèo!");
            return;
          }

          catCollection.ownedIds = Array.from(new Set([...(catCollection.ownedIds || []), picked.id]));
          catCollection.claimedDates = Array.from(new Set([...(catCollection.claimedDates || []), todayKey]));
          saveStore("bepAmCatCollection", catCollection);
          renderCatCollection();
          if (rewardNote) {
            rewardNote.style.display = "flex";
            rewardNote.innerHTML = `<img src="cats/${picked.file}" alt="${picked.name}" style="width:36px;height:36px;flex-shrink:0;" /><span><strong>Chúc mừng!</strong> Bạn nhận được <strong>${picked.name}</strong> (${catCollection.ownedIds.length}/${catsCatalog.length}).</span>`;
          }
          const catLevel = (picked.type === "day7" || picked.type === "day30") ? "special" : picked.type === "rare" ? "rare" : "cat";
          const badgeTxt = picked.type === "day7" ? "👑 Mốc 7 Ngày Đạt Chuẩn!" : picked.type === "day30" ? "🏆 Mốc 30 Ngày Huyền Thoại!" : picked.type === "rare" ? "💎 Mèo Hiếm!" : "🎉 Mèo Mới Hôm Nay!";
          showRewardCelebration({
            imgSrc: `cats/${picked.file}`,
            title: picked.name,
            badge: badgeTxt,
            message: `Bạn đã mở khóa ${catCollection.ownedIds.length}/${catsCatalog.length} chú mèo. Giữ phong độ này nhé!`,
            level: catLevel
          });
          return;
        }

        // Chưa đạt mục tiêu calo/đạm nhưng hôm nay đã có ghi món → tặng 1 cá khô an ủi
        if (todayTot.count <= 0) {
          showToast("Hãy ghi ít nhất 1 món hôm nay trước khi chốt ngày nhé!");
          return;
        }

        catCollection.consolationDates = Array.from(new Set([...(catCollection.consolationDates || []), todayKey]));
        catCollection.fishCount = (catCollection.fishCount || 0) + 1;

        const maxKcal = Math.max(currentTargetKcal * 1.05, currentTargetKcal + 100);
        let cheer = "Calo đẹp rồi, mai thêm miếng ức gà hoặc 2 quả trứng cho đủ đạm nhé!";
        if (todayTot.kcal < currentTargetKcal * 0.9) {
          cheer = "Hôm nay ăn hơi ít, mai nhớ nạp thêm năng lượng nhé!";
        } else if (todayTot.kcal > maxKcal) {
          cheer = "Nay lỡ vui miệng xíu, mai nhẹ tay lại là đẹp!";
        }

        let bonusCat = null;
        if (catCollection.fishCount >= 3) {
          const commons = catsCatalog.filter((c) => c.type === "common" && !ownedSet.has(c.id));
          if (commons.length) {
            bonusCat = commons[Math.floor(Math.random() * commons.length)];
            catCollection.ownedIds = Array.from(new Set([...(catCollection.ownedIds || []), bonusCat.id]));
            catCollection.fishCount -= 3;
          }
        }

        saveStore("bepAmCatCollection", catCollection);
        renderCatCollection();

        if (rewardNote) {
          rewardNote.style.display = "flex";
          if (bonusCat) {
            rewardNote.innerHTML = `<img src="cats/${bonusCat.file}" alt="${bonusCat.name}" style="width:36px;height:36px;flex-shrink:0;" /><span><strong>Đủ 3 cá khô!</strong> Đổi ngay <strong>${bonusCat.name}</strong>. ${cheer}</span>`;
          } else {
            rewardNote.innerHTML = `<img src="cats/ca-kho.svg" alt="Cá khô" style="width:34px;height:34px;flex-shrink:0;" /><span><strong>+1 Cá khô an ủi (${catCollection.fishCount}/3)!</strong> ${cheer}</span>`;
          }
        }
        if (bonusCat) {
          showRewardCelebration({
            imgSrc: `cats/${bonusCat.file}`,
            title: bonusCat.name,
            badge: "🎁 Đủ 3 Cá Khô — Đổi Mèo Mới!",
            message: `${cheer} Bộ sưu tập hiện có ${catCollection.ownedIds.length}/${catsCatalog.length} mèo!`,
            level: "cat"
          });
        } else {
          showRewardCelebration({
            imgSrc: "cats/ca-kho.svg",
            title: `+1 Cá Khô An Ủi (${catCollection.fishCount}/3)`,
            badge: "🎀 Quà An Ủi Chăm Chỉ",
            message: `${cheer} Tích đủ 3 cá khô sẽ tự động đổi 1 mèo thường nhé!`,
            level: "fish"
          });
        }
      });

      // Theo dõi nước uống theo ngày (cân nặng x 35ml)
      let waterByDate = loadStore("bepAmWaterByDate", {});

      function renderWaterTracker() {
        const w = Math.max(35, Math.min(160, Number(document.getElementById("weightInput").value) || 68));
        const targetMl = Math.round((w * 35) / 50) * 50;
        const curMl = Number(waterByDate[selectedDateKey]) || 0;
        const pct = Math.min(100, Math.round((curMl / Math.max(500, targetMl)) * 100));
        const totalEl = document.getElementById("logTotalWater");
        const targetEl = document.getElementById("logTargetWater");
        const barEl = document.getElementById("logWaterBar");
        if (totalEl) totalEl.textContent = `${curMl.toLocaleString("vi-VN")} ml`;
        if (targetEl) targetEl.textContent = `${targetMl.toLocaleString("vi-VN")} ml`;
        if (barEl) barEl.style.width = pct + "%";
      }

      document.getElementById("btnAddWater").addEventListener("click", () => {
        waterByDate[selectedDateKey] = (Number(waterByDate[selectedDateKey]) || 0) + 250;
        saveStore("bepAmWaterByDate", waterByDate);
        renderWaterTracker();
        showToast(`💧 +250ml nước (${waterByDate[selectedDateKey].toLocaleString("vi-VN")} ml)!`);
      });

      document.getElementById("btnSubWater").addEventListener("click", () => {
        waterByDate[selectedDateKey] = Math.max(0, (Number(waterByDate[selectedDateKey]) || 0) - 250);
        saveStore("bepAmWaterByDate", waterByDate);
        renderWaterTracker();
      });

      const btnCopyKimchiPhone = document.getElementById("btnCopyKimchiPhone");
      if (btnCopyKimchiPhone) {
        btnCopyKimchiPhone.addEventListener("click", () => {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText("0378097413").then(() => showToast("Đã chép SĐT 0378097413 (Đông)!"));
          } else {
            showToast("SĐT đặt Kim Chi: 0378097413 (Đông)");
          }
        });
      }

      const btnShareApp = document.getElementById("btnShareApp");
      if (btnShareApp) {
        btnShareApp.addEventListener("click", async (e) => {
          e.preventDefault();
          const shareUrl = "https://bep-nha-minh-ecru.vercel.app/";
          const shareText = "Dùng thử web/app Bếp Nhà Mình — gợi ý cơm nhà Việt mỗi ngày, tính TDEE & calo món ăn, nuôi 30 chú mèo siêu vui:";
          if (navigator.share) {
            try {
              await navigator.share({ title: "Bếp Nhà Mình", text: shareText, url: shareUrl });
              return;
            } catch (err) {}
          }
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(`${shareText} ${shareUrl}`).then(() => showToast("Đã chép link giới thiệu Bếp Nhà Mình để gửi Zalo/Messenger!"));
          }
        });
      }

      // Bước 6: Sao lưu Xuất file & Nhập file (JSON) — đủ toàn bộ lịch sử
      document.getElementById("btnExportBackup").addEventListener("click", () => {
        const payload = {
          app: "BepAm",
          version: 2,
          exportedAt: new Date().toISOString(),
          profile: loadStore("bepAmUserProfile", null),
          foodLog: foodLogByDate,
          weightLog,
          waterLog: waterByDate,
          cats: catCollection,
          customFoods,
          recentFoods,
          savedMeals,
          recipeProgress,
          prefs: userPrefs,
          subscription: loadStore("bepAmSubscription", null)
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `bep-am-backup-${todayKey}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 2000);
        showToast("Đã xuất file sao lưu toàn bộ lịch sử!");
      });

      const importInput = document.getElementById("importBackupInput");
      document.getElementById("btnImportBackup").addEventListener("click", () => {
        importInput.value = "";
        importInput.click();
      });

      importInput.addEventListener("change", (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const data = JSON.parse(String(reader.result || ""));
            if (!data || typeof data !== "object" || data.app !== "BepAm") {
              showToast("File không đúng định dạng sao lưu của Bếp Nhà Mình!");
              return;
            }
            const daysCnt = data.foodLog && typeof data.foodLog === "object" ? Object.keys(data.foodLog).length : 0;
            const catCnt = data.cats && Array.isArray(data.cats.ownedIds) ? data.cats.ownedIds.length : 0;
            if (!confirm(`Ghi đè dữ liệu hiện tại bằng bản sao lưu (${daysCnt} ngày nhật ký, ${catCnt} mèo)?`)) {
              return;
            }
            if (data.profile && typeof data.profile === "object") {
              saveStore("bepAmUserProfile", data.profile);
              hasSavedTdeeProfile = true;
              const gRadio = tdeeForm.querySelector(`input[name="gender"][value="${data.profile.gender}"]`);
              if (gRadio) gRadio.checked = true;
              if (data.profile.age) document.getElementById("ageInput").value = data.profile.age;
              if (data.profile.weight) document.getElementById("weightInput").value = data.profile.weight;
              if (data.profile.height) document.getElementById("heightInput").value = data.profile.height;
              if (data.profile.activity) document.getElementById("activityInput").value = String(data.profile.activity);
              if (data.profile.goal) document.getElementById("goalInput").value = data.profile.goal;
              if (data.profile.proteinPerKg) document.getElementById("proteinPerKgInput").value = String(data.profile.proteinPerKg);
              manualCalorieAdjust = Number(data.profile.manualCalorieAdjust) || 0;
            }
            if (data.foodLog && typeof data.foodLog === "object") {
              foodLogByDate = data.foodLog;
              saveFoodLogStorage();
            }
            if (data.weightLog && typeof data.weightLog === "object") {
              weightLog = data.weightLog;
              saveStore("bepAmWeightLog", weightLog);
            }
            if (data.waterLog && typeof data.waterLog === "object") {
              waterByDate = data.waterLog;
              saveStore("bepAmWaterByDate", waterByDate);
            }
            if (data.cats && typeof data.cats === "object") {
              catCollection = {
                ownedIds: Array.isArray(data.cats.ownedIds) ? data.cats.ownedIds : [],
                claimedDates: Array.isArray(data.cats.claimedDates) ? data.cats.claimedDates : [],
                consolationDates: Array.isArray(data.cats.consolationDates) ? data.cats.consolationDates : [],
                fishCount: Number(data.cats.fishCount) || 0
              };
              saveStore("bepAmCatCollection", catCollection);
            }
            if (Array.isArray(data.customFoods)) {
              customFoods = data.customFoods;
              saveStore("bepAmCustomFoods", customFoods);
            }
            if (Array.isArray(data.recentFoods)) {
              recentFoods = data.recentFoods;
              saveStore("bepAmRecentFoods", recentFoods);
              renderQuickExampleChips();
            }
            if (Array.isArray(data.savedMeals)) {
              savedMeals = data.savedMeals;
              saveStore("bepAmSavedMeals", savedMeals);
              renderSavedMeals();
            }
            if (data.recipeProgress && typeof data.recipeProgress === "object") {
              recipeProgress = data.recipeProgress;
              saveStore("bepAmRecipeProgress", recipeProgress);
            }
            if (data.subscription && typeof data.subscription === "object") {
              saveStore("bepAmSubscription", data.subscription);
            }
            calculateTDEE(false);
            renderWeightTracker();
            renderFoodLog();
            renderCatCollection();
            showToast("Đã khôi phục dữ liệu thành công!");
          } catch (err) {
            showToast("Không đọc được file JSON, vui lòng kiểm tra lại.");
          }
        };
        reader.readAsText(file);
      });

      calculateTDEE(false);
      updateLiveCalPreview();
      renderFoodLog();
      renderWeightTracker();
      renderCatCollection();

      // Khôi phục đúng trang người dùng đang xem lần trước (Trang chủ / Mâm Cơm Việt / Góc Tập Gym)
      if (userPrefs.activeView && ["home", "meals", "gym", "kimchi", "fridge", "planner", "shopping"].includes(userPrefs.activeView)) {
        setActiveView(userPrefs.activeView, null, true);
      }

      /* ============================================================
         7. CTA 7-DAY HANDBOOK MODAL (XEM NGAY & TẢI / IN PDF KHÔNG CẦN MAIL)
      ============================================================ */
      const ctaForm = document.getElementById("ctaForm");
      const ctaFeedback = document.getElementById("ctaFeedback");
      const ctaQuickActions = document.getElementById("ctaQuickActions");
      const handbookBackdrop = document.getElementById("handbookModalBackdrop");
      const handbookCloseBtn = document.getElementById("handbookCloseBtn");

      const DAY_NAMES_7 = ["Thứ 2", "Thứ 3", "Thứ 4", "Thứ 5", "Thứ 6", "Thứ 7", "Chủ Nhật"];
      document.querySelectorAll(".btn-open-kimchi-meal").forEach((btn) => {
        btn.addEventListener("click", () => {
          setActiveView("meals");
          applyMealFilter("all", false);
          const idx = filteredMeals.findIndex((m) => m.id === "thit-ap-chao-kim-chi");
          if (idx >= 0) {
            currentMealPos = idx;
            userPrefs.currentMealPos = currentMealPos;
            saveStore("bepAmPrefs", userPrefs);
            renderActiveMeal();
            triggerGlassFlash(mealTrayCard);
          }
          showToast("Đã mở mâm Thịt áp chảo & Kim Chi cải thảo giòn cay!");
        });
      });

      const HANDBOOK_REF_ITEMS = [
        { name: "1 chén cơm trắng (150g)", info: "200 kcal · 4g đạm · 0g muối" },
        { name: "1 chén cơm gạo lứt (150g)", info: "170 kcal · 4g đạm · 0g muối" },
        { name: "1 củ khoai lang luộc (130g)", info: "115 kcal · 2g đạm · 0.05g muối" },
        { name: "1 quả trứng gà luộc (50g)", info: "72 kcal · 6.3g đạm · 0.18g muối" },
        { name: "100g ức gà áp chảo nhạt", info: "165 kcal · 31g đạm · 0.35g muối" },
        { name: "100g thịt thăn heo luộc", info: "180 kcal · 27g đạm · 0.25g muối" },
        { name: "100g cá lóc / cá basa phi lê", info: "120–150 kcal · 18–21g đạm · 0.3g muối" },
        { name: "100g tôm thẻ luộc / rim nhạt", info: "105 kcal · 22g đạm · 0.55g muối" },
        { name: "100g Kim chi cải thảo nhà làm", info: "23 kcal · 1.5g đạm · 0.65g muối" },
        { name: "1 bìa đậu phụ trắng (100g)", info: "82 kcal · 8.5g đạm · 0.05g muối" },
        { name: "1 quả chuối chín (100g)", info: "95 kcal · 1.2g đạm · 0g muối" },
        { name: "1 thìa canh nước mắm ngon (15ml)", info: "8 kcal · ~2.0–2.4g muối" }
      ];

      function buildHandbookData(ownerName, need) {
        const people = Number(servingsSelect.value) || 4;
        const targetKcal = typeof currentTargetKcal === "number" ? currentTargetKcal : 2150;
        const targetSalt = typeof currentTargetSaltG === "number" ? currentTargetSaltG : 3.5;
        const goal = document.getElementById("goalInput") ? document.getElementById("goalInput").value : "cut";
        const displayName = ownerName || "Gia đình bạn";

        let orderedMeals = [...MEAL_SETS];
        if (need === "Chống ngán cho gia đình") {
          const preferIds = [
            "thit-ap-chao-kim-chi",
            "dau-phu-sot-ca-rau-ngot",
            "ga-kho-gung-bac",
            "tom-rim-thom",
            "thit-than-luoc-cuon",
            "trung-cuon-thit-nam",
            "ca-loc-kho-to-nam-bo"
          ];
          orderedMeals = preferIds.map((id) => MEAL_SETS.find((m) => m.id === id)).filter(Boolean);
        } else if (need === "Tính TDEE & thực đơn Gym") {
          const preferIds = [
            "ga-kho-gung-bac",
            "thit-ap-chao-kim-chi",
            "tom-rim-thom",
            "dau-phu-sot-ca-rau-ngot",
            "thit-than-luoc-cuon",
            "ca-loc-kho-to-nam-bo",
            "bo-xao-thien-ly"
          ];
          orderedMeals = preferIds.map((id) => MEAL_SETS.find((m) => m.id === id)).filter(Boolean);
        } else {
          orderedMeals = MEAL_SETS.slice(0, 7);
        }

        const days = DAY_NAMES_7.map((dayLabel, idx) => {
          const meal = orderedMeals[idx % orderedMeals.length];
          const gymMeals = need === "Tính TDEE & thực đơn Gym" ? buildEasyGymDayPlan(targetKcal, goal, idx % 3) : null;
          return {
            dayLabel,
            meal,
            gymMeals,
            trayCost: meal.pricePerPerson * people
          };
        });

        const weekCost = days.reduce((s, d) => s + d.trayCost, 0);
        const avgKcal = Math.round(days.reduce((s, d) => s + d.meal.macros.kcal, 0) / days.length);
        const avgSalt = (days.reduce((s, d) => s + (d.meal.saltG || 1.7), 0) / days.length).toFixed(1).replace(/\.0$/, "");

        return { displayName, need, people, targetKcal, targetSalt, goal, days, weekCost, avgKcal, avgSalt };
      }

      let currentHandbookData = null;

      function renderHandbookModal(data) {
        currentHandbookData = data;
        document.getElementById("handbookBadge").textContent = `Cẩm nang 7 ngày · ${data.need}`;
        document.getElementById("handbookModalTitle").textContent = `Thực đơn 7 ngày dành riêng cho ${data.displayName}`;
        document.getElementById("handbookSubtitle").textContent =
          `Tự động tính cho ${data.people} người ăn · Mục tiêu Gym hiện tại: ${data.targetKcal.toLocaleString("vi-VN")} kcal & tối đa ${data.targetSalt.toFixed(1).replace(/\.0$/, "")}g muối/ngày.`;

        document.getElementById("handbookSummary").innerHTML = `
          <div class="handbook-stat"><small>Khẩu phần</small><strong>${data.people} người</strong></div>
          <div class="handbook-stat"><small>Dự trù 7 bữa chính</small><strong>~${formatVND(data.weekCost)}</strong></div>
          <div class="handbook-stat"><small>TB mỗi mâm / người</small><strong>${data.avgKcal} kcal</strong></div>
          <div class="handbook-stat"><small>TB muối mỗi mâm</small><strong>🧂 ${data.avgSalt}g</strong></div>
        `;

        const daysEl = document.getElementById("handbookDaysList");
        daysEl.innerHTML = data.days
          .map((d, idx) => {
            const m = d.meal;
            const dishLines = m.dishes
              .map((dish, dIdx) => `<li><strong>${dish.name}</strong> (${dish.prepTime}, 🧂 ${dish.saltG || 0.6}g muối) — ${dish.steps[0]} <button type="button" class="link-recipe-inline" data-hb-meal="${m.id}" data-hb-dish="${dIdx}" style="border:none;background:none;color:var(--vg-cobalt);font-weight:700;cursor:pointer;text-decoration:underline;padding:0;font-size:0.8rem;">Xem công thức</button></li>`)
              .join("");
            const gymNote = d.gymMeals
              ? `<div style="margin-top:0.45rem;padding:0.45rem 0.65rem;border-radius:10px;background:rgba(47,84,70,0.08);font-size:0.8rem;color:var(--vg-cypress);"><strong>Gợi ý đủ ${data.targetKcal.toLocaleString("vi-VN")} kcal cả ngày:</strong> Sáng: ${d.gymMeals[0].desc} · Trước tập: ${d.gymMeals[2].desc}</div>`
              : `<div style="margin-top:0.35rem;font-size:0.8rem;color:var(--vg-cypress);"><strong>Mẹo đầu bếp &amp; Gym:</strong> ${m.gymTip}</div>`;
            return `
              <div class="handbook-day-card">
                <div class="handbook-day-head">
                  <span class="handbook-day-title">${d.dayLabel} · ${m.title}</span>
                  <span class="pill gold">~${formatVND(d.trayCost)} (${data.people} người)</span>
                </div>
                <ul class="handbook-day-dishes">${dishLines}</ul>
                ${gymNote}
                <div class="handbook-day-foot">
                  <span>⏱ ${m.time} · ${m.macros.kcal} kcal · ${m.macros.protein}g đạm · 🧂 ${m.saltG || 1.7}g muối / phần</span>
                  <span>${formatVND(m.pricePerPerson)} / người</span>
                </div>
              </div>
            `;
          })
          .join("");

        daysEl.querySelectorAll(".link-recipe-inline").forEach((btn) => {
          btn.addEventListener("click", () => {
            const mealObj = MEAL_SETS.find((x) => x.id === btn.dataset.hbMeal);
            if (!mealObj) return;
            const dishObj = mealObj.dishes[Number(btn.dataset.hbDish)];
            if (!dishObj) return;
            closeHandbookModal();
            openRecipeModal(mealObj, dishObj);
          });
        });

        document.getElementById("handbookRefGrid").innerHTML = HANDBOOK_REF_ITEMS
          .map((it) => `<div class="handbook-ref-item"><strong>${it.name}</strong><span style="color:var(--vg-cobalt);font-weight:600;text-align:right;">${it.info}</span></div>`)
          .join("");
      }

      function buildPrintableHandbookHtml(data) {
        const dayBlocks = data.days.map((d) => {
          const m = d.meal;
          const dishesHtml = m.dishes.map((dish) => `
            <div class="dish">
              <div class="dish-title">${dish.role}: <strong>${dish.name}</strong> <span>(${dish.prepTime} · ${dish.kcal} kcal · ${dish.protein}g đạm · Muối ${dish.saltG || 0.6}g)</span></div>
              <div class="steps">${dish.steps.map((s, i) => `<div>${i + 1}. ${s}</div>`).join("")}</div>
              <div class="tip">Mẹo bếp trưởng: ${dish.secretTip}</div>
            </div>
          `).join("");
          const ingText = m.ingredientsPerPerson.map((it) => {
            const total = it.amount * data.people;
            const qty = it.unit === "g" && total >= 1000 ? `${(total / 1000).toFixed(2).replace(/\.?0+$/, "")} kg` : `${formatQty(total)} ${it.unit}`;
            return `${it.name}: ${qty}`;
          }).join(" · ");
          return `
            <section class="day">
              <div class="day-head">
                <h3>${d.dayLabel} — ${m.title}</h3>
                <span class="badge">${formatVND(d.trayCost)} (${data.people} người) · ${m.time}</span>
              </div>
              <div class="meta">1 phần: ${m.macros.kcal} kcal · Đạm ${m.macros.protein}g · Tinh bột ${m.macros.carb}g · Béo ${m.macros.fat}g · Muối ${m.saltG || 1.7}g</div>
              ${dishesHtml}
              <div class="ing"><strong>Đi chợ (${data.people} người):</strong> ${ingText}</div>
            </section>
          `;
        }).join("");

        const refRows = HANDBOOK_REF_ITEMS.map((it) => `<tr><td>${it.name}</td><td>${it.info}</td></tr>`).join("");

        return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8" />
<title>Cẩm nang Thực đơn 7 ngày - Bếp Nhà Mình</title>
<style>
  @page { size: A4; margin: 14mm; }
  body { font-family: "Segoe UI", Arial, sans-serif; color: #162642; background: #fffdf8; margin: 0; padding: 24px; line-height: 1.5; }
  .wrap { max-width: 820px; margin: 0 auto; }
  header { border-bottom: 2px solid #e3aa36; padding-bottom: 12px; margin-bottom: 18px; }
  h1 { margin: 0 0 4px; font-size: 22px; color: #162642; }
  .sub { font-size: 13px; color: #4a5568; }
  .summary { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-bottom: 18px; }
  .stat { border: 1px solid #dfd3b5; border-radius: 10px; padding: 8px 10px; background: #faf5e8; text-align: center; }
  .stat small { display: block; font-size: 11px; color: #5b667a; }
  .stat strong { font-size: 14px; color: #162642; }
  .day { border: 1px solid #dfd3b5; border-radius: 12px; padding: 12px 14px; margin-bottom: 12px; page-break-inside: avoid; background: #ffffff; }
  .day-head { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; flex-wrap: wrap; }
  .day-head h3 { margin: 0; font-size: 15px; color: #162642; }
  .badge { font-size: 12px; font-weight: 700; color: #8c5a10; background: #fae7ae; padding: 2px 8px; border-radius: 999px; }
  .meta { font-size: 12px; color: #2f5446; font-weight: 600; margin: 4px 0 8px; }
  .dish { margin: 7px 0; padding-left: 8px; border-left: 3px solid #e3aa36; }
  .dish-title { font-size: 13px; }
  .dish-title span { font-size: 11.5px; color: #5b667a; }
  .steps { font-size: 12px; color: #2d3748; margin-top: 2px; }
  .tip { font-size: 11.5px; color: #2f5446; font-style: italic; margin-top: 2px; }
  .ing { font-size: 11.5px; color: #4a5568; margin-top: 8px; padding-top: 6px; border-top: 1px dashed #dfd3b5; }
  table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 12px; }
  th, td { border: 1px solid #dfd3b5; padding: 6px 8px; text-align: left; }
  th { background: #faf5e8; }
  .print-bar { margin-bottom: 14px; text-align: right; }
  .print-bar button { background: #162642; color: #fff; border: none; padding: 8px 14px; border-radius: 8px; cursor: pointer; font-weight: 600; }
  @media print { body { padding: 0; background: #fff; } .print-bar { display: none; } }
</style>
</head>
<body>
<div class="wrap">
  <div class="print-bar"><button onclick="window.print()">In / Lưu thành PDF</button></div>
  <header>
    <h1>Bếp Nhà Mình — Cẩm nang Thực đơn 7 ngày (${data.displayName})</h1>
    <div class="sub">Chế độ: ${data.need} · Khẩu phần: ${data.people} người · Mục tiêu Gym: ${data.targetKcal.toLocaleString("vi-VN")} kcal &amp; tối đa ${data.targetSalt.toFixed(1).replace(/\.0$/, "")}g muối/ngày · Quy đổi thìa: 1 thìa canh ≈ 15ml, 1 thìa cà phê ≈ 5ml.</div>
  </header>
  <div class="summary">
    <div class="stat"><small>Khẩu phần</small><strong>${data.people} người</strong></div>
    <div class="stat"><small>Dự trù 7 bữa</small><strong>~${formatVND(data.weekCost)}</strong></div>
    <div class="stat"><small>TB Calo / mâm</small><strong>${data.avgKcal} kcal</strong></div>
    <div class="stat"><small>TB Muối / mâm</small><strong>${data.avgSalt}g muối</strong></div>
  </div>
  ${dayBlocks}
  <section class="day" style="border-color:#cc4a2a; background:#fff6ee;">
    <h3 style="margin:0 0 6px; color:#9e3218;">🌶️ Đặc sản ăn kèm khuyên dùng: Kim Chi Cải Thảo Nhà Làm</h3>
    <div style="font-size:12.5px; color:#2d3748; margin-bottom:6px;">Giòn rụm, chua thanh, cay dịu chuẩn vị Việt — chỉ 23 kcal/100g, giàu lợi khuẩn Probiotic giúp ăn cơm ngon miệng và tiêu hóa đạm cực tốt cho cả gia đình lẫn dân tập Gym.</div>
    <div style="font-size:14px; color:#9e3218;"><strong>Mua kim chi liên hệ Đông 0378097413</strong></div>
  </section>
  <section class="day">
    <h3 style="margin:0 0 6px;">Bảng quy đổi Calo &amp; Muối cơm Việt bỏ túi</h3>
    <table><thead><tr><th>Món ăn / Nguyên liệu</th><th>Calo · Đạm · Muối ước tính</th></tr></thead><tbody>${refRows}</tbody></table>
  </section>
</div>
</body>
</html>`;
      }

      function printHandbookPdf() {
        const data = currentHandbookData || buildHandbookData(document.getElementById("ctaEmail").value.trim(), document.getElementById("ctaNeed").value);
        const docHtml = buildPrintableHandbookHtml(data);
        const win = window.open("", "_blank");
        if (!win) {
          downloadHandbookHtml();
          showToast("Trình duyệt chặn cửa sổ in — đã tự động tải file Cẩm nang về máy để bạn mở in PDF!");
          return;
        }
        win.document.open();
        win.document.write(docHtml);
        win.document.close();
        win.focus();
        setTimeout(() => { try { win.print(); } catch (e) {} }, 350);
      }

      function downloadHandbookHtml() {
        const data = currentHandbookData || buildHandbookData(document.getElementById("ctaEmail").value.trim(), document.getElementById("ctaNeed").value);
        const docHtml = buildPrintableHandbookHtml(data);
        const blob = new Blob([docHtml], { type: "text/html;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "Cam-Nang-Thuc-Don-7-Ngay-Bep-Nha-Minh.html";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 2000);
        showToast("Đã tải file Cẩm nang 7 ngày về máy! Mở file và chọn In -> Lưu PDF bất cứ lúc nào.");
      }

      function copyHandbookText() {
        const data = currentHandbookData || buildHandbookData(document.getElementById("ctaEmail").value.trim(), document.getElementById("ctaNeed").value);
        const lines = [
          `CẨM NANG THỰC ĐƠN 7 NGÀY - BẾP NHÀ MÌNH (${data.displayName})`,
          `Chế độ: ${data.need} | Khẩu phần: ${data.people} người | Dự trù 7 bữa: ~${formatVND(data.weekCost)}`,
          `Mục tiêu Gym: ${data.targetKcal} kcal/ngày | Muối ăn nhạt: tối đa ${data.targetSalt}g/ngày`,
          ""
        ];
        data.days.forEach((d) => {
          const m = d.meal;
          lines.push(`• ${d.dayLabel}: ${m.title} (~${formatVND(d.trayCost)} | ${m.macros.kcal} kcal | ${m.macros.protein}g đạm | ${m.saltG || 1.7}g muối)`);
          m.dishes.forEach((dish) => lines.push(`   - ${dish.name}: ${dish.steps[0]}`));
        });
        lines.push("", "🌶️ Đặc sản ăn kèm chống ngán: Kim Chi cải thảo nhà làm giòn rụm (chỉ 23 kcal/100g) — Mua kim chi liên hệ Đông 0378097413");
        const text = lines.join("\n");
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(() => showToast("Đã sao chép thực đơn 7 ngày! Bạn có thể dán ngay vào Zalo hoặc Ghi chú."));
        } else {
          showToast("Hãy dùng nút Tải về máy hoặc In PDF nhé!");
        }
      }

      function openHandbookModal(ownerName, need) {
        const data = buildHandbookData(ownerName, need);
        renderHandbookModal(data);
        handbookBackdrop.classList.add("open");
        document.body.style.overflow = "hidden";
      }

      function closeHandbookModal() {
        handbookBackdrop.classList.remove("open");
        document.body.style.overflow = "";
      }

      handbookCloseBtn.addEventListener("click", closeHandbookModal);
      handbookBackdrop.addEventListener("click", (e) => {
        if (e.target === handbookBackdrop) closeHandbookModal();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && handbookBackdrop.classList.contains("open")) {
          closeHandbookModal();
        }
      });

      document.getElementById("btnHandbookPrint").addEventListener("click", printHandbookPdf);
      document.getElementById("btnHandbookDownload").addEventListener("click", downloadHandbookHtml);
      document.getElementById("btnHandbookCopy").addEventListener("click", copyHandbookText);
      document.getElementById("btnReopenHandbook").addEventListener("click", () => {
        openHandbookModal(document.getElementById("ctaEmail").value.trim(), document.getElementById("ctaNeed").value);
      });
      document.getElementById("btnQuickPrintPdf").addEventListener("click", printHandbookPdf);
      document.getElementById("btnQuickDownloadHtml").addEventListener("click", downloadHandbookHtml);

      const savedSub = loadStore("bepAmSubscription", null);
      if (savedSub && (savedSub.email || savedSub.need)) {
        document.getElementById("ctaEmail").value = savedSub.email || "";
        document.getElementById("ctaNeed").value = savedSub.need || "Cả gia đình & tập gym";
        ctaFeedback.textContent = `✦ Đã sẵn sàng Cẩm nang 7 ngày (${savedSub.need || "Cả gia đình & tập gym"})${savedSub.email ? " cho " + savedSub.email : ""}.`;
        ctaQuickActions.style.display = "flex";
      }

      ctaForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const owner = document.getElementById("ctaEmail").value.trim();
        const need = document.getElementById("ctaNeed").value;
        saveStore("bepAmSubscription", { email: owner, need, savedAt: new Date().toISOString() });
        ctaFeedback.textContent = `✦ Đã tạo xong Cẩm nang 7 ngày (${need})${owner ? " cho " + owner : ""}! Bạn có thể xem, in PDF hoặc tải về máy ngay.`;
        ctaQuickActions.style.display = "flex";
        openHandbookModal(owner, need);
        showToast("Đã mở Cẩm nang thực đơn 7 ngày!");
      });

      /* ============================================================
         8. PWA INSTALL ("THÊM VÀO MÀN HÌNH CHÍNH") & SERVICE WORKER
      ============================================================ */
      let deferredPwaPrompt = window.__pwaPrompt || null;
      const pwaModal = document.getElementById("pwaInstallModal");
      const pwaGuideText = document.getElementById("pwaGuideText");
      const isStandaloneApp = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;

      if (isStandaloneApp) {
        document.querySelectorAll(".pwa-install-trigger").forEach((el) => {
          el.style.display = "none";
        });
      }

      function syncPwaPromptReady() {
        if (window.__pwaPrompt) {
          deferredPwaPrompt = window.__pwaPrompt;
          const topBtn = document.getElementById("btnInstallAppTop");
          if (topBtn) topBtn.textContent = "📲 Cài App ngay";
        }
      }
      syncPwaPromptReady();
      window.addEventListener("pwa-prompt-ready", syncPwaPromptReady);

      window.addEventListener("appinstalled", () => {
        deferredPwaPrompt = null;
        window.__pwaPrompt = null;
        document.querySelectorAll(".pwa-install-trigger").forEach((el) => {
          el.style.display = "none";
        });
        showToast("🎉 Đã thêm Bếp Nhà Mình vào màn hình chính!");
      });

      function openPwaGuide() {
        const ua = navigator.userAgent || "";
        const isIOS = /iPhone|iPad|iPod/i.test(ua);
        if (isIOS) {
          pwaGuideText.innerHTML =
            "<strong>Trên iPhone / iPad (Safari):</strong><br/>1. Bấm nút <strong>Chia sẻ (⬆)</strong> ở thanh dưới trình duyệt.<br/>2. Chọn <strong>\"Thêm vào Màn hình chính\"</strong> → bấm <strong>Thêm</strong>.<br/><small>(iOS bắt buộc thao tác này vì Apple không cho nút web tự cài 1 chạm)</small>";
        } else {
          pwaGuideText.innerHTML =
            "<strong>Trên Android / Máy tính (Chrome, Edge):</strong><br/>1. Mở trang bằng <strong>Chrome</strong> (tránh trình duyệt trong Zalo/Facebook).<br/>2. Bấm <strong>⋮ (3 chấm)</strong> góc trên → chọn <strong>\"Cài đặt ứng dụng\"</strong> hoặc <strong>\"Thêm vào màn hình chính\"</strong>.";
        }
        pwaModal.classList.add("open");
        document.body.style.overflow = "hidden";
      }

      function closePwaGuide() {
        pwaModal.classList.remove("open");
        document.body.style.overflow = "";
      }

      document.getElementById("pwaCloseBtn").addEventListener("click", closePwaGuide);
      document.getElementById("pwaGuideOkBtn").addEventListener("click", closePwaGuide);
      pwaModal.addEventListener("click", (e) => {
        if (e.target === pwaModal) closePwaGuide();
      });

      document.querySelectorAll(".pwa-install-trigger").forEach((el) => {
        el.addEventListener("click", async (e) => {
          e.preventDefault();
          const promptEvt = deferredPwaPrompt || window.__pwaPrompt;
          if (promptEvt) {
            try {
              promptEvt.prompt();
              const choice = await promptEvt.userChoice;
              deferredPwaPrompt = null;
              window.__pwaPrompt = null;
              if (choice && choice.outcome === "accepted") {
                showToast("🎉 Đang thêm Bếp Nhà Mình vào màn hình chính...");
              }
            } catch (err) {
              openPwaGuide();
            }
          } else {
            openPwaGuide();
          }
        });
      });

      if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
      }

      window.BepV1 = {
        loadStore, saveStore, formatVND, formatQty, normalizeVi, showToast, triggerGlassFlash,
        openRecipeModal, closeRecipeModal, setActiveView, renderHeroMeal, renderActiveMeal,
        renderSavedMeals, applyMealFilter, calculateTDEE, persistTDEEProfile, renderFoodLog,
        renderWeightTracker, renderWaterTracker, renderCatCollection, showRewardCelebration,
        addItemsToSelectedDate, buildHandbookData, renderHandbookModal, buildPrintableHandbookHtml,
        printHandbookPdf, downloadHandbookHtml, copyHandbookText, openHandbookModal, closeHandbookModal,
        toDateKey, getTodayKey: () => todayKey, getSelectedDateKey: () => selectedDateKey,
        getServings: () => Number(servingsSelect && servingsSelect.value) || 4,
        setServings: (n) => {
          if (!servingsSelect) return;
          const v = String(n);
          if (!Array.from(servingsSelect.options).some((o) => o.value === v)) {
            const opt = document.createElement("option");
            opt.value = v;
            opt.textContent = `${v} người`;
            servingsSelect.appendChild(opt);
          }
          servingsSelect.value = v;
          userPrefs.servings = Number(n);
          saveStore("bepAmPrefs", userPrefs);
          renderActiveMeal();
        },
        getState: () => ({
          get catCollection() { return catCollection; },
          set catCollection(v) { catCollection = v; },
          get catsCatalog() { return catsCatalog; },
          get foodLogByDate() { return foodLogByDate; },
          get weightLog() { return weightLog; },
          get waterByDate() { return waterByDate; },
          get savedMeals() { return savedMeals; },
          get userPrefs() { return userPrefs; },
          get currentTargetKcal() { return currentTargetKcal; },
          get currentTargetProteinG() { return currentTargetProteinG; },
          get currentTargetSaltG() { return currentTargetSaltG; },
          get heroMealIndex() { return heroIndex; },
          set heroMealIndex(v) { heroIndex = v; }
        })
      };
    })();
