// ============================================================================
// state.js — État applicatif centralisé, calculs géométriques & persistance
// ============================================================================

export const STORAGE_KEY = "gs3_atelier_app_v2";

export const DEFAULT_DIMS = {
  p1: 1036,  // Largeur entrée basse hayon [Vérifié web]
  p2: 1088,  // Largeur min entre passages de roues [Vérifié web]
  p3: 235,   // Seuil hayon -> bord AR sièges R3 repliés [Est.]
  p4: 950,   // Largeur cumulée des 2 sièges R3 repliés [Est.]
  p5: 920,   // Seuil hayon -> bord AV assise R3 déployée [Est.]
  p6: 410,   // Longueur zone rails R2 (puits jambes) [Est.]
  p7: 45,    // Dénivelé sous règle Z0 -> sol entre rails R2 [À mesurer]
  p8: 400,   // Profondeur creux pieds (marche R2 -> glissières AV) [Est.]
  p9: 193,   // Hauteur creux pieds (trappe sol -> règle Z0) [Est.]
  p10: 1250, // Largeur utile entre seuils portes AR (au niveau Z0) [Est.]
  p11: 200,  // Largeur libre console centrale coulissante [À mesurer]
  p12: 980,  // Entraxe anneaux d'arrimage AR coffre [À mesurer]
};

export const DEFAULT_STATE = {
  theme: "auto", // auto | light | dark
  dims: { ...DEFAULT_DIMS },
  measuredFlags: {}, // { p1: true, ... } pour distinguer mesuré vs estimation
  config: {
    storage: "B",     // "A" (Portes) | "B" (Eurobox — recommandée)
    wood: "osb",      // "osb" | "cp"
    panelSize: "2500", // "2500" (2500x1250) | "2440" (2440x1220)
    includeTools: false,
  },
  bomBought: {},      // { itemId: true }
  bomRealPrices: {},  // { itemId: number }
  tutorialDone: {},   // { stepId: true }
  tutorialActiveStep: 0,
  checklistDone: {},  // { chkId: true }
  activeSimMode: "flat", // flat | oneR3 | twoR3 | traps
  activeMeasureIdx: 0,
  measureViewMode: "guided", // guided | table
  bomStoreFilter: "all",
  bomStatusFilter: "all",
};

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return deepClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...deepClone(DEFAULT_STATE),
      ...parsed,
      dims: { ...DEFAULT_DIMS, ...(parsed.dims || {}) },
      config: { ...DEFAULT_STATE.config, ...(parsed.config || {}) },
      measuredFlags: parsed.measuredFlags || {},
      bomBought: parsed.bomBought || {},
      bomRealPrices: parsed.bomRealPrices || {},
      tutorialDone: parsed.tutorialDone || {},
      checklistDone: parsed.checklistDone || {},
    };
  } catch {
    return deepClone(DEFAULT_STATE);
  }
}

export let state = loadState();
const listeners = new Set();

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
  listeners.forEach((fn) => fn(state));
}

export function updateState(mutator) {
  mutator(state);
  saveState();
}

export function resetDims() {
  updateState((s) => {
    s.dims = { ...DEFAULT_DIMS };
    s.measuredFlags = {};
  });
}

export function exportProjectJson() {
  return JSON.stringify({
    version: 2,
    exportedAt: new Date().toISOString(),
    vehicle: "Renault Grand Scénic 3 1.5 dCi (7 places)",
    data: state,
  }, null, 2);
}

export function importProjectJson(rawText) {
  const parsed = JSON.parse(rawText);
  const payload = parsed?.data || parsed;
  if (!payload || typeof payload !== "object" || !payload.dims) {
    throw new Error("Format JSON non reconnu.");
  }
  state = {
    ...deepClone(DEFAULT_STATE),
    ...payload,
    dims: { ...DEFAULT_DIMS, ...payload.dims },
    config: { ...DEFAULT_STATE.config, ...(payload.config || {}) },
  };
  saveState();
}

