# Grand Scénic 3 — Atelier Modulaire (Application Web Interactive)

Application web structurée (PC + Smartphone) pour concevoir, mesurer, débiter et assembler un aménagement **100 % amovible (statut VP France conservé, zéro perçage)** dans un **Renault Grand Scénic 3 1.5 dCi (version 7 places)** après dépose des 3 sièges de 2ᵉ rangée.

**Application en ligne (GitHub Pages) :** https://axeldelaro.github.io/grand-scenic-3-amenagement/

## Architecture applicative (6 vues dédiées)
1. **Tableau de bord (`#accueil`)** — Suivi d'avancement global en 4 jalons, **simulateur SVG interactif des 4 configurations** (Plancher plat / 1 siège Rang 3 + chargement long / 2 sièges Rang 3 + puits jambes pliées / Accès trappes sol d'origine), cadre légal VP et 5 points critiques.
2. **Mesures 12 points (`#mesures`)** — **Assistant guidé mobile (1 point par carte avec boutons ±1/±5 mm)** ou saisie tableau PC, **schéma SVG interactif surlignant la cote active (`P1`–`P12`)**, diagnostics automatiques (panneau unique, stockage derrière R3 ≤ 419 mm, Eurobox H17 vs H12) et fiche de coupes GSB copiable.
3. **Plans & Galerie (`#plans`)** — **Plan de débit SVG dynamique recalculé au millimètre selon vos propres mesures** (cliquable pièce par pièce avec fiche technique détaillée), comparatif Option A vs Option B, galerie HD avec Lightbox native (`<dialog>`) et 4 prompts IA verrouillés sur le Visuel 1.
4. **Tutoriel atelier (`#atelier`)** — **Guide interactif en 6 phases / 18 étapes** injectant automatiquement vos cotes personnalisées et votre choix Option A/B, erreurs à éviter, astuces pro et **minuteur intégré 4 min pour le gommage de la colle néoprène**.
5. **Courses & BOM (`#achats`)** — Configurateur complet (Option A/B, OSB3/Contreplaqué, outillage premier prix), **filtres par enseigne** (Brico Dépôt, Leroy Merlin/Castorama, Action, Norauto/Web), cases à cocher et suivi du **budget réel payé** vs estimé + bilan masse vs 3 sièges déposés.
6. **Sécurité & Route (`#validation`)** — **Schéma SVG interactif des 6 points d'arrimage sans perçage**, checklist de 12 contrôles (avec points critiques sécurité) et mémo quotidien (bascule 15 s, trappes d'origine, dépose 5–8 min).

## Ergonomie PC & Smartphone
- **Desktop :** barre latérale persistante avec progression temps réel et badges par onglet.
- **Smartphone :** barre d'onglets native en bas d'écran (`Bottom Tab Bar`), mode guidé mesure au pouce et filtres magasins.
- **Persistance & Transfert :** sauvegarde automatique `localStorage` + **Export / Import JSON (`PC ↔ Mobile`)** + mode **Imprimer / PDF** intégré.
