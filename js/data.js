// ============================================================================
// data.js — Données techniques, protocole 12 pts, tutoriel 18 étapes, BOM, etc.
// ============================================================================

export const MEASURE_POINTS = [
  {
    id: "p1", code: "P1", zone: "Coffre / Hayon",
    title: "Largeur basse d'entrée de hayon",
    unit: "mm", status: "verified", refText: "1 036 mm (brochure Renault)",
    how: "Mesurez la largeur minimale entre les garnitures plastiques juste au niveau du seuil plastique intérieur du hayon ouvert.",
    impact: "Vérifie si le cadre arrière M1 entre bien à plat (ou légèrement incliné) par le coffre.",
    min: 900, max: 1200,
  },
  {
    id: "p2", code: "P2", zone: "Coffre / Passages de roues",
    title: "Largeur minimale entre passages de roues",
    unit: "mm", status: "verified", refText: "1 088 à 1 095 mm (Y2 Renault)",
    how: "Mesurez l'écartement le plus étroit entre les deux habillages de passages de roues au ras du plancher (Z₀) puis à +25 mm de haut.",
    impact: "Fixe directement la largeur finie de M1 (P2 − 8 mm pour la moquette et le jeu latéral).",
    min: 950, max: 1200,
  },
  {
    id: "p3", code: "P3", zone: "Coffre / Rang 3",
    title: "Bande seuil hayon → bord AR sièges Rang 3",
    unit: "mm", status: "est", refText: "~180 à 240 mm",
    how: "Mesurez depuis la lèvre intérieure du seuil plastique du hayon jusqu'au bord arrière exact des logements des 2 sièges Rang 3 repliés.",
    impact: "Détermine la largeur de la traverse arrière porteuse de M1 (où passent les sangles AR).",
    min: 120, max: 350,
  },
  {
    id: "p4", code: "P4", zone: "Coffre / Rang 3",
    title: "Largeur cumulée des 2 sièges Rang 3",
    unit: "mm", status: "est", refText: "~940 à 970 mm",
    how: "Mesurez la largeur extérieure totale occupée par les 2 sièges de 3ᵉ rangée côte à côte (en incluant les charnières latérales visibles).",
    impact: "Calcule l'ouverture en U de M1 (+30 mm de jeu cumulé) et la largeur des trappes M1G / M1D.",
    min: 800, max: 1050,
  },
  {
    id: "p5", code: "P5", zone: "Coffre / Rang 3",
    title: "Seuil hayon → bord AV assise Rang 3 déployée",
    unit: "mm", status: "measure", refText: "~900 à 950 mm",
    how: "Déployez un siège Rang 3, plaquez une équerre ou un fil à plomb contre le bord avant de son assise jusqu'au sol, et mesurez la distance au seuil du hayon.",
    impact: "Fixe la ligne de séparation exacte entre M1 (coffre) et M2 (trappes jambes pliées).",
    min: 750, max: 1100,
  },
  {
    id: "p6", code: "P6", zone: "Ex-Rang 2 / Jambes R3",
    title: "Longueur de la zone rails Rang 2 (puits jambes)",
    unit: "mm", status: "measure", refText: "~400 à 450 mm (cible ≤ 419 mm)",
    how: "Mesurez depuis la ligne P5 (bord avant assise R3) jusqu'au décroché vertical qui plonge dans le creux des pieds Rang 2.",
    impact: "Fixe la longueur de M2G/M2D. Si ≤ 419 mm, les trappes retirées tiennent dans le coffre derrière Rang 3 !",
    min: 300, max: 550,
  },
  {
    id: "p7", code: "P7", zone: "Ex-Rang 2 / Rails",
    title: "Dénivelé sous niveau coffre → sol entre rails R2",
    unit: "mm", status: "measure", refText: "~25 à 55 mm",
    how: "Posez une règle de 2 m à plat sur le coffre vers l'avant (plan Z₀) : mesurez la hauteur entre le dessous de la règle et la moquette saine ENTRE les rails Rang 2.",
    impact: "Définit la hauteur exacte des tasseaux-pieds sous M2G/M2D pour un plancher parfaitement plat.",
    min: 15, max: 90,
  },
  {
    id: "p8", code: "P8", zone: "Creux des pieds R2",
    title: "Profondeur du creux des pieds (sièges AV reculés)",
    unit: "mm", status: "measure", refText: "~360 à 420 mm",
    how: "Sièges avant réglés en conduite reculée habituelle : mesurez du décroché arrière du creux des pieds jusqu'au point le plus proche des glissières/dossiers AV.",
    impact: "Fixe la profondeur des caissons M3G/M3D (P8 − 20 mm de marge de sécurité).",
    min: 280, max: 500,
  },
  {
    id: "p9", code: "P9", zone: "Creux des pieds R2",
    title: "Hauteur du creux des pieds (trappe sol → Z₀)",
    unit: "mm", status: "measure", refText: "~185 à 220 mm",
    how: "Avec la règle prolongée depuis le coffre (plan Z₀), mesurez la distance verticale entre le couvercle fermé des trappes de sol d'origine et le dessous de la règle.",
    impact: "Détermine la hauteur des parois M3 et choisit automatiquement Eurobox H 17 cm vs H 12 cm.",
    min: 130, max: 280,
  },
  {
    id: "p10", code: "P10", zone: "Rang 2 / Portières AR",
    title: "Largeur utile entre seuils de portières arrière",
    unit: "mm", status: "est", refText: "~1 240 à 1 320 mm (bandeaux 1 417 mm)",
    how: "Mesurez la largeur libre d'une garniture de seuil de porte arrière à l'autre, à l'altitude du futur plancher fini (Z₀ + 21 mm).",
    impact: "Dimensionne la largeur cumulée des trappes M2G+M2D et des caissons M3G+M3C+M3D.",
    min: 1100, max: 1400,
  },
  {
    id: "p11", code: "P11", zone: "Rang 2 / Centre",
    title: "Largeur à réserver pour la console coulissante",
    unit: "mm", status: "measure", refText: "~180 à 220 mm (0 si pas de console)",
    how: "Reculez la console centrale coulissante au maximum d'usage et mesurez sa largeur (ajoutez 15 mm de jeu). Mettez 0 si votre finition n'a pas de console reculante.",
    impact: "Fixe la largeur exacte du pont central amovible M3C entre les deux caissons M3G et M3D.",
    min: 0, max: 320,
  },
  {
    id: "p12", code: "P12", zone: "Coffre / Sécurité",
    title: "Entraxe des anneaux d'arrimage arrière coffre",
    unit: "mm", status: "measure", refText: "~940 à 1 020 mm",
    how: "Mesurez la distance entre les deux anneaux métalliques d'arrimage arrière près du seuil, ainsi que leur retrait par rapport au hayon.",
    impact: "Positionne les encoches de sanglage sur M1 afin que les sangles tirent droit sans frotter.",
    min: 750, max: 1100,
  },
];

