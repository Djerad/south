import { chromium } from "playwright";

const browser = await chromium.launch();

// Mobile: filters sheet, deliver-to sheet, admin menu
const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
await mobile.goto("http://localhost:3000/c/cars", { waitUntil: "networkidle" });
await mobile.getByRole("button", { name: /Filters/ }).click();
await mobile.waitForTimeout(400);
await mobile.screenshot({ path: "/tmp/ov-filters-mobile.png" });
await mobile.keyboard.press("Escape");
await mobile.waitForTimeout(300);

await mobile.goto("http://localhost:3000/", { waitUntil: "networkidle" });
await mobile.getByText("Change").click();
await mobile.waitForTimeout(400);
await mobile.screenshot({ path: "/tmp/ov-deliverto-mobile.png" });
await mobile.keyboard.press("Escape");

await mobile.goto("http://localhost:3000/admin", { waitUntil: "networkidle" });
await mobile.getByLabel("Open menu").click();
await mobile.waitForTimeout(400);
await mobile.screenshot({ path: "/tmp/ov-adminmenu-mobile.png" });

await mobile.goto("http://localhost:3000/quotes", { waitUntil: "networkidle" });
await mobile.waitForTimeout(200);
await mobile.screenshot({ path: "/tmp/ov-quotes-mobile.png" });

await mobile.goto("http://localhost:3000/seller/add", { waitUntil: "networkidle" });
await mobile.waitForTimeout(200);
await mobile.screenshot({ path: "/tmp/ov-selleradd-mobile.png" });

await browser.close();
console.log("done");
