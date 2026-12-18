import type { ListingStatus } from "./parts";
import type { PriceTier } from "./cosmetics";

export interface OtherProduct {
  id: string;
  kind: "other";
  category: "other";
  title: string;
  size: string;
  price: number;
  tiers: PriceTier[];
  minQty: number;
  sellerId: string;
  photoCount: number;
  verified: boolean;
  status: ListingStatus;
  unitsPerBox: number;
  description: string;
  rejectionReason?: string;
  submittedAgo?: string;
}

// The browse page labels this category "Food and more" with 1 product:
// instant noodles, from the Demo Beauty price list in the brief.
export const OTHER_PRODUCTS: OtherProduct[] = [
  {
    id: "other-instant-noodles",
    kind: "other",
    category: "other",
    title: "Instant noodles",
    size: "box of 40",
    price: 22.0,
    tiers: [{ minQty: 50, price: 22.0 }],
    minQty: 50,
    sellerId: "demo-beauty",
    photoCount: 4,
    verified: true,
    status: "Available",
    unitsPerBox: 40,
    description: "Instant noodles, box of 40, popular Korean brand.",
  },
];

export function getOtherProduct(id: string): OtherProduct | undefined {
  return OTHER_PRODUCTS.find((p) => p.id === id);
}
