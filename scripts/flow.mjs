import { chromium } from "playwright";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
page.on("console", (msg) => {
  if (msg.type() === "error") console.log("CONSOLE ERROR:", msg.text());
});
page.on("pageerror", (err) => console.log("PAGE ERROR:", err.message));

await page.goto("http://localhost:3000/p/car-tucson", { waitUntil: "networkidle" });
await page.getByRole("link", { name: "Request quotation" }).first().click();
await page.waitForURL("**/request/car-tucson");
await page.getByRole("button", { name: "Send request" }).first().click();
await page.waitForTimeout(300);
await page.screenshot({ path: "/tmp/flow-1-error.png" });

// fix phone
const phone = page.locator('input[value*="050 555"]').first();
await phone.fill("+971 50 555 0142");
await page.getByRole("button", { name: "Send request" }).first().click();
await page.waitForURL("**/account/create");
await page.screenshot({ path: "/tmp/flow-2-account.png" });

await page.getByRole("button", { name: "Create account and send" }).click();
await page.waitForURL("**/request/sent");
await page.waitForTimeout(500);
await page.screenshot({ path: "/tmp/flow-3-sent.png" });

await page.getByRole("link", { name: "See my quotes" }).click();
await page.waitForURL("**/quotes");
await page.waitForTimeout(300);
await page.screenshot({ path: "/tmp/flow-4-quotes.png" });

await browser.close();
console.log("done");
