// Coque iPhone des écrans qui défilent (module léger : importé aussi côté client).
// Coque issue des Apple Design Resources : voir la note en tête de rdv.ts.

const BASE = "/projects/rdv-the-app";

/**
 * Coque iPhone vide + barre d'état, pour les écrans qui défilent.
 * Écran : 390 × 848 pt. La barre d'état (44 pt) est descendue de 13 pt pour s'aligner
 * sur la Dynamic Island ; le contenu commence à 54 pt, comme sur un vrai iPhone.
 */
export const phone = {
  frame: { src: `${BASE}/mockups/iphone-cadre-video.webp`, width: 1350, height: 2760 },
  // Zone de l'écran dans la coque (en % de la coque), d'après iphone-cadre-video.json.
  screen: { left: 5.33, top: 2.5, width: 89.33, height: 95 },
  status: { src: `${BASE}/screens/statut.webp`, width: 780, height: 88 },
  screenPt: { width: 390, height: 848, statusTop: 13, contentTop: 54 },
};
