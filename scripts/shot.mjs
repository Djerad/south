import { chromium } from "playwright";

const url = process.argv[2];
const width = parseInt(process.argv[3] ?? "1120", 10);
const height = parseInt(process.argv[4] ?? "2000", 10);
const out = process.argv[5] ?? "/tmp/shot.png";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(500);
// scroll through the whole page first so whileInView animations have
// already fired before the stitched full-page screenshot is taken
await page.evaluate(async () => {
  const step = window.innerHeight;
  const max = document.body.scrollHeight;
  for (let y = 0; y < max; y += step) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 120));
  }
  window.scrollTo(0, 0);
});
await page.waitForTimeout(500);
await page.screenshot({ path: out, fullPage: true });
await browser.close();
console.log("saved", out);
