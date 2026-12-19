# Design system — redesign v2

## Fonts
- Headings: Archivo (variable, `axes: ["wdth"]`), weight 700, `font-stretch: 120%`.
  Applied via the `.ds-heading` utility class (see `globals.css`) — add it
  alongside Tailwind size/colour classes on every heading element.
- Body and numbers: Inter. Numbers are tabular everywhere (set on `body`).

## Colour (unchanged tokens, same orange brand)
`orange #FF6600`, `action #D64000`, `pressed #B33600`, `tint #FFF3EC`,
`ink #222222`, `muted #666666`, `line #E5E5E5`, `field #BBBBBB`,
`page #F7F7F7`, `trust #0B5CAD`. Status colours unchanged. Never a raw hex
inside a component — all via Tailwind theme tokens in `globals.css`.

## Shape
Radius 0 everywhere, enforced globally. Shadow and backdrop-blur are now
allowed, but ONLY on: the glass search bar, and panels that float over the
page content (sheets/dialogs, dropdowns, the Ctrl+K quick search, popovers).
Everything else stays flat.

## Glass search bar recipe
`bg-white/72 backdrop-blur-xl backdrop-saturate-[1.8] border border-white/100
shadow-[0_12px_40px_rgb(34_34_34_/_0.16)]`. Falls back to solid white when
`backdrop-filter` isn't supported (`@supports not (backdrop-filter: blur(1px))`
rule sets a solid white background). Floats over the home banner photo;
on scroll it becomes `sticky` under the header (under the phone app bar on
phones) and shrinks.

## Icons
`@phosphor-icons/react` (`/dist/ssr` import in Server Components).
- Regular weight for small/inline actions (nav, buttons, table rows).
- Duotone for anything that deserves presence (category tiles, empty
  states, the banner's trust row, admin "waiting for you" cards): black
  primary layer, the duotone's light/secondary layer (`opacity: 0.2` path)
  recoloured to our orange via the `duotoneColor` prop.
- Vocabulary to prefer: `CarProfile`, `Engine`, `Tire`, `Headlights`,
  `SteeringWheel`, `GasPump`, `Gauge`, `Boat`, `ShippingContainer`,
  `CraneTower`, `Anchor`, `SealCheck`, `Garage`, `Invoice`, `HandCoins`.

## Flags
`flag-icons` SVG sprites via CSS classes (`fi fi-<iso2>`), never emoji.
15 supported countries live in `src/data/countries.ts`, each with its ISO2,
main port, and sample RoRo/container/box rates. First-visit "Deliver to"
guess comes from the browser's IANA time zone via `src/lib/geo.ts`
(`Africa/Algiers` → Algeria, etc.) — no permission prompt, always editable.

## Endless rows
Two copies of the row back to back (`aria-hidden` on the second), CSS
`@keyframes` translate by exactly -50%, duration computed per row from
measured scrollWidth so speed stays ~40px/s regardless of item count.
Pauses on hover/touch/focus. Two rows scroll opposite directions on PC
(cars), one row on phones. Collapses to a normal swipe row under
`prefers-reduced-motion`.

## Real product plan (what the photos actually support)

The brief's wishlist is "about 100 products, as many as the correct photos
allow" across 48 cars / 20 parts / 24 cosmetics / 8 other. What we can
actually, honestly show with **verified real photos** (never a reused photo
mislabelled as a different model):

- **From the supplied `assets/` folder** (all real, all verified by eye):
  10 car listings (two distinct Tucson years/photos, two distinct Sportage
  generations, Grandeur, Porter II, Morning, Avante, a Genesis GV80, a Kia
  K5-shaped red sedan), 8 part listings (alternator, brake disc, brake
  pads, front bumper, headlight, a branded Hi-Mando brake caliper, plus two
  CGI/3D-rendered items — an engine assembly and a gearbox cutaway, flagged
  as renders rather than photographs in `MISSING_IMAGES.md`), 7 cosmetic
  listings (ACM Cicastim repair cream, a generic acne sheet mask box, a
  Garnier vitamin C serum, and four COSRX products). Several supplied
  images are brand *collages* (Bosch parts, Hyundai Mobis genuine parts,
  Anua, Beauty of Joseon, COSRX snail-care) rather than single-product
  shots — those are used as banner/brand imagery, not product cards, since
  a product card needs one clean subject.
- **Sourced from Unsplash/Pexels** (real photography only, never AI, never
  a brand or marketplace site): additional car models, part types and
  K-beauty products, verified one by one before saving. See
  `MISSING_IMAGES.md` for exactly what was found vs. skipped, and why
  (several requested models — Casper, Staria, Ray, Bongo III, Torres,
  Tivoli, QM6, XM3 — are Korea/Asia-only vehicles that may simply not exist
  in free Western stock photo libraries).
- **No "Other products" category photo exists yet** (the brief's wishlist
  didn't specify what belongs there) — left empty for this pass, logged in
  `MISSING_IMAGES.md` rather than filled with a mismatched stand-in.

This keeps the product count well under the wishlist's ~100, by design —
the brief's own phrasing ("as many as the correct photos allow") licenses
a smaller, honest catalogue over a padded one.

## Page-by-page progress
See `PROGRESS.md`.
