import { chromium } from "playwright";

const paths = [
  "/", "/browse", "/c/cars", "/c/parts", "/c/cosmetics", "/c/other",
  "/p/car-tucson", "/p/part-headlight-left", "/p/cos-repair-cream",
  "/request/car-tucson", "/account/create",
  "/quotes", "/quotes/Q-1021", "/orders", "/orders/O-2031", "/orders/O-2031/pay",
  "/account", "/how-it-works", "/contact", "/terms", "/commission", "/sellers-and-buyers",
  "/seller", "/seller/apply", "/seller/listings", "/seller/add", "/seller/orders",
  "/seller/orders/O-2031/tracking", "/seller/earnings", "/seller/company",
  "/admin", "/admin/approvals", "/admin/quotations/Q-1042", "/admin/payments/O-2033",
  "/admin/orders", "/admin/log", "/kit",
];

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
let issues = 0;
page.on("pageerror", (err) => { console.log("PAGE ERROR", page.url(), err.message); issues++; });
page.on("console", (msg) => {
  if (msg.type() === "error") { console.log("CONSOLE ERROR", page.url(), msg.text()); issues++; }
});

for (const path of paths) {
  await page.goto(`http://localhost:3000${path}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(150);
}

await browser.close();
console.log(issues === 0 ? "NO ERRORS" : `${issues} ERRORS`);