export const REFERENCE_TABLE = [
  { zone: "1. Coffre / R3", param: "Largeur entre passages de roues (Y2)", val: "1 088 à 1 095 mm", status: "verified", note: "Brochure Renault · largeur max finie M1 = 1 080 mm" },
  { zone: "1. Coffre / R3", param: "Entrée coffre (inf. / max / sup. × H)", val: "1 036 / 1 087 / 896 × 787 mm", status: "verified", note: "Brochure Renault · passage aisé de chaque module" },
  { zone: "1. Coffre / R3", param: "Largeur bandeaux (N2) / coudes (M2) R3", val: "1 218 mm / 1 275 mm", status: "verified", note: "Brochure Renault · confort épaules au Rang 3" },
  { zone: "1. Coffre / R3", param: "Longueur coffre derrière Rang 3 déployé (Z4)", val: "419 mm", status: "verified", note: "Brochure Renault · stockage M2G/M2D (410 mm) derrière R3" },
  { zone: "1. Coffre / R3", param: "Longueur plancher derrière Rang 2 en place", val: "1 074 mm (à 1 103 mm)", status: "verified", note: "Brochure Renault · emprise coffre + R3 escamotés" },
  { zone: "1. Coffre / R3", param: "Hauteur seuil à vide / sous pavillon coffre nu", val: "680–689 mm / ~1 000–1 050 mm", status: "verified", note: "Brochure Renault & retours aménagements" },
  { zone: "1. Coffre / R3", param: "Jeu cinématique de bascule autour des sièges R3", val: "+15–20 mm (AV/AR) · +10–15 mm (lat.)", status: "measure", note: "Impératif pour zéro frottement ni arrachement moquette" },
  { zone: "2. Jambes R3", param: "Longueur seuil → sièges AV (Z2, R2 déposé)", val: "1 900 à 1 963 mm (~2 050 avancés)", status: "verified", note: "Brochure Renault (2 847 mm siège passager tablette)" },
  { zone: "2. Jambes R3", param: "Largeur coudes (M1) / bandeaux (N1) R2 (7P)", val: "1 484 mm / 1 417 mm", status: "verified", note: "Brochure Renault · ~1 240–1 320 mm au sol" },
  { zone: "2. Jambes R3", param: "Rayon aux genoux d'origine R3 vs puits libéré", val: "128 mm (origine) → ~410 mm (aménagé)", status: "verified", note: "Brochure Renault · ×3 d'espace jambes pliées !" },
  { zone: "3. Creux pieds", param: "Trappes de sol d'origine Rang 2 (G et D)", val: "2 trappes ~280 × 300 mm (ouv. haut)", status: "measure", note: "Préservées 100 % accessibles sous M3G/M3D" },
  { zone: "4. Plancher fini", param: "Surépaisseur finie vs plancher coffre Z₀", val: "+21 mm (3 mousse + 15 bois + 3 moquette)", status: "est", note: "Quasi affleurant · ~980–1 030 mm sous pavillon" },
];

export const SIM_MODES = {
  flat: {
    id: "flat",
    title: "Plancher plat complet",
    badge: "Mode Chargement / Roadtrip",
    summary: "Les 7 éléments sont verrouillés à plat (+21 mm au-dessus du seuil). Surface continue et rigide de {totalFloorL} mm en conduite (extensible à ~1 960 mm à l'arrêt sièges avant avancés).",
    highlights: [
      "M1G & M1D reposent en silence sur le dos rigide des sièges R3 repliés (bandes mousse 3 mm).",
      "M2G & M2D verrouillées sur la feuillure de M3, pieds calés entre les rails R2.",
      "Double accès aux caissons M3G/M3D par les portières arrière ET par les trappes supérieures.",
    ],
  },
  oneR3: {
    id: "oneR3",
    title: "1 siège Rang 3 déployé (3 places + long)",
    badge: "Bascule en 15 secondes",
    summary: "Seul le côté gauche (M1G + M2G) est retiré : un passager profite de {m2L} mm libres pour ses jambes pliées tandis que toute la moitié droite reste un plancher plat continu de {totalFloorL} mm.",
    highlights: [
      "Idéal pour transporter 3 personnes + skis, vélo, poussette ou couchage solo côté droit.",
      "Les pieds de M2G partent avec la dalle : zéro traverse bois dans les tibias.",
      "M1G et M2G se sanglent debout dans le coffre résiduel de 419 mm derrière le siège.",
    ],
  },
  twoR3: {
    id: "twoR3",
    title: "2 sièges Rang 3 déployés (4 places)",
    badge: "Puits jambes 100 % dégagé",
    summary: "M1G, M1D, M2G et M2D sont retirées en 30 secondes. Les 2 passagers arrière disposent d'un dégagement jambes pliées de {m2L} mm (vs 128 mm d'origine !), pieds sur un tapis souple protégeant les rails.",
    highlights: [
      "Le cadre M1 reste sanglé au coffre avec 15–20 mm de jeu chanfreiné autour des armatures R3.",
      "Les caissons avant M3G/M3D restent en place et servent de rangement bas / repose-pieds.",
      "Ceintures 3ᵉ rangée et boucles totalement libres et fonctionnelles.",
    ],
  },
  traps: {
    id: "traps",
    title: "Accès trappes de sol d'origine (Rang 2)",
    badge: "Zéro condamnation d'origine",
    summary: "Les deux trappes intégrées au plancher du Grand Scénic 3 sous les pieds Rang 2 restent exploitables sans aucun outil.",
    highlights: [
      "En Option B (Eurobox) : tirez la caisse 40×30 par la portière arrière — le fond ouvert du portique donne accès immédiat (3 s) à la trappe !",
      "En Option A (Portes) : déclipsez la sangle du caisson (~5,8 kg) et soulevez-le en 10 s.",
      "Idéal pour gilets jaunes, câbles de démarrage, bidon d'eau ou outils de secours.",
    ],
  },
};

