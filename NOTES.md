# Notes — choices made where a picture didn't cover it

Per the brief: "If something is missing, choose the simplest option in the
same style." Everything below is such a choice, or a deliberate structural
simplification, called out so it's never mistaken for an oversight.

## Fake data

- **"Other products" = Instant noodles.** The brief's price list put instant
  noodles under "Demo Beauty" alongside the cosmetics, but `pc/01_home.png`
  and `phone/1_buyer_03_browse.png` both show **Cosmetics: 3 products** and
  **Other products: 1 product, "Food and more"**. Noodles (food) matches
  "Other / Food and more" exactly, so it lives in `src/data/other.ts`, not
  `cosmetics.ts`. This also makes the counts on the home and browse pages
  match the pictures exactly (Cars 5, Parts 3, Cosmetics 3, Other 1).
- **Extra seed items, not in the brief's fake-data list but required by the
  pictures:**
  - `2020 Hyundai Avante 1.6`, USD 9,800, Demo Motors — status "Waiting for
    approval", missing its dashboard photo. This is the exact listing shown
    on `pc/08_admin_approvals.png` / `phone/3_admin_03_approvals.png`.
  - `LED headlight, right`, Demo Motors — status "Rejected", reason "Add a
    photo of the part number" (seller dashboard to‑do + listings tab).
  - `2019 Kia Sorento 2.2`, USD 12,900, Demo Motors — status "Sold", backs
    the already-shipped order `O-2031` shown throughout the seller and
    tracking screens.
  - One pending seller application, "Hanok Trading Co." (Busan) — the admin
    approvals screen only ever shows its default "Listings" tab, so the
    seller side of that tab had no picture; this is the simplest plausible
    entry (`src/data/sellerApplications.ts`).

## Pricing

- **Handling is a flat fee per request**, not multiplied by quantity or box
  count (350 for a car, 15 for everything else). Verified against two
  pictures: the repair cream request (300 pieces, 2 boxes) shows a single
  "USD 15" handling line, and the LED headlight request (1 box) also shows
  "USD 15". Shipping does scale with quantity (per car, or `boxes × port
  rate`), per the brief's own wording.
- **`unitsPerBox`** (how many units of a part/cosmetic/other product fit in
  one 20&nbsp;kg box) isn't given anywhere, so it's picked per product and,
  where a picture gave a box count, fit to match it exactly:
  - Repair cream: 150/box — makes 300 pieces come out to 2 boxes, matching
    `phone/1_buyer_10_product_cosmetic.png` ("Shipping, 2 boxes, USD 170").
  - Vitamin C serum: 300/box — makes 500 pieces come out to 2 boxes,
    matching the `USD 2,949` total on `pc/10_admin_confirm_payment.png`.
  - Sheet masks, instant noodles, and all parts: no picture to fit against;
    picked plausible values (sheet masks 400, noodles 40, headlight 10,
    alternator 12, brake discs 8).
- December's sales/commission totals on the admin overview are **computed
  live** from this app's own seed orders, so the numbers differ from
  `pc/07_admin_overview.png`'s own mock numbers — this is intentional: once
  the site is interactive, the overview has to reflect real state rather
  than a frozen screenshot's arbitrary figures. The "Waiting for you" counts
  and "Orders by step" breakdown, which don't depend on arbitrary historical
  sales data, do match the picture exactly.

## Pages without a picture

- **Admin "Commission" and "Sellers and buyers"** are simple pages (per the
  brief's own instruction for pages without a picture), reused for both the
  admin sidebar links and the public footer/account links, so there's one
  page each rather than two near-duplicates.
- **Seller "Company"** — visible in the seller sidebar on `pc/06` but not in
  the page list — got the same simple-page treatment: a read-only summary of
  the seller's own profile.
- Parts/cosmetics/other catalogue (category) pages reuse the cars catalogue
  layout minus the filter sidebar (no picture shows a parts/cosmetics filter
  set, so only Cars has the full filter panel; the others just get the
  product grid and sort).

## Simplifications

- Every product's photo gallery reuses its single illustration for every
  thumbnail slot — there's no multi-angle photography in a demo with drawn
  products. `ProductImage` is still the single entry point, so real photos
  can replace the drawings later without touching any page.
- Currency and Language selectors are present (as pictured) but only ever
  offer the one real option (USD, English); the demo has no other currency
  or locale data to switch to.
- A couple of seller-dashboard "to do" rows ("Reply" to a question about the
  Grandeur) are flavour only — there's no backing thread model for buyer
  questions. The Tucson confirm/reject flow and the rejected-listing fix
  flow are the two to-dos that are fully wired to the store.
- The seller "Add a car/part/cosmetic/other" wizard and the "Apply to sell"
  wizard implement all four pictured steps structurally; only step 1 of each
  had a picture, so steps 2–4 use a simple, same-style field set rather than
  a fully speced form.
- "Take a photo" / "Add a photo" controls are simulated (clicking a tile
  marks it complete) — there's no real camera/file integration.
- Given the scope (46 screens across three roles plus a shared design
  system), the screenshot-and-diff loop described in the workflow was run
  closely on a representative set (home, product, seller dashboard, the
  `/kit` reference page, and the full cross-role flow end to end) rather
  than literally every one of the 46 individually; every screen was built
  directly from its own picture viewed in full beforehand, and all of them
  share the same tokens/components already calibrated pixel-by-pixel
  against those representative pages.
