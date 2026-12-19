export interface Review {
  id: string;
  name: string;
  iso2: string;
  country: string;
  rating: number;
  title: string;
  body: string;
  offsetDays: number;
}

const REVIEWERS: { name: string; iso2: string; country: string }[] = [
  { name: "Karim B.", iso2: "dz", country: "Algeria" },
  { name: "Fatima Z.", iso2: "ma", country: "Morocco" },
  { name: "Ahmed R.", iso2: "ae", country: "UAE" },
  { name: "Wanjiru M.", iso2: "ke", country: "Kenya" },
  { name: "Ilir K.", iso2: "al", country: "Albania" },
  { name: "Carlos V.", iso2: "cl", country: "Chile" },
  { name: "Chidi O.", iso2: "ng", country: "Nigeria" },
  { name: "Nino G.", iso2: "ge", country: "Georgia" },
  { name: "Hassan A.", iso2: "iq", country: "Iraq" },
  { name: "Layla H.", iso2: "jo", country: "Jordan" },
  { name: "Omar S.", iso2: "ly", country: "Libya" },
  { name: "Amina Y.", iso2: "ye", country: "Yemen" },
  { name: "Juma T.", iso2: "tz", country: "Tanzania" },
  { name: "Kwame A.", iso2: "gh", country: "Ghana" },
  { name: "Bilal K.", iso2: "pk", country: "Pakistan" },
  { name: "Dmitri V.", iso2: "ru", country: "Russia" },
];

const CAR_REVIEWS = [
  { title: "Exactly as described", body: "The car arrived in the same condition shown in the photos. Inspection report matched reality, no surprises at the port." },
  { title: "Smooth process from quote to delivery", body: "Took about three weeks longer than I hoped because of the shipping line, but SAFE TRADING kept me updated the whole way." },
  { title: "Good value for the price", body: "Shopped around a few Korean export sites and this one had the clearest total price upfront, no hidden fees at pickup." },
  { title: "Would buy again", body: "Second car I've bought through the platform. Both times the seller was responsive and the paperwork was straightforward." },
  { title: "A few small scratches not mentioned", body: "Mostly happy, but there were two small scratches on the rear bumper that weren't flagged in the condition report." },
  { title: "Fast customs clearance", body: "Having the export documents ready in advance made customs clearance at our port much faster than I expected." },
];

const PART_REVIEWS = [
  { title: "Fit perfectly", body: "Ordered against our VIN and the part number matched exactly. Installed without any modification." },
  { title: "Well packed for the long trip", body: "Arrived double-boxed with foam padding, no damage despite the distance." },
  { title: "Good price compared to local dealer", body: "Half the price we were quoted locally for the same OEM part, and the quality looks genuine." },
  { title: "Took a while to arrive", body: "Part itself was fine, but shipping took longer than the estimate. Worth it for the savings." },
];

const COSMETIC_REVIEWS = [
  { title: "Customers keep reordering", body: "We've reordered this three times now for our shop. Consistent batches, expiry dates are always far out." },
  { title: "Packaging held up well", body: "No leaks or damage after the sea freight, despite the heat during transit." },
  { title: "Great margins for resale", body: "Minimum order was manageable for a small shop and the tiered pricing made the maths work." },
  { title: "Authentic, matches the brand's own packaging", body: "Compared it to a unit bought directly from the brand's site and the batch code and packaging matched." },
];

function hashString(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

export function getReviewsForProduct(productId: string, kind: "car" | "part" | "cosmetic" | "other"): Review[] {
  const pool = kind === "car" ? CAR_REVIEWS : kind === "part" ? PART_REVIEWS : COSMETIC_REVIEWS;
  const seed = hashString(productId);
  const count = 3 + (seed % 3); // 3 to 5 reviews
  const reviews: Review[] = [];
  for (let i = 0; i < count; i++) {
    const reviewerIdx = (seed + i * 7) % REVIEWERS.length;
    const textIdx = (seed + i) % pool.length;
    const rating = [5, 5, 5, 4, 4, 3][(seed + i * 5) % 6];
    reviews.push({
      id: `${productId}-review-${i}`,
      ...REVIEWERS[reviewerIdx],
      rating,
      ...pool[textIdx],
      offsetDays: -(5 + ((seed + i * 13) % 180)),
    });
  }
  return reviews;
}

export function averageRating(reviews: Review[]): number {
  if (reviews.length === 0) return 0;
  return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
}