// ============================================================================
// TUTORIEL INTERACTIF — 6 PHASES / 18 ÉTAPES (INJECTE LES COTES UTILISATEUR)
// ============================================================================
export function getTutorialSteps(g, cfg) {
  const isOptB = cfg.storage === "B";
  const woodName = cfg.wood === "osb" ? "OSB3 15 mm" : "Contreplaqué 15 mm";
  return [
    // PHASE 1
    {
      id: "s1", phase: 1, phaseTitle: "Préparation & Gabarits",
      title: "Dépose des 3 sièges Rang 2 & nettoyage du plancher",
      duration: "20 min", difficulty: "Facile",
      tools: ["Aucun outil (poignées d'origine)", "Aspirateur", "Chiffon"],
      steps: [
        "Rabattez les dossiers des 3 sièges de 2ᵉ rangée en position tablette puis basculez-les vers l'avant.",
        "Actionnez les poignées de déverrouillage arrière (rouges/noires) pour décrocher et sortir chaque siège (~15–16 kg pièce).",
        "Aspirez les rails métalliques Rang 2 et ouvrez les 2 trappes de sol d'origine pour vérifier leur débattement et l'absence de débris.",
        "Repliez les 2 sièges de 3ᵉ rangée à plat dans le coffre et retirez le cache-bagages.",
      ],
      mistake: "Ne dévissez JAMAIS les barres/rails métalliques d'ancrage au sol : ils sont homologués pour les efforts de ceintures et assurent le retour en configuration 7 places.",
      tip: "Profitez-en pour photographier l'emplacement exact des 4 anneaux d'arrimage du coffre et de la prise 12 V arrière.",
    },
    {
      id: "s2", phase: 1, phaseTitle: "Préparation & Gabarits",
      title: "Relevé des 12 points de cotes dans votre véhicule",
      duration: "35 min", difficulty: "Facile",
      tools: ["Mètre ruban 5 m", "Règle alu / niveau 2 m", "Équerre", "Ruban de masquage"],
      steps: [
        "Garez le Grand Scénic sur sol plat. Réglez les 2 sièges avant en position de conduite reculée habituelle et reculez la console centrale coulissante.",
        "Posez la règle de 2 m sur le plancher de coffre vers l'avant (plan de référence Z₀) et relevez les 12 points P1 à P12 dans l'onglet « Mesures ».",
        "Matérialisez au ruban de masquage sur le tapis du coffre la ligne avant de l'assise Rang 3 déployée (point P5) et le débattement des charnières.",
      ],
      mistake: "Mesurer sièges avant avancés à fond : au premier trajet, le conducteur ne pourra plus reculer son siège contre le caisson M3G !",
      tip: "Vos cotes actuelles donnent une longueur totale conduite de " + g.totalFloorL + " mm et une hauteur de caissons M3 de " + g.m3WallH + " mm.",
    },
    {
      id: "s3", phase: 1, phaseTitle: "Préparation & Gabarits",
      title: "Fabrication des 3 gabarits carton & test cinématique R3",
      duration: "50 min", difficulty: "Facile",
      tools: ["3 cartons rigides double cannelure", "Cutter", "Ruban papier", "Cale bois 50 mm + marqueur"],
      steps: [
        "Découpez un carton de " + g.m1L + " × " + g.m1W + " mm pour M1, puis utilisez la cale de 50 mm plaquée contre les passages de roues pour tracer exactement leurs courbes.",
        "Évidez le centre du carton M1 autour des 2 sièges Rang 3, puis DÉPLOYEZ et REPLIEZ les 2 sièges avec le carton en place.",
        "Agrandissez l'évidement jusqu'à obtenir 15 à 20 mm de marge libre tout autour des charnières, armatures et sangles de tirage.",
        "Préparez de la même façon un gabarit carton pour M2 (" + g.m2TotalW + " × " + g.m2L + " mm) et vérifiez les seuils de portes arrière.",
      ],
      mistake: "Oublier de retrancher 4 à 5 mm sur tout le pourtour extérieur avant de reporter sur le bois : une fois moquetté (+3 mm par bord), le panneau forcerait contre les plastiques.",
      tip: "Gardez vos gabarits carton jusqu'à la fin du projet : ils servent aussi à prédécouper la moquette acoustique sans gaspillage !",
    },

    // PHASE 2
    {
      id: "s4", phase: 2, phaseTitle: "Débit bois & Découpes",
      title: "Débit des 6 bandes droites au rayon découpe GSB",
      duration: "30 min", difficulty: "Facile",
      tools: ["Votre fiche de débit (onglet Plans)", "Panneau " + woodName + " (" + g.panelL + "×" + g.panelW + " mm)"],
      steps: [
        "Achetez 1 seul panneau de " + woodName + " en " + g.panelL + " × " + g.panelW + " mm et présentez votre plan de débit au rayon découpe.",
        "Faites réaliser les 6 coupes transversales droites à la scie à panneaux : " + g.m1L + " mm · " + g.m2L + " mm · " + g.m3TopDepth + " mm · puis 3 bandes de " + g.m3WallH + " mm.",
        "Contrôlez immédiatement la largeur de la bande de réserve restante (" + g.reserveLength + " mm) et chargez les 7 morceaux à plat dans le Scénic sans galerie de toit.",
      ],
      mistake: "Demander des coupes intérieures complexes en GSB (souvent facturées cher ou refusées) : limitez-vous aux 6 coupes droites traversantes.",
      tip: "Les 6 coupes droites sont généralement gratuites ou facturées ~1 €/coupe, et garantissent un équerrage parfait pour vos caissons M3.",
    },
    {
      id: "s5", phase: 2, phaseTitle: "Débit bois & Découpes",
      title: "Découpe en U de M1 et récupération de M1G / M1D",
      duration: "45 min", difficulty: "Moyen",
      tools: ["Scie sauteuse + lame T101B/T101AO", "Perceuse + foret Ø 8 mm", "Serre-joints", "Tréteaux"],
      steps: [
        "Reportez votre gabarit carton M1 (avec retrait périphérique −4 à −5 mm) sur la bande 1 (" + g.m1L + " × " + g.panelW + " mm) et découpez le contour extérieur (largeur " + g.m1W + " mm).",
        "Tracez l'évidement en U (" + g.m1CutL + " × " + g.m1CutW + " mm, laissant une bande arrière de " + g.m1RearBand + " mm et 2 joues de " + g.m1CheekW + " mm).",
        "Sciez proprement cet évidement en conservant intact le rectangle intérieur récupéré !",
        "Refendez ce rectangle intérieur en deux puis dégraissez les chants pour obtenir M1G et M1D aux dimensions exactes : " + g.m1gL + " × " + g.m1gW + " mm.",
        isOptB
          ? "En Option B (Eurobox), la chute haute de la bande 1 est conservée en réserve (aucune porte à couper)."
          : "En Option A (Portes), découpez les 2 portes latérales (" + g.doorW + " × " + g.doorH + " mm) dans la bande haute de la bande 1.",
      ],
      mistake: "Scier trop vite avec un mouvement pendulaire fort sur contreplaqué/OSB : vous arrachez des éclats. Passez en pendulaire 0 ou 1 avec lame denture fine.",
      tip: "Collez du ruban de masquage sur le trait de scie avant de couper : la coupe reste ultra-nette sans échardes.",
    },
    {
      id: "s6", phase: 2, phaseTitle: "Débit bois & Découpes",
      title: "Découpe de M2, des plateaux/parois M3 & trappes supérieures",
      duration: "50 min", difficulty: "Moyen",
      tools: ["Scie sauteuse", "Règle guide + 2 serre-joints", "Foret bois Ø 8 mm", "Râpe + papier abrasif 80/120"],
      steps: [
        "Bande 2 (" + g.m2L + " mm) : coupez M2G et M2D à " + g.m2SingleW + " × " + g.m2L + " mm chacune.",
        "Bande 3 (" + g.m3TopDepth + " mm) : coupez les plateaux M3G et M3D (" + g.m3BoxW + " × " + g.m3TopDepth + " mm) et le pont M3C (" + g.m3CenterW + " × " + g.m3TopDepth + " mm).",
        "À l'intérieur des plateaux M3G et M3D, tracez les 2 trappes supérieures (marge périphérique 45 mm), percez 4 trous Ø 8 mm dans les coins et découpez-les proprement.",
        "Bandes 4, 5 et 6 (H " + g.m3WallH + " mm) : coupez les 4 parois AV/AR (" + g.m3WallW + " × " + g.m3WallH + " mm) et les 2 parois intérieures côté tunnel (" + g.m3InnerDepth + " × " + g.m3WallH + " mm).",
        "Cassez et chanfreinez à 45° (3 mm) TOUS les chants au papier grain 80 — particulièrement les bords intérieurs de M1 autour des sièges Rang 3.",
      ],
      mistake: "Laisser des arêtes vives à 90° autour des sièges Rang 3 : elles cisaillent la moquette acoustique au bout de quelques ouvertures.",
      tip: "Numérotez chaque pièce au crayon sur sa face inférieure (M1G, M2D, M3G-AV…) avant d'attaquer le montage.",
    },

    // PHASE 3
    {
      id: "s7", phase: 3, phaseTitle: "Assemblage mécanique",
      title: isOptB ? "Montage des 2 portiques ouverts M3G & M3D (Option B Eurobox)" : "Montage des 2 caissons fermés M3G & M3D (Option A Portes)",
      duration: "60 min", difficulty: "Moyen",
      tools: ["Perceuse-visseuse", "Foret Ø 3 mm + fraise", "Vis 4×40 mm", "Tasseaux 27×27 mm", "Équerre"],
      steps: [
        "Coupez 8 tronçons verticaux de tasseaux 27×27 mm (longueur " + (g.m3WallH - 10) + " mm) pour assembler solidement les angles intérieurs de M3G et M3D.",
        "Pré-percez (Ø 3 mm) et fraisez les têtes de vis sur les parois AV, AR et intérieure tunnel : vissez en U à fond OUVERT (zéro planche en bas afin de dégager les trappes sol d'origine).",
        "Vissez les plateaux supérieurs M3G et M3D sur le dessus des 3 parois en laissant le bord arrière déborder vers la marche R2.",
        isOptB
          ? "Option B : vissez 2 petits tasseaux guides bas (et 1 butée arrière) à l'intérieur pour guider l'Eurobox 40×30 sans qu'elle ne touche les parois. Côté portière arrière : 100 % ouvert."
          : "Option A : vissez une plinthe basse anti-chute de 20 mm en bas côté portière arrière (évite que les outils roulent dehors à l'ouverture de la porte).",
      ],
      mistake: "Visser dans la tranche d'un panneau de 15 mm sans tasseau d'angle : l'OSB/CP éclate au serrage et prend du jeu avec les vibrations routières.",
      tip: "Gardez les 2 trappes supérieures de côté pour l'instant ; elles seront posées sur leurs charnières piano après le moquettage.",
    },
    {
      id: "s8", phase: 3, phaseTitle: "Assemblage mécanique",
      title: "Pose des feuillures (tasseaux de chevauchement) & renforts M1",
      duration: "35 min", difficulty: "Facile",
      tools: ["Scie à main / sauteuse", "Vis 3,5×25 mm & 4×40 mm", "Équerres plates métal (ou tasseaux plats)"],
      steps: [
        "Sous le bord arrière des plateaux M3G, M3D et du pont M3C, vissez un tasseau 27×27 mm débordant de 25 mm vers l'arrière : c'est la feuillure continue qui soutiendra M2G/M2D.",
        "Sous les deux bords latéraux du pont central M3C, fixez deux tasseaux de repos (ou faites reposer M3C sur deux feuillures débordant de M3G et M3D).",
        "Sous le chant central de M2G, vissez un tasseau 27×27 mm débordant de 25 mm côté droit pour soutenir le chant de M2D (jonction mi-bois sans affaissement).",
        "Renforcez les deux angles arrière intérieurs du cadre U (M1) en sous-face avec des équerres plates encastrées ou un tasseau plat pour rigidifier les joues de " + g.m1CheekW + " mm.",
      ],
      mistake: "Utiliser des vis trop longues qui traversent la face supérieure : pour du bois 15 mm + tasseau 27 mm, limitez-vous à 35 mm depuis le tasseau ou 30 mm depuis le plateau.",
      tip: "Déposez un filet de colle à bois blanche sous chaque tasseau de feuillure avant de visser : rigidité doublée.",
    },
    {
      id: "s9", phase: 3, phaseTitle: "Assemblage mécanique",
      title: "Fixation des pieds intégrés sous M2G / M2D & encoches sangles",
      duration: "30 min", difficulty: "Facile",
      tools: ["Scie sauteuse", "Vis 4×40 mm", "Mètre ruban"],
      steps: [
        "Coupez 4 pieds-tasseaux (2 par demi-trappe M2G et M2D) d'une hauteur exacte de " + g.m2FeetH + " mm (correspondant à votre mesure P7 − 3 mm de mousse).",
        "Positionnez chaque paire de pieds dans les zones planes situées ENTRE les rails métalliques Rang 2 (vérifiez leur écartement directement dans le véhicule avant de visser).",
        "Sur la bande arrière de M1 (entraxe " + g.p12 + " mm), réalisez 2 lumières/encoches propres (35 × 12 mm) à l'aplomb des anneaux arrière du coffre pour faire passer les sangles d'arrimage.",
      ],
      mistake: "Laisser une traverse fixe en bois dans le puits jambes : les pieds doivent être solidaires de M2G et M2D pour libérer 100 % du puits dès qu'on retire la dalle.",
      tip: "Vérifiez que les bords des lumières de passage de sangles sont bien poncés et arrondis pour ne jamais user le nylon.",
    },

    // PHASE 4
    {
      id: "s10", phase: 4, phaseTitle: "Essai à blanc (véhicule)",
      title: "Pose à blanc complète & contrôle de planéité",
      duration: "25 min", difficulty: "Facile",
      tools: ["Niveau à bulle / règle 2 m", "Crayon", "Rabot / papier abrasif 60"],
      steps: [
        "Installez M3G, M3D et M3C dans le creux des pieds par les portières arrière, puis M1 par le hayon, puis M2G/M2D et enfin M1G/M1D.",
        "Posez la règle de 2 m sur toute la longueur (" + g.totalFloorL + " mm) : aucun ressaut supérieur à 2 mm ne doit exister aux jonctions M3/M2/M1.",
        "S'il y a un écart de hauteur, rabotez légèrement ou glissez une cale fine sous les pieds de M2 avant l'étape moquette.",
      ],
      mistake: "Moquetter avant l'essai à blanc ! Une retouche à la scie sauteuse sur un panneau déjà recouvert de moquette abîme immédiatement la finition.",
      tip: "Vérifiez qu'il reste bien 3 à 4 mm d'espace entre chaque panneau bois nu pour absorber l'épaisseur de la moquette.",
    },
    {
      id: "s11", phase: 4, phaseTitle: "Essai à blanc (véhicule)",
      title: "Test cinématique Rang 3 & simulation jambes pliées",
      duration: "20 min", difficulty: "Facile",
      tools: ["Aucun outil"],
      steps: [
        "Retirez M1G et M2G : vérifiez que le retrait se fait d'une seule main sans coincer contre les garnitures.",
        "Tirez la sangle Renault pour déployer complètement le siège Rang 3 gauche : inspectez tout le pourtour de M1 pendant le mouvement (zéro frottement).",
        "Asseyez-vous réellement au Rang 3 et posez vos pieds dans le puits dégagé (" + g.m2L + " mm) : validez le confort des genoux et des chevilles.",
        "Testez le rangement de M1G et M2G derrière le dossier Rang 3 (coffre résiduel de 419 mm). Répétez l'opération côté droit.",
      ],
      mistake: "Tester uniquement siège ouvert ou fermé sans observer le passage intermédiaire des charnières pendant le pivotement.",
      tip: "Si un point effleure le bois pendant la bascule, marquez-le au crayon et rognez 10 mm supplémentaires tout de suite.",
    },
    {
      id: "s12", phase: 4, phaseTitle: "Essai à blanc (véhicule)",
      title: "Vérification sièges AV, portières, console & trappes d'origine",
      duration: "15 min", difficulty: "Facile",
      tools: isOptB ? ["1 bac Eurobox 40×30 (si déjà acheté)"] : ["Aucun outil"],
      steps: [
        "Reculez les deux sièges avant à fond et faites coulisser la console centrale : aucun contact avec M3G, M3D ou M3C.",
        isOptB
          ? "Glissez et sortez l'Eurobox 40×30 par chaque portière arrière ouverte, puis vérifiez que vous ouvrez facilement la trappe de sol d'origine du Scénic par le fond ouvert."
          : "Testez l'ouverture de chaque porte latérale face au panneau et vide-poche de portière arrière, puis soulevez M3G/M3D pour valider l'ouverture des trappes de sol d'origine.",
        "Fermez le hayon et les deux portières arrière pour confirmer zéro frottement sur les joints.",
      ],
      mistake: "Oublier de vérifier l'accès aux trappes latérales du coffre (ampoules feux arrière / cric) et à la prise 12 V.",
      tip: "Une fois cet essai 100 % validé, sortez tous les panneaux sur vos tréteaux : la partie finition va aller très vite !",
    },

    // PHASE 5
    {
      id: "s13", phase: 5, phaseTitle: "Moquettage & Anti-bruit",
      title: "Prédécoupe de la moquette & double encollage néoprène",
      duration: "60 min", difficulty: "Moyen",
      hasGlueTimer: true,
      tools: ["Moquette acoustique 4 m²", "2 bombes colle néoprène ≥ 70 °C", "Cutter lames neuves", "Ciseaux", "Brosse/chiffon"],
      steps: [
        "Dépoussiérez méticuleusement chaque panneau (un bois poussiéreux empêche la néoprène d'adhérer).",
        "Découpez chaque pièce de moquette en prévoyant +4 cm de débord sur TOUS les côtés pour les rabats en sous-face.",
        "Pulvérisez la colle néoprène haute température en couches croisées régulières sur le bois ET sur l'envers de la moquette (double encollage obligatoire).",
        "Laissez gommer 3 à 5 minutes (utilisez le minuteur 4 min ci-dessous !) : la colle ne doit plus poisse au doigt avant de plaquer la moquette du centre vers les bords.",
      ],
      mistake: "Utiliser une colle spray standard (non haute température) : en plein été, l'habitacle dépasse 65 °C et la moquette se décolle en bulles.",
      tip: "Travaillez dans un local ventilé (> 15 °C) et gardez tous les morceaux dans le même sens de poil pour une teinte uniforme au soleil.",
    },
    {
      id: "s14", phase: 5, phaseTitle: "Moquettage & Anti-bruit",
      title: "Rabats soignés, coupes d'angles & agrafage en sous-face",
      duration: "45 min", difficulty: "Moyen",
      tools: ["Cutter lame neuve", "Agrafeuse murale (agrafes 8 mm) ou pointes courtes"],
      steps: [
        "Encollez les chants chanfreinés et une bande de 20 mm en sous-face de chaque panneau, puis rabattez fermement la moquette en tendant bien.",
        "Sur les angles sortants : coupez un petit « V » propre à 45° pour éviter les surépaisseurs disgracieuses ; sur les angles rentrants du U (M1), fendez en diagonale jusqu'au coin.",
        "Sécurisez les rabats en sous-face avec une agrafe tous les 8 cm (en évitant les futures zones de pose de charnières).",
        "Sur M3G et M3D : moquettez séparément les plateaux percés ET les 2 trappes supérieures (ainsi que la face extérieure des portes en Option A). Laissez l'intérieur des caissons en bois clair naturel !",
      ],
      mistake: "Couper la moquette au ras du chant supérieur : elle finit toujours par s'effilocher au frottement des valises.",
      tip: "Une lame de cutter émoussée déchire la feutrine : cassez un segment de lame neuve toutes les 2 pièces.",
    },
    {
      id: "s15", phase: 5, phaseTitle: "Moquettage & Anti-bruit",
      title: "Pose des joints mousse EPDM anti-vibrations",
      duration: "25 min", difficulty: "Facile",
      tools: ["2 rouleaux joint mousse EPDM adhésif 10×5 mm", "Ciseaux"],
      steps: [
        "Collez une bande continue de mousse EPDM sous la base des 3 parois de M3G et M3D (contact silencieux sur la moquette autour des trappes d'origine).",
        "Collez des bandes sous les 4 tasseaux-pieds de M2G/M2D et sous tout le dessous de la bande arrière et des joues de M1.",
        "Collez 2 bandes parallèles de mousse sous M1G et M1D : elles amortiront parfaitement le contact sur le dos plastique/moquette des sièges Rang 3 repliés.",
        "Collez une fine bande sur le dessus des tasseaux de feuillure (M3 → M2 et M2G → M2D) pour supprimer tout risque de claquement sur dos-d'âne.",
      ],
      mistake: "Oublier la mousse sur les feuillures bois-sur-bois : c'est la première source de « rossignols » sur route dégradée.",
      tip: "Dégraissez/dépoussiérez la surface avant de coller la mousse, et appuyez 10 secondes sur chaque bande.",
    },

    // PHASE 6
    {
      id: "s16", phase: 6, phaseTitle: "Quincaillerie & Pose finale",
      title: "Pose des charnières piano, boucles de tirage & loquets",
      duration: "45 min", difficulty: "Moyen",
      tools: ["Visseuse", "Vis 3,5×16 mm / 3,5×25 mm", "Charnières piano", "Loquets plats", "Sangle textile + rondelles"],
      steps: [
        "Vissez les charnières piano des 2 trappes supérieures sur le bord AVANT des plateaux M3G et M3D (ouverture naturelle vers l'avant depuis l'habitacle).",
        "Fabriquez 4 boucles de tirage en sangle polypropylène (longueur 14 cm pliée en 2) et vissez-les avec une rondelle large en sous-face de M1G, M1D et des 2 trappes supérieures M3.",
        isOptB
          ? "Option B : vissez deux pontets/anneaux sur les parois AV et AR côté portière de M3G et M3D pour clipser la sangle rapide anti-sortie devant chaque Eurobox."
          : "Option A : montez les 2 portes latérales sur leurs charnières piano (ouverture vers le bas ou latérale) et posez le loquet anti-ouverture en virage.",
        "Posez les loquets plats / grenouillères reliant M3 ↔ M2, M2G ↔ M2D et M2 ↔ M1.",
      ],
      mistake: "Mettre des poignées métalliques en relief sur le plancher plat : elles gênent le glissement des charges lourdes et font mal aux genoux.",
      tip: "Les boucles en sangle textile noire disparaissent quasiment à plat dans le joint entre panneaux et ne font jamais de bruit.",
    },
    {
      id: "s17", phase: 6, phaseTitle: "Quincaillerie & Pose finale",
      title: "Installation complète dans le Grand Scénic (5–8 minutes)",
      duration: "10 min", difficulty: "Facile",
      tools: ["4 sangles d'arrimage 25 mm", "Tapis caoutchouc puits R2"],
      steps: [
        "1. Glissez M3G par la portière AR gauche et M3D par la portière AR droite dans le creux des pieds, puis posez le pont central M3C.",
        "2. Passez les sangles avant autour des barres acier d'ancrage d'origine Rang 2 (ou vers les anneaux avant du coffre A3/A4) et mettez fermement en tension.",
        "3. Introduisez le cadre arrière M1 par le hayon et sanglez-le solidement aux 2 anneaux arrière du coffre (A1 et A2) à travers ses encoches.",
        "4. Posez M2G puis M2D en appui sur la feuillure arrière de M3, verrouillez les loquets plats, puis emboîtez M1G et M1D sur les sièges Rang 3 repliés.",
      ],
      mistake: "Tendre les sangles de travers ou sur une arête métallique coupante sans protection.",
      tip: "Enroulez l'excédent de sangle et bloquez-le sous un élastique ou Velcro : aucune boucle métallique ne claquera contre la tôle.",
    },
    {
      id: "s18", phase: 6, phaseTitle: "Quincaillerie & Pose finale",
      title: "Validation finale & essai routier anti-bruit",
      duration: "15 min", difficulty: "Facile",
      tools: ["Checklist de l'onglet Validation"],
      steps: [
        "Rendez-vous dans l'onglet « Validation » et passez en revue les 12 points de contrôle de sécurité.",
        "Effectuez un parcours test de 10 minutes incluant ralentisseurs, rond-point et revêtement irrégulier.",
        "Vérifiez que tous les loquets restent bloqués, qu'aucun bruit parasite n'apparaît et que la bascule vers les sièges Rang 3 s'exécute en 15 secondes chrono !",
      ],
      mistake: "Négliger le resserrage des sangles après les 50 premiers kilomètres : la mousse EPDM se tasse légèrement de 1 à 2 mm au début.",
      tip: "Gardez toujours le petit tapis souple roulé dans M3G : il se déroule instantanément sur les rails Rang 2 dès qu'un passager s'assoit au Rang 3.",
    },
  ];
}

