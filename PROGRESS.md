# Progress — 46 pictures

Legend: `[x]` built from the picture. `(screenshot-verified)` = also captured
with Playwright at the picture's own size and compared side by side this
session.

## PC (10)

- [x] pc/01_home.png (screenshot-verified)
- [x] pc/02_home_lower_part.png (screenshot-verified)
- [x] pc/03_catalogue.png
- [x] pc/04_product.png (screenshot-verified)
- [x] pc/05_quotation.png (screenshot-verified via full flow)
- [x] pc/06_seller_dashboard.png (screenshot-verified)
- [x] pc/07_admin_overview.png
- [x] pc/08_admin_approvals.png
- [x] pc/09_admin_quotation_builder.png (screenshot-verified via full flow)
- [x] pc/10_admin_confirm_payment.png (screenshot-verified via full flow)

## Phone — buyer (20)

- [x] 1_buyer_01_home.png (screenshot-verified)
- [x] 1_buyer_02_home_lower_part.png (screenshot-verified)
- [x] 1_buyer_03_browse.png
- [x] 1_buyer_04_deliver_to.png
- [x] 1_buyer_05_catalogue.png
- [x] 1_buyer_06_filters.png
- [x] 1_buyer_07_product_car.png (screenshot-verified)
- [x] 1_buyer_08_product_lower_part.png (screenshot-verified)
- [x] 1_buyer_09_product_part.png
- [x] 1_buyer_10_product_cosmetic.png
- [x] 1_buyer_11_request_a_quotation.png (screenshot-verified via full flow)
- [x] 1_buyer_12_create_an_account.png (screenshot-verified via full flow)
- [x] 1_buyer_13_request_sent.png (screenshot-verified via full flow)
- [x] 1_buyer_14_quotes.png (screenshot-verified via full flow)
- [x] 1_buyer_15_quotation.png
- [x] 1_buyer_16_pay_by_transfer.png (screenshot-verified via full flow)
- [x] 1_buyer_17_orders.png
- [x] 1_buyer_18_order_tracking.png (screenshot-verified via full flow)
- [x] 1_buyer_19_account.png
- [x] 1_buyer_20_empty_page.png

## Phone — seller (10)

- [x] 2_seller_01_apply_to_sell.png
- [x] 2_seller_02_dashboard.png (screenshot-verified)
- [x] 2_seller_03_listings.png
- [x] 2_seller_04_add_category.png
- [x] 2_seller_05_add_photos.png
- [x] 2_seller_06_add_details.png
- [x] 2_seller_07_add_price.png
- [x] 2_seller_08_orders.png (screenshot-verified via full flow)
- [x] 2_seller_09_add_tracking.png (screenshot-verified via full flow)
- [x] 2_seller_10_earnings.png

## Phone — admin (6)

- [x] 3_admin_01_overview.png
- [x] 3_admin_02_menu.png
- [x] 3_admin_03_approvals.png
- [x] 3_admin_04_quotation_builder.png (screenshot-verified via full flow)
- [x] 3_admin_05_confirm_a_payment.png (screenshot-verified via full flow)
- [x] 3_admin_06_audit_log.png (screenshot-verified via full flow)

## Cross-cutting

- [x] `/kit` matches `design_kit.png` (screenshot-verified)
- [x] Full route works after a fresh load: seller adds a car → admin
      approves → appears in catalogue → buyer requests a quotation → seller
      confirms → admin edits prices and sends → buyer accepts → pays → admin
      confirms the transfer → seller adds tracking → buyer follows the
      order. Verified end to end with Playwright, zero console/page errors.
- [x] 360 / 390 / 768 / 1024 / 1120 / 1440 px responsive breakpoints — zero
      horizontal-overflow issues across every route (automated sweep)
- [x] Zero console/page errors across every route (automated sweep)
- [x] `npm run build` + `npm run lint` + `tsc --noEmit` all pass
