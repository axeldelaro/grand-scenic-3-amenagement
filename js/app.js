// ============================================================================
// app.js — Routeur applicatif multi-vues, interactions atelier & persistance
// ============================================================================

import {
  state,
  subscribe,
  updateState,
  resetDims,
  computeGeometry,
  exportProjectJson,
  importProjectJson,
} from "./state.js";

import {
  MEASURE_POINTS,
  REFERENCE_TABLE,
  SIM_MODES,
  getTutorialSteps,
  getBomItems,
  CHECKLIST_GROUPS,
  GALLERY_ITEMS,
  VISUAL_PROMPTS,
  ANCHOR_POINTS,
} from "./data.js";

import {
  renderSimulatorSVG,
  renderMeasureGuideSVG,
  renderDynamicCutPlanSVG,
  getCutPiecesMeta,
  renderAnchorMapSVG,
} from "./svg-views.js";

const ROUTES = ["accueil", "mesures", "plans", "atelier", "achats", "validation"];
let currentRoute = "accueil";
let selectedCutPiece = "M1";
let activeAnchor = "A1";

// Neoprene glue 4-minute countdown timer state
let glueTimerSec = 240;
let glueTimerId = null;

// --- DOM refs ---
const viewRoot = document.getElementById("view-root");
const toastEl = document.getElementById("toast");
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lightbox-img");
const lbCaption = document.getElementById("lightbox-caption");
const lbDownload = document.getElementById("lb-download");
let lbIdx = 0;

// --- Toast ---
let toastTimer = null;
function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2600);
}