// ============================================================================
// LISTE DE COURSES (BOM) STRUCTURÉE PAR ENSEIGNE
// ============================================================================
export function getBomItems(cfg, geo) {
  const euroH = geo.euroboxRec.size === "H12" ? "12" : "17";
  const euroPrice = geo.euroboxRec.size === "H12" ? 20 : 24;
  const panelLabel = cfg.panelSize === "2440" ? "244 × 122 cm" : "250 × 125 cm";

  const items = [
    {
      id: "wood",
      cat: "Bois",
      name: cfg.wood === "osb"
        ? `1× Panneau OSB3 15 mm (${panelLabel})`
        : `1× Panneau Contreplaqué peuplier/pin 15 mm (${panelLabel})`,
      spec: "Épaisseur 15 mm — faire couper les 6 bandes droites en magasin",
      storeGroup: "bricodepot",
      storeLabel: "Brico Dépôt / Leroy Merlin",
      price: cfg.wood === "osb" ? 22 : 47,
    },
    {
      id: "battens",
      cat: "Ossature",
      name: "5× Tasseaux sapin raboté 27 × 27 mm × 2,40 m (12 ml)",
      spec: "Feuillures de chevauchement, angles caissons M3 et pieds M2",
      storeGroup: "bricodepot",
      storeLabel: "Brico Dépôt / Leroy Merlin",
      price: 14,
    },
    {
      id: "carpet",
      cat: "Habillage",
      name: "Moquette / feutrine acoustique auto extensible gris anthracite (4 m²)",
      spec: "Rouleau 2 × 2 m, ép. ~3 mm, coloris anthracite assorti au Scénic 3",
      storeGroup: "norauto",
      storeLabel: "Norauto / ManoMano / Web",
      price: 32,
    },
    {
      id: "glue",
      cat: "Colle",
      name: "2× Aérosols colle néoprène contact HAUTE TEMPÉRATURE ≥ 70 °C (500 ml)",
      spec: "Indispensable pour résister aux étés en voiture (double encollage)",
      storeGroup: "leroy",
      storeLabel: "Leroy Merlin / Norauto",
      price: 26,
    },
    {
      id: "hinges",
      cat: "Quincaillerie",
      name: cfg.storage === "A"
        ? "2× Charnières piano acier zingué 1 m (trappes sup. + portes lat.)"
        : "1× Charnière piano acier zingué 1 m (trappes sup. uniquement)",
      spec: "À recouper à la scie à métaux selon largeur des trappes",
      storeGroup: "leroy",
      storeLabel: "Leroy Merlin / Brico Dépôt",
      price: cfg.storage === "A" ? 10 : 7,
    },
    {
      id: "latches",
      cat: "Verrouillage",
      name: cfg.storage === "A"
        ? "8× Loquets plats / grenouillères à levier (panneaux + 2 portes)"
        : "6× Loquets plats / grenouillères à levier (liaisons panneaux)",
      spec: "Verrouillage amovible sans outil entre M3, M2 et M1",
      storeGroup: "leroy",
      storeLabel: "Leroy Merlin / Action / Web",
      price: cfg.storage === "A" ? 14 : 11,
    },
    {
      id: "screws",
      cat: "Visserie",
      name: "Vis bois tête fraisée 3,5×25 mm + 4×40 mm (200 pcs) + rondelles",
      spec: "Tête fraisée obligatoire pour rester affleurant sous la moquette",
      storeGroup: "bricodepot",
      storeLabel: "Brico Dépôt / Action",
      price: 7,
    },
    {
      id: "foam",
      cat: "Anti-bruit",
      name: "2× Rouleaux joint mousse EPDM adhésif 10 × 5 mm (12 ml total)",
      spec: "Sous tous les points d'appui bois/tôle/plastique et feuillures",
      storeGroup: "action",
      storeLabel: "Action / Brico Dépôt",
      price: 6,
    },
    {
      id: "straps",
      cat: "Arrimage",
      name: "4× Sangles d'arrimage 25 mm × 2,5 m (LC ≥ 250 daN)",
      spec: "Arrimage obligatoire M1 et M3 sur anneaux et ancrages d'origine",
      storeGroup: "action",
      storeLabel: "Action / Norauto / Brico Dépôt",
      price: 12,
    },
    {
      id: "pulls",
      cat: "Finition",
      name: "2 m sangle polypropylène (poignées) + tapis caoutchouc puits R2",
      spec: "Boucles discrètes de préhension + protection chaussures sur rails R2",
      storeGroup: "action",
      storeLabel: "Action",
      price: 9,
    },
  ];

  if (cfg.storage === "B") {
    items.push({
      id: "eurobox",
      cat: "Rangement",
      name: `2× Bacs norme Europe (Eurobox) 40 × 30 × H ${euroH} cm`,
      spec: `Orientés 30 cm dans le sens AV/AR · adaptés à votre P9 (${geo.usableBoxH} mm utiles)`,
      storeGroup: "leroy",
      storeLabel: "Leroy Merlin / Castorama",
      price: euroPrice,
    });
  }

  if (cfg.includeTools) {
    items.push(
      {
        id: "t_jigsaw",
        cat: "Outillage",
        name: "Scie sauteuse filaire 400–550 W premier prix + lames bois (T101B/AO)",
        spec: "Modèle entrée de gamme suffisant pour 1 panneau 15 mm",
        storeGroup: "leroy",
        storeLabel: "Leroy Merlin (16,90 €) / Action",
        price: 26,
      },
      {
        id: "t_drill",
        cat: "Outillage",
        name: "Perceuse-visseuse premier prix + kit forets bois & embouts",
        spec: "Filaire ou sans fil 20 V d'entrée de gamme",
        storeGroup: "bricodepot",
        storeLabel: "Brico Dépôt / Lidl Parkside",
        price: 35,
      },
      {
        id: "t_hand",
        cat: "Outillage",
        name: "Cutter 18 mm, mètre 5 m, équerre, crayon, abrasif grain 80/120",
        spec: "Petits consommables d'atelier (+ cartons de récupération 0 €)",
        storeGroup: "action",
        storeLabel: "Action / Brico Dépôt",
        price: 11,
      }
    );
  }

  return items;
}

