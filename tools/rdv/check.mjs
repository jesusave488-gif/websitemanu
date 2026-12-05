// Vérifie l'étude de cas RDV aux 4 largeurs : débordement horizontal, erreurs console, captures pleine page.
// Usage : node tools/rdv/check.mjs [url] [dossier de sortie]
import { chromium } from "playwright-core";
import { mkdir } from "node:fs/promises";

const URL = process.argv[2] ?? "http://localhost:3000/fr/projets/rdv-the-app";
const OUT = process.argv[3] ?? "reference/rdv-the-app/verifications";
const EDGE = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
await mkdir(OUT, { recursive: true });

const browser = await chromium.launch({ executablePath: EDGE });
for (const width of (process.env.WIDTHS ?? "390,768,1440").split(",").map(Number)) {
  const ctx = await browser.newContext({ viewport: { width, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(URL, { waitUntil: "networkidle" });
  // Fait apparaître les blocs animés et charge les images différées.
  await page.evaluate(async () => {
    document.querySelectorAll(".rv").forEach((el) => el.classList.add("in"));
    for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
    window.scrollTo(0, 0);
    // Force le chargement des images différées, puis attend qu'elles soient toutes prêtes.
    document.querySelectorAll("img[loading=lazy]").forEach((img) => (img.loading = "eager"));
    await Promise.all([...document.images].map((img) => (img.complete ? null : new Promise((r) => { img.onload = img.onerror = r; }))));
  });
  await page.waitForTimeout(800);
  const broken = await page.evaluate(() => [...document.images].filter((i) => !i.naturalWidth).map((i) => i.currentSrc || i.src));
  if (broken.length) console.log("Images non chargées :", broken.join(", "));
  const overflow = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const html = document.documentElement; html.style.overflowX = "visible"; document.body.style.overflowX = "visible";
    const wide = [...document.querySelectorAll("body *")].filter((el) => {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.right <= vw + 1) return false;
      for (let p = el.parentElement; p; p = p.parentElement) {
        const o = getComputedStyle(p).overflowX;
        if ((o === "hidden" || o === "clip") && p.getBoundingClientRect().right <= vw + 1) return false;
      }
      return true;
    }).slice(0, 5).map((el) => `${el.tagName.toLowerCase()}.${[...el.classList].join(".")} → ${Math.round(el.getBoundingClientRect().right)}`);
    const sw = html.scrollWidth;
    html.style.overflowX = ""; document.body.style.overflowX = "";
    return { vw, sw, wide };
  });
  // Au-delà de ~16 000 px, la capture pleine page échoue ou se répète : voir slices.mjs.
  const tall = await page.evaluate(() => document.body.scrollHeight);
  if (tall < 16000) await page.screenshot({ path: `${OUT}/page-${width}.png`, fullPage: true });
  console.log(`${width}px  contenu=${overflow.sw}/${overflow.vw}  ${overflow.wide.join(" | ") || "aucun débordement"}  erreurs=${errors.length ? errors.join(" ; ") : 0}`);
  await ctx.close();
}
await browser.close();
