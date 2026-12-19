# Missing / imperfect images

Per the brief: "if a product has no correct photo, leave it out." This file
tracks every gap between the wishlist and what verified real photos
actually support.

## One photo per product (not a bug)

Every car/part/cosmetic listing has exactly one verified real photo. The
product page's thumbnail strip and the admin photo-condition grid both
repeat that same photo in every slot rather than inventing extra angles —
that's intentional (never show a wrong or AI photo to fill a gap), not a
rendering bug. The brief's 5-photo gallery / multi-angle condition map
will need either more supplied photos or a real multi-angle shoot per
listing to do properly.

## Category totals actually shipped

- **Cars: 10** (wishlist: 48). All from the supplied `assets/` folder,
  verified by eye against the model's badge/grille/body shape.
- **Parts: 8** (wishlist: 20). 6 real photographs (alternator, brake disc,
  brake pads, front bumper, headlight, a Hi-Mando brake caliper) + 2
  CGI/3D renders used as a last resort for "Engine assembly" and "Automatic
  gearbox" (`engine-assembly-1.jpg`, `gearbox-1.jpg`) — these are not
  photographs, flagged with `isRender: true` in `src/data/parts.ts`, and
  should be replaced with real photos first if any get added later.
- **Cosmetics: 7** (wishlist: 24). ACM Cicastim repair cream, a generic
  acne sheet mask box, a Garnier vitamin C serum, and 4 distinct COSRX
  products (toner pad, repair cream, eye patch, serum).
- **Other products: 0** (wishlist: 8). No photo was supplied for this
  category and the brief didn't specify what belongs in it — left empty
  rather than guessed at. `src/data/other.ts` exports an empty array on
  purpose.

## Supplementary web sourcing

An attempt was made to source additional real photos (Unsplash/Pexels
only) for more car models, part types and K-beauty products beyond what
was supplied. It did not produce any usable, verifiably-correct new
images — no additional photos were added this pass. The 10/8/7 counts
above are 100% from the supplied `assets/` folder. This should be retried
(ideally one model/part/product at a time, with each candidate photo
opened and visually confirmed before saving) if the catalogue needs to
grow further.

## Known quality issues in the supplied photos (kept anyway, flagging for awareness)

- `assets/2021 Hyundai Tucson 2.0.jpeg` (→ `hyundai-tucson-2021-grey-1.jpg`,
  used by `car-tucson`, our most price-referenced listing) is only
  345×199px — noticeably lower resolution than the others. It will look
  softer than its neighbours at large sizes (hero/banner use). Worth
  replacing with a higher-resolution Tucson photo first if any become
  available.
- A few supplied car photos carry a third-party watermark baked into the
  image itself (e.g. "carsguide", a NZ dealer site name, "EVOX IMAGES") —
  visible at full size on the product page gallery. Cropping for the 4:3
  card frame hides most but not all of these. Not something we can remove
  without image editing beyond cropping; flagging rather than hiding the
  issue.
- Several supplied images are **brand collages** (multiple products +
  logo in one shot — Bosch parts, Hyundai Mobis "genuine parts", Anua
  Heartleaf, Beauty of Joseon, COSRX snail-care) rather than single-product
  photography. These live in `public/images/banners/` and are used as
  banner/brand imagery, never as a single product's card photo.
- `engine-assembly-1.jpg` and `gearbox-1.jpg` are CGI/3D renders, not
  photographs (see above).

## Brand logos (cosmetics)

No logo files were supplied for any cosmetics brand other than SAFE
TRADING itself (COSRX, Laneige, Innisfree, Beauty of Joseon, Some By Mi,
Missha, ACM, Dove, Clear). Per the brief ("use the logo files I give you,
if there is none write the name in clean text, never draw a logo"), the
Home page's brand row renders these as clean typographic wordmarks, not
drawn or fetched logos.