export const CHECKLIST_GROUPS = [
  {
    title: "Arrimage & comportement dynamique (Critique sécurité)",
    critical: true,
    items: [
      { id: "c1", critical: true, label: "Caissons avant M3G & M3D sanglés sans jeu (test de secousse énergique)." },
      { id: "c2", critical: true, label: "Cadre arrière M1 sanglé tendu sur les anneaux coffre A1/A2 (zéro arête coupante)." },
      { id: "c3", critical: true, label: "Tous les loquets inter-panneaux (M3↔M2, M2G↔M2D, M2↔M1) verrouillés." },
      { id: "c4", critical: true, label: "Retenue latérale vérifiée : loquets portes (Opt. A) ou sangles Eurobox (Opt. B) bloqués." },
      { id: "c5", critical: false, label: "Essai routier 10 min (dos-d'âne + route dégradée) : zéro grincement ni claquement." },
    ],
  },
  {
    title: "Cinématique Rang 3, ouvrants & confort",
    critical: false,
    items: [
      { id: "c6", critical: false, label: "Fermeture fluide du hayon et des 2 portières arrière sans frottement de joint." },
      { id: "c7", critical: false, label: "Course complète des 2 sièges avant et de la console centrale coulissante libre." },
      { id: "c8", critical: true, label: "Déploiement complet des 2 sièges Rang 3 : clic de verrouillage audible, zéro arrachement moquette." },
      { id: "c9", critical: false, label: "Test réel d'un passager au Rang 3 (jambes pliées dans le puits) + M1G/M2G sanglées dans le coffre." },
    ],
  },
  {
    title: "Conformité VP (France) & accès d'origine",
    critical: true,
    items: [
      { id: "c10", critical: true, label: "Ceintures de sécurité, boucles, enrouleurs et ISOFIX (R2 & R3) 100 % libres et fonctionnels." },
      { id: "c11", critical: false, label: "Accès validé aux 2 trappes de sol d'origine, trappes latérales coffre (feux/cric) et prise 12 V." },
      { id: "c12", critical: true, label: "Rétrovision dégagée, PTAC (F.2) respecté, zéro perçage caisse, aucun 230 V ni gaz fixe." },
    ],
  },
];

