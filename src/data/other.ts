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
  city: string;
  photos: string[];
  photoCount: number;
  verified: boolean;
  status: ListingStatus;
  unitsPerBox: number;
  description: string;
  rejectionReason?: string;
  submittedAgo?: string;
}

// No verified real photo exists yet for any "other" product — see
// MISSING_IMAGES.md. Left empty rather than shown with a mismatched or
// placeholder photo, per the brief's "no photo, leave it out" rule.
export const OTHER_PRODUCTS: OtherProduct[] = [];

export function getOtherProduct(id: string): OtherProduct | undefined {
  return OTHER_PRODUCTS.find((p) => p.id === id);
}
