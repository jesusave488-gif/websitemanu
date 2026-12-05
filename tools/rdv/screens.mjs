// Écrans « vivants » : à partir des captures pleine hauteur (1170 px de large, @3x),
// sépare la barre d'état (44 pt) du contenu, pour les replacer dans la coque iPhone
// avec un vrai espace en haut et un contenu qui défile.
// Usage : node tools/rdv/screens.mjs
import sharp from "sharp";
import { mkdir } from "node:fs/promises";

const SRC = "reference/rdv-the-app/captures";
const OUT = "public/projects/rdv-the-app/screens";
const STATUS = 132; // 44 pt × 3
const WIDTH = 780; // @2x d'un écran de 390 pt
await mkdir(OUT, { recursive: true });

for (const name of ["aujourdhui", "medite", "journal", "pause", "bible", "visle"]) {
  const file = `${SRC}/app-${name}.png`;
  const { width, height } = await sharp(file).metadata();
  await sharp(file).extract({ left: 0, top: 0, width, height: STATUS }).resize({ width: WIDTH }).webp({ quality: 90 }).toFile(`${OUT}/${name}-statut.webp`);
  const out = await sharp(file).extract({ left: 0, top: STATUS, width, height: height - STATUS }).resize({ width: WIDTH }).webp({ quality: 80 }).toFile(`${OUT}/${name}.webp`);
  console.log(name, out.width, out.height, Math.round(out.size / 1024) + " ko");
}
