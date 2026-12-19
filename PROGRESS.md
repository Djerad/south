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

## Not yet redesigned (still on the v1 look / old components)

Per the brief's own phasing, these come after sections 1–2 above and
haven't been touched this pass: `/login`, `/signup`, `/verify`,
`/forgot-password` (don't exist yet), the product page (`/p/[id]`, still
uses the old `ProductImage`/condition-map-free layout), Quotes list/detail
(no side-by-side comparison yet), seller pages (dashboard, listings, add
product, orders, tracking, earnings — still the old icon set), and the
admin approvals/quotations/payments/log sub-pages (functional, real data,
but not yet reskinned with real photos + Phosphor + the new table/chart
treatment). `Car.tsx`, `src/components/product/icons.tsx` and the old
`Icons.tsx` stay until every page using them is migrated — deleting them
now would break those pages.

## Verification run this session

- [x] `tsc --noEmit`, `npm run lint`, `npm run build` all clean
- [x] 360/390/768/1024/1120/1440px — zero horizontal-overflow (automated
      sweep across every route)
- [x] Zero console/page errors across every route (automated sweep)
- [x] Full demo route re-verified end to end after the data-schema change
      (seller adds → admin approves → buyer requests → seller confirms →
      admin sends → buyer accepts → pays → admin confirms → seller ships →
      buyer tracks), driven live through the real UI
