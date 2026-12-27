// ============================================================================
// svg-views.js — 4 schémas SVG dynamiques & interactifs (recalculés au mm)
// ============================================================================

/**
 * 1. SIMULATEUR INTERACTIF DE L'HABITACLE (4 modes)
 */
export function renderSimulatorSVG(mode, geo, cfg) {
  const showM1G = mode === "flat" || mode === "traps";
  const showM1D = mode === "flat" || mode === "oneR3" || mode === "traps";
  const showM2G = mode === "flat" || mode === "traps";
  const showM2D = mode === "flat" || mode === "oneR3" || mode === "traps";
  const r3LeftUp = mode === "oneR3" || mode === "twoR3";
  const r3RightUp = mode === "twoR3";
  const trapsOpen = mode === "traps";
  const isOptB = cfg.storage === "B";

  return `
  <svg viewBox="0 0 920 420" class="dyn-svg" role="img" aria-label="Simulateur interactif de l'aménagement du Grand Scénic 3">
    <defs>
      <pattern id="hatch-wheel" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" stroke-opacity="0.22" stroke-width="2" />
      </pattern>
      <pattern id="carpet-tex" width="6" height="6" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="0.7" fill="#ffffff" fill-opacity="0.09" />
        <circle cx="5" cy="5" r="0.7" fill="#000000" fill-opacity="0.14" />
      </pattern>
    </defs>

    <!-- Orientation labels -->
    <text x="24" y="22" class="svg-meta">◀ AVANT (Habitacle)</text>
    <text x="896" y="22" text-anchor="end" class="svg-meta">ARRIÈRE (Hayon) ▶</text>

    <!-- Car Interior Contour -->
    <path d="M 40,52 L 500,62 L 548,74 L 580,104 L 800,104 L 845,92 L 872,115
             L 872,315 L 845,338 L 800,326 L 580,326 L 548,356 L 500,368 L 40,378 Z"
          class="svg-car-bg" />

    <!-- Wheel arches -->
    <path d="M 548,74 L 580,104 L 800,104 L 845,92 L 845,56 L 548,56 Z" fill="url(#hatch-wheel)" class="svg-arch" />
    <path d="M 548,356 L 580,326 L 800,326 L 845,338 L 845,374 L 548,374 Z" fill="url(#hatch-wheel)" class="svg-arch" />
    <text x="692" y="83" text-anchor="middle" class="svg-tiny">Passage roue G</text>
    <text x="692" y="352" text-anchor="middle" class="svg-tiny">Passage roue D</text>

    <!-- Front Seats & Sliding Console -->
    <rect x="64" y="72" width="136" height="118" rx="14" class="svg-seat-oem" />
    <text x="132" y="135" text-anchor="middle" class="svg-seat-lbl">SIÈGE AV G</text>
    <rect x="64" y="240" width="136" height="118" rx="14" class="svg-seat-oem" />
    <text x="132" y="303" text-anchor="middle" class="svg-seat-lbl">SIÈGE AV D</text>
    <rect x="78" y="198" width="122" height="34" rx="7" class="svg-console" />
    <text x="139" y="219" text-anchor="middle" class="svg-tiny">Console</text>

    <!-- ZONE 3 : CAISSONS CREUX DES PIEDS M3G / M3C / M3D -->
    <!-- OEM Floor Traps underneath (glowing in traps mode) -->
    <rect x="234" y="92" width="102" height="78" rx="6" class="${trapsOpen ? "svg-trap-active" : "svg-trap"}" />
    <rect x="234" y="260" width="102" height="78" rx="6" class="${trapsOpen ? "svg-trap-active" : "svg-trap"}" />

    <!-- M3G / M3D / M3C -->
    <g class="${trapsOpen && !isOptB ? "svg-lifted" : ""}">
      <rect x="218" y="74" width="136" height="116" rx="5" class="${trapsOpen ? "svg-mod-green-ghost" : "svg-mod-green"}" />
      <rect x="218" y="240" width="136" height="116" rx="5" class="${trapsOpen ? "svg-mod-green-ghost" : "svg-mod-green"}" />
      <rect x="218" y="194" width="136" height="42" rx="4" class="svg-mod-green-mid" />
      <text x="286" y="128" text-anchor="middle" class="svg-mod-title">M3G</text>
      <text x="286" y="146" text-anchor="middle" class="svg-mod-sub">${trapsOpen ? (isOptB ? "Fond ouvert !" : "Soulevé 10 s") : "Caisson G"}</text>
      <text x="286" y="294" text-anchor="middle" class="svg-mod-title">M3D</text>
      <text x="286" y="312" text-anchor="middle" class="svg-mod-sub">${trapsOpen ? (isOptB ? "Fond ouvert !" : "Soulevé 10 s") : "Caisson D"}</text>
      <text x="286" y="219" text-anchor="middle" class="svg-tiny-bold">M3C</text>
    </g>

    ${trapsOpen && isOptB ? `
      <!-- Slid-out Eurobox top & bottom -->
      <rect x="242" y="12" width="90" height="54" rx="5" class="svg-eurobox" />
      <text x="287" y="43" text-anchor="middle" class="svg-eurobox-lbl">Eurobox tirée</text>
      <rect x="242" y="362" width="90" height="50" rx="5" class="svg-eurobox" />
      <text x="287" y="391" text-anchor="middle" class="svg-eurobox-lbl">Eurobox tirée</text>
      <text x="285" y="135" text-anchor="middle" class="svg-trap-lbl">Trappe sol OUVERTE</text>
      <text x="285" y="303" text-anchor="middle" class="svg-trap-lbl">Trappe sol OUVERTE</text>
    ` : ""}

    ${trapsOpen && !isOptB ? `
      <text x="285" y="135" text-anchor="middle" class="svg-trap-lbl">Trappe sol accessible</text>
      <text x="285" y="303" text-anchor="middle" class="svg-trap-lbl">Trappe sol accessible</text>
    ` : ""}

    <!-- ZONE 2 : TRAPPES JAMBES PLIÉES M2G & M2D -->
    <!-- Left leg-well -->
    ${showM2G ? `
      <rect x="358" y="78" width="136" height="134" rx="4" class="svg-mod-amber" />
      <rect x="358" y="78" width="136" height="134" rx="4" fill="url(#carpet-tex)" pointer-events="none" />
      <text x="426" y="140" text-anchor="middle" class="svg-mod-title">M2G</text>
      <text x="426" y="158" text-anchor="middle" class="svg-mod-sub">Plancher fermé</text>
    ` : `
      <rect x="358" y="78" width="136" height="134" rx="6" class="svg-legwell-open" />
      <text x="426" y="132" text-anchor="middle" class="svg-legwell-title">PUITS JAMBES G</text>
      <text x="426" y="152" text-anchor="middle" class="svg-legwell-sub">${geo.m2L} mm libres</text>
      <text x="426" y="170" text-anchor="middle" class="svg-legwell-sub">Tapis souple sur rails</text>
    `}

    <!-- Right leg-well -->
    ${showM2D ? `
      <rect x="358" y="218" width="136" height="134" rx="4" class="svg-mod-amber" />
      <rect x="358" y="218" width="136" height="134" rx="4" fill="url(#carpet-tex)" pointer-events="none" />
      <text x="426" y="282" text-anchor="middle" class="svg-mod-title">M2D</text>
      <text x="426" y="300" text-anchor="middle" class="svg-mod-sub">Plancher fermé</text>
    ` : `
      <rect x="358" y="218" width="136" height="134" rx="6" class="svg-legwell-open" />
      <text x="426" y="272" text-anchor="middle" class="svg-legwell-title">PUITS JAMBES D</text>
      <text x="426" y="292" text-anchor="middle" class="svg-legwell-sub">${geo.m2L} mm libres</text>
      <text x="426" y="310" text-anchor="middle" class="svg-legwell-sub">Tapis souple sur rails</text>
    `}

    <!-- ZONE 1 : CADRE U M1 + SIÈGES RANG 3 (M1G / M1D) -->
    <!-- Outer U-frame M1 -->
    <path d="M 498,108 L 856,108 L 856,322 L 498,322 L 498,306 L 764,306 L 764,124 L 498,124 Z" class="svg-mod-blue" />
    <text x="812" y="219" text-anchor="middle" class="svg-mod-title">M1</text>
    <text x="812" y="236" text-anchor="middle" class="svg-tiny">Cadre U</text>

    <!-- Left 3rd-row seat bay -->
    ${showM1G ? `
      <rect x="504" y="128" width="252" height="84" rx="4" class="svg-mod-blue-hatch" />
      <rect x="504" y="128" width="252" height="84" rx="4" fill="url(#carpet-tex)" pointer-events="none" />
      <text x="630" y="167" text-anchor="middle" class="svg-mod-title">M1G (Rang 3 G replié)</text>
      <text x="630" y="185" text-anchor="middle" class="svg-mod-sub">Trappe affleurante</text>
    ` : `
      <!-- Deployed Left 3rd-row Seat -->
      <rect x="504" y="128" width="252" height="84" rx="6" class="svg-r3-bay" />
      <rect x="526" y="136" width="136" height="68" rx="8" class="svg-seat-r3-up" />
      <rect x="656" y="136" width="44" height="68" rx="8" class="svg-seat-r3-back" />
      <text x="594" y="174" text-anchor="middle" class="svg-seat-r3-lbl">SIÈGE R3 G</text>
      <!-- Stowed hatches behind R3 -->
      <rect x="772" y="124" width="12" height="88" rx="2" class="svg-stowed-amber" />
      <rect x="787" y="124" width="12" height="88" rx="2" class="svg-stowed-blue" />
    `}

    <!-- Right 3rd-row seat bay -->
    ${showM1D ? `
      <rect x="504" y="218" width="252" height="84" rx="4" class="svg-mod-blue-hatch" />
      <rect x="504" y="218" width="252" height="84" rx="4" fill="url(#carpet-tex)" pointer-events="none" />
      <text x="630" y="257" text-anchor="middle" class="svg-mod-title">M1D (Rang 3 D replié)</text>
      <text x="630" y="275" text-anchor="middle" class="svg-mod-sub">Trappe affleurante</text>
    ` : `
      <!-- Deployed Right 3rd-row Seat -->
      <rect x="504" y="218" width="252" height="84" rx="6" class="svg-r3-bay" />
      <rect x="526" y="226" width="136" height="68" rx="8" class="svg-seat-r3-up" />
      <rect x="656" y="226" width="44" height="68" rx="8" class="svg-seat-r3-back" />
      <text x="594" y="264" text-anchor="middle" class="svg-seat-r3-lbl">SIÈGE R3 D</text>
      <rect x="772" y="218" width="12" height="88" rx="2" class="svg-stowed-amber" />
      <rect x="787" y="218" width="12" height="88" rx="2" class="svg-stowed-blue" />
    `}

    <!-- 4 OEM D-ring Anchors -->
    ${[
      [838, 120], [838, 310], [510, 115], [510, 315],
    ].map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="6" class="svg-anchor" />`).join("")}

    <!-- Bottom mode status pill -->
    <rect x="218" y="384" width="638" height="28" rx="7" class="svg-status-bar" />
    <text x="537" y="402" text-anchor="middle" class="svg-status-txt">
      ${mode === "flat" ? `Plancher plat continu : ${geo.totalFloorL} mm × ${geo.m1W}–${geo.m2TotalW} mm (+21 mm vs seuil)` :
        mode === "oneR3" ? `Mode 3 places : côté G libre (${geo.m2L} mm jambes) · côté D plat (${geo.totalFloorL} mm) · dalles rangées derrière R3` :
        mode === "twoR3" ? `Mode 4 places : puits jambes complet (${geo.m2L} mm × ${geo.m2TotalW} mm) · M3 reste en place` :
        `Trappes sol d'origine Rang 2 : accès 100 % préservé (${isOptB ? "retrait Eurobox 3 s" : "caisson amovible 10 s"})`}
    </text>
  </svg>`;
}

/**
 * 2. SCHÉMA INTERACTIF DES 12 POINTS DE MESURE (P1..P12)
 */
export function renderMeasureGuideSVG(activeId) {
  const is = (id) => activeId === id;
  const cls = (id) => (is(id) ? "m-dim active" : "m-dim");

  return `
  <svg viewBox="0 0 880 390" class="dyn-svg" role="img" aria-label="Schéma des repères de mesure P1 à P12 dans le Grand Scénic 3">
    <!-- Top-down Car Outline -->
    <text x="18" y="20" class="svg-meta">VUE DE DESSUS (P1–P6, P8, P10–P12)</text>
    <path d="M 40,42 L 455,48 L 505,64 L 540,92 L 775,92 L 820,82 L 845,104
             L 845,222 L 820,244 L 775,234 L 540,234 L 505,262 L 455,278 L 40,284 Z"
          class="svg-car-bg" />

    <!-- Interior zones subtle fill -->
    <rect x="60" y="60" width="110" height="84" rx="10" class="svg-seat-oem" />
    <rect x="60" y="182" width="110" height="84" rx="10" class="svg-seat-oem" />
    <rect x="74" y="148" width="106" height="30" rx="6" class="svg-console" />
    <rect x="194" y="56" width="136" height="214" rx="4" class="svg-zone-soft-green" />
    <rect x="334" y="56" width="144" height="214" rx="4" class="svg-zone-soft-amber" />
    <rect x="482" y="96" width="272" height="134" rx="4" class="svg-zone-soft-blue" />

    <!-- Measurement Lines (Top-down) -->
    <!-- P1: Tailgate lower width -->
    <g class="${cls("p1")}" data-measure-pick="p1">
      <line x1="854" y1="106" x2="854" y2="220" />
      <rect x="826" y="151" width="38" height="22" rx="5" class="m-pill" />
      <text x="845" y="166" text-anchor="middle">P1</text>
    </g>

    <!-- P2: Wheel arch width -->
    <g class="${cls("p2")}" data-measure-pick="p2">
      <line x1="655" y1="92" x2="655" y2="234" />
      <rect x="636" y="151" width="38" height="22" rx="5" class="m-pill" />
      <text x="655" y="166" text-anchor="middle">P2</text>
    </g>

    <!-- P3: Rear band -->
    <g class="${cls("p3")}" data-measure-pick="p3">
      <line x1="754" y1="130" x2="842" y2="130" />
      <rect x="779" y="119" width="38" height="22" rx="5" class="m-pill" />
      <text x="798" y="134" text-anchor="middle">P3</text>
    </g>

    <!-- P4: 2 R3 seats width -->
    <g class="${cls("p4")}" data-measure-pick="p4">
      <line x1="565" y1="102" x2="565" y2="224" />
      <rect x="546" y="151" width="38" height="22" rx="5" class="m-pill" />
      <text x="565" y="166" text-anchor="middle">P4</text>
    </g>

    <!-- P5: Tailgate to front of R3 -->
    <g class="${cls("p5")}" data-measure-pick="p5">
      <line x1="482" y1="74" x2="844" y2="74" />
      <rect x="644" y="63" width="38" height="22" rx="5" class="m-pill" />
      <text x="663" y="78" text-anchor="middle">P5</text>
    </g>

    <!-- P6: Zone 2 leg-well length -->
    <g class="${cls("p6")}" data-measure-pick="p6">
      <line x1="334" y1="74" x2="480" y2="74" />
      <rect x="388" y="63" width="38" height="22" rx="5" class="m-pill" />
      <text x="407" y="78" text-anchor="middle">P6</text>
    </g>

    <!-- P8: Footwell depth -->
    <g class="${cls("p8")}" data-measure-pick="p8">
      <line x1="194" y1="74" x2="332" y2="74" />
      <rect x="244" y="63" width="38" height="22" rx="5" class="m-pill" />
      <text x="263" y="78" text-anchor="middle">P8</text>
    </g>

    <!-- P10: Row 2 width -->
    <g class="${cls("p10")}" data-measure-pick="p10">
      <line x1="406" y1="52" x2="406" y2="274" />
      <rect x="384" y="198" width="44" height="22" rx="5" class="m-pill" />
      <text x="406" y="213" text-anchor="middle">P10</text>
    </g>

    <!-- P11: Sliding console width -->
    <g class="${cls("p11")}" data-measure-pick="p11">
      <line x1="186" y1="146" x2="186" y2="180" />
      <rect x="198" y="152" width="44" height="22" rx="5" class="m-pill" />
      <text x="220" y="167" text-anchor="middle">P11</text>
    </g>

    <!-- P12: Rear D-rings spacing -->
    <g class="${cls("p12")}" data-measure-pick="p12">
      <line x1="808" y1="104" x2="808" y2="222" />
      <circle cx="808" cy="104" r="5" class="svg-anchor" />
      <circle cx="808" cy="222" r="5" class="svg-anchor" />
      <rect x="786" y="182" width="44" height="22" rx="5" class="m-pill" />
      <text x="808" y="197" text-anchor="middle">P12</text>
    </g>

    <!-- Compact Side Profile Strip (for vertical heights P7 & P9) -->
    <text x="18" y="306" class="svg-meta">COUPE VERTICALE — RÈGLE 2 M SUR COFFRE Z₀ (HAUTEURS P7 &amp; P9)</text>
    <path d="M 40,378 L 325,378 L 336,340 L 485,340 L 495,326 L 845,326 L 845,384 L 40,384 Z" class="svg-car-bg" />
    <!-- 2m reference ruler dashed line Z0 -->
    <line x1="185" y1="326" x2="845" y2="326" stroke="#0ea5e9" stroke-width="2" stroke-dasharray="6 4" />
    <text x="720" y="319" class="svg-tiny-blue">Règle niveau Z₀ (plancher coffre)</text>

    <!-- P9: Footwell vertical height -->
    <g class="${cls("p9")}" data-measure-pick="p9">
      <line x1="258" y1="326" x2="258" y2="378" />
      <rect x="272" y="340" width="38" height="22" rx="5" class="m-pill" />
      <text x="291" y="355" text-anchor="middle">P9</text>
    </g>

    <!-- P7: Row 2 rails step height -->
    <g class="${cls("p7")}" data-measure-pick="p7">
      <line x1="410" y1="326" x2="410" y2="340" />
      <rect x="424" y="344" width="38" height="22" rx="5" class="m-pill" />
      <text x="443" y="359" text-anchor="middle">P7</text>
    </g>
  </svg>`;
}

/**
 * 3. PLAN DE DÉBIT BOIS SVG DYNAMIQUE (RECALCULÉ EN TEMPS RÉEL AU MM)
 */
export function getCutPiecesMeta(geo, cfg) {
  const isOptA = cfg.storage === "A";
  const wood = cfg.wood === "osb" ? "OSB3 15 mm" : "Contreplaqué 15 mm";
  const density = cfg.wood === "osb" ? 635 : 475;
  const wCalc = (l, w) => `${Math.max(0.4, Math.round(((l * w) / 1e6) * 0.015 * density * 10) / 10)} kg`;

  return {
    M1: {
      id: "M1", title: "M1 — Cadre arrière en U (Coffre / Rang 3)",
      dims: `${geo.m1L} × ${geo.m1W} mm (évidement ${geo.m1CutL} × ${geo.m1CutW} mm)`,
      qty: "1 pièce", weight: wCalc(geo.m1L * geo.m1W - geo.m1CutL * geo.m1CutW, 1),
      material: wood,
      notes: `Bande arrière ${geo.m1RearBand} mm · joues latérales ${geo.m1CheekW} mm. Chanfreiner à 45° tout le pourtour intérieur, poser 2 équerres plates encastrées en sous-face aux angles AR, réaliser 2 encoches de sanglage (entraxe ${geo.p12 || 980} mm).`,
    },
    M1G: {
      id: "M1G", title: "M1G & M1D — Trappes amovibles sièges Rang 3",
      dims: `${geo.m1gL} × ${geo.m1gW} mm (récupérées dans l'évidement de M1 !)`,
      qty: "2 pièces (Gauche & Droite)", weight: `${wCalc(geo.m1gL, geo.m1gW)} / pièce`,
      material: wood,
      notes: "Dégraissées de 15–20 mm pour le jeu cinématique et la moquette. Coller 2 bandes de mousse EPDM en sous-face (appui silencieux sur le dos des sièges R3 repliés) + 1 boucle textile de tirage côté hayon.",
    },
    M2: {
      id: "M2", title: "M2G & M2D — Demi-trappes « Jambes pliées »",
      dims: `${geo.m2SingleW} × ${geo.m2L} mm · pieds intégrés H = ${geo.m2FeetH} mm`,
      qty: "2 pièces (Gauche & Droite)", weight: `${wCalc(geo.m2SingleW, geo.m2L)} / pièce`,
      material: wood,
      notes: `Visser 2 tasseaux-pieds (H ${geo.m2FeetH} mm) sous chaque dalle entre les rails R2 + 1 tasseau de chevauchement central sous M2G. ${geo.fitsBehindR3 ? "Tiennent dans les 419 mm du coffre derrière Rang 3 !" : "Longueur > 419 mm : stockage debout en biais ou au garage."}`,
    },
    M3TOP: {
      id: "M3TOP", title: "Plateaux supérieurs M3G & M3D (+ trappes ouvrantes)",
      dims: `${geo.m3BoxW} × ${geo.m3TopDepth} mm (trappes sup. découpées dedans)`,
      qty: "2 pièces", weight: `${wCalc(geo.m3BoxW, geo.m3TopDepth)} / pièce`,
      material: wood,
      notes: "Découper une trappe d'accès supérieure (marge périphérique 45 mm) dans chaque plateau, monter sur charnière piano côté avant + boucle textile. Tasseau feuillure 27×27 mm débordant de 25 mm à l'arrière.",
    },
    M3C: {
      id: "M3C", title: "M3C — Pont central amovible (console coulissante)",
      dims: `${geo.m3CenterW} × ${geo.m3TopDepth} mm`,
      qty: geo.m3CenterW > 0 ? "1 pièce" : "Non requis (P11 = 0)", weight: wCalc(geo.m3CenterW, geo.m3TopDepth),
      material: wood,
      notes: "Relie M3G et M3D au-dessus du tunnel central sur 2 feuillures. Amovible en 2 secondes si vous reculez la console centrale coulissante à fond.",
    },
    WALLS: {
      id: "WALLS", title: "Parois verticales caissons M3G & M3D (fond ouvert)",
      dims: `4× AV/AR (${geo.m3WallW} × ${geo.m3WallH} mm) + 2× tunnel (${geo.m3InnerDepth} × ${geo.m3WallH} mm)`,
      qty: "6 pièces", weight: "~3,9 kg total",
      material: wood,
      notes: `Hauteur calée sur P9 − 3 mm (${geo.m3WallH} mm). Assemblage par tasseaux verticaux 27×27 mm dans les angles intérieurs. Zéro planche de fond afin de préserver les 2 trappes de sol d'origine du Scénic !`,
    },
    DOORS: {
      id: "DOORS", title: isOptA ? "Portes latérales Option A (taillées dans la chute Bande 1)" : "Option B sélectionnée — Aucune porte à couper",
      dims: isOptA ? `${geo.doorW} × ${geo.doorH} mm` : "Portique 100 % ouvert pour Eurobox 40 × 30",
      qty: isOptA ? "2 pièces" : "0 pièce", weight: isOptA ? `${wCalc(geo.doorW, geo.doorH)} / porte` : "0 kg",
      material: wood,
      notes: isOptA
        ? "Montage sur charnière piano + loquet anti-ouverture en virage + plinthe basse anti-chute de 20 mm."
        : "En Option B, cette bande reste intacte (chute disponible pour des séparateurs ou cales).",
    },
  };
}

