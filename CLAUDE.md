# SAFE TRADING — project rules (v2, redesign)

A demo marketplace (cars, parts, cosmetics from Korea) for buyers, sellers and
admin. Interface only: fake data, local state (Zustand + persist), no
backend, no database, no API. This is the second pass: the brief is now to
look like a real, busy Korean export marketplace designed by a senior
product designer, not an AI template. **The old `SAFE_TRADING_screens_*`
pictures are no longer the target.** Keep: the page addresses, the demo
route end to end, the orange palette, square corners (radius 0 everywhere).

## What changed from v1

- **Real photos only, real icon library.** All drawn cars/products/icons
  (`Car.tsx`, `src/components/product/icons.tsx`, the home-grown
  `Icons.tsx`) are deleted. Every product photo is a real photograph under
  `public/images/{cars,parts,cosmetics,banners,logo}`, served through
  `next/image` with correct `sizes` and a blurred placeholder. Icons come
  from `@phosphor-icons/react` (`@phosphor-icons/react/dist/ssr` in Server
  Components) — Regular weight for small actions, Duotone for important
  places (black lines, the light/opacity-0.2 layer recoloured to our
  orange).
- **Real logo.** `public/images/logo/safe-trading-logo-trimmed.png` (full
  lockup) and `public/images/logo/safe-trading-icon-512.png` (the globe/S
  mark alone, also `src/app/icon.png` as the favicon) are cropped — never
  redrawn, stretched or recoloured — from the supplied
  `assets/Safe Trading Global Logo.png`. Used in the header, footer, login,
  signup, admin sidebar and quotation header.
- **Blur and shadow are no longer globally banned.** They're allowed on the
  glass search bar and on panels that float over the page (sheets, dropdowns,
  popovers, the quick-search palette). Everywhere else stays flat — by
  discipline when writing className, not by a blanket CSS override anymore
  (`globals.css` no longer forces `box-shadow: none`). Radius is still forced
  to 0 globally.
- **Typography.** Headings: Archivo via `next/font/google` with
  `axes: ["wdth"]`, applied through the `.ds-heading` utility class in
  `globals.css` (weight 700, `font-stretch: 120%` — maps onto the wdth axis).
  Body text and numbers stay in Inter. Numbers are tabular (set globally on
  `body`).
- **Flags.** `flag-icons` (SVG, not emoji — emoji flags don't render on
  Windows) via the `.fi .fi-<iso2>` classes, imported once in `globals.css`.
  Used beside "Deliver to", in the port list, phone country-code field,
  orders/admin tables, and the signup country field.
- **Endless scrolling rows** (car models, cosmetics brands): CSS-only
  marquee — `.marquee-track`/`.marquee-row` in `globals.css`, the list
  rendered twice back to back so there's no jump, duration set per-row via
  an inline `animation-duration` computed from measured content width so
  the speed is a constant ~40px/s regardless of item count. Second copy has
  `aria-hidden`. Paused on hover/touch/focus. Becomes a normal swipe row
  under `prefers-reduced-motion`.

## Product data scale

Target "about 100 products, as many as the correct photos allow" — read
literally: never invent a listing for a model/product we don't have a
verified correct real photo for. See `MISSING_IMAGES.md` for the gap
between the brief's wishlist (48 cars / 20 parts / 24 cosmetics / 8 other)
and what real, verified photos actually support, and `DESIGN_SYSTEM.md` for
the realistic product plan this redesign actually ships.

90 days of order history exists purely so admin charts/tables have
something to show — `src/data/today.ts`'s `TODAY` constant is unchanged
(18 Dec 2026); historical orders are dated by negative offsets within that
window.

## Architecture (carried over from v1, still true)

- `src/data/*` — static seed data. `src/lib/pricing.ts` — the one
  `calculateTotal` function used everywhere a total is shown (verified:
  Tucson, RoRo, Jebel Ali = USD 16,590). `src/store/useDemoStore.ts` — the
  single source of truth at runtime (catalogue, quotes, orders, audit log,
  seller applications, every action that moves the demo forward,
  `resetDemo()`). `src/store/selectors.ts` — read hooks. `src/store/useUiStore.ts`
  — small, not-persisted UI-only state.
- Navigation still has exactly two versions each: a desktop header/sidebar
  and a mobile bottom bar (buyer, seller) or slide-in menu (admin). Every
  other page is one responsive component.
- New this pass: `src/components/media/ProductPhoto.tsx` replaces the old
  `ProductImage` — same "one entry point for every product photo" contract,
  now backed by `next/image` over the `public/images` library instead of
  drawn SVGs. `src/data/countries.ts` — the 15 supported countries, each
  with ISO2 (for `flag-icons`), main port, phone code, and sample rates.
  `src/lib/geo.ts` — IANA time zone → country guess for the first-visit
  flag (e.g. `Africa/Algiers` → Algeria), never asks permission, always
  changeable afterwards.

## Phone bottom bars (Phosphor icons)

- Buyer: Home `Storefront`, Browse `MagnifyingGlass`, Quotes `Invoice`,
  Orders `Boat`, Account `IdentificationCard`.
- Seller: Dashboard `ChartLineUp`, Listings `Garage`, Add `Camera`, Orders
  `Package`, Earnings `HandCoins`.
- Active item: Duotone icon, black label, sliding orange indicator line.
  Tap: icon jumps 3px and settles (spring-ish ease, 150–250ms).

## Login / fake auth

`/login`, `/signup`, `/verify`, `/forgot-password` are new routes, not part
of the old page list. Auth is entirely fake: any syntactically valid email
"works"; three one-tap buttons (Demo buyer / Demo seller / Demo admin) set
the role and a fake session in `useDemoStore`/`useUiStore` and bounce back
to whatever page the visitor came from (captured via a `from` search param
or `sessionStorage`, since there's no server to carry it).

## How to work (per the brief's section 14 — do not skip ahead)

1. Look at the supplied images, write a short realistic plan.
2. Build Home, the catalogue with filters, and the admin dashboard. **Stop
   and show screenshots at 390 and 1440px. Wait for the answer before
   continuing** — this gate is real, not a suggestion.
3. Then login/signup, product page, buyer pages, seller pages.
4. After each page: screenshot both sizes, judge it like a strict art
   director, name the five weakest points, fix, repeat once.
5. Keep this file, `DESIGN_SYSTEM.md` and `PROGRESS.md` current as the work
   proceeds — don't let them drift.

## Done when

No drawn pictures or the old icon set remain; every photo matches its
product; filters and login work; the demo route still works start to
finish; 360–1440px all look right; build, lint and type check pass.
