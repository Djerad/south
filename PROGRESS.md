# Progress — redesign v2

The old 46-picture checklist (v1) is retired — the brief says those pictures
are no longer the target. This tracks the redesign instead, against the
`CLAUDE.md`/`DESIGN_SYSTEM.md` v2 rules and the brief's own section-14 phases.

## Phase 0 — foundation (done)

- [x] CLAUDE.md and DESIGN_SYSTEM.md rewritten for v2
- [x] Real assets inventoried, identified and organized into
      `public/images/{cars,parts,cosmetics,banners,logo}` — see
      MISSING_IMAGES.md for the honest per-category count and every gap
- [x] Logo cropped (never redrawn) into a full lockup + a square icon mark;
      `src/app/icon.png` favicon set from it
- [x] Archivo heading font (`axes: ["wdth"]`) + `.ds-heading` utility
- [x] `@phosphor-icons/react` + `flag-icons` installed; old hand-drawn
      `Icons.tsx`/`Car.tsx`/`ProductImage.tsx` **not yet deleted** — still
      used by pages not yet rebuilt this pass (product page, seller
      pages, a few admin sub-pages) — see "Not yet redesigned" below
- [x] Glass search bar + floating-panel shadow recipe (`.glass-bar`,
      `.glass-panel`), CSS-only endless-row marquee, duotone icon split
      (`.icon-duo`)
- [x] 15-country port/flag data (`src/data/ports.ts`), first-visit
      time-zone guess (`src/lib/geo.ts`, `GeoInit`)
- [x] Product data schema upgraded with `photos`, trim/drive/seats/options
      (cars), brand/skinType/expiry (cosmetics), condition/side (parts) —
      all existing IDs preserved so the interactive demo route still works

## Phase 1 — Home, Catalogue, Admin (done, per the brief's mandatory stop)

- [x] Home: 4-slide auto-rotating banner (progress lines, swipe, pause,
      slow zoom, staggered headline), floating glass search bar, endless
      two-direction car-model row, asymmetric new-arrivals grid, body-type
      tiles (one large + stacked smaller), cosmetics brand row (clean
      text wordmarks — no logo files supplied), popular cosmetics,
      price-to-your-port (flag picker + animated route + live totals),
      sell-with-us band
- [x] Catalogue (`/c/[category]`): make/model/price-slider/year/fuel/
      body/gearbox/drive/colour-swatch/verified/inspected filters, all in
      the URL, removable chips, "remove X to see results" when empty,
      save-this-search toggle, real photos via `ProductCard`
- [x] Admin dashboard: d3-geo/world-atlas dark route map with animated
      ship markers (hover tooltip, click-through), unified work queue,
      custom-SVG 30-day sales chart with prior-month line, request-to-
      delivery funnel with per-step loss, best models (real photos),
      buyers by country (flags), latest activity, Ctrl+K quick search
- [x] Screenshots reviewed at 390 and 1440px; fixed on review: missing
      mobile app bar on Home, car-colour-swatch tokens that had been
      dropped from `globals.css` (silently rendering blank), a duplicate
      React key crash in the world map, a stray `setState`-in-effect lint
      error, and two flex/overflow bugs (`min-w-0` on the glass search
      input and the admin payment summary row)

## Phase 2 — buyer dashboard pages (done this round, by request)

- [x] Orders list: wide rows (desktop) with real photo, a Korea→
      destination `RouteLine` (flags + ship-position dot), status, one
      next action; stacks on mobile
- [x] Order tracking: full-width dark `RouteMap` (same map engine as
      admin, single highlighted route + animated ship), big arrival-date
      headline, line-by-line history with a pulsing current marker,
      documents
- [x] Account: company header with flag, real saved-products photo grid,
      settings/help sections with Phosphor icons

## Phase 3 — real photos everywhere (done, by request)

Every remaining page that still showed a drawn car/part/cosmetic now shows
the real photo instead, via the same `ProductPhoto` component used since
Phase 1: product page gallery + thumbnails, quotes list/detail, request/
request-sent, seller listings/orders/dashboard "to do"/add-tracking, admin
approvals (including the photo-condition grid)/quotations builder/payments
confirm, and the two category pickers that used to draw a car/part/
cosmetic icon (`/browse` tiles, the seller "Add a product" category step —
both now show one real representative photo per category, and an honest
empty tile for "Other", since no real other-product photo exists).