export const GALLERY_ITEMS = [
  {
    id: 0, tag: "Visuel 1 · Généré", kind: "done",
    src: "assets/img1_vue_hayon_plancher_plat.jpg",
    title: "Vue arrière depuis le hayon ouvert (mode plancher plat)",
    desc: "Découpage exact 3 zones, moquette anthracite, tablettes aviation avant, sangles sur anneaux d'origine.",
  },
  {
    id: 1, tag: "Visuel 1 bis · Angle 3/4", kind: "done",
    src: "assets/img1_vue_hayon_3q.jpg",
    title: "Variante 3/4 arrière hayon levé",
    desc: "Perspective d'entrée coffre montrant l'affleurement au seuil et les sangles de tirage des trappes R3.",
  },
  {
    id: 2, tag: "Visuel 3 · Généré", kind: "done",
    src: "assets/img3_vue_eclatee_puzzle.jpg",
    title: "Vue éclatée 3D de l'assemblage « puzzle »",
    desc: "Superposition par couches : caisse nue + R3 repliés, caissons bois clair + sangles, dalles moquettées à tasseaux. (Note : seuls les caissons AV M3 existent en réel ; l'arrière reste fin à +21 mm.)",
  },
  {
    id: 3, tag: "Visuel 7 · Plan CAD 2D", kind: "done",
    src: "assets/img7_plan_technique_2d.png",
    title: "Plan technique 2D (vue de dessus cotée)",
    desc: "7 modules, passages de roues (1 088 mm), trappes sol d'origine, jeux bascule R3 et 6 points d'arrimage.",
  },
  {
    id: 4, tag: "Plan CAD · Débit bois", kind: "bonus",
    src: "assets/plan_debit_bois_2500x1250.png",
    title: "Plan de débit statique de référence (2 500 × 1 250 mm)",
    desc: "Toutes les pièces dans 1 seul panneau ép. 15 mm (voir aussi le plan de débit SVG dynamique ci-dessus !).",
  },
  {
    id: 5, tag: "Plan CAD · Cinématique", kind: "bonus",
    src: "assets/coupe_longitudinale_cinematique.png",
    title: "Coupe longitudinale — Plancher plat vs Rang 3 déployé",
    desc: "Dégagement jambes pliées ~410–460 mm et rangement des dalles dans les 419 mm de coffre résiduel.",
  },
];

