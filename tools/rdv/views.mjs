// Captures de la fenêtre à des endroits précis de la page (bas de page, téléphone fixe, vidéo).
import { chromium } from "playwright-core";
const URL = process.argv[2] ?? "http://localhost:3000/fr/projets/rdv-the-app";
const OUT = process.argv[3] ?? "reference/rdv-the-app/verifications/v2";
const browser = await chromium.launch({ executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(URL, { waitUntil: "networkidle" });
await page.evaluate(() => { document.documentElement.style.scrollBehavior = "auto"; document.querySelectorAll(".rv").forEach((e) => e.classList.add("in")); document.querySelectorAll("img[loading=lazy]").forEach((i) => (i.loading = "eager")); });
const shotAt = async (y, name) => { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(1300); await page.screenshot({ path: `${OUT}/${name}.png` }); };
// Étapes : le milieu de chaque bloc de texte au centre de l'écran.
const steps = await page.$$eval("ol li[data-index]", (els) => els.map((e) => e.getBoundingClientRect().top + scrollY + e.offsetHeight / 2));
for (let i = 0; i < steps.length; i++) await shotAt(steps[i] - 450, `sticky-${i + 1}`);
const vid = await page.$eval("#rdv-video", (e) => e.getBoundingClientRect().top + scrollY);
await shotAt(vid - 60, "video");
await shotAt(await page.evaluate(() => document.body.scrollHeight), "bas-de-page");
await browser.close();
console.log("ok");
