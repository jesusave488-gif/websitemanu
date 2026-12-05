// Vérifie la section à téléphone fixe : captures de la fenêtre à plusieurs positions de défilement.
import { chromium } from "playwright-core";
const browser = await chromium.launch({ executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(process.argv[2] ?? "http://localhost:3000/fr/projets/rdv-the-app", { waitUntil: "networkidle" });
await page.evaluate(() => { document.documentElement.style.scrollBehavior = "auto"; document.querySelectorAll("img[loading=lazy]").forEach((i) => (i.loading = "eager")); });
const top = await page.evaluate(() => document.getElementById("rdv-journey").getBoundingClientRect().top + scrollY);
const steps = await page.$$eval("ol li[data-index]", (els) => els.map((e) => e.getBoundingClientRect().top + scrollY + e.offsetHeight / 2));
for (let i = 0; i < steps.length; i++) {
  await page.evaluate((y) => window.scrollTo(0, y - 450), steps[i]);
  await page.waitForTimeout(1200);
  await page.screenshot({ path: `reference/rdv-the-app/verifications/sticky-${i + 1}.png` });
}
console.log("section à", Math.round(top), "étapes", steps.map(Math.round).join(", "));
await browser.close();