// --- Theme ---
function applyTheme() {
  const mode = state.theme;
  if (mode === "dark" || mode === "light") {
    document.documentElement.setAttribute("data-theme", mode);
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
  const isDark = mode === "dark" || (mode === "auto" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  const iconMoon = document.getElementById("icon-moon");
  const iconSun = document.getElementById("icon-sun");
  if (iconMoon && iconSun) {
    iconMoon.hidden = isDark;
    iconSun.hidden = !isDark;
  }
}

// --- Compute Global Progress Metrics ---
function computeProgress() {
  const geo = computeGeometry();
  const measuredCount = MEASURE_POINTS.filter((m) => state.measuredFlags[m.id]).length;
  const bomItems = getBomItems(state.config, geo);
  const bomBoughtCount = bomItems.filter((i) => state.bomBought[i.id]).length;
  const tutSteps = getTutorialSteps(geo, state.config);
  const tutDoneCount = tutSteps.filter((s) => state.tutorialDone[s.id]).length;
  const allChecks = CHECKLIST_GROUPS.flatMap((g) => g.items);
  const checkDoneCount = allChecks.filter((c) => state.checklistDone[c.id]).length;
  const criticalChecks = allChecks.filter((c) => c.critical);
  const criticalDone = criticalChecks.filter((c) => state.checklistDone[c.id]).length;

  const estBudget = bomItems.reduce((s, i) => s + i.price, 0);
  const spentBudget = bomItems.reduce((s, i) => {
    if (!state.bomBought[i.id]) return s;
    const real = state.bomRealPrices[i.id];
    return s + (Number.isFinite(real) && real >= 0 ? real : i.price);
  }, 0);

  const overallPct = Math.round(
    ((measuredCount / MEASURE_POINTS.length) * 20) +
    ((bomBoughtCount / Math.max(1, bomItems.length)) * 20) +
    ((tutDoneCount / tutSteps.length) * 45) +
    ((checkDoneCount / allChecks.length) * 15)
  );

  return {
    geo, measuredCount, bomItems, bomBoughtCount, tutSteps, tutDoneCount,
    allChecks, checkDoneCount, criticalChecks, criticalDone,
    estBudget, spentBudget, overallPct,
  };
}

// --- Update Sidebar & Bottom Nav Status ---
function updateChrome() {
  const p = computeProgress();

  // Active nav highlight (desktop sidebar + mobile bottom bar)
  document.querySelectorAll("[data-route]").forEach((el) => {
    const active = el.dataset.route === currentRoute;
    el.classList.toggle("active", active);
    if (active) el.setAttribute("aria-current", "page");
    else el.removeAttribute("aria-current");
  });

  // Sidebar live badges & progress
  const sbPct = document.getElementById("sb-progress-pct");
  const sbBar = document.getElementById("sb-progress-bar");
  const sbCfg = document.getElementById("sb-active-cfg");
  const badgeMes = document.getElementById("badge-mesures");
  const badgeTut = document.getElementById("badge-atelier");
  const badgeBom = document.getElementById("badge-achats");
  const badgeVal = document.getElementById("badge-validation");

  if (sbPct) sbPct.textContent = `${p.overallPct} %`;
  if (sbBar) sbBar.style.width = `${p.overallPct}%`;
  if (sbCfg) {
    sbCfg.textContent = `Option ${state.config.storage} · ${state.config.wood === "osb" ? "OSB3" : "CP"} · ~${p.estBudget} € · ~${p.geo.totalWeight} kg`;
  }
  if (badgeMes) badgeMes.textContent = `${p.measuredCount}/12`;
  if (badgeTut) badgeTut.textContent = `${p.tutDoneCount}/${p.tutSteps.length}`;
  if (badgeBom) badgeBom.textContent = `${p.bomBoughtCount}/${p.bomItems.length}`;
  if (badgeVal) badgeVal.textContent = `${p.checkDoneCount}/${p.allChecks.length}`;
}

// ============================================================================
// VUE 1 : TABLEAU DE BORD PROJET (#accueil)
// ============================================================================
function renderHomeView(p) {
  const modeInfo = SIM_MODES[state.activeSimMode] || SIM_MODES.flat;
  const interpolatedSummary = modeInfo.summary
    .replaceAll("{totalFloorL}", String(p.geo.totalFloorL))
    .replaceAll("{m2L}", String(p.geo.m2L));

  return `
    <div class="view-fade">
      <!-- Hero Workspace Banner -->
      <section class="card hero-banner">
        <div class="hero-left">
          <div class="chip-row">
            <span class="chip chip-blue">Renault Grand Scénic 3 · 1.5 dCi (7 pl.)</span>
            <span class="chip chip-green">Statut VP France · 100 % amovible</span>
          </div>
          <h1>Votre atelier d'aménagement modulaire</h1>
          <p class="lead">
            Conçu pour un usage réel sur PC comme sur smartphone dans le coffre : relevez vos 12 cotes, générez votre <strong>plan de débit sur mesure</strong>, suivez le <strong>tutoriel interactif en 18 étapes</strong> et cochez vos achats rayon par rayon.
          </p>
          <div class="cta-row">
            <a href="#mesures" class="btn btn-primary">1. Relever mes 12 cotes</a>
            <a href="#atelier" class="btn btn-secondary">2. Lancer le tutoriel (${p.tutDoneCount}/${p.tutSteps.length})</a>
            <a href="#plans" class="btn btn-ghost">Plan de débit dynamique</a>
          </div>
        </div>
        <figure class="hero-thumb">
          <button type="button" class="img-trigger" data-lightbox="0" aria-label="Agrandir le rendu plancher plat">
            <img src="assets/img1_vue_hayon_plancher_plat.jpg" alt="Plancher plat modulaire en moquette anthracite dans un Renault Grand Scénic 3" width="1280" height="720">
            <span class="zoom-pill">Agrandir · Visuel 1</span>
          </button>
        </figure>
      </section>

      <!-- Live Project Milestones -->
      <section class="milestone-grid" aria-label="Avancement du projet">
        <a href="#mesures" class="milestone-card">
          <div class="ms-top">
            <span class="ms-num">Étape 1</span>
            <strong class="ms-stat">${p.measuredCount} / 12</strong>
          </div>
          <h3>Prise de cotes</h3>
          <p>Relevé guidé sur votre Scénic · recalcule tout le débit au mm.</p>
          <div class="mini-bar"><span style="width:${Math.round((p.measuredCount / 12) * 100)}%"></span></div>
        </a>
        <a href="#achats" class="milestone-card">
          <div class="ms-top">
            <span class="ms-num">Étape 2</span>
            <strong class="ms-stat">${p.bomBoughtCount} / ${p.bomItems.length}</strong>
          </div>
          <h3>Achats GSB (~${p.estBudget} €)</h3>
          <p>1 panneau ${state.config.wood === "osb" ? "OSB3" : "CP"} 15 mm · Option ${state.config.storage} · filtres magasin.</p>
          <div class="mini-bar"><span style="width:${Math.round((p.bomBoughtCount / Math.max(1, p.bomItems.length)) * 100)}%"></span></div>
        </a>
        <a href="#atelier" class="milestone-card">
          <div class="ms-top">
            <span class="ms-num">Étape 3</span>
            <strong class="ms-stat">${p.tutDoneCount} / ${p.tutSteps.length}</strong>
          </div>
          <h3>Tutoriel atelier</h3>
          <p>6 phases guidées, vos cotes injectées &amp; minuteur néoprène.</p>
          <div class="mini-bar"><span style="width:${Math.round((p.tutDoneCount / p.tutSteps.length) * 100)}%"></span></div>
        </a>
        <a href="#validation" class="milestone-card">
          <div class="ms-top">
            <span class="ms-num">Étape 4</span>
            <strong class="ms-stat">${p.checkDoneCount} / ${p.allChecks.length}</strong>
          </div>
          <h3>Sécurité &amp; 1ʳᵉ route</h3>
          <p>Arrimage 6 points sans perçage &amp; contrôle conformité VP.</p>
          <div class="mini-bar"><span style="width:${Math.round((p.checkDoneCount / p.allChecks.length) * 100)}%"></span></div>
        </a>
      </section>

      <!-- INTERACTIVE CABIN SIMULATOR -->
      <section class="card">
        <div class="card-head">
          <div>
            <h2>Simulateur interactif — 4 configurations du Grand Scénic 3</h2>
            <p class="muted">Testez la modularité du plancher « puzzle » : basculez instantanément entre plancher plat, déploiement de 1 ou 2 sièges Rang 3 (espace jambes pliées) et accès aux trappes d'origine.</p>
          </div>
          <div class="seg-control" role="tablist" aria-label="Mode d'aménagement">
            ${Object.values(SIM_MODES).map((m) => `
              <button type="button" role="tab" aria-selected="${state.activeSimMode === m.id}"
                      class="seg-btn ${state.activeSimMode === m.id ? "active" : ""}"
                      data-sim-mode="${m.id}">
                ${m.id === "flat" ? "Plancher plat" : m.id === "oneR3" ? "1 siège R3" : m.id === "twoR3" ? "2 sièges R3" : "Trappes sol"}
              </button>
            `).join("")}
          </div>
        </div>

        <div class="sim-grid">
          <div class="sim-stage">
            ${renderSimulatorSVG(state.activeSimMode, p.geo, state.config)}
          </div>
          <div class="sim-info">
            <span class="chip chip-amber">${modeInfo.badge}</span>
            <h3>${modeInfo.title}</h3>
            <p>${interpolatedSummary}</p>
            <ul class="bullet-list">
              ${modeInfo.highlights.map((h) => `<li>${h}</li>`).join("")}
            </ul>
            <div class="kpi-mini-row">
              <div class="kpi-mini"><span>Poids total</span><strong>~${p.geo.totalWeight} kg</strong></div>
              <div class="kpi-mini"><span>Vs 3 sièges R2</span><strong class="text-green">${p.geo.weightDeltaVsOEM} kg</strong></div>
              <div class="kpi-mini"><span>Pose / Dépose</span><strong>5–8 min</strong></div>
            </div>
          </div>
        </div>
      </section>

      <!-- Legal VP & 5 Critical Warnings -->
      <div class="two-col">
        <section class="card callout-green-card">
          <h2>Cadre légal France (VP conservé)</h2>
          <ul class="check-plain">
            <li><strong>100 % amovible sans outil lourd :</strong> considéré comme chargement démontable — zéro homologation DREAL (CTTE/VASP).</li>
            <li><strong>Zéro modification structurelle :</strong> interdiction absolue de percer, souder ou boulonner dans la tôle, le plancher ou les renforts.</li>
            <li><strong>Arrimage obligatoire :</strong> sanglage ferme sur les anneaux d'origine (zéro projectile en freinage d'urgence).</li>
            <li><strong>Sécurité &amp; CT :</strong> ceintures, ISOFIX, ancrages, rétrovision et PTAC (F.2 : 2 128–2 230 kg) préservés ; zéro 230 V ni gaz fixe.</li>
          </ul>
        </section>

        <section class="card">
          <h2>5 points critiques avant le 1ᵉʳ coup de scie</h2>
          <ol class="num-list">
            <li><strong>Console centrale coulissante &amp; sièges AV :</strong> mesurer en position conduite reculée maximale.</li>
            <li><strong>Cinématique Rang 3 :</strong> garder <strong>15–20 mm</strong> de jeu chanfreiné autour des charnières et sangles.</li>
            <li><strong>Rails de 2ᵉ rangée :</strong> les pieds de <code>M2</code> posent <em>entre</em> les rails métalliques, jamais dessus.</li>
            <li><strong>Trappes de sol d'origine :</strong> caissons <code>M3</code> impérativement à <strong>fond ouvert</strong>.</li>
            <li><strong>Anneaux, trappes latérales &amp; 12 V :</strong> ménager les encoches dans les joues de <code>M1</code>.</li>
          </ol>
        </section>
      </div>
    </div>
  `;
}

// ============================================================================
// VUE 2 : MESURES 12 POINTS & CALCULATEUR (#mesures)
// ============================================================================
function renderMeasuresView(p) {
  const activePt = MEASURE_POINTS[state.activeMeasureIdx] || MEASURE_POINTS[0];
  const isGuided = state.measureViewMode === "guided";

  const statusBadge = (st) =>
    st === "verified" ? `<span class="badge badge-green">Vérifié web</span>` :
    st === "est" ? `<span class="badge badge-amber">Estimation à valider</span>` :
    `<span class="badge badge-blue">À mesurer sur véhicule</span>`;

  return `
    <div class="view-fade">
      <div class="page-head">
        <div>
          <h1>Protocole 12 points &amp; Calculateur d'atelier</h1>
          <p class="muted">Touchez un repère sur le schéma ou parcourez les 12 points dans votre voiture. Chaque modification met à jour le plan de débit et le tutoriel.</p>
        </div>
        <div class="head-actions">
          <div class="seg-control">
            <button type="button" class="seg-btn ${isGuided ? "active" : ""}" data-mview="guided">Mode guidé (mobile)</button>
            <button type="button" class="seg-btn ${!isGuided ? "active" : ""}" data-mview="table">Tous les 12 pts</button>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-copy-gsb">Copier fiche GSB</button>
          <button type="button" class="btn btn-ghost btn-sm" id="btn-reset-dims">Réinitialiser</button>
        </div>
      </div>

      <div class="measure-top-grid">
        <!-- Interactive Highlight Diagram -->
        <section class="card">
          <div class="card-head compact">
            <h3>Repère actif : <span class="text-accent">${activePt.code} — ${activePt.title}</span></h3>
            <span class="badge badge-neutral">${p.measuredCount} / 12 validés sur véhicule</span>
          </div>
          ${renderMeasureGuideSVG(activePt.id)}
          <div class="point-pills" aria-label="Accès direct aux 12 points">
            ${MEASURE_POINTS.map((m, idx) => `
              <button type="button"
                      class="pt-pill ${idx === state.activeMeasureIdx ? "active" : ""} ${state.measuredFlags[m.id] ? "done" : ""}"
                      data-measure-idx="${idx}">
                ${m.code}${state.measuredFlags[m.id] ? " ✓" : ""}
              </button>
            `).join("")}
          </div>
        </section>

        <!-- Input Panel (Guided OR Compact Grid) -->
        <section class="card">
          ${isGuided ? `
            <div class="guided-card">
              <div class="guided-meta">
                <span class="chip chip-blue">${activePt.code} · ${activePt.zone}</span>
                ${statusBadge(activePt.status)}
              </div>
              <h2>${activePt.title}</h2>
              <p class="guided-how">${activePt.how}</p>
              <p class="guided-ref"><strong>Référence connue :</strong> ${activePt.refText}</p>
              <p class="guided-impact"><strong>Impact découpe :</strong> ${activePt.impact}</p>

              <div class="guided-input-box">
                <label for="guided-dim-input">Votre mesure relevée (${activePt.code})</label>
                <div class="stepper-row">
                  <button type="button" class="btn btn-secondary step-btn" data-nudge="-5">−5</button>
                  <button type="button" class="btn btn-secondary step-btn" data-nudge="-1">−1</button>
                  <div class="unit-input">
                    <input type="number" id="guided-dim-input" data-dim-id="${activePt.id}"
                           value="${state.dims[activePt.id]}" min="${activePt.min}" max="${activePt.max}" step="1">
                    <span>mm</span>
                  </div>
                  <button type="button" class="btn btn-secondary step-btn" data-nudge="1">+1</button>
                  <button type="button" class="btn btn-secondary step-btn" data-nudge="5">+5</button>
                </div>
                <label class="confirm-measure">
                  <input type="checkbox" id="chk-measured-active" data-flag-id="${activePt.id}" ${state.measuredFlags[activePt.id] ? "checked" : ""}>
                  <span>J'ai mesuré physiquement <strong>${activePt.code}</strong> sur mon Grand Scénic 3</span>
                </label>
              </div>

              <div class="guided-nav">
                <button type="button" class="btn btn-ghost" id="btn-prev-pt" ${state.activeMeasureIdx === 0 ? "disabled" : ""}>◀ Précédent</button>
                <span class="muted">${state.activeMeasureIdx + 1} / 12</span>
                <button type="button" class="btn btn-primary" id="btn-next-pt">
                  ${state.activeMeasureIdx === 11 ? "Voir mon plan de débit ▶" : "Valider & Suivant ▶"}
                </button>
              </div>
            </div>
          ` : `
            <h3>Saisie rapide des 12 points (mm)</h3>
            <div class="all-dims-grid">
              ${MEASURE_POINTS.map((m, idx) => `
                <div class="dim-mini-field ${idx === state.activeMeasureIdx ? "focused" : ""}" data-focus-idx="${idx}">
                  <div class="dim-mini-top">
                    <label for="inp-${m.id}"><strong>${m.code}</strong> · ${m.title}</label>
                    <input type="checkbox" title="Marquer mesuré" data-flag-id="${m.id}" ${state.measuredFlags[m.id] ? "checked" : ""}>
                  </div>
                  <div class="dim-mini-inp">
                    <input type="number" id="inp-${m.id}" data-dim-id="${m.id}" value="${state.dims[m.id]}" min="${m.min}" max="${m.max}">
                    <span>mm</span>
                  </div>
                </div>
              `).join("")}
            </div>
          `}
        </section>
      </div>

      <!-- Live Recalculated Cut Summary & Automated Diagnostics -->
      <section class="card">
        <div class="card-head">
          <div>
            <h2>Résultats recalculés &amp; contrôles automatiques</h2>
            <p class="muted">Jeux moquette (3–5 mm) et jeu cinématique Rang 3 (15–20 mm) automatiquement intégrés.</p>
          </div>
          <a href="#plans" class="btn btn-primary btn-sm">Voir le plan de débit SVG ▶</a>
        </div>

        <div class="diag-alerts">
          <div class="diag ${p.geo.fitsSingleSheet ? "diag-ok" : "diag-err"}">
            ${p.geo.fitsSingleSheet
              ? `✓ Tient dans 1 seul panneau ${p.geo.panelL}×${p.geo.panelW} mm (réserve : ${p.geo.reserveLength} mm · utilisation ~${p.geo.utilizationPct} %).`
              : `⚠ Dépassement du panneau unique (${p.geo.usedLength} mm > ${p.geo.panelL} mm) : vérifiez P5/P6/P8 ou réduisez la hauteur P9.`}
          </div>
          <div class="diag ${p.geo.fitsBehindR3 ? "diag-ok" : "diag-warn"}">
            ${p.geo.fitsBehindR3
              ? `✓ Trappes jambes M2G/M2D (${p.geo.m2L} mm) rangeables dans le coffre résiduel de 419 mm derrière Rang 3.`
              : `⚠ M2G/M2D (${p.geo.m2L} mm) > 419 mm derrière R3 : stockage debout en biais ou au garage en mode 4 places.`}
          </div>
          <div class="diag ${p.geo.euroboxRec.compatible ? "diag-ok" : "diag-warn"}">
            ${p.geo.euroboxRec.compatible ? "✓" : "⚠"} Option B : ${p.geo.euroboxRec.label} (hauteur libre calculée : ${p.geo.usableBoxH} mm).
          </div>
        </div>

        <div class="cut-summary-grid">
          <div class="cs-box"><span>Longueur plancher conduite</span><strong>${p.geo.totalFloorL} mm</strong><small>Jusqu'à ~1 963 mm sièges AV avancés</small></div>
          <div class="cs-box"><span>M1 Cadre U (L × l)</span><strong>${p.geo.m1L} × ${p.geo.m1W} mm</strong><small>Bande AR ${p.geo.m1RearBand} · Joues ${p.geo.m1CheekW}</small></div>
          <div class="cs-box"><span>M1G &amp; M1D (×2)</span><strong>${p.geo.m1gL} × ${p.geo.m1gW} mm</strong><small>Récupérées dans l'évidement M1</small></div>
          <div class="cs-box"><span>M2G &amp; M2D Jambes (×2)</span><strong>${p.geo.m2SingleW} × ${p.geo.m2L} mm</strong><small>Pieds intégrés H = ${p.geo.m2FeetH} mm</small></div>
          <div class="cs-box"><span>M3G &amp; M3D Plateaux (×2)</span><strong>${p.geo.m3BoxW} × ${p.geo.m3TopDepth} mm</strong><small>Parois H = ${p.geo.m3WallH} mm · prof. ${p.geo.m3BodyDepth}</small></div>
          <div class="cs-box"><span>M3C Pont central</span><strong>${p.geo.m3CenterW > 0 ? `${p.geo.m3CenterW} × ${p.geo.m3TopDepth} mm` : "Aucun"}</strong><small>Adapté console coulissante</small></div>
        </div>
      </section>

      <!-- Reference Verified Dimensions Table + Cardboard Template Guide -->
      <section class="card">
        <details class="details-box" open>
          <summary>Tableau des cotes constructeur &amp; retours terrain (statuts de vérité)</summary>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Zone</th><th>Paramètre</th><th>Référence</th><th>Statut</th><th>Source / Rôle</th></tr>
              </thead>
              <tbody>
                ${REFERENCE_TABLE.map((r) => `
                  <tr>
                    <td><strong>${r.zone}</strong></td>
                    <td>${r.param}</td>
                    <td><strong>${r.val}</strong></td>
                    <td>${statusBadge(r.status)}</td>
                    <td>${r.note}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </details>

        <details class="details-box">
          <summary>Méthode du gabarit en carton (marges 3–5 mm &amp; 15–20 mm)</summary>
          <ol class="num-list spaced">
            <li>Assemblez 3 cartons double cannelure pour tracer séparément <code>M1</code>, <code>M2</code> et <code>M3</code>.</li>
            <li><strong>Cale de 50 mm (compas) :</strong> faites glisser une cale de 50 mm contre les passages de roues avec un marqueur en appui pour copier les courbes avec exactitude.</li>
            <li><strong>Test cinématique sur carton :</strong> ouvrez/fermez les 2 sièges Rang 3 avec le carton <code>M1</code> posé avant de toucher le bois.</li>
            <li><strong>Retraits avant traçage bois :</strong> <code>−4 à −5 mm</code> en pourtour extérieur (moquette 3 mm + dilatation), <code>−3 à −4 mm</code> entre panneaux adjacents, et <code>+15 à +20 mm</code> autour des armatures mobiles Rang 3.</li>
          </ol>
        </details>
      </section>
    </div>
  `;
}

// ============================================================================
// VUE 3 : PLANS DYNAMIQUES, COMPARATIF & GALERIE (#plans)
// ============================================================================
function renderPlansView(p) {
  const piecesMeta = getCutPiecesMeta(p.geo, state.config);
  const activePiece = piecesMeta[selectedCutPiece] || piecesMeta.M1;

  return `
    <div class="view-fade">
      <div class="page-head">
        <div>
          <h1>Plan de débit dynamique, Architecture &amp; Galerie 7 visuels</h1>
          <p class="muted">Le schéma ci-dessous se redessine en direct selon vos mesures (onglet Mesures) et votre format de panneau GSB.</p>
        </div>
        <div class="head-actions">
          <div class="seg-control">
            <button type="button" class="seg-btn ${state.config.panelSize === "2500" ? "active" : ""}" data-cfg-panel="2500">2 500 × 1 250 mm</button>
            <button type="button" class="seg-btn ${state.config.panelSize === "2440" ? "active" : ""}" data-cfg-panel="2440">2 440 × 1 220 mm</button>
          </div>
          <div class="seg-control">
            <button type="button" class="seg-btn ${state.config.storage === "A" ? "active" : ""}" data-cfg-storage="A">Option A · Portes</button>
            <button type="button" class="seg-btn ${state.config.storage === "B" ? "active" : ""}" data-cfg-storage="B">Option B · Eurobox</button>
          </div>
        </div>
      </div>

      <!-- DYNAMIC INTERACTIVE CUT PLAN -->
      <section class="card">
        <div class="card-head">
          <div>
            <h2>Plan de débit SVG recalculé sur vos cotes (ép. 15 mm · trait de scie 3 mm)</h2>
            <p class="muted">Taux d'utilisation : <strong>~${p.geo.utilizationPct} %</strong> · Chutes ≤ ${100 - p.geo.utilizationPct} % · ${p.geo.fitsSingleSheet ? "1 seul panneau suffit ✓" : "⚠ Dépasse 1 panneau !"}</p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-copy-gsb-2">Copier les 6 coupes GSB</button>
        </div>

        <div class="cut-interactive-grid">
          <div class="cut-svg-wrap">
            ${renderDynamicCutPlanSVG(p.geo, state.config, selectedCutPiece)}
          </div>
          <aside class="piece-inspector" aria-live="polite">
            <span class="chip chip-blue">Fiche pièce sélectionnée</span>
            <h3>${activePiece.title}</h3>
            <dl class="spec-dl">
              <div><dt>Dimensions</dt><dd>${activePiece.dims}</dd></div>
              <div><dt>Quantité</dt><dd>${activePiece.qty}</dd></div>
              <div><dt>Poids estimé</dt><dd>${activePiece.weight}</dd></div>
              <div><dt>Matériau</dt><dd>${activePiece.material}</dd></div>
            </dl>
            <p class="piece-notes">${activePiece.notes}</p>
            <div class="piece-quick-tabs">
              ${Object.values(piecesMeta).map((pm) => `
                <button type="button" class="pt-pill ${selectedCutPiece === pm.id ? "active" : ""}" data-piece="${pm.id}">${pm.id}</button>
              `).join("")}
            </div>
          </aside>
        </div>
      </section>

      <!-- Option A vs Option B Comparison -->
      <section class="card">
        <h2>Comparatif concret — Caissons creux des pieds (Rang 2)</h2>
        <div class="two-col">
          <article class="opt-card ${state.config.storage === "A" ? "selected" : ""}">
            <div class="opt-head">
              <h3>Option A — Portes latérales + trappes sup.</h3>
              <span class="badge badge-amber">Ultra-éco · ~152 €</span>
            </div>
            <ul class="bullet-list">
              <li><strong>Structure :</strong> caisson fermé sur 3 faces + porte battante <code>${p.geo.doorW}×${p.geo.doorH} mm</code> sur charnière piano + loquet anti-ouverture en virage + plinthe basse 20 mm.</li>
              <li><strong>Volume :</strong> ~32 L utiles/côté, compartimentable dans les chutes.</li>
              <li><strong>Trappes sol d'origine :</strong> déclipser la sangle du caisson et le soulever (10 s).</li>
              <li><strong>Vigilance :</strong> vérifier le débattement de la porte bois face au vide-poche de portière AR.</li>
            </ul>
            <button type="button" class="btn ${state.config.storage === "A" ? "btn-primary" : "btn-secondary"} btn-sm" data-cfg-storage="A">
              ${state.config.storage === "A" ? "Option A active ✓" : "Choisir l'Option A"}
            </button>
          </article>

          <article class="opt-card ${state.config.storage === "B" ? "selected" : ""}">
            <div class="opt-head">
              <h3>Option B — Portique ouvert + Eurobox + trappes sup.</h3>
              <span class="badge badge-green">Recommandée · ~170 €</span>
            </div>
            <ul class="bullet-list">
              <li><strong>Structure :</strong> portique ouvert côté portière + guides bas + sangle rapide anti-sortie en virage (zéro porte qui coince).</li>
              <li><strong>Rangement :</strong> 2 bacs norme Europe <code>40 × 30 × H ${p.geo.euroboxRec.size === "H12" ? "12" : "17"} cm</code> emportables à la maison.</li>
              <li><strong>Trappes sol d'origine :</strong> <strong>accès en 3 secondes sans démonter le caisson</strong> en retirant simplement l'Eurobox !</li>
              <li><strong>Compatibilité vos mesures :</strong> ${p.geo.euroboxRec.label}.</li>
            </ul>
            <button type="button" class="btn ${state.config.storage === "B" ? "btn-primary" : "btn-secondary"} btn-sm" data-cfg-storage="B">
              ${state.config.storage === "B" ? "Option B active ✓" : "Choisir l'Option B"}
            </button>
          </article>
        </div>
      </section>

      <!-- VISUAL GALLERY (6 Generated Assets + 4 Locked Prompts) -->
      <section class="card">
        <h2>Galerie des visuels &amp; schémas CAD haute définition</h2>
        <p class="muted">Cliquez sur n'importe quel visuel pour ouvrir la visionneuse plein écran (navigation clavier ← / → et téléchargement direct).</p>
        <div class="gallery-grid">
          ${GALLERY_ITEMS.map((g) => `
            <figure class="gal-card">
              <button type="button" class="img-trigger" data-lightbox="${g.id}" aria-label="Agrandir ${g.title}">
                <img src="${g.src}" alt="${g.title}" loading="lazy">
                <span class="zoom-pill">Plein écran</span>
              </button>
              <figcaption>
                <span class="badge ${g.kind === "done" ? "badge-green" : "badge-blue"}">${g.tag}</span>
                <h4>${g.title}</h4>
                <p>${g.desc}</p>
              </figcaption>
            </figure>
          `).join("")}
        </div>

        <details class="details-box">
          <summary>Prompts photoréalistes verrouillés sur le Visuel 1 (Vues complémentaires 2, 4, 5 &amp; 6)</summary>
          <p class="muted" style="margin-top:8px">Joignez <a href="assets/img1_vue_hayon_plancher_plat.jpg" download>Visuel 1 (télécharger)</a> comme image de référence dans Imagen / Nano Banana / Flux / Midjourney pour générer ces 4 vues avec la même continuité photo :</p>
          <div class="prompt-grid">
            ${VISUAL_PROMPTS.map((pr) => `
              <article class="prompt-box">
                <div class="prompt-top">
                  <div>
                    <span class="badge badge-amber">${pr.tag}</span>
                    <h4>${pr.title}</h4>
                  </div>
                  <button type="button" class="btn btn-secondary btn-sm" data-copy-prompt="${pr.id}">Copier</button>
                </div>
                <pre id="pr-${pr.id}">${pr.prompt}</pre>
              </article>
            `).join("")}
          </div>
        </details>
      </section>
    </div>
  `;
}

// ============================================================================
// VUE 4 : TUTORIEL INTERACTIF PAS-À-PAS (#atelier)
// ============================================================================
function renderTutorialView(p) {
  const steps = p.tutSteps;
  const idx = Math.max(0, Math.min(steps.length - 1, state.tutorialActiveStep));
  const step = steps[idx];
  const isDone = Boolean(state.tutorialDone[step.id]);

  // Group steps by phase for the phase navigator
  const phases = [1, 2, 3, 4, 5, 6].map((num) => {
    const pSteps = steps.filter((s) => s.phase === num);
    const pDone = pSteps.filter((s) => state.tutorialDone[s.id]).length;
    return { num, title: pSteps[0].phaseTitle, steps: pSteps, done: pDone, total: pSteps.length };
  });

  const minStr = String(Math.floor(glueTimerSec / 60)).padStart(2, "0");
  const secStr = String(glueTimerSec % 60).padStart(2, "0");

  return `
    <div class="view-fade">
      <div class="page-head">
        <div>
          <h1>Tutoriel interactif d'atelier (6 phases · 18 étapes)</h1>
          <p class="muted">Les cotes et instructions ci-dessous sont automatiquement adaptées à <strong>vos mesures</strong> et à votre choix (<strong>Option ${state.config.storage} · ${state.config.wood === "osb" ? "OSB3" : "Contreplaqué"}</strong>).</p>
        </div>
        <div class="progress-badge">
          <span>${p.tutDoneCount} / ${steps.length} étapes terminées</span>
          <div class="mini-bar wide"><span style="width:${Math.round((p.tutDoneCount / steps.length) * 100)}%"></span></div>
        </div>
      </div>

      <!-- Phase Stepper Pills -->
      <div class="phase-strip" role="navigation" aria-label="Phases du tutoriel">
        ${phases.map((ph) => {
          const firstIdx = steps.findIndex((s) => s.phase === ph.num);
          const isCurrentPhase = step.phase === ph.num;
          const allDone = ph.done === ph.total;
          return `
            <button type="button" class="phase-pill ${isCurrentPhase ? "active" : ""} ${allDone ? "completed" : ""}" data-tut-goto="${firstIdx}">
              <span class="ph-num">Phase ${ph.num}</span>
              <strong>${ph.title}</strong>
              <small>${ph.done}/${ph.total} ${allDone ? "✓" : ""}</small>
            </button>
          `;
        }).join("")}
      </div>

      <div class="tut-layout">
        <!-- Left step list (desktop + collapsible on mobile) -->
        <aside class="card tut-sidebar">
          <h3>Phase ${step.phase} — ${step.phaseTitle}</h3>
          <ol class="tut-step-list">
            ${steps.map((s, i) => `
              <li class="${i === idx ? "active" : ""} ${state.tutorialDone[s.id] ? "done" : ""}">
                <button type="button" data-tut-goto="${i}">
                  <span class="tut-dot">${state.tutorialDone[s.id] ? "✓" : i + 1}</span>
                  <span>
                    <small>Phase ${s.phase} · ${s.duration}</small>
                    <strong>${s.title}</strong>
                  </span>
                </button>
              </li>
            `).join("")}
          </ol>
        </aside>

        <!-- Active Step Workbench Card -->
        <article class="card tut-main">
          <div class="tut-header">
            <div class="chip-row">
              <span class="chip chip-blue">Étape ${idx + 1} / ${steps.length}</span>
              <span class="chip chip-neutral">⏱ ${step.duration}</span>
              <span class="chip ${step.difficulty === "Facile" ? "chip-green" : "chip-amber"}">${step.difficulty}</span>
              ${isDone ? `<span class="chip chip-green">Terminée ✓</span>` : ""}
            </div>
            <h2>${step.title}</h2>
          </div>

          <div class="tools-bar">
            <strong>Outils &amp; matériel requis :</strong>
            <div class="tools-tags">
              ${step.tools.map((t) => `<span class="tool-tag">${t}</span>`).join("")}
            </div>
          </div>

          <ol class="tut-instructions">
            ${step.steps.map((line) => `<li>${line}</li>`).join("")}
          </ol>

          ${step.hasGlueTimer ? `
            <div class="glue-timer-box">
              <div>
                <h4>Minuteur de gommage colle néoprène (4 min)</h4>
                <p class="muted">Lancez le compte à rebours juste après le double encollage avant de plaquer la moquette.</p>
              </div>
              <div class="timer-controls">
                <strong class="timer-display" id="glue-timer-display">${minStr}:${secStr}</strong>
                <button type="button" class="btn btn-primary btn-sm" id="btn-timer-toggle">${glueTimerId ? "Pause" : "Démarrer 4:00"}</button>
                <button type="button" class="btn btn-ghost btn-sm" id="btn-timer-reset">Reset</button>
              </div>
            </div>
          ` : ""}

          <div class="tut-callouts">
            <div class="tut-box tut-err">
              <strong>Erreur fréquente à éviter</strong>
              <p>${step.mistake}</p>
            </div>
            <div class="tut-box tut-tip">
              <strong>Astuce pro atelier</strong>
              <p>${step.tip}</p>
            </div>
          </div>

          <div class="tut-footer">
            <button type="button" class="btn btn-ghost" id="btn-tut-prev" ${idx === 0 ? "disabled" : ""}>◀ Étape précédente</button>
            <div class="tut-footer-right">
              <button type="button" class="btn ${isDone ? "btn-secondary" : "btn-success"}" id="btn-tut-toggle-done" data-step-id="${step.id}">
                ${isDone ? "Marquée terminée ✓ (annuler)" : "Marquer comme terminée ✓"}
              </button>
              ${idx < steps.length - 1
                ? `<button type="button" class="btn btn-primary" id="btn-tut-next">Étape suivante ▶</button>`
                : `<a href="#validation" class="btn btn-primary">Passer au contrôle sécurité ▶</a>`}
            </div>
          </div>
        </article>
      </div>
    </div>
  `;
}

// ============================================================================
// VUE 5 : LISTE DE COURSES INTELLIGENTE (BOM) & BUDGET (#achats)
// ============================================================================
function renderShoppingView(p) {
  const filtered = p.bomItems.filter((item) => {
    const okStore = state.bomStoreFilter === "all" || item.storeGroup === state.bomStoreFilter;
    const isBought = Boolean(state.bomBought[item.id]);
    const okStatus = state.bomStatusFilter === "all" ||
      (state.bomStatusFilter === "todo" && !isBought) ||
      (state.bomStatusFilter === "done" && isBought);
    return okStore && okStatus;
  });

  const remainingBudget = p.bomItems.reduce((s, i) => s + (state.bomBought[i.id] ? 0 : i.price), 0);

  return `
    <div class="view-fade">
      <div class="page-head">
        <div>
          <h1>Liste de courses GSB &amp; Suivi Budget / Poids</h1>
          <p class="muted">Configurez votre projet, filtrez par enseigne directement dans les rayons, cochez vos achats et notez vos prix réels.</p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="btn-copy-bom">Copier la liste à acheter</button>
      </div>

      <!-- Budget & Weight Dashboard -->
      <section class="kpi-strip">
        <article class="kpi-box"><span>Budget estimé total</span><strong>${p.estBudget} €</strong><small>Reste à acheter : ~${remainingBudget} €</small></article>
        <article class="kpi-box"><span>Déjà dépensé (coché)</span><strong>${p.spentBudget} €</strong><small>${p.bomBoughtCount} / ${p.bomItems.length} postes achetés</small></article>
        <article class="kpi-box"><span>Poids aménagement</span><strong>~${p.geo.totalWeight} kg</strong><small>${state.config.wood === "osb" ? "OSB3 15 mm" : "CP 15 mm"} · Option ${state.config.storage}</small></article>
        <article class="kpi-box"><span>Bilan masse vs origine</span><strong class="text-green">${p.geo.weightDeltaVsOEM} kg</strong><small>Après dépose des 3 sièges R2 (−46,5 kg)</small></article>
      </section>

      <!-- Config Controls -->
      <section class="card">
        <div class="bom-controls">
          <div class="ctrl-item">
            <span class="ctrl-lbl">Caissons Rang 2</span>
            <div class="seg-control">
              <button type="button" class="seg-btn ${state.config.storage === "A" ? "active" : ""}" data-cfg-storage="A">Option A · Portes</button>
              <button type="button" class="seg-btn ${state.config.storage === "B" ? "active" : ""}" data-cfg-storage="B">Option B · Eurobox</button>
            </div>
          </div>
          <div class="ctrl-item">
            <span class="ctrl-lbl">Bois (ép. 15 mm)</span>
            <div class="seg-control">
              <button type="button" class="seg-btn ${state.config.wood === "osb" ? "active" : ""}" data-cfg-wood="osb">OSB3 (~22 €)</button>
              <button type="button" class="seg-btn ${state.config.wood === "cp" ? "active" : ""}" data-cfg-wood="cp">Contreplaqué (~47 €)</button>
            </div>
          </div>
          <label class="confirm-measure compact">
            <input type="checkbox" id="chk-include-tools" ${state.config.includeTools ? "checked" : ""}>
            <span>Inclure outillage neuf premier prix (+72 €)</span>
          </label>
        </div>

        <!-- Store & Status Filters -->
        <div class="filter-bar">
          <div class="filter-pills" role="group" aria-label="Filtrer par enseigne">
            ${[
              ["all", "Toutes enseignes"],
              ["bricodepot", "Brico Dépôt"],
              ["leroy", "Leroy Merlin / Casto"],
              ["action", "Action"],
              ["norauto", "Norauto / Web"],
            ].map(([val, lbl]) => `
              <button type="button" class="pt-pill ${state.bomStoreFilter === val ? "active" : ""}" data-store-filter="${val}">${lbl}</button>
            `).join("")}
          </div>
          <div class="seg-control">
            <button type="button" class="seg-btn ${state.bomStatusFilter === "all" ? "active" : ""}" data-status-filter="all">Tout</button>
            <button type="button" class="seg-btn ${state.bomStatusFilter === "todo" ? "active" : ""}" data-status-filter="todo">À acheter</button>
            <button type="button" class="seg-btn ${state.bomStatusFilter === "done" ? "active" : ""}" data-status-filter="done">Achetés</button>
          </div>
        </div>

        <!-- Responsive Shopping Cards / Table -->
        <div class="bom-list">
          ${filtered.length === 0 ? `<p class="empty-msg">Aucun article ne correspond à ce filtre.</p>` : filtered.map((it) => {
            const bought = Boolean(state.bomBought[it.id]);
            const realVal = state.bomRealPrices[it.id] ?? "";
            return `
              <div class="bom-row ${bought ? "bought" : ""}">
                <label class="bom-check-wrap">
                  <input type="checkbox" data-bom-buy="${it.id}" ${bought ? "checked" : ""}>
                  <span class="bom-info">
                    <span class="bom-meta-top">
                      <span class="badge badge-neutral">${it.cat}</span>
                      <span class="bom-store">${it.storeLabel}</span>
                    </span>
                    <strong class="bom-name">${it.name}</strong>
                    <small class="bom-spec">${it.spec}</small>
                  </span>
                </label>
                <div class="bom-pricing">
                  <span class="bom-est">${it.price} €</span>
                  <label class="real-price-inp" title="Saisir le prix réel payé en caisse">
                    <span>Réel</span>
                    <input type="number" min="0" step="0.5" placeholder="${it.price}" value="${realVal}" data-bom-real="${it.id}">
                    <span>€</span>
                  </label>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </section>
    </div>
  `;
}

// ============================================================================
// VUE 6 : ARRIMAGE 6 POINTS & CHECKLIST VALIDATION (#validation)
// ============================================================================
function renderValidationView(p) {
  const allCritDone = p.criticalDone === p.criticalChecks.length;
  const anchorInfo = ANCHOR_POINTS[activeAnchor] || ANCHOR_POINTS.A1;

  return `
    <div class="view-fade">
      <div class="page-head">
        <div>
          <h1>Arrimage 6 points, Validation sécurité &amp; Mémo quotidien</h1>
          <p class="muted">Inspectez chaque point de sanglage sur le schéma et validez les 12 contrôles avant votre première route.</p>
        </div>
        <div class="ready-pill ${allCritDone ? "ready-ok" : "ready-wait"}">
          ${allCritDone ? "✓ Sécurité critique validée — Prêt pour la route !" : `⚠ ${p.criticalDone}/${p.criticalChecks.length} points critiques sécurité validés`}
        </div>
      </div>

      <!-- Interactive 6-point Tie-Down Map -->
      <section class="card">
        <h2>Schéma interactif d'arrimage obligatoire (6 points — zéro perçage)</h2>
        <div class="anchor-layout">
          <div>${renderAnchorMapSVG(activeAnchor)}</div>
          <aside class="anchor-detail" aria-live="polite">
            <span class="chip chip-red">Point d'arrimage ${anchorInfo.id}</span>
            <h3>${anchorInfo.name}</h3>
            <p>${anchorInfo.desc}</p>
            <div class="point-pills">
              ${Object.keys(ANCHOR_POINTS).map((k) => `
                <button type="button" class="pt-pill ${activeAnchor === k ? "active" : ""}" data-anchor-pick="${k}">${k}</button>
              `).join("")}
            </div>
          </aside>
        </div>
      </section>

      <!-- Categorized Validation Checklist -->
      <section class="card">
        <div class="card-head">
          <div>
            <h2>Checklist de contrôle avant première route</h2>
            <p class="muted">Progression : <strong>${p.checkDoneCount} / ${p.allChecks.length}</strong> contrôles cochés.</p>
          </div>
          <div class="mini-bar wide"><span style="width:${Math.round((p.checkDoneCount / p.allChecks.length) * 100)}%"></span></div>
        </div>

        <div class="chk-groups">
          ${CHECKLIST_GROUPS.map((grp) => `
            <div class="chk-group">
              <h3>${grp.title}</h3>
              <ul class="chk-list">
                ${grp.items.map((item) => {
                  const checked = Boolean(state.checklistDone[item.id]);
                  return `
                    <li class="${checked ? "checked" : ""}">
                      <label>
                        <input type="checkbox" data-val-chk="${item.id}" ${checked ? "checked" : ""}>
                        <span>${item.critical ? `<span class="badge badge-red">Critique</span> ` : ""}${item.label}</span>
                      </label>
                    </li>
                  `;
                }).join("")}
              </ul>
            </div>
          `).join("")}
        </div>
      </section>

      <!-- Daily Quick Memo -->
      <section class="card">
        <h2>Mémo d'utilisation au quotidien</h2>
        <div class="three-col">
          <article class="memo-card">
            <span class="chip chip-amber">15 secondes</span>
            <h3>Déployer 1 ou 2 sièges Rang 3</h3>
            <ol>
              <li>Lever <code>M1G</code> (boucle textile).</li>
              <li>Déverrouiller et retirer <code>M2G</code> (les pieds partent avec).</li>
              <li>Dérouler le tapis souple sur les rails R2.</li>
              <li>Tirer la sangle Renault → clic de verrouillage → sangler <code>M1G/M2G</code> derrière le dossier.</li>
            </ol>
          </article>
          <article class="memo-card">
            <span class="chip chip-green">${state.config.storage === "B" ? "3 secondes" : "10 secondes"}</span>
            <h3>Ouvrir les trappes sol d'origine</h3>
            <p>${state.config.storage === "B"
              ? "Ouvrez la portière arrière, déclipsez la sangle devant l'Eurobox, tirez le bac : le fond ouvert du portique donne un accès direct à la trappe Renault."
              : "Ouvrez la portière arrière, déclipsez la sangle du caisson M3G ou M3D (~5,8 kg) et soulevez-le pour ouvrir la trappe d'origine dessous."}</p>
          </article>
          <article class="memo-card">
            <span class="chip chip-blue">5–8 minutes</span>
            <h3>Dépose totale (retour 7 places)</h3>
            <ol>
              <li>Retirer <code>M1G</code>, <code>M1D</code>, <code>M2G</code>, <code>M2D</code>.</li>
              <li>Déclipser les sangles de <code>M1</code> et sortir le cadre par le hayon.</li>
              <li>Déclipser <code>M3G/M3D</code> et les sortir par les portes arrière.</li>
              <li>Reclipser les 3 sièges de 2ᵉ rangée sans outil.</li>
            </ol>
          </article>
        </div>
      </section>
    </div>
  `;
}

// ============================================================================
// MAIN RENDER & EVENT DELEGATION
// ============================================================================
function render() {
  applyTheme();
  const p = computeProgress();
  updateChrome();
  if (!viewRoot) return;

  if (currentRoute === "accueil") viewRoot.innerHTML = renderHomeView(p);
  else if (currentRoute === "mesures") viewRoot.innerHTML = renderMeasuresView(p);
  else if (currentRoute === "plans") viewRoot.innerHTML = renderPlansView(p);
  else if (currentRoute === "atelier") viewRoot.innerHTML = renderTutorialView(p);
  else if (currentRoute === "achats") viewRoot.innerHTML = renderShoppingView(p);
  else if (currentRoute === "validation") viewRoot.innerHTML = renderValidationView(p);
}

// --- Copy GSB Cuts Helper ---
async function copyGsbCuts() {
  const g = computeGeometry();
  const txt = [
    `FICHE DE DÉCOUPE GSB — RENAULT GRAND SCÉNIC 3 (7 PLACES)`,
    `Panneau unique ${state.config.wood === "osb" ? "OSB3" : "Contreplaqué"} 15 mm (${g.panelL} × ${g.panelW} mm)`,
    ``,
    `6 COUPES DROITES TRANSVERSALES EN MAGASIN :`,
    `1. Bande 1 (M1 + M1G/M1D) : ${g.m1L} × ${g.panelW} mm`,
    `2. Bande 2 (M2G + M2D)    : ${g.m2L} × ${g.panelW} mm`,
    `3. Bande 3 (Plateaux M3)  : ${g.m3TopDepth} × ${g.panelW} mm`,
    `4. Bande 4 (Parois M3G)   : ${g.m3WallH} × ${g.panelW} mm`,
    `5. Bande 5 (Parois M3D)   : ${g.m3WallH} × ${g.panelW} mm`,
    `6. Bande 6 (Parois int.)  : ${g.m3WallH} × ${g.panelW} mm`,
    `→ Chute de réserve        : ${g.reserveLength} × ${g.panelW} mm`,
    ``,
    `DÉCOUPES FINES ATELIER :`,
    `- M1 Cadre U : ${g.m1L} × ${g.m1W} mm (évidement ${g.m1CutL} × ${g.m1CutW} mm)`,
    `- M1G / M1D (×2) : ${g.m1gL} × ${g.m1gW} mm`,
    `- M2G / M2D (×2) : ${g.m2SingleW} × ${g.m2L} mm (pieds H=${g.m2FeetH} mm)`,
    `- M3G / M3D plateaux (×2) : ${g.m3BoxW} × ${g.m3TopDepth} mm`,
    `- M3C Pont central : ${g.m3CenterW} × ${g.m3TopDepth} mm`,
    `- Parois AV/AR (×4) : ${g.m3WallW} × ${g.m3WallH} mm | Tunnel (×2) : ${g.m3InnerDepth} × ${g.m3WallH} mm`,
  ].join("\n");
  try {
    await navigator.clipboard.writeText(txt);
    showToast("Fiche de découpe GSB copiée !");
  } catch {
    showToast("Copie impossible sur ce navigateur.");
  }
}

// --- Lightbox ---
function openLightbox(idx) {
  lbIdx = (idx + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
  const item = GALLERY_ITEMS[lbIdx];
  if (!lightbox || !lbImg || !lbCaption) return;
  lbImg.src = item.src;
  lbImg.alt = item.title;
  lbCaption.textContent = `${lbIdx + 1}/${GALLERY_ITEMS.length} — ${item.title}`;
  if (lbDownload) lbDownload.href = item.src;
  if (!lightbox.open) lightbox.showModal();
}

// --- Global Event Delegation on viewRoot ---
viewRoot?.addEventListener("click", async (e) => {
  const t = e.target;

  // Lightbox trigger
  const lbBtn = t.closest("[data-lightbox]");
  if (lbBtn) { openLightbox(Number(lbBtn.dataset.lightbox)); return; }

  // Simulator mode
  const simBtn = t.closest("[data-sim-mode]");
  if (simBtn) { updateState((s) => { s.activeSimMode = simBtn.dataset.simMode; }); return; }

  // Measure view mode (guided / table)
  const mViewBtn = t.closest("[data-mview]");
  if (mViewBtn) { updateState((s) => { s.measureViewMode = mViewBtn.dataset.mview; }); return; }

  // Select measure point by pill or SVG click
  const mIdxBtn = t.closest("[data-measure-idx]");
  if (mIdxBtn) { updateState((s) => { s.activeMeasureIdx = Number(mIdxBtn.dataset.measureIdx); }); return; }
  const mSvgPick = t.closest("[data-measure-pick]");
  if (mSvgPick) {
    const idx = MEASURE_POINTS.findIndex((m) => m.id === mSvgPick.dataset.measurePick);
    if (idx >= 0) updateState((s) => { s.activeMeasureIdx = idx; });
    return;
  }

  // Stepper nudge buttons in guided measure
  const nudgeBtn = t.closest("[data-nudge]");
  if (nudgeBtn) {
    const pt = MEASURE_POINTS[state.activeMeasureIdx];
    const delta = Number(nudgeBtn.dataset.nudge);
    updateState((s) => {
      s.dims[pt.id] = Math.max(pt.min, Math.min(pt.max, (Number(s.dims[pt.id]) || 0) + delta));
    });
    return;
  }

  if (t.closest("#btn-prev-pt")) {
    updateState((s) => { s.activeMeasureIdx = Math.max(0, s.activeMeasureIdx - 1); });
    return;
  }
  if (t.closest("#btn-next-pt")) {
    const pt = MEASURE_POINTS[state.activeMeasureIdx];
    if (state.activeMeasureIdx < MEASURE_POINTS.length - 1) {
      updateState((s) => {
        s.measuredFlags[pt.id] = true;
        s.activeMeasureIdx += 1;
      });
    } else {
      updateState((s) => { s.measuredFlags[pt.id] = true; });
      window.location.hash = "#plans";
    }
    return;
  }

  if (t.closest("#btn-reset-dims")) {
    resetDims();
    showToast("Cotes réinitialisées aux estimations.");
    return;
  }
  if (t.closest("#btn-copy-gsb") || t.closest("#btn-copy-gsb-2")) {
    await copyGsbCuts();
    return;
  }

  // Config toggles (panel size, storage A/B, wood OSB/CP)
  const panelBtn = t.closest("[data-cfg-panel]");
  if (panelBtn) { updateState((s) => { s.config.panelSize = panelBtn.dataset.cfgPanel; }); return; }
  const storBtn = t.closest("[data-cfg-storage]");
  if (storBtn) { updateState((s) => { s.config.storage = storBtn.dataset.cfgStorage; }); return; }
  const woodBtn = t.closest("[data-cfg-wood]");
  if (woodBtn) { updateState((s) => { s.config.wood = woodBtn.dataset.cfgWood; }); return; }

  // Cut plan piece selection (SVG or pills)
  const piecePick = t.closest("[data-piece]");
  if (piecePick) {
    selectedCutPiece = piecePick.dataset.piece;
    render();
    return;
  }

  // Copy prompt
  const prBtn = t.closest("[data-copy-prompt]");
  if (prBtn) {
    const pre = document.getElementById(`pr-${prBtn.dataset.copyPrompt}`);
    if (pre) {
      try {
        await navigator.clipboard.writeText(pre.textContent.trim());
        showToast("Prompt copié dans le presse-papiers !");
      } catch {
        showToast("Copie impossible sur ce navigateur.");
      }
    }
    return;
  }

  // Tutorial navigation & done toggle
  const tutGoto = t.closest("[data-tut-goto]");
  if (tutGoto) {
    updateState((s) => { s.tutorialActiveStep = Number(tutGoto.dataset.tutGoto); });
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  if (t.closest("#btn-tut-prev")) {
    updateState((s) => { s.tutorialActiveStep = Math.max(0, s.tutorialActiveStep - 1); });
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  if (t.closest("#btn-tut-next")) {
    updateState((s) => { s.tutorialActiveStep = Math.min(17, s.tutorialActiveStep + 1); });
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const doneBtn = t.closest("#btn-tut-toggle-done");
  if (doneBtn) {
    const sid = doneBtn.dataset.stepId;
    const willBeDone = !state.tutorialDone[sid];
    updateState((s) => { s.tutorialDone[sid] = willBeDone; });
    showToast(willBeDone ? "Étape marquée comme terminée ✓" : "Étape remise en cours.");
    return;
  }

  // Glue 4-minute timer
  if (t.closest("#btn-timer-toggle")) {
    if (glueTimerId) {
      clearInterval(glueTimerId);
      glueTimerId = null;
      render();
    } else {
      if (glueTimerSec <= 0) glueTimerSec = 240;
      glueTimerId = setInterval(() => {
        glueTimerSec -= 1;
        const disp = document.getElementById("glue-timer-display");
        if (disp) {
          const m = String(Math.floor(Math.max(0, glueTimerSec) / 60)).padStart(2, "0");
          const s = String(Math.max(0, glueTimerSec) % 60).padStart(2, "0");
          disp.textContent = `${m}:${s}`;
        }
        if (glueTimerSec <= 0) {
          clearInterval(glueTimerId);
          glueTimerId = null;
          showToast("⏱ 4 minutes écoulées — la colle néoprène est prête à maroufler !");
          render();
        }
      }, 1000);
      render();
    }
    return;
  }
  if (t.closest("#btn-timer-reset")) {
    clearInterval(glueTimerId);
    glueTimerId = null;
    glueTimerSec = 240;
    render();
    return;
  }

  // BOM filters & copy
  const stFilt = t.closest("[data-store-filter]");
  if (stFilt) { updateState((s) => { s.bomStoreFilter = stFilt.dataset.storeFilter; }); return; }
  const statusFilt = t.closest("[data-status-filter]");
  if (statusFilt) { updateState((s) => { s.bomStatusFilter = statusFilt.dataset.statusFilter; }); return; }
  if (t.closest("#btn-copy-bom")) {
    const p = computeProgress();
    const todo = p.bomItems.filter((i) => !state.bomBought[i.id]);
    const txt = [
      `LISTE DE COURSES — GRAND SCÉNIC 3 (Option ${state.config.storage} · ${state.config.wood.toUpperCase()})`,
      ...todo.map((i) => `[ ] ${i.name} — ~${i.price} € (${i.storeLabel})`),
      `Total restant estimé : ~${todo.reduce((s, i) => s + i.price, 0)} €`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(txt);
      showToast("Liste de courses copiée !");
    } catch { showToast("Copie impossible."); }
    return;
  }

  // Anchor map click
  const ancPick = t.closest("[data-anchor-pick]");
  if (ancPick) {
    activeAnchor = ancPick.dataset.anchorPick;
    render();
    return;
  }
});

// Input & Checkbox Delegation on viewRoot
viewRoot?.addEventListener("change", (e) => {
  const t = e.target;
  if (t.dataset.flagId) {
    updateState((s) => { s.measuredFlags[t.dataset.flagId] = t.checked; });
    return;
  }
  if (t.id === "chk-include-tools") {
    updateState((s) => { s.config.includeTools = t.checked; });
    return;
  }
  if (t.dataset.bomBuy) {
    updateState((s) => { s.bomBought[t.dataset.bomBuy] = t.checked; });
    return;
  }
  if (t.dataset.bomReal) {
    const val = t.value === "" ? undefined : Number(t.value);
    updateState((s) => {
      if (val === undefined || !Number.isFinite(val)) delete s.bomRealPrices[t.dataset.bomReal];
      else s.bomRealPrices[t.dataset.bomReal] = val;
    });
    return;
  }
  if (t.dataset.valChk) {
    updateState((s) => { s.checklistDone[t.dataset.valChk] = t.checked; });
    return;
  }
});

viewRoot?.addEventListener("input", (e) => {
  const t = e.target;
  if (t.dataset.dimId) {
    const n = Number(t.value);
    if (Number.isFinite(n) && n >= 0) {
      state.dims[t.dataset.dimId] = n;
      localStorage.setItem("gs3_atelier_app_v2", JSON.stringify(state));
      // Update summary & alerts cleanly without losing input focus
      const p = computeProgress();
      updateChrome();
      const summary = viewRoot.querySelector(".cut-summary-grid");
      if (summary && currentRoute === "mesures") {
        // Re-render only when blurring or clicking next, or soft-update KPIs
        const boxes = summary.querySelectorAll(".cs-box strong");
        if (boxes.length >= 6) {
          boxes[0].textContent = `${p.geo.totalFloorL} mm`;
          boxes[1].textContent = `${p.geo.m1L} × ${p.geo.m1W} mm`;
          boxes[2].textContent = `${p.geo.m1gL} × ${p.geo.m1gW} mm`;
          boxes[3].textContent = `${p.geo.m2SingleW} × ${p.geo.m2L} mm`;
          boxes[4].textContent = `${p.geo.m3BoxW} × ${p.geo.m3TopDepth} mm`;
          boxes[5].textContent = p.geo.m3CenterW > 0 ? `${p.geo.m3CenterW} × ${p.geo.m3TopDepth} mm` : "Aucun";
        }
      }
    }
  }
});

// Focus highlight in table mode
viewRoot?.addEventListener("focusin", (e) => {
  const f = e.target.closest("[data-focus-idx]");
  if (f && Number(f.dataset.focusIdx) !== state.activeMeasureIdx) {
    state.activeMeasureIdx = Number(f.dataset.focusIdx);
    const activePt = MEASURE_POINTS[state.activeMeasureIdx];
    const svgBox = viewRoot.querySelector(".measure-top-grid .card:first-child");
    if (svgBox && activePt) {
      const h3 = svgBox.querySelector("h3 .text-accent");
      if (h3) h3.textContent = `${activePt.code} — ${activePt.title}`;
      const oldSvg = svgBox.querySelector("svg");
      if (oldSvg) oldSvg.outerHTML = renderMeasureGuideSVG(activePt.id);
    }
  }
});

// --- Chrome Controls (Theme, Print, Sync Export/Import Modal, Lightbox) ---
document.getElementById("btn-theme")?.addEventListener("click", () => {
  const isDarkNow = state.theme === "dark" || (state.theme === "auto" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  updateState((s) => { s.theme = isDarkNow ? "light" : "dark"; });
});

document.getElementById("btn-print")?.addEventListener("click", () => window.print());

// Backup / Sync Dialog (PC <-> Smartphone JSON)
const syncDialog = document.getElementById("sync-dialog");
document.getElementById("btn-sync")?.addEventListener("click", () => {
  const ta = document.getElementById("sync-json-area");
  if (ta) ta.value = exportProjectJson();
  syncDialog?.showModal();
});
document.getElementById("btn-sync-close")?.addEventListener("click", () => syncDialog?.close());
syncDialog?.addEventListener("click", (e) => { if (e.target === syncDialog) syncDialog.close(); });

document.getElementById("btn-sync-download")?.addEventListener("click", () => {
  const blob = new Blob([exportProjectJson()], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "grand-scenic-3-mon-projet.json";
  a.click();
  URL.revokeObjectURL(url);
  showToast("Sauvegarde JSON téléchargée !");
});

document.getElementById("btn-sync-copy")?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(exportProjectJson());
    showToast("Sauvegarde copiée !");
  } catch { showToast("Copie impossible."); }
});

document.getElementById("btn-sync-import")?.addEventListener("click", () => {
  const ta = document.getElementById("sync-json-area");
  if (!ta) return;
  try {
    importProjectJson(ta.value);
    syncDialog?.close();
    showToast("Projet importé avec succès !");
  } catch (err) {
    showToast(`Erreur d'import : ${err.message}`);
  }
});

// Lightbox controls
document.getElementById("lb-prev")?.addEventListener("click", () => openLightbox(lbIdx - 1));
document.getElementById("lb-next")?.addEventListener("click", () => openLightbox(lbIdx + 1));
document.getElementById("lb-close")?.addEventListener("click", () => lightbox?.close());
lightbox?.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.close(); });
document.addEventListener("keydown", (e) => {
  if (!lightbox?.open) return;
  if (e.key === "ArrowLeft") openLightbox(lbIdx - 1);
  if (e.key === "ArrowRight") openLightbox(lbIdx + 1);
});

// --- Router ---
function handleHash() {
  const raw = (window.location.hash || "#accueil").replace("#", "").trim().toLowerCase();
  currentRoute = ROUTES.includes(raw) ? raw : "accueil";
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
}

subscribe(() => render());
window.addEventListener("hashchange", handleHash);
handleHash();