export const VISUAL_PROMPTS = [
  {
    id: "p2", tag: "Visuel 2 · Prompt verrouillé sur Visuel 1",
    title: "Gros plan 2 sièges Rang 3 (1 déployé, 1 replié + puits jambes libéré)",
    prompt: "Photorealistic DSLR close-up interior photograph (16:9), matching the exact same silver-grey Renault Grand Scénic 3 (7-seater) dark anthracite interior, natural overcast daylight, and dark charcoal automotive acoustic carpet as the reference image. View from the open rear side/tailgate three-quarter angle focusing on the two 3rd-row trunk seats: the LEFT 3rd-row dark grey fabric seat is fully deployed upright with headrest raised and seatbelt clear, while the RIGHT 3rd-row seat remains folded flat cleanly concealed beneath its flush dark charcoal carpeted cover hatch with a small black webbing pull-tab. Around the deployed left 3rd-row seat base, clearly show the 15-20 mm pivot clearance gap with neatly chamfered, dark-carpet-wrapped edges of the rear U-frame (no rubbing or pinched fabric). Crucially, directly in front of the deployed left 3rd-row seat cushion, the left middle removable floor hatch has been taken out, exposing a deep open leg-well space (~41 cm deep) lined with a neat dark rubber protective mat over the original floor rails, clearly providing ample room for a passenger's folded legs and feet, while the right half of the floor remains completely flat and closed. Clean light-wood rabbet overlap edge subtly visible only on the exposed vertical lip of the open leg-well recess. Strictly no text, no labels, no arrows, no watermarks.",
  },
  {
    id: "p4", tag: "Visuel 4 · Prompt verrouillé sur Visuel 1",
    title: "Portière arrière ouverte — Creux des pieds (Option A portes)",
    prompt: "Photorealistic DSLR photograph (16:9), matching the exact same silver-grey Renault Grand Scénic 3 (7-seater) dark anthracite interior trim, dark charcoal acoustic carpet floor, and neutral overcast natural daylight as the reference image. View looking straight in through the wide-open rear left passenger door into the Row 2 footwell area directly behind the driver's front seat (front seat comfortably reclined in normal driving position with clear gap, completely unobstructed). Built neatly inside the footwell under the flush dark charcoal carpeted flat floor sits an integrated DIY wooden storage cabinet whose outer frame matches the dark charcoal carpet. Its side hinged door (mounted on a slim zinc piano hinge with a small matte black push-lock latch) is swung cleanly open toward the viewer, revealing clean light natural birch/OSB wood interior walls neatly storing rolled black tie-down straps, a compact socket tool roll, work gloves, and a first-aid pouch, with an open bottom frame hint showing preservation of the car's original floor storage trap underneath. Clean crisp DIY craftsmanship, authentic door sill and B-pillar details. Strictly no text, no labels, no watermarks.",
  },
  {
    id: "p5", tag: "Visuel 5 · Prompt verrouillé sur Visuel 1",
    title: "Portière arrière ouverte — Creux des pieds (Option B Eurobox)",
    prompt: "Photorealistic DSLR photograph (16:9), exact same camera angle, open rear left passenger door framing, silver-grey Renault Grand Scénic 3 dark anthracite interior, front driver seat position, and neutral natural daylight as Visual 4 and the reference image. Instead of a hinged cabinet door, the integrated DIY structural wooden portal beneath the flush dark charcoal carpeted flat floor is completely open on the side, lined inside with neat light natural plywood/OSB walls and low wooden guide rails. A sturdy dark grey industrial polypropylene 40x30x17 cm Eurobox storage crate (open handles, neatly filled with orange/black tie-down straps, compact camping gear, and hand tools) is slid halfway out smoothly through the open rear door opening, with an unclipped black safety retention strap resting neatly to the side, revealing the car's original OEM floor storage hatch visible directly underneath the open-bottom wooden portal. Clean realistic lighting and textures. Strictly no text, no brand logos, no labels, no watermarks.",
  },
  {
    id: "p6", tag: "Visuel 6 · Prompt verrouillé sur Visuel 1",
    title: "Vue de dessus — Trappes supérieures ouvertes (double fond)",
    prompt: "Photorealistic DSLR high-angle top-down interior photograph (16:9), matching the exact same Renault Grand Scénic 3 dark anthracite cabin, folding aviation trays on the backs of the two front seats, dark charcoal acoustic carpet flat floor, and neutral natural daylight as the reference image. Camera positioned inside the rear cabin looking steeply downward toward the front section of the modular flat floor right behind the two front seats and sliding center console. Both rectangular top-access floor hatches (left and right above the Row 2 footwell boxes) are swung open upward on discreet slim silver steel piano hinges along their front edges, each fitted with a small black woven nylon pull-loop tab. Inside the two open compartments, clean raw light-wood birch/OSB interior partitions are revealed, neatly organized with folded microfiber cloths, jumper cables, a compact air compressor, and neatly coiled black ratchet straps, while the rest of the modular floor behind them stays flush and dark charcoal carpeted. Realistic natural shadows and carpet weave. Strictly no text, no labels, no watermarks.",
  },
];

