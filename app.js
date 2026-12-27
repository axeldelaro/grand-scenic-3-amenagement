(() => {
  "use strict";

  const STORAGE_KEYS = {
    theme: "gs3_theme",
    dims: "gs3_dims_v1",
    bomCfg: "gs3_bom_cfg_v1",
    bomChecks: "gs3_bom_checks_v1",
    valChecks: "gs3_val_checks_v1",
  };

  // --- Toast Helper ---
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2400);
  }

  // --- Theme Switcher ---
  const btnTheme = document.getElementById("btn-theme");
  const iconMoon = document.getElementById("icon-moon");
  const iconSun = document.getElementById("icon-sun");

  function applyTheme(mode) {
    if (mode === "dark" || mode === "light") {
      document.documentElement.setAttribute("data-theme", mode);
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    const isDark = mode === "dark" || (!mode && window.matchMedia("(prefers-color-scheme: dark)").matches);
    if (iconMoon && iconSun) {
      iconMoon.hidden = isDark;
      iconSun.hidden = !isDark;
    }
  }

  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
  applyTheme(savedTheme);

  btnTheme?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const isDarkNow = current === "dark" || (!current && window.matchMedia("(prefers-color-scheme: dark)").matches);
    const next = isDarkNow ? "light" : "dark";
    localStorage.setItem(STORAGE_KEYS.theme, next);
    applyTheme(next);
  });

  // --- Print button ---
  document.getElementById("btn-print")?.addEventListener("click", () => window.print());

  // --- Scroll-spy for Desktop Sidebar TOC ---
  const tocLinks = [...document.querySelectorAll(".toc-link")];
  const sections = tocLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          tocLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: "-20% 0px -65% 0px" });
    sections.forEach((s) => obs.observe(s));
  }

  // =========================================================================
  // 1. CALCULATEUR D'ATELIER 12 POINTS
  // =========================================================================
  const DEFAULT_DIMS = {
    p1: 1036, p2: 1088, p3: 235, p4: 950, p5: 920, p6: 410,
    p7: 45, p8: 400, p9: 193, p10: 1250, p11: 200, p12: 980,
  };

  let dims = { ...DEFAULT_DIMS };
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEYS.dims) || "null");
    if (stored && typeof stored === "object") dims = { ...DEFAULT_DIMS, ...stored };
  } catch (_) {}

  const calcOutput = document.getElementById("calc-output");
  const calcAlerts = document.getElementById("calc-alerts");

  function computeCuts(d) {
    const m1Width = Math.max(850, d.p2 - 8);
    const m1Length = d.p5;
    const m1RearBand = Math.max(120, d.p3 - 15);
    const m1CutLen = Math.max(500, m1Length - m1RearBand);
    const m1CutWidth = Math.min(m1Width - 80, d.p4 + 30);
    const m1SideCheek = Math.round((m1Width - m1CutWidth) / 2);
    const hatchR3W = Math.round((m1CutWidth - 26) / 2);
    const hatchR3L = Math.max(460, m1CutLen - 25);

    const m2Len = d.p6;
    const m2TotalW = Math.max(1000, d.p10 - 50);
    const m2SingleW = Math.round((m2TotalW - 6) / 2);
    const m2FeetH = Math.max(12, d.p7 - 3);

    const m3BodyDepth = Math.max(260, d.p8 - 20);
    const m3TopDepth = m3BodyDepth + 50; // débord feuillure / marche AR
    const m3WallH = Math.max(120, d.p9 - 3);
    const m3CenterW = Math.max(0, d.p11);
    const m3BoxW = Math.max(360, Math.round((d.p10 - 20 - m3CenterW - 10) / 2));

    const totalFloorLen = m1Length + m2Len + m3TopDepth;
    const usableBoxH = m3WallH - 3; // hors mousse basse

    return {
      m1Width, m1Length, m1RearBand, m1SideCheek, m1CutWidth, m1CutLen,
      hatchR3W, hatchR3L, m2Len, m2SingleW, m2FeetH,
      m3BodyDepth, m3TopDepth, m3WallH, m3BoxW, m3CenterW,
      totalFloorLen, usableBoxH,
    };
  }

  function renderCalc() {
    const c = computeCuts(dims);
    if (!calcOutput || !calcAlerts) return;

    const rows = [
      ["Longueur totale plancher (conduite)", `${c.totalFloorLen} mm`],
      ["M1 — Cadre arrière en U (L × l)", `${c.m1Length} × ${c.m1Width} mm (bande AR ${c.m1RearBand} / joues ${c.m1SideCheek})`],
      ["M1G & M1D — Trappes sièges Rang 3 (×2)", `${c.hatchR3L} × ${c.hatchR3W} mm (jeu bascule inclus)`],
      ["M2G & M2D — Trappes jambes pliées (×2)", `${c.m2SingleW} × ${c.m2Len} mm · pieds H = ${c.m2FeetH} mm`],
      ["M3G & M3D — Plateaux supérieurs (×2)", `${c.m3BoxW} × ${c.m3TopDepth} mm`],
      ["M3G & M3D — Corps caissons (AV/AR ×4)", `${c.m3BoxW - 10} × H ${c.m3WallH} mm (prof. ${c.m3BodyDepth} mm)`],
      ["M3C — Pont central (console)", c.m3CenterW > 0 ? `${c.m3CenterW} × ${c.m3TopDepth} mm` : "Non requis (caissons joints)"],
    ];

    calcOutput.innerHTML = rows.map(([label, val]) =>
      `<div class="result-row"><span>${label}</span><strong>${val}</strong></div>`
    ).join("");

    const alerts = [];
    if (c.m2Len <= 419) {
      alerts.push({ ok: true, text: `Rangement coffre Rang 3 : M2G/M2D (${c.m2Len} mm) tiennent dans les 419 mm derrière les sièges déployés.` });
    } else {
      alerts.push({ ok: false, text: `M2G/M2D (${c.m2Len} mm) dépassent les 419 mm derrière R3 : rangez-les sur la tranche ou au garage à 4 personnes.` });
    }

    if (c.usableBoxH >= 175 && c.m3BodyDepth >= 315) {
      alerts.push({ ok: true, text: `Option B Eurobox : hauteur utile ~${c.usableBoxH} mm & prof. ${c.m3BodyDepth} mm → bacs 40 × 30 × H 17 cm compatibles.` });
    } else if (c.usableBoxH >= 125 && c.m3BodyDepth >= 315) {
      alerts.push({ ok: false, text: `Hauteur utile ~${c.usableBoxH} mm (< 175 mm) : privilégiez des bacs Eurobox 40 × 30 × H 12 cm.` });
    } else {
      alerts.push({ ok: false, text: `Creux réduit (H ~${c.usableBoxH} mm / P ${c.m3BodyDepth} mm) : privilégiez l'Option A (portes sur mesure) ou vérifiez P8/P9.` });
    }

    if (c.m1Width <= dims.p1) {
      alerts.push({ ok: true, text: `Entrée hayon : M1 (${c.m1Width} mm) passe à plat dans l'ouverture basse (${dims.p1} mm).` });
    } else {
      alerts.push({ ok: true, text: `Entrée hayon : M1 (${c.m1Width} mm vs ${dims.p1} mm bas) passe aisément légèrement incliné ou par les portes AR.` });
    }

    calcAlerts.innerHTML = alerts.map((a) =>
      `<div class="alert-item ${a.ok ? "alert-ok" : "alert-warn"}">${a.ok ? "✓" : "⚠"} ${a.text}</div>`
    ).join("");
  }

  Object.keys(DEFAULT_DIMS).forEach((key) => {
    const input = document.getElementById(key);
    if (!input) return;
    input.value = dims[key];
    input.addEventListener("input", () => {
      const n = Number(input.value);
      if (Number.isFinite(n) && n >= 0) {
        dims[key] = n;
        localStorage.setItem(STORAGE_KEYS.dims, JSON.stringify(dims));
        renderCalc();
      }
    });
  });

  document.getElementById("btn-reset-dims")?.addEventListener("click", () => {
    dims = { ...DEFAULT_DIMS };
    localStorage.removeItem(STORAGE_KEYS.dims);
    Object.keys(DEFAULT_DIMS).forEach((key) => {
      const input = document.getElementById(key);
      if (input) input.value = dims[key];
    });
    renderCalc();
    showToast("Cotes réinitialisées aux valeurs de référence.");
  });

  document.getElementById("btn-copy-cuts")?.addEventListener("click", async () => {
    const c = computeCuts(dims);
    const txt = [
      "COTES DE DÉCOUPE — RENAULT GRAND SCÉNIC 3 (7 PLACES)",
      `Longueur totale conduite : ${c.totalFloorLen} mm`,
      `- M1 Cadre U : ${c.m1Length} x ${c.m1Width} mm (bande AR ${c.m1RearBand} mm, joues ${c.m1SideCheek} mm)`,
      `- M1G / M1D (x2) : ${c.hatchR3L} x ${c.hatchR3W} mm`,
      `- M2G / M2D (x2) : ${c.m2SingleW} x ${c.m2Len} mm (pieds H=${c.m2FeetH} mm)`,
      `- M3G / M3D plateaux (x2) : ${c.m3BoxW} x ${c.m3TopDepth} mm`,
      `- M3G / M3D parois AV/AR (x4) : ${c.m3BoxW - 10} x H ${c.m3WallH} mm (prof. corps ${c.m3BodyDepth} mm)`,
      `- M3C Pont central : ${c.m3CenterW} x ${c.m3TopDepth} mm`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(txt);
      showToast("Cotes de découpe copiées dans le presse-papiers !");
    } catch (_) {
      showToast("Copie impossible sur ce navigateur.");
    }
  });

  renderCalc();

  // =========================================================================
  // 2. CONFIGURATEUR BOM & BUDGET INTERACTIF
  // =========================================================================
  let bomCfg = { storage: "A", wood: "osb", tools: false };
  let bomChecks = {};
  try {
    bomCfg = { ...bomCfg, ...JSON.parse(localStorage.getItem(STORAGE_KEYS.bomCfg) || "{}") };
    bomChecks = JSON.parse(localStorage.getItem(STORAGE_KEYS.bomChecks) || "{}");
  } catch (_) {}

  const bomTbody = document.getElementById("bom-tbody");
  const bomTotalPriceEl = document.getElementById("bom-total-price");
  const bomTotalWeightEl = document.getElementById("bom-total-weight");
  const bomCheckedCountEl = document.getElementById("bom-checked-count");
  const toggleTools = document.getElementById("toggle-tools");

  function getBomItems() {
    const items = [
      {
        id: "wood",
        cat: "Bois",
        name: bomCfg.wood === "osb"
          ? "1× Panneau OSB3 15 mm (250 × 125 cm)"
          : "1× Panneau Contreplaqué peuplier/pin 15 mm (250 × 125 cm)",
        store: "Brico Dépôt / Leroy Merlin",
        price: bomCfg.wood === "osb" ? 22 : 47,
      },
      { id: "battens", cat: "Ossature", name: "5× Tasseaux sapin raboté 27 × 27 mm × 2,40 m (12 ml)", store: "Brico Dépôt / LM", price: 14 },
      { id: "carpet", cat: "Habillage", name: "Moquette/feutrine acoustique auto extensible gris anthracite (4 m²)", store: "Norauto / ManoMano / web", price: 32 },
      { id: "glue", cat: "Colle", name: "2× Colle néoprène spray haute température ≥ 70 °C (500 ml)", store: "Leroy Merlin / Norauto", price: 26 },
      {
        id: "hinges",
        cat: "Charnières",
        name: bomCfg.storage === "A"
          ? "2× Charnières piano acier zingué (trappes sup. + portes lat.)"
          : "1× Charnière piano acier zingué 1 m (trappes sup. uniquement)",
        store: "Brico Dépôt / LM",
        price: bomCfg.storage === "A" ? 10 : 7,
      },
      {
        id: "latches",
        cat: "Verrouillage",
        name: bomCfg.storage === "A"
          ? "8× Loquets plats / grenouillères (panneaux + portes lat.)"
          : "6× Loquets plats / grenouillères (panneaux uniquement)",
        store: "Action / LM / web",
        price: bomCfg.storage === "A" ? 14 : 11,
      },
      { id: "screws", cat: "Visserie", name: "Boîte vis bois tête fraisée 3,5×25 & 4×40 mm + rondelles", store: "Brico Dépôt / Action", price: 7 },
      { id: "foam", cat: "Anti-bruit", name: "2× Rouleaux joint mousse adhésif EPDM 10 × 5 mm (12 ml)", store: "Action / Brico Dépôt", price: 6 },
      { id: "straps", cat: "Arrimage", name: "4× Sangles d'arrimage 25 mm × 2,5 m (LC ≥ 250 daN)", store: "Action / Brico Dépôt / Norauto", price: 12 },
      { id: "pulls", cat: "Finition", name: "2 m sangle polypropylène (poignées) + tapis caoutchouc puits R2", store: "Action", price: 9 },
    ];

    if (bomCfg.storage === "B") {
      items.push({
        id: "eurobox",
        cat: "Rangement",
        name: "2× Bacs norme Europe (Eurobox) 40 × 30 × H 17 cm (ou H 12 cm)",
        store: "Leroy Merlin / Castorama",
        price: 24,
      });
    }

    if (bomCfg.tools) {
      items.push(
        { id: "t_jigsaw", cat: "Outillage", name: "Scie sauteuse filaire 400–550 W premier prix + lames bois", store: "Leroy Merlin / Action", price: 26 },
        { id: "t_drill", cat: "Outillage", name: "Perceuse-visseuse premier prix + kit forets & embouts", store: "Brico Dépôt / Lidl Parkside", price: 35 },
        { id: "t_hand", cat: "Outillage", name: "Cutter 18 mm, mètre 5 m, équerre, crayon, papier abrasif 80/120", store: "Action / Brico Dépôt", price: 11 }
      );
    }

    return items;
  }

  function renderBom() {
    if (!bomTbody) return;
    const items = getBomItems();
    const total = items.reduce((s, it) => s + it.price, 0);
    const checkedCount = items.filter((it) => bomChecks[it.id]).length;
    const baseWeight = bomCfg.wood === "osb" ? 32 : 26;
    const finalWeight = bomCfg.storage === "B" ? baseWeight + 1.5 : baseWeight;

    bomTbody.innerHTML = items.map((it) => {
      const done = Boolean(bomChecks[it.id]);
      return `
        <tr class="${done ? "row-done" : ""}">
          <td class="col-check">
            <input type="checkbox" data-bom-id="${it.id}" ${done ? "checked" : ""} aria-label="Marquer ${it.name} comme acheté">
          </td>
          <td><strong>${it.cat}</strong></td>
          <td>${it.name}</td>
          <td>${it.store}</td>
          <td class="col-price">${it.price} €</td>
        </tr>
      `;
    }).join("");

    if (bomTotalPriceEl) bomTotalPriceEl.textContent = `${total} €`;
    if (bomTotalWeightEl) bomTotalWeightEl.textContent = `~${finalWeight} kg`;
    if (bomCheckedCountEl) bomCheckedCountEl.textContent = `${checkedCount} / ${items.length}`;

    bomTbody.querySelectorAll("input[data-bom-id]").forEach((cb) => {
      cb.addEventListener("change", () => {
        bomChecks[cb.dataset.bomId] = cb.checked;
        localStorage.setItem(STORAGE_KEYS.bomChecks, JSON.stringify(bomChecks));
        renderBom();
      });
    });
  }

  // Sync segmented buttons & tools toggle
  document.querySelectorAll(".seg-btn").forEach((btn) => {
    const opt = btn.dataset.opt;
    const val = btn.dataset.val;
    btn.classList.toggle("active", bomCfg[opt] === val);
    btn.addEventListener("click", () => {
      bomCfg[opt] = val;
      localStorage.setItem(STORAGE_KEYS.bomCfg, JSON.stringify(bomCfg));
      document.querySelectorAll(`.seg-btn[data-opt="${opt}"]`).forEach((b) => {
        b.classList.toggle("active", b.dataset.val === val);
      });
      renderBom();
    });
  });

  if (toggleTools) {
    toggleTools.checked = Boolean(bomCfg.tools);
    toggleTools.addEventListener("change", () => {
      bomCfg.tools = toggleTools.checked;
      localStorage.setItem(STORAGE_KEYS.bomCfg, JSON.stringify(bomCfg));
      renderBom();
    });
  }

  renderBom();

  // =========================================================================
  // 3. CHECKLIST INTERACTIVE AVANT PREMIÈRE ROUTE
  // =========================================================================
  let valChecks = {};
  try { valChecks = JSON.parse(localStorage.getItem(STORAGE_KEYS.valChecks) || "{}"); } catch (_) {}

  const checklistInputs = [...document.querySelectorAll("#validation-checklist input[data-chk]")];
  const chkLabel = document.getElementById("checklist-label");
  const chkTrack = document.getElementById("checklist-bar-track");
  const chkFill = document.getElementById("checklist-bar-fill");

  function updateChecklistUI() {
    const total = checklistInputs.length;
    let done = 0;
    checklistInputs.forEach((cb) => {
      const isChecked = Boolean(valChecks[cb.dataset.chk]);
      cb.checked = isChecked;
      cb.closest("li")?.classList.toggle("checked", isChecked);
      if (isChecked) done += 1;
    });
    const pct = total ? Math.round((done / total) * 100) : 0;
    if (chkLabel) chkLabel.textContent = done === total ? `${done} / ${total} — Prêt pour la route ✓` : `${done} / ${total} validés`;
    if (chkTrack) chkTrack.setAttribute("aria-valuenow", String(done));
    if (chkFill) chkFill.style.width = `${pct}%`;
  }

  checklistInputs.forEach((cb) => {
    cb.addEventListener("change", () => {
      valChecks[cb.dataset.chk] = cb.checked;
      localStorage.setItem(STORAGE_KEYS.valChecks, JSON.stringify(valChecks));
      updateChecklistUI();
    });
  });

  updateChecklistUI();

  // =========================================================================
  // 4. LIGHTBOX NATIVE <DIALOG>
  // =========================================================================
  const GALLERY = [
    { src: "assets/img1_vue_hayon_plancher_plat.jpg", caption: "Visuel 1 — Vue arrière depuis le hayon ouvert (mode plancher plat complet)" },
    { src: "assets/img1_vue_hayon_3q.jpg", caption: "Visuel 1 bis — Variante angle 3/4 arrière depuis le hayon levé" },
    { src: "assets/img3_vue_eclatee_puzzle.jpg", caption: "Visuel 3 — Vue éclatée 3D de l'assemblage « puzzle »" },
    { src: "assets/img7_plan_technique_2d.png", caption: "Visuel 7 — Plan technique 2D (vue de dessus cotée)" },
    { src: "assets/plan_debit_bois_2500x1250.png", caption: "Plan de débit 2D optimisé sur 1 seul panneau 2 500 × 1 250 mm (ép. 15 mm)" },
    { src: "assets/coupe_longitudinale_cinematique.png", caption: "Coupe longitudinale — Mode plancher plat vs Siège Rang 3 déployé & jambes pliées" },
  ];

  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCaption = document.getElementById("lightbox-caption");
  const lbDownload = document.getElementById("lb-download");
  let lbIndex = 0;

  function openLightbox(idx) {
    lbIndex = (idx + GALLERY.length) % GALLERY.length;
    const item = GALLERY[lbIndex];
    if (!lightbox || !lbImg || !lbCaption) return;
    lbImg.src = item.src;
    lbImg.alt = item.caption;
    lbCaption.textContent = `${lbIndex + 1}/${GALLERY.length} — ${item.caption}`;
    if (lbDownload) lbDownload.href = item.src;
    if (!lightbox.open) lightbox.showModal();
  }

  document.querySelectorAll("[data-lightbox]").forEach((btn) => {
    btn.addEventListener("click", () => openLightbox(Number(btn.dataset.lightbox)));
  });
  document.getElementById("lb-prev")?.addEventListener("click", () => openLightbox(lbIndex - 1));
  document.getElementById("lb-next")?.addEventListener("click", () => openLightbox(lbIndex + 1));
  document.getElementById("lb-close")?.addEventListener("click", () => lightbox?.close());

  // Light-dismiss on backdrop click & keyboard arrows
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.close();
  });
  document.addEventListener("keydown", (e) => {
    if (!lightbox?.open) return;
    if (e.key === "ArrowLeft") openLightbox(lbIndex - 1);
    if (e.key === "ArrowRight") openLightbox(lbIndex + 1);
  });

  // =========================================================================
  // 5. COPIE DES PROMPTS
  // =========================================================================
  document.querySelectorAll(".btn-copy-prompt").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const target = document.getElementById(btn.dataset.target);
      if (!target) return;
      try {
        await navigator.clipboard.writeText(target.textContent.trim());
        showToast("Prompt copié dans le presse-papiers !");
      } catch (_) {
        showToast("Copie impossible sur ce navigateur.");
      }
    });
  });
})();
