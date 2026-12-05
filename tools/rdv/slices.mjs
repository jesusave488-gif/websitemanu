// Captures par tranches (évite la limite ~16 384 px des captures pleine page).
// Usage : node tools/rdv/slices.mjs [url] [dossier] (WIDTHS="390,768")
import { chromium } from "playwright-core";
import { mkdir } from "node:fs/promises";
const URL = process.argv[2] ?? "http://localhost:3000/fr/projets/rdv-the-app";
const OUT = process.argv[3] ?? "reference/rdv-the-app/verifications/v2/tranches";
await mkdir(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" });
for (const width of (process.env.WIDTHS ?? "390,768").split(",").map(Number)) {
  const page = await browser.newPage({ viewport: { width, height: 3000 } });
  await page.goto(URL, { waitUntil: "networkidle" });
  await page.evaluate(async () => {
    document.querySelectorAll(".rv").forEach((el) => el.classList.add("in"));
    document.querySelectorAll("img[loading=lazy]").forEach((img) => (img.loading = "eager"));
    for (let y = 0; y < document.body.scrollHeight; y += 1500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); }
    await Promise.all([...document.images].map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; }))));
  });
  const total = await page.evaluate(() => document.body.scrollHeight);
  for (let i = 0, y = 0; y < total; i++, y += 3000) {
    await page.evaluate((y) => window.scrollTo(0, y), y);
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${OUT}/${width}-${String(i).padStart(2, "0")}.png` });
  }
  console.log(width, total);
  await page.close();
}
await browser.close();