export const ANCHOR_POINTS = {
  A1: { id: "A1", name: "Anneau d'arrimage coffre ARG", desc: "Passez une sangle courte (25 mm) dans la lumière arrière gauche de M1 jusqu'à l'anneau chrome d'origine près du seuil. Mettre en tension franche vers l'arrière/bas." },
  A2: { id: "A2", name: "Anneau d'arrimage coffre ARD", desc: "Symétrique à A1 côté droit : bloque définitivement le cadre U (M1) en translation latérale et longitudinale." },
  A3: { id: "A3", name: "Anneau d'arrimage coffre AVG", desc: "Relie la face arrière du caisson M3G (et l'avant de la joue M1) vers l'anneau avant gauche du coffre pour empêcher tout glissement vers l'avant en freinage d'urgence." },
  A4: { id: "A4", name: "Anneau d'arrimage coffre AVD", desc: "Symétrique à A3 côté droit pour solidariser M3D et la joue droite de M1." },
  R1: { id: "R1", name: "Barre d'ancrage acier avant Rang 2 (Gauche)", desc: "Sans rien dévisser ni percer : bouclez une sangle autour de la barre d'ancrage d'origine du siège R2 gauche pour plaquer le caisson M3G au sol." },
  R2: { id: "R2", name: "Barre d'ancrage acier avant Rang 2 (Droite)", desc: "Symétrique à R1 côté droit pour plaquer fermement le caisson M3D dans le creux des pieds." },
};