export function renderDynamicCutPlanSVG(geo, cfg, selectedId = "M1") {
  const k = geo.kerf;
  const pL = geo.panelL;
  const pW = geo.panelW;
  const isOptA = cfg.storage === "A";

  // Coordinates along X (0..pL)
  const x1 = 0;
  const x2 = x1 + geo.m1L + k;
  const x3 = x2 + geo.m2L + k;
  const x4 = x3 + geo.m3TopDepth + k;
  const x5 = x4 + geo.m3WallH + k;
  const x6 = x5 + geo.m3WallH + k;
  const x7 = x6 + geo.m3WallH + k;
  const overflow = x7 > pL;

  const sel = (id) => (selectedId === id ? "cut-piece selected" : "cut-piece");

  // SVG viewport in mm with margins
  const vbW = Math.max(pL, x7) + 220;
  const vbH = pW + 210;

  return `
  <svg viewBox="-110 -70 ${vbW} ${vbH}" class="dyn-svg cut-svg" role="img" aria-label="Plan de débit dynamique sur panneau ${pL} par ${pW} mm">
    <!-- Full sheet background -->
    <rect x="0" y="0" width="${pL}" height="${pW}" class="cut-sheet-bg" />

    <!-- BANDE 1 : M1 Cadre U + M1G/M1D + Portes Opt A -->
    <g class="${sel("M1")}" data-piece="M1">
      <path d="M 0,${pW - geo.m1W} L ${geo.m1L},${pW - geo.m1W} L ${geo.m1L},${pW} L 0,${pW}
               L 0,${pW - geo.m1CheekW} L ${geo.m1CutL},${pW - geo.m1CheekW}
               L ${geo.m1CutL},${pW - geo.m1W + geo.m1CheekW} L 0,${pW - geo.m1W + geo.m1CheekW} Z"
            class="cut-blue" />
      <text x="${geo.m1CutL + geo.m1RearBand / 2}" y="${pW - geo.m1W / 2}" text-anchor="middle" class="cut-lbl-dark">M1</text>
      <text x="${geo.m1CutL + geo.m1RearBand / 2}" y="${pW - geo.m1W / 2 + 42}" text-anchor="middle" class="cut-sub">${geo.m1L}×${geo.m1W}</text>
    </g>

    <g class="${sel("M1G")}" data-piece="M1G">
      <rect x="12" y="${pW - geo.m1W + geo.m1CheekW + 10}" width="${geo.m1gL}" height="${geo.m1gW}" class="cut-blue-mid" />
      <text x="${12 + geo.m1gL / 2}" y="${pW - geo.m1W + geo.m1CheekW + 10 + geo.m1gW / 2}" text-anchor="middle" class="cut-lbl-dark">M1G (${geo.m1gL}×${geo.m1gW})</text>
      <rect x="12" y="${pW - geo.m1CheekW - 10 - geo.m1gW}" width="${geo.m1gL}" height="${geo.m1gW}" class="cut-blue-mid" />
      <text x="${12 + geo.m1gL / 2}" y="${pW - geo.m1CheekW - 10 - geo.m1gW / 2}" text-anchor="middle" class="cut-lbl-dark">M1D (${geo.m1gL}×${geo.m1gW})</text>
    </g>

    ${isOptA ? `
      <g class="${sel("DOORS")}" data-piece="DOORS">
        <rect x="0" y="0" width="${geo.doorW}" height="${geo.doorH}" class="cut-green-mid" />
        <text x="${geo.doorW / 2}" y="${geo.doorH / 2 + 10}" text-anchor="middle" class="cut-sub-bold">Porte G ${geo.doorW}×${geo.doorH}</text>
        <rect x="${geo.doorW + k}" y="0" width="${geo.doorW}" height="${geo.doorH}" class="cut-green-mid" />
        <text x="${geo.doorW * 1.5 + k}" y="${geo.doorH / 2 + 10}" text-anchor="middle" class="cut-sub-bold">Porte D ${geo.doorW}×${geo.doorH}</text>
      </g>
    ` : `
      <g class="${sel("DOORS")}" data-piece="DOORS">
        <rect x="0" y="0" width="${geo.m1L}" height="${Math.max(40, pW - geo.m1W - k)}" class="cut-offcut" />
        <text x="${geo.m1L / 2}" y="${Math.max(25, (pW - geo.m1W) / 2)}" text-anchor="middle" class="cut-sub">Chute libre (Opt. B : pas de portes)</text>
      </g>
    `}

    <!-- BANDE 2 : M2G & M2D -->
    <g class="${sel("M2")}" data-piece="M2">
      <rect x="${x2}" y="${pW - geo.m2SingleW}" width="${geo.m2L}" height="${geo.m2SingleW}" class="cut-amber" />
      <text x="${x2 + geo.m2L / 2}" y="${pW - geo.m2SingleW / 2}" text-anchor="middle" class="cut-lbl-dark">M2D</text>
      <text x="${x2 + geo.m2L / 2}" y="${pW - geo.m2SingleW / 2 + 42}" text-anchor="middle" class="cut-sub">${geo.m2SingleW}×${geo.m2L}</text>

      <rect x="${x2}" y="${pW - geo.m2SingleW * 2 - k}" width="${geo.m2L}" height="${geo.m2SingleW}" class="cut-amber" />
      <text x="${x2 + geo.m2L / 2}" y="${pW - geo.m2SingleW * 1.5 - k}" text-anchor="middle" class="cut-lbl-dark">M2G</text>
      <text x="${x2 + geo.m2L / 2}" y="${pW - geo.m2SingleW * 1.5 - k + 42}" text-anchor="middle" class="cut-sub">${geo.m2SingleW}×${geo.m2L}</text>
    </g>

    <!-- BANDE 3 : M3G, M3D, M3C -->
    <g class="${sel("M3TOP")}" data-piece="M3TOP">
      <rect x="${x3}" y="${pW - geo.m3BoxW}" width="${geo.m3TopDepth}" height="${geo.m3BoxW}" class="cut-green" />
      <text x="${x3 + geo.m3TopDepth / 2}" y="${pW - geo.m3BoxW / 2}" text-anchor="middle" class="cut-lbl-dark">M3D Top</text>
      <text x="${x3 + geo.m3TopDepth / 2}" y="${pW - geo.m3BoxW / 2 + 42}" text-anchor="middle" class="cut-sub">${geo.m3BoxW}×${geo.m3TopDepth}</text>

      <rect x="${x3}" y="${pW - geo.m3BoxW * 2 - k}" width="${geo.m3TopDepth}" height="${geo.m3BoxW}" class="cut-green" />
      <text x="${x3 + geo.m3TopDepth / 2}" y="${pW - geo.m3BoxW * 1.5 - k}" text-anchor="middle" class="cut-lbl-dark">M3G Top</text>
      <text x="${x3 + geo.m3TopDepth / 2}" y="${pW - geo.m3BoxW * 1.5 - k + 42}" text-anchor="middle" class="cut-sub">${geo.m3BoxW}×${geo.m3TopDepth}</text>
    </g>

    ${geo.m3CenterW > 0 ? `
      <g class="${sel("M3C")}" data-piece="M3C">
        <rect x="${x3}" y="${Math.max(0, pW - geo.m3BoxW * 2 - geo.m3CenterW - 2 * k)}" width="${geo.m3TopDepth}" height="${geo.m3CenterW}" class="cut-green-soft" />
        <text x="${x3 + geo.m3TopDepth / 2}" y="${Math.max(0, pW - geo.m3BoxW * 2 - geo.m3CenterW - 2 * k) + geo.m3CenterW / 2 + 12}" text-anchor="middle" class="cut-sub-bold">M3C (${geo.m3CenterW})</text>
      </g>
    ` : ""}

    <!-- BANDES 4, 5, 6 : PAROIS VERTICALES CAISSONS -->
    <g class="${sel("WALLS")}" data-piece="WALLS">
      <!-- Bande 4: AV/AR M3G -->
      <rect x="${x4}" y="${pW - geo.m3WallW}" width="${geo.m3WallH}" height="${geo.m3WallW}" class="cut-wood" />
      <text x="${x4 + geo.m3WallH / 2}" y="${pW - geo.m3WallW / 2}" text-anchor="middle" class="cut-sub-bold">AR G</text>
      <rect x="${x4}" y="${pW - geo.m3WallW * 2 - k}" width="${geo.m3WallH}" height="${geo.m3WallW}" class="cut-wood" />
      <text x="${x4 + geo.m3WallH / 2}" y="${pW - geo.m3WallW * 1.5 - k}" text-anchor="middle" class="cut-sub-bold">AV G</text>

      <!-- Bande 5: AV/AR M3D -->
      <rect x="${x5}" y="${pW - geo.m3WallW}" width="${geo.m3WallH}" height="${geo.m3WallW}" class="cut-wood" />
      <text x="${x5 + geo.m3WallH / 2}" y="${pW - geo.m3WallW / 2}" text-anchor="middle" class="cut-sub-bold">AR D</text>
      <rect x="${x5}" y="${pW - geo.m3WallW * 2 - k}" width="${geo.m3WallH}" height="${geo.m3WallW}" class="cut-wood" />
      <text x="${x5 + geo.m3WallH / 2}" y="${pW - geo.m3WallW * 1.5 - k}" text-anchor="middle" class="cut-sub-bold">AV D</text>

      <!-- Bande 6: Parois tunnel -->
      <rect x="${x6}" y="${pW - geo.m3InnerDepth}" width="${geo.m3WallH}" height="${geo.m3InnerDepth}" class="cut-wood" />
      <text x="${x6 + geo.m3WallH / 2}" y="${pW - geo.m3InnerDepth / 2}" text-anchor="middle" class="cut-sub-bold">Int D</text>
      <rect x="${x6}" y="${pW - geo.m3InnerDepth * 2 - k}" width="${geo.m3WallH}" height="${geo.m3InnerDepth}" class="cut-wood" />
      <text x="${x6 + geo.m3WallH / 2}" y="${pW - geo.m3InnerDepth * 1.5 - k}" text-anchor="middle" class="cut-sub-bold">Int G</text>
    </g>

    <!-- BANDE 7 : RÉSERVE OU DÉPASSEMENT -->
    ${!overflow ? `
      <rect x="${x7}" y="0" width="${Math.max(0, pL - x7)}" height="${pW}" class="cut-reserve" />
      ${pL - x7 >= 85 ? `<text x="${x7 + (pL - x7) / 2}" y="${pW / 2}" text-anchor="middle" transform="rotate(-90 ${x7 + (pL - x7) / 2} ${pW / 2})" class="cut-sub-bold">RÉSERVE ${pL - x7} mm</text>` : ""}
    ` : `
      <rect x="${pL}" y="0" width="${x7 - pL}" height="${pW}" class="cut-overflow" />
      <text x="${pL + (x7 - pL) / 2}" y="${pW / 2}" text-anchor="middle" class="cut-overflow-lbl">DÉPASSEMENT +${x7 - pL} mm</text>
    `}

    <!-- Outer panel frame + Dimensions -->
    <rect x="0" y="0" width="${pL}" height="${pW}" fill="none" stroke="currentColor" stroke-width="5" />
    <text x="${pL / 2}" y="${pW + 68}" text-anchor="middle" class="cut-axis">Longueur panneau : ${pL} mm (utilisé : ${geo.usedLength} mm · ${overflow ? "Dépassement !" : "Réserve : " + geo.reserveLength + " mm"})</text>
    <text x="-52" y="${pW / 2}" text-anchor="middle" transform="rotate(-90 -52 ${pW / 2})" class="cut-axis">Largeur : ${pW} mm</text>
    <text x="${pL / 2}" y="-22" text-anchor="middle" class="cut-hint">Cliquez sur une pièce colorée pour afficher sa fiche technique de découpe</text>
  </svg>`;
}