`ProductImage.tsx`, `Car.tsx` and `components/product/icons.tsx` had zero
remaining imports after this pass, so they're **deleted** — not just
unused. The brief's "delete the drawn cars, products" is done for every
product photo in the app.

## Phase 4 — fake auth: login, signup, verify, forgot-password (done)

- [x] `/login`: `AuthSplit` real-photo panel + form, email/password
      validation, show/hide password, remember-me, forgot-password link,
      fake "Continue with Google", 3 one-tap demo buttons (buyer/seller/
      admin) that set role + `signedIn` and redirect back to `?from=` or
      the role's home
- [x] `/signup`: 3-step wizard (account type photo-tiles → details with
      country/phone flag + password-strength bar → `VerifyCodeForm`),
      same redirect-back behaviour
- [x] `/verify`, `/forgot-password`: standalone pages reusing the same
      components, reachable directly or via the links on login/signup
- [x] `signedIn` boolean added to `useDemoStore` (`setSignedIn` action);
      Account page shows a real signed-out state (icon + "Log in" button)
      instead of the form when signed out, and its "Sign out" button now
      actually flips `signedIn` to false and routes to `/login?from=...`
- [x] Desktop `SiteHeader`: account slot is a dropdown when signed in
      (name/email, Account, Orders, Log out — closes on outside click)
      and a plain "Log in" link (`?from=<current path>`) when signed out;
      mobile reaches the same signed-in/out states through the existing
      bottom-bar Account tab, no separate header treatment needed
- [x] Verified live: sign out from the header dropdown → lands on
      `/login?from=/`, demo-buyer one-tap sign-in → header shows the name
      again, zero console errors; sign out from the mobile Account page →
      `/login?from=/account`; 360–1440px sweep on all four auth routes
      shows zero overflow

## Phase 5 — fixes and polish, by request (done)

A batch of concrete fixes and additions requested after using the app:

- [x] Bottom nav icons: the buyer bottom bar (Home, Browse, Quotes, Orders,
      Account) now uses the 5 PNGs supplied in the project's root `icons/`
      folder (copied to `public/icons/nav/`), recoloured via CSS
      `mask-image` (`NavIcon.tsx`) so they pick up the active/inactive
      ink/muted colours like any other icon. Seller bottom bar reuses the
      cart and paper icons for Orders/Earnings; Dashboard/Listings/Add keep
      their existing icons (no matching asset for those concepts).
- [x] Admin approvals: the per-photo condition grid showed each photo
      shrunk to 40×40px inside a padded cell — now the photo fills the
      whole square tile with the label as a caption overlay.
- [x] Catalogue filters for parts (part type, condition, side, price,
      verified) and cosmetics (category, brand, skin type, price,
      verified) — same URL-driven filter/chip pattern as cars
      (`src/lib/partFilters.ts`, `cosmeticFilters.ts`, the matching
      `*FiltersPanel` components). Added a `partType` field to every part
      and a `cosmeticCategory` ("Skin care" / "Face") field to every
      cosmetic so the new filters have real data to group by.
- [x] Fixed a real crash: adding a product via `/seller/add` built the
      new listing without a `photos` array, so `ProductPhoto` threw on
      `product.photos[0]` the moment it rendered in `/seller/listings`.
      Now the submitted product carries the category's representative
      photo, and `ProductPhoto` also guards against a missing array.
- [x] Home "Shop by body type": the large SUV tile was being stretched by
      its sibling 3-tile stack to a much taller box than its own aspect
      ratio implied, so a landscape product photo got cover-cropped down
      to a tight close-up. Tile now sizes to its own aspect ratio
      (`lg:items-start`), fixing the "very zoomed" look.
- [x] Home "Price to your port" rebuilt around the same dark d3-geo world
      map used for admin/order tracking (animated dashed route, looping
      ship marker, transit-time and RoRo badges) instead of a static
      2px progress line — a real animated map, not a cosmetic bar. Also
      fixed a stale-state bug where the header text could show a
      different port than the highlighted country button.
      Added `transitDays` to every port for the "X–Y days at sea" line.
