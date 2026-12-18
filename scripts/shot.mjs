import { chromium } from "playwright";

const url = process.argv[2];
const width = parseInt(process.argv[3] ?? "1120", 10);
const height = parseInt(process.argv[4] ?? "2000", 10);
const out = process.argv[5] ?? "/tmp/shot.png";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(900);
await page.screenshot({ path: out, fullPage: true });
await browser.close();
console.log("saved", out);
