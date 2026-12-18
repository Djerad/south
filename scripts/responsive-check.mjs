import { chromium } from "playwright";

const widths = [360, 390, 768, 1024, 1120, 1440];
const paths = [
  "/",
  "/browse",
  "/c/cars",
  "/c/parts",
  "/c/cosmetics",
  "/c/other",
  "/p/car-tucson",
  "/p/part-headlight-left",
  "/p/cos-repair-cream",
  "/request/car-tucson",
  "/account/create",
  "/quotes",
  "/quotes/Q-1021",
  "/orders",
  "/orders/O-2031",
  "/orders/O-2031/pay",
  "/account",
  "/how-it-works",
  "/contact",
  "/terms",
  "/commission",
  "/sellers-and-buyers",
  "/seller",
  "/seller/apply",
  "/seller/listings",
  "/seller/add",
  "/seller/orders",
  "/seller/orders/O-2031/tracking",
  "/seller/earnings",
  "/seller/company",
  "/admin",
  "/admin/approvals",
  "/admin/quotations/Q-1042",
  "/admin/payments/O-2033",
  "/admin/orders",
  "/admin/log",
  "/kit",
];

const browser = await chromium.launch();
const page = await browser.newPage();
let problems = 0;

for (const width of widths) {
  await page.setViewportSize({ width, height: 900 });
  for (const path of paths) {
    await page.goto(`http://localhost:3000${path}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(150);
    const { scrollWidth, clientWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
    }));
    if (scrollWidth > clientWidth + 1) {
      console.log(`OVERFLOW width=${width} path=${path} scrollWidth=${scrollWidth} clientWidth=${clientWidth}`);
      problems++;
    }
  }
}

await browser.close();
console.log(problems === 0 ? "NO OVERFLOW ISSUES" : `${problems} OVERFLOW ISSUES`);