// ============================================================================
// CALCULS GÉOMÉTRIQUES & DÉBIT BOIS EN TEMPS RÉEL
// ============================================================================
export function computeGeometry(d = state.dims, cfg = state.config) {
  const kerf = 3; // Trait de scie 3 mm
  const panelL = cfg.panelSize === "2440" ? 2440 : 2500;
  const panelW = cfg.panelSize === "2440" ? 1220 : 1250;

  // Zone 1 : M1 Cadre U + M1G / M1D
  const m1W = Math.max(850, Math.min(panelW - 140, d.p2 - 8));
  const m1L = Math.max(650, d.p5);
  const m1RearBand = Math.max(120, d.p3 - 15);
  const m1CutL = Math.max(480, m1L - m1RearBand);
  const m1CutW = Math.min(m1W - 84, Math.max(760, d.p4 + 30));
  const m1CheekW = Math.round((m1W - m1CutW) / 2);
  const m1gW = Math.round((m1CutW - 26) / 2);
  const m1gL = Math.max(450, m1CutL - 25);

  // Zone 2 : M2G / M2D (trappes jambes pliées)
  const m2L = Math.max(280, d.p6);
  const m2TotalW = Math.min(panelW - 10, Math.max(960, d.p10 - 50));
  const m2SingleW = Math.round((m2TotalW - kerf) / 2);
  const m2FeetH = Math.max(12, d.p7 - 3);

  // Zone 3 : M3G / M3D / M3C (creux des pieds)
  const m3BodyDepth = Math.max(250, d.p8 - 20);
  const m3TopDepth = m3BodyDepth + 50; // Inclut débord feuillure / marche
  const m3WallH = Math.max(120, d.p9 - 3);
  const m3CenterW = Math.max(0, Math.min(300, d.p11));
  const maxM3Row = panelW - 2 * kerf - 6;
  const rawM3BoxW = Math.round((Math.min(d.p10 - 20, maxM3Row) - m3CenterW) / 2);
  const m3BoxW = Math.max(340, rawM3BoxW);
  const m3WallW = Math.max(320, m3BoxW - 10);
  const m3InnerDepth = Math.max(220, m3BodyDepth - 30);
  const doorW = Math.min(m3InnerDepth - 5, 345);
  const doorH = Math.min(panelW - m1W - 10, Math.max(115, m3WallH - 30));

  const totalFloorL = m1L + m2L + m3TopDepth;
  const usableBoxH = m3WallH - 3;

  // Vérification encombrement sur 1 seul panneau standard (6 bandes + réserve)
  const usedLength = m1L + kerf + m2L + kerf + m3TopDepth + kerf + m3WallH + kerf + m3WallH + kerf + m3WallH;
  const reserveLength = panelL - usedLength;
  const fitsSingleSheet = reserveLength >= 0 && (m3BoxW * 2 + m3CenterW + 2 * kerf) <= panelW;

  // Taux d'utilisation approximatif (%)
  const totalSheetArea = panelL * panelW;
  const doorsArea = cfg.storage === "A" ? 2 * doorW * doorH : 0;
  const usedArea =
    m1L * m1W +
    doorsArea +
    m2L * (m2SingleW * 2) +
    m3TopDepth * (m3BoxW * 2 + m3CenterW) +
    m3WallH * (m3WallW * 4 + m3InnerDepth * 2 + 240);
  const utilizationPct = Math.min(96, Math.round((usedArea / totalSheetArea) * 100));

  // Eurobox recommendation
  let euroboxRec = { compatible: false, label: "Vérifier P8/P9 — Option A conseillée", size: "none" };
  if (usableBoxH >= 175 && m3BodyDepth >= 315) {
    euroboxRec = { compatible: true, label: "Eurobox 40 × 30 × H 17 cm compatible (orienté 30 cm AV/AR)", size: "H17" };
  } else if (usableBoxH >= 125 && m3BodyDepth >= 315) {
    euroboxRec = { compatible: true, label: "Eurobox 40 × 30 × H 12 cm recommandée (H < 175 mm)", size: "H12" };
  }

  // Rangement derrière R3 (419 mm vérifié brochure Renault)
  const fitsBehindR3 = m2L <= 419;

  // Estimation poids (kg)
  const woodDensity = cfg.wood === "osb" ? 635 : 475; // kg/m3
  const woodWeight = (usedArea / 1e6) * 0.015 * woodDensity;
  const battensCarpetHardware = 7.2; // tasseaux + moquette + colle + quincaillerie + sangles
  const euroboxWeight = cfg.storage === "B" ? 2.2 : 0;
  const totalWeight = Math.round((woodWeight + battensCarpetHardware + euroboxWeight) * 10) / 10;
  const weightDeltaVsOEM = Math.round((totalWeight - 46.5) * 10) / 10; // 3 sièges R2 = ~46.5 kg

  return {
    kerf, panelL, panelW, p12: d.p12,
    m1W, m1L, m1RearBand, m1CutL, m1CutW, m1CheekW, m1gW, m1gL,
    m2L, m2TotalW, m2SingleW, m2FeetH,
    m3BodyDepth, m3TopDepth, m3WallH, m3CenterW, m3BoxW, m3WallW, m3InnerDepth,
    doorW, doorH,
    totalFloorL, usableBoxH,
    usedLength, reserveLength, fitsSingleSheet, utilizationPct,
    euroboxRec, fitsBehindR3,
    totalWeight, weightDeltaVsOEM,
  };
}
