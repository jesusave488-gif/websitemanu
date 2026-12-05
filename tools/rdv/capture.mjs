// Captures haute définition du prototype RDV The App (version en ligne), pour l'étude de cas.
// Usage : node tools/rdv/capture.mjs
// Sortie : reference/rdv-the-app/captures/ (fichiers bruts, non publiés).
// Utilise le navigateur Edge déjà installé (playwright-core, aucun téléchargement).
import { chromium } from "playwright-core";
import { mkdir, writeFile } from "node:fs/promises";

const BASE = "https://rdvthebook.vercel.app";
const OUT = "reference/rdv-the-app/captures";
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";

const phoneScreens = ["aujourdhui", "pause", "bible", "medite", "visle", "partager", "journal", "archives", "communaute"];
const studioPages = ["accueil", "calendrier", "editeur", "ligue", "cantiques", "medias", "statistiques", "communaute"];

await mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: EDGE });
const report = [];

// Repère les éléments à signaler : « 3 min » et ce qui ressemble à une donnée personnelle réelle.
async function audit(page, name) {
  const text = await page.evaluate(() => document.body.innerText);
  const flags = [];
  if (/\b3\s?min/i.test(text)) flags.push("« 3 min » visible");
  const emails = text.match(/[\w.+-]+@[\w-]+\.[\w.]+/g) ?? [];
  if (emails.length) flags.push("e-mails : " + [...new Set(emails)].join(", "));
  const phones = text.match(/\+?\d[\d\s]{8,}\d/g) ?? [];
  if (phones.length) flags.push("numéros : " + [...new Set(phones.map((p) => p.trim()))].slice(0, 5).join(" | "));
  report.push({ name, flags });
}

// 1. Téléphones : 390 × 844, facteur 3, page entière (mode capture du prototype).
const phone = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3 });
for (const screen of phoneScreens) {
  const page = await phone.newPage();
  await page.goto(`${BASE}/application?capture=1&screen=${screen}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${OUT}/app-${screen}.png`, fullPage: true });
  await audit(page, `app-${screen}`);
  await page.close();
}

// 2. Écran d'accueil de l'app : il s'affiche dans le téléphone de la page /application.
const wide3 = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 3 });
{
  const page = await wide3.newPage();
  await page.goto(`${BASE}/application`, { waitUntil: "networkidle" });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: `${OUT}/app-bienvenue.png`, clip: { x: 530, y: 93, width: 367, height: 822 } });
  await audit(page, "app-bienvenue");
  await page.close();
}

// 3. Studio : 1440 × 900, facteur 2 (vue de l'écran, sans défilement).
const studio = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
for (const name of studioPages) {
  const page = await studio.newPage();
  await page.goto(`${BASE}/${name}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${OUT}/studio-${name}.png` });
  await audit(page, `studio-${name}`);
  await page.close();
}

await browser.close();
await writeFile(`${OUT}/rapport.json`, JSON.stringify(report, null, 2));
for (const r of report) console.log(r.name.padEnd(22), r.flags.join(" ; ") || "ok");
