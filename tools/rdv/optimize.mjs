// Convertit les captures brutes (reference/rdv-the-app/) en WebP optimisés pour la page (public/projects/rdv-the-app/).
// Usage : node tools/rdv/optimize.mjs
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const SRC = "reference/rdv-the-app";
const OUT = "public/projects/rdv-the-app";
await mkdir(`${OUT}/app`, { recursive: true });
await mkdir(`${OUT}/studio`, { recursive: true });

const jobs = [];
// Écrans de l'app : 780 px de large (2× l'affichage max ~390 px).
for (const n of ["bienvenue", "aujourdhui", "pause", "bible", "medite", "visle", "partager", "journal", "archives", "communaute"]) {
  jobs.push(sharp(`${SRC}/captures/app-${n}.png`).resize({ width: 780 }).webp({ quality: 82 }).toFile(`${OUT}/app/${n}.webp`));
}
// Studio : 2400 px de large pour le grand écran, 1200 px pour les vignettes.
for (const n of ["calendrier", "editeur", "communaute", "accueil"]) {
  jobs.push(sharp(`${SRC}/captures/studio-${n}.png`).resize({ width: 2400 }).webp({ quality: 80 }).toFile(`${OUT}/studio/${n}.webp`));
}
for (const n of ["ligue", "cantiques", "medias", "statistiques"]) {
  jobs.push(sharp(`${SRC}/captures/studio-${n}.png`).resize({ width: 1200 }).webp({ quality: 80 }).toFile(`${OUT}/studio/${n}.webp`));
}
// Relecture & publication : barre du haut de l'éditeur (bouton « Envoyer en relecture »).
jobs.push(sharp(`${SRC}/captures/studio-editeur.png`).extract({ left: 0, top: 0, width: 2880, height: 1180 }).resize({ width: 1200 }).webp({ quality: 80 }).toFile(`${OUT}/studio/relecture.webp`));
// Affiche de la vidéo.
jobs.push(sharp(`${SRC}/video/poster.png`).webp({ quality: 80 }).toFile(`${OUT}/video/poster.webp`));
const res = await Promise.all(jobs);
console.log(res.length, "images");

// Recadrages pour les cartes « décisions » (captures @3x : 1170 px de large).
await mkdir(`${OUT}/details`, { recursive: true });
const crops = [
  ["etapes", "app-pause", { left: 0, top: 90, width: 1170, height: 560 }],
  ["livre", "app-medite", { left: 0, top: 1500, width: 1170, height: 780 }],
  ["ligue", "app-communaute", { left: 0, top: 120, width: 1170, height: 560 }],
  ["verset", "app-visle", { left: 0, top: 2280, width: 1170, height: 930 }],
  ["logo", "app-bienvenue", { left: 30, top: 60, width: 420, height: 300 }],
];
for (const [name, src, box] of crops) {
  await sharp(`${SRC}/captures/${src}.png`).extract(box).resize({ width: Math.min(box.width, 900) }).webp({ quality: 84 }).toFile(`${OUT}/details/${name}.webp`);
}
console.log("recadrages ok");
