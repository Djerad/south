import { chromium } from "playwright";

const url = process.argv[2];
const width = parseInt(process.argv[3] ?? "1024", 10);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height: 900 } });
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(200);

const result = await page.evaluate(() => {
  const vw = document.documentElement.clientWidth;
  const all = Array.from(document.querySelectorAll("*"));
  const offenders = [];
  for (const el of all) {
    const rect = el.getBoundingClientRect();
    if (rect.right > vw + 1 || rect.width > vw + 1) {
      offenders.push({
        tag: el.tagName,
        cls: el.className?.toString().slice(0, 120),
        right: Math.round(rect.right),
        width: Math.round(rect.width),
      });
    }
  }
  return offenders.slice(0, 15);
});

console.log(JSON.stringify(result, null, 2));
await browser.close();