- [x] Sponsored ads: `src/data/ads.ts` + `AdBanner` (large, home) and
      `SponsoredRow` (small cards, catalogue pages) using the brand
      collage photos already in `public/images/banners`, clearly labelled
      "Sponsored", linking to real, non-empty filtered catalogue views.
- [x] Buyer reviews on the product page: name, country with its flag,
      star rating (average + distribution bars), and a written review —
      deterministic per-product fake data (`src/data/reviews.ts`), not
      randomised on every render.
- [x] Signup "Country" field: the native `<select>` text rendered below
      its own bordered box instead of inside it. Root cause: `flag-icons`
      ships unlayered CSS that always beats Tailwind's layered
      `absolute`/`translate` utilities on the flag span regardless of
      specificity, so the absolutely-positioned flag silently stayed
      `position: relative`. Fixed with an inline style on that one flag
      (guaranteed to win), rather than touching the shared `.fi` class.
- [x] Glass search bar background opacity raised (0.72 → 0.92) so it
      reads as white over the hero photo rather than a grey smudge.
- [x] Admin dashboard: fixed a latent bug where "Buyers by country" only
      recognised 4 of the 15 supported countries (a Chile quote in the
      seed data got an invalid flag) — now derived from the full `PORTS`
      list. Added two new panels: "Revenue by category" (donut) and
      "Sellers by revenue" (bar list), both from real order data.
- [x] Seller dashboard: added an isometric 3D bar chart
      (`components/charts/Bar3DChart.tsx`, shaded front/top/side faces
      per bar) for "Earnings, last 14 days", and a donut chart
      (`components/charts/DonutChart.tsx`) for "Listings by category" —
      both deliberately distinct from the admin control room's flat
      charts. `generateSalesSeries()` now takes a seed/scale so the
      seller's smaller daily figures don't reuse the platform-wide curve.
- [x] Verified live: full `tsc`/`lint`/`build` clean; reproduced and
      confirmed the seller/add → listings crash is gone (new listing
      renders with its photo, no console errors); 360/390/1440px sweep
      across every touched route shows zero overflow and zero console
      errors.

## Phase 6 — auth polish, product gallery, more icons (done)

- [x] Login/signup real photos were being cover-cropped from a wide
      landscape shot into a tall portrait split-screen column, "zooming"
      into the centre of the car. `AuthSplit` now shows the whole photo
      (`object-contain`) over a heavily blurred, darkened copy of the same
      photo as a full-bleed backdrop — no cropping, no letterbox seam.
- [x] Signup's 3 steps now animate (slide + fade, direction-aware) instead
      of swapping instantly; the step progress bar also animates its width.
- [x] Login ↔ signup (and verify/forgot-password) now swipe as a whole
      panel — moved those four routes into a `(auth)` route group and
      added `(auth)/layout.tsx`, an `AnimatePresence` keyed on the
      pathname that persists across the group so the image+form panel
      slides out one way and the new one slides in from the other,
      direction tracked by each route's position in the flow.
- [x] Real logo added to the admin sidebar, the admin mobile slide-in
      menu, and the seller sidebar — all three previously drew a plain
      orange square instead of `safe-trading-icon-512.png`
      (`SidebarLogo.tsx`).
- [x] Home search bar is now a rounded pill (`rounded-full`, the search
      button clipped to match) instead of the flat square used elsewhere
      — a deliberate exception for this one element, not a global change.
- [x] Clicking a product card now gets a real transition: a `template.tsx`
      on `/p/[id]` (remounts on every navigation, including between two
      different products) fades and rises the whole page in.
- [x] The product photo gallery now actually auto-advances — every ~3.8s,
      pausing on hover, resetting on a manual thumbnail click — with a
      slow Ken-Burns drift on the hero photo so it's never static even
      when (as for most listings) every "slide" resolves back to the
      same one verified photo (`ProductGallery.tsx`). Fixed a dormant bug
      where thumbnails never actually changed the hero photo because no
      `index` was being passed to `ProductPhoto`.
