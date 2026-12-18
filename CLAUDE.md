# SAFE TRADING — project rules

A demo marketplace (cars, parts, cosmetics from Korea) for buyers, sellers and admin.
Interface only: fake data, local state (Zustand + persist), no backend, no real
login or payment.

## Stack
Next.js App Router, TypeScript strict, Tailwind CSS v4, Motion (`motion/react`),
Zustand (`persist`), Inter via `next/font`.

## Routes
- Buyer (route group `(buyer)`): `/`, `/browse`, `/c/[category]`, `/p/[id]`,
  `/request/[id]`, `/account/create`, `/request/sent`, `/quotes`, `/quotes/[id]`,
  `/orders`, `/orders/[id]`, `/orders/[id]/pay`, `/account`, plus the static
  `/how-it-works`, `/contact`, `/terms`, `/commission`, `/sellers-and-buyers`.
- Seller (`/seller/*`): dashboard, `apply`, `listings`, `add`, `orders`,
  `orders/[id]/tracking`, `earnings`, `company`.
- Admin (`/admin/*`): overview, `approvals`, `quotations[/[id]]`, `orders`,
  `payments[/[id]]`, `log`.
- `/kit` — design tokens and component reference (matches `design_kit.png`).

## Style
Flat and square: `radius 0` everywhere (enforced globally in `globals.css`),
1px lines, no shadows/gradients in UI chrome. Colours are Tailwind v4 theme
tokens defined in `globals.css` (`--color-orange`, `--color-action`, `--color-ink`,
status tokens, etc.) — never a raw hex value inside a component. One orange
button per screen; all others are white with a 1px black border.

## Architecture
- `src/data/*` — static seed data (ports, cars, parts, cosmetics, other,
  sellers, quotes, orders, log, seller applications) plus the shared `TODAY`
  constant (18 Dec 2026). All dates are stored as a day offset from `TODAY`.
- `src/lib/pricing.ts` — the one `calculateTotal` function used everywhere a
  total is shown. Verified against the brief's check: Tucson, RoRo, Jebel Ali
  = USD 16,590.
- `src/store/useDemoStore.ts` — the single source of truth at runtime: the
  live catalogue (cars/parts/cosmetics/other), quotes, orders, audit log and
  seller applications, plus every action that moves the demo forward
  (confirm availability, send/accept a quotation, pay, confirm payment, add
  tracking, approve/reject a listing or a seller). `resetDemo()` restores the
  original seed. Persisted to `localStorage`.
- `src/store/selectors.ts` — read hooks built on the store (catalogue by
  category, a buyer's own quotes/orders, a seller's products/orders/quotes).
- `src/store/useUiStore.ts` — small, **not persisted** UI-only state: whether
  the mobile bottom bar is hidden on a given page, the in-flight "request a
  quotation" draft while the buyer creates an account, and the admin mobile
  menu's open state.
- `src/components/car/Car.tsx` — the one car illustration component (`body`
  + `colour` props). `src/components/product/ProductImage.tsx` is the single
  entry point for every product picture (car, part, cosmetic, other); swap
  its internals for real photos later without touching any page.
- Navigation has two versions, as instructed: a desktop header/sidebar and a
  mobile bottom bar (buyer, seller) or slide-in menu (admin). Every other
  page is one responsive component.

## Known, intentional gaps
See `NOTES.md` for every place a choice was made because a picture didn't
cover it, plus a couple of structural shortcuts (documented there rather than
guessed at silently).
