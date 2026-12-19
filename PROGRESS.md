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