- [x] Two more PNGs from the project's `icons/` folder wired up via the
      same `NavIcon` mask technique: `arrowRight` replaces the literal
      "Open →" text on admin's "Waiting for you" cards, and `port`
      replaces a misused shield icon next to the delivery port on the
      product page.
- [x] Fixed a stray `.vercel/**` build-output directory (left over from
      an earlier `vercel deploy`) that ESLint had started linting,
      producing thousands of irrelevant warnings — added to
      `eslint.config.mjs`'s ignores alongside `.next/**`.
- [x] Verified live: `tsc`/`lint`/`build` all clean; confirmed the swipe
      and gallery auto-advance actually animate via mid-transition
      screenshots (an `getAttribute('style')` poll looked "frozen" at
      first because these specific animations run on the compositor via
      WAAPI and don't touch the inline style string until they finish —
      a dead end worth remembering); 360/390/1440px sweep across every
      touched route shows zero overflow and zero console errors.

## Phase 7 — real lifestyle banner photos (done)

Five real photos supplied in the project's root `banners/` folder (a
rainy export-terminal RoRo loading shot, a portrait crop of the same
scene, a cosmetics-packing warehouse shot, and two parts-warehouse
shots) copied into `public/images/banners/` and used by aspect ratio,
not just dropped in:

- The ultra-wide export-terminal photo (2137×736, almost exactly the
  banner's own letterbox ratio) replaced the cars hero slide — far less
  crop than the old close-up car photo needed.
- The two landscape warehouse photos replaced the parts and cosmetics
  hero slides (real packing/inspection, not a product collage).
- The two portrait crops (1122×1402) went to `/login` and
  `/forgot-password` — close enough to `AuthSplit`'s own column ratio
  that they need almost no letterboxing from the blur-backdrop fix.
- The cosmetics-packing photo also replaced the signup "Sell from Korea"
  tile's old flat product collage.
- `/how-it-works` had no photo at all before; added a hero banner using
  the export-terminal shot.
- `scripts/gen-blur.mjs` only generated blur placeholders for
  `cars`/`parts`/`cosmetics` — added `banners` so these (and the
  existing banner photos) get one too.

## Phase 8 — pre-delivery audit (done)

A full pass over every route (390/1440px, console/HTTP-error sweep) before
handing the app to the client turned up a handful of real bugs, now fixed:

- [x] Requesting a quotation while already signed in still pushed through
      the old v1 "create an account" interstitial (`/account/create`),
      which also never called `setSignedIn`, so the header kept showing
      "Log in" after a buyer had just "created an account". Signed-in
      buyers now submit straight through to `/request/sent`; the
      interstitial (still used for signed-out buyers) now signs them in
      too.
- [x] `/orders/[id]/pay` read `order.amountReceived` as the amount *due*,
      which is only populated once an order exists past acceptance — for
      an order in any other status it silently showed "USD 0". It now
      redirects to the order detail page unless `status === "Accepted"`
      (mirrors the "Pay" button's own condition on the orders list, so
      this is only reachable by a stale link/bookmark, but it's cheap to
      guard).
      Same page's hardcoded "Add tracking" page did the same for any
      order that already had tracking — it showed a hardcoded "Paid"
      badge and today+34-days dates regardless of the order's real
      status or stored tracking, and offered a re-submittable "Mark as
      shipped" form. It now shows a genuine read-only view (real status,
      real stored ship/tracking/dates) when tracking already exists.
- [x] Two dead buttons ("Download the statement" on seller earnings,
      "Download the invoice" on the pay page) did nothing when clicked.
      Both now generate and download a real file (CSV / plain text)
      client-side from the actual order data.
- [x] The "Other products" tile (browse page, both the mobile row and
      desktop grid) rendered as a blank white box since that category has
      zero verified-photo products — added a `Package` icon fallback,
      matching the pattern already used on `/seller/add`'s category step.
- [x] The empty-catalogue message interpolated the raw category id
      ("No other match these filters.") instead of its title — now reads
      "No other products match these filters."
- [x] Everything else checked out: full demo flow, all 15 ports/flags,
      every admin/seller/buyer page, 0 console errors and 0 horizontal
      overflow at 390/1440px across every route.

