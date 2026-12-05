// Mesures clés de l'étude de cas : hauteur de la section 4 étapes, téléphone fixe, trio du hero,
// et étape active quand le texte de chaque étape est centré à l'écran.
// Usage : node tools/rdv/measure.mjs [url]
import { chromium } from "playwright-core";

const URL = process.argv[2] ?? "http://localhost:3000/fr/projets/rdv-the-app";
const browser = await chromium.launch({ executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" });

for (const [width, height] of [[1440, 900], [1920, 940]]) {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.goto(URL, { waitUntil: "networkidle" });
  const info = await page.evaluate(() => {
    const section = document.getElementById("rdv-steps").closest("section");
    const stage = document.querySelector("ol + div > div");
    const trio = document.querySelector("[role=img]");
    const container = trio.closest("header").firstElementChild;
    const t = trio.getBoundingClientRect();
    return {
      section: Math.round(section.offsetHeight),
      stage: Math.round(stage.getBoundingClientRect().height),
      trio: Math.round(t.width),
      trioRight: Math.round(t.right),
      container: Math.round(container.getBoundingClientRect().width),
      viewport: document.documentElement.clientWidth,
    };
  });
  const sync = [];
  for (const step of await page.$$("[data-step-text]")) {
    await step.evaluate((el) => {
      const box = el.getBoundingClientRect();
      window.scrollBy({ top: box.top + box.height / 2 - innerHeight / 2, behavior: "instant" });
    });
    await page.waitForTimeout(1000);
    sync.push(
      await page.evaluate(() => {
        const stage = document.querySelector("ol + div > div");
        const on = [...stage.children].findIndex((d) => getComputedStyle(d).opacity === "1");
        const box = stage.getBoundingClientRect();
        return `${on}@${Math.round(box.top)}-${Math.round(box.bottom)}`;
      }),
    );
  }
  console.log(width, JSON.stringify(info), "étape active (texte centré) :", sync.join(" "));
  await page.close();
}
await browser.close();
