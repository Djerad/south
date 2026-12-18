import type { ListingStatus } from "./parts";

export interface PriceTier {
  minQty: number;
  price: number;
}

export interface Cosmetic {
  id: string;
  kind: "cosmetic";
  category: "cosmetics";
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

export const COSMETICS: Cosmetic[] = [
  {
    id: "cos-repair-cream",
    kind: "cosmetic",
    category: "cosmetics",
    title: "Repair cream",
    size: "50 ml",
    price: 6.2,
    tiers: [
      { minQty: 100, price: 6.2 },
      { minQty: 500, price: 5.9 },
      { minQty: 1000, price: 5.6 },
    ],
    minQty: 100,
    sellerId: "demo-beauty",
    photoCount: 8,
    verified: true,
    status: "Available",
    unitsPerBox: 150,
    description: "Repair cream, 50 ml, private label ready, export packed.",
  },
  {
    id: "cos-vitamin-c-serum",
    kind: "cosmetic",
    category: "cosmetics",
    title: "Vitamin C serum",
    size: "30 ml",
    price: 5.4,
    tiers: [{ minQty: 100, price: 5.4 }],
    minQty: 100,
    sellerId: "demo-beauty",
    photoCount: 7,
    verified: true,
    status: "Available",
    unitsPerBox: 300,
    description: "Vitamin C brightening serum, 30 ml.",
  },
  {
    id: "cos-sheet-masks",
    kind: "cosmetic",
    category: "cosmetics",
    title: "Sheet masks",
    size: "box of 10",
    price: 3.1,
    tiers: [{ minQty: 200, price: 3.1 }],
    minQty: 200,
    sellerId: "demo-beauty",
    photoCount: 5,
    verified: true,
    status: "Available",
    unitsPerBox: 400,
    description: "Sheet masks, box of 10, assorted formulas.",
  },
];

export function getCosmetic(id: string): Cosmetic | undefined {
  return COSMETICS.find((c) => c.id === id);
}

export function tieredUnitPrice(product: { price: number; tiers: PriceTier[] }, qty: number): number {
  let price = product.price;
  for (const tier of product.tiers) {
    if (qty >= tier.minQty) price = tier.price;
  }
  return price;
}