**Still worth a decision before sending this out:** `/kit` is a leftover
internal style-guide page (colour tokens, button/status states) — nothing
links to it, but it's reachable by URL and reads as an obvious dev tool if
the client stumbles onto it. Worth removing or gating before delivery
unless you want to keep it around for yourself.

## Phase 9 — second batch of real banner photos (done)

13 more photos landed in the project's `banners/` folder; 11 are real
photographs and now used, matched to where they fit rather than dropped
in at random:

- [x] Home hero banner: swapped the "Sellers" slide's static studio photo
      for an action shot of an SUV boarding a RoRo ship, and added two new
      slides — "Trust" (an inspector photographing a car at the yard at
      sunset, ultra-wide, almost exactly the banner's own ratio) and
      "Delivery" (a buyer collecting the keys at a Dubai port, with real
      SAFE TRADING branding visible in the photo itself). 6 slides total.
- [x] `/signup` and `/verify` now use real banner photos instead of the
      last two car-studio shots in the auth flow (a tall ship-at-harbor
      portrait and a sunset ship-at-sea shot) — all four auth pages now
      use dedicated photography.
- [x] Signup's "Buy from Korea" tile also swapped for a real action photo
      (an inspector photographing a car), matching the "Sell from Korea"
      tile's already-real photo from the previous batch.
- [x] Home "Sell with SAFE TRADING" band: added a subtle (30% opacity,
      dark-gradient) background photo of someone signing a quotation
      instead of flat black — the first photo used behind text rather
      than full-strength, to keep it from competing with the CTA.
- [x] Gave two previously photo-less static pages a hero, following the
      pattern from `/how-it-works`: `/sellers-and-buyers` (an agent and
      buyer reviewing paperwork at the port) and `/seller/apply` (a
      mechanic inspecting a wheel, paired with the page's own "SAFE
      TRADING checks every company by hand" line).
- [x] The buyer account page's signed-out state (previously a plain
      icon) now has a hero photo too.
- [x] `gen-blur.mjs` re-run; new entries added to `blur-placeholders.json`
      for all 11 photos used.
- [x] Not used: two of the thirteen files (`Safe Trading_ Global Car
      Export Workflow.png`, `Safe Trading_ Your Car, Anywhere.png`) are
      full marketing infographics with baked-in text and a different
      logo/typography treatment than the app's real design system —
      inserting them into the UI would look inconsistent next to
      everything built from the actual tokens and real cropped logo.
      They're marketing collateral, not app assets. One more
      (`Cosmetics Packing in a Modern Warehouse(1).png`, a second angle
      of the same scene) is copied into `public/images/banners/` but not
      yet placed anywhere — no natural, non-forced spot for it turned up
      in this pass.
- [x] Verified live: `tsc`/`lint`/`build` clean, 0 console errors and 0
      horizontal overflow at 360/390/1440px across every touched route.

## Still not redesigned (layout/icons, not photos)

The old hand-rolled `components/icons/Icons.tsx` (back arrows, camera,
chevrons, etc. — general UI icons, not product photos) is still used on
the pages above; swapping it for `@phosphor-icons/react` throughout is a
separate pass. The product page doesn't have the condition-map-over-photo or
5-photo desktop grid from the brief yet (it shows one real photo + a
thumbnail strip of the same photo, since each car only has one verified
image — see MISSING_IMAGES.md). Quotes list/detail has no side-by-side
offer comparison yet. The admin approvals/quotations/payments/log
sub-pages have real photos now but not yet the sortable-table/sticky-
header treatment described in the brief.

## Verification run this session

- [x] `tsc --noEmit`, `npm run lint`, `npm run build` all clean
- [x] 360/390/768/1024/1120/1440px — zero horizontal-overflow (automated
      sweep across every route)
- [x] Zero console/page errors across every route (automated sweep)
- [x] Full demo route re-verified end to end after the data-schema change
      (seller adds → admin approves → buyer requests → seller confirms →
      admin sends → buyer accepts → pays → admin confirms → seller ships →
      buyer tracks), driven live through the real UI