/**
 * 4. SCHÉMA SVG INTERACTIF DES 6 POINTS D'ARRIMAGE
 */
export function renderAnchorMapSVG(activeAnchor = "A1") {
  const pts = [
    { id: "A1", x: 745, y: 82, sx: 685, sy: 82 },
    { id: "A2", x: 745, y: 238, sx: 685, sy: 238 },
    { id: "A3", x: 468, y: 74, sx: 315, sy: 74 },
    { id: "A4", x: 468, y: 246, sx: 315, sy: 246 },
    { id: "R1", x: 185, y: 74, sx: 245, sy: 74 },
    { id: "R2", x: 185, y: 246, sx: 245, sy: 246 },
  ];

  return `
  <svg viewBox="0 0 820 320" class="dyn-svg" role="img" aria-label="Schéma interactif des 6 points d'arrimage obligatoires">
    <!-- Car simplified outline -->
    <rect x="26" y="34" width="768" height="252" rx="22" class="svg-car-bg" />
    <text x="50" y="24" class="svg-meta">◀ AVANT (Sièges AV)</text>
    <text x="770" y="24" text-anchor="end" class="svg-meta">ARRIÈRE (Hayon) ▶</text>

    <!-- Front seats -->
    <rect x="48" y="54" width="102" height="92" rx="10" class="svg-seat-oem" />
    <rect x="48" y="174" width="102" height="92" rx="10" class="svg-seat-oem" />

    <!-- Modules -->
    <rect x="172" y="54" width="142" height="212" rx="6" class="svg-zone-soft-green" />
    <text x="243" y="165" text-anchor="middle" class="svg-mod-title">M3 (Caissons)</text>

    <rect x="320" y="54" width="136" height="212" rx="6" class="svg-zone-soft-amber" />
    <text x="388" y="165" text-anchor="middle" class="svg-mod-title">M2 (Loquets)</text>

    <rect x="462" y="64" width="302" height="192" rx="6" class="svg-zone-soft-blue" />
    <text x="613" y="165" text-anchor="middle" class="svg-mod-title">M1 (Cadre U + R3)</text>

    <!-- Straps & interactive anchor buttons -->
    ${pts.map((p) => {
      const act = activeAnchor === p.id;
      return `
        <g class="anchor-node ${act ? "active" : ""}" data-anchor-pick="${p.id}">
          <line x1="${p.x}" y1="${p.y}" x2="${p.sx}" y2="${p.sy}" class="anchor-strap" />
          <circle cx="${p.x}" cy="${p.y}" r="${act ? 18 : 14}" class="anchor-ring" />
          <text x="${p.x}" y="${p.y + 4}" text-anchor="middle" class="anchor-lbl">${p.id}</text>
        </g>`;
    }).join("")}
  </svg>`;
}
