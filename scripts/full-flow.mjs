import { chromium } from "playwright";

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1 });
const page = await context.newPage();
page.on("pageerror", (err) => console.log("PAGE ERROR:", err.message));
page.on("console", (msg) => { if (msg.type() === "error") console.log("CONSOLE ERROR:", msg.text()); });

async function shot(name) {
  await page.screenshot({ path: `/tmp/full-${name}.png` });
}

// 1. Buyer requests the Tucson quote
await page.goto("http://localhost:3000/p/car-tucson", { waitUntil: "networkidle" });
await page.getByRole("link", { name: "Request quotation" }).first().click();
await page.waitForURL("**/request/car-tucson");
await page.getByLabel("Phone").fill("+971 50 555 0142");
await page.getByRole("button", { name: "Send request" }).first().click();
await page.waitForURL("**/account/create");
await page.getByRole("button", { name: "Create account and send" }).click();
await page.waitForURL("**/request/sent");
const heading = await page.locator("h2").first().textContent();
const quoteId = heading.match(/Q-\d+/)[0];
console.log("Created", quoteId);

// 2. Seller confirms availability
await page.goto("http://localhost:3000/seller/orders", { waitUntil: "networkidle" });
await page.getByRole("button", { name: "Yes, it is available" }).first().click();
await page.waitForTimeout(200);
console.log("Seller confirmed");

// 3. Admin builds and sends the quotation
await page.goto(`http://localhost:3000/admin/quotations/${quoteId}`, { waitUntil: "networkidle" });
await shot("admin-builder");
await page.getByRole("button", { name: "Send quotation" }).click();
await page.waitForURL("**/admin/quotations");
console.log("Admin sent quotation");

// 4. Buyer accepts
await page.goto(`http://localhost:3000/quotes/${quoteId}`, { waitUntil: "networkidle" });
await shot("buyer-quote-sent");
await page.getByRole("button", { name: "Accept quotation" }).click();
await page.waitForURL("**/orders/*/pay");
const orderUrl = page.url();
const orderId = orderUrl.match(/orders\/(O-\d+)/)[1];
console.log("Accepted, order", orderId);

// 5. Buyer uploads receipt
await shot("buyer-pay");
await page.getByRole("button", { name: "Add the transfer receipt" }).click();
await page.waitForTimeout(200);
await shot("buyer-pay-done");

// 6. Admin confirms payment
await page.goto(`http://localhost:3000/admin/payments/${orderId}`, { waitUntil: "networkidle" });
await shot("admin-confirm-payment");
await page.getByRole("button", { name: "Confirm payment" }).click();
await page.waitForTimeout(300);

// 7. Seller adds tracking
await page.goto(`http://localhost:3000/seller/orders/${orderId}/tracking`, { waitUntil: "networkidle" });
await shot("seller-tracking");
await page.getByRole("button", { name: "Mark as shipped" }).click();
await page.waitForURL("**/seller/orders");
console.log("Tracking added");

// 8. Buyer follows the order
await page.goto(`http://localhost:3000/orders/${orderId}`, { waitUntil: "networkidle" });
await shot("buyer-order-tracking");

// 9. Audit log should reflect everything
await page.goto("http://localhost:3000/admin/log", { waitUntil: "networkidle" });
await shot("admin-log");

await browser.close();
console.log("FULL FLOW OK");
