import type { ListingStatus } from "./parts";

export interface PriceTier {
  minQty: number;
  price: number;
}

export type SkinType = "All" | "Dry" | "Oily" | "Combination" | "Sensitive";
export type CosmeticCategory = "Skin care" | "Face";

export interface Cosmetic {
  id: string;
  kind: "cosmetic";
  category: "cosmetics";
  title: string;
  brand: string;
  cosmeticCategory: CosmeticCategory;
  size: string;
  skinType: SkinType;
  expiryOffset: number;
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

export const COSMETICS: Cosmetic[] = [
  {
    id: "cos-repair-cream",
    kind: "cosmetic",
    category: "cosmetics",
    title: "Cicastim Repair Cream",
    brand: "ACM",
    cosmeticCategory: "Skin care",
    size: "40 ml",
    skinType: "Sensitive",
    expiryOffset: 540,
    price: 6.2,
    tiers: [
      { minQty: 100, price: 6.2 },
      { minQty: 500, price: 5.9 },
      { minQty: 1000, price: 5.6 },
    ],
    minQty: 100,
    sellerId: "demo-beauty",
    city: "Incheon",
    photos: ["/images/cosmetics/acm-cicastim-repair-cream-1.jpg"],
    photoCount: 8,
    verified: true,
    status: "Available",
    unitsPerBox: 150,
    description: "Cicastim repair cream, 40 ml, purifies and soothes irritated skin. Made in France, sold via our Korea warehouse.",
  },
  {
    id: "cos-vitamin-c-serum",
    kind: "cosmetic",
    category: "cosmetics",
    title: "Vitamin C Brightening Serum",
    brand: "Garnier",
    cosmeticCategory: "Skin care",
    size: "30 ml",
    skinType: "All",
    expiryOffset: 420,
    price: 5.4,
    tiers: [{ minQty: 100, price: 5.4 }],
    minQty: 100,
    sellerId: "demo-beauty",
    city: "Incheon",
    photos: ["/images/cosmetics/garnier-vitamin-c-serum-1.jpg"],
    photoCount: 7,
    verified: true,
    status: "Available",
    unitsPerBox: 300,
    description: "Vitamin C brightening serum cream, 30 ml, daily SPF line.",
  },
  {
    id: "cos-sheet-masks",
    kind: "cosmetic",
    category: "cosmetics",
    title: "Acne Sheet Mask, box of 10",
    brand: "Demo Skin",
    cosmeticCategory: "Face",
    size: "25 ml x 10",
    skinType: "Oily",
    expiryOffset: 480,
    price: 3.1,
    tiers: [{ minQty: 200, price: 3.1 }],
    minQty: 200,
    sellerId: "demo-beauty",
    city: "Incheon",
    photos: ["/images/cosmetics/acne-sheet-mask-box-1.jpg"],
    photoCount: 5,
    verified: true,
    status: "Available",
    unitsPerBox: 400,
    description: "Salicylic and azelaic acid acne sheet masks, box of 10, improves acne-prone skin.",
  },
  {
    id: "cos-cosrx-pad",
    kind: "cosmetic",
    category: "cosmetics",
    title: "One Step Peptide Collagen Lifting Glow Pad",
    brand: "COSRX",
    cosmeticCategory: "Face",
    size: "100 pads / 300 ml",
    skinType: "All",
    expiryOffset: 600,
    price: 7.8,
    tiers: [
      { minQty: 50, price: 7.8 },
      { minQty: 200, price: 7.3 },
    ],
    minQty: 50,
    sellerId: "demo-beauty",
    city: "Incheon",
    photos: ["/images/cosmetics/cosrx-peptide-collagen-pad-1.webp"],
    photoCount: 6,
    verified: true,
    status: "Available",
    unitsPerBox: 60,
    description: "Peptide, collagen and hyaluronic acid toner pads, 100 count jar.",
  },
  {
    id: "cos-cosrx-cream",
    kind: "cosmetic",
    category: "cosmetics",
    title: "5 PDRN NAD+ Multi Repair Cream",
    brand: "COSRX",
    cosmeticCategory: "Skin care",
    size: "55 ml",
    skinType: "Dry",
    expiryOffset: 540,
    price: 9.5,
    tiers: [
      { minQty: 50, price: 9.5 },
      { minQty: 200, price: 8.9 },
    ],
    minQty: 50,
    sellerId: "demo-beauty",
    city: "Incheon",
    photos: ["/images/cosmetics/cosrx-5pdrn-repair-cream-1.webp"],
    photoCount: 6,
    verified: true,
    status: "Available",
    unitsPerBox: 100,
    description: "PDRN and NAD+ multi repair cream with NMN and ceramide, firming and soothing.",
  },
  {
    id: "cos-cosrx-eye-patch",
    kind: "cosmetic",
    category: "cosmetics",
    title: "5 PDRN Collagen Hydrogel Eye Patch",
    brand: "COSRX",
    cosmeticCategory: "Face",
    size: "60 patches",
    skinType: "All",
    expiryOffset: 540,
    price: 8.2,
    tiers: [{ minQty: 50, price: 8.2 }],
    minQty: 50,
    sellerId: "demo-beauty",
    city: "Incheon",
    photos: ["/images/cosmetics/cosrx-5pdrn-eye-patch-1.webp"],
    photoCount: 4,
    verified: true,
    status: "Available",
    unitsPerBox: 120,
    description: "Collagen-vitalising hydrogel eye patch with PDRN, brightening and glow.",
  },
  {
    id: "cos-cosrx-serum",
    kind: "cosmetic",
    category: "cosmetics",
    title: "The Blue Peptide Bakuchiol Plump Glow Serum",
    brand: "COSRX",
    cosmeticCategory: "Skin care",
    size: "30 ml",
    skinType: "Combination",
    expiryOffset: 480,
    price: 10.4,
    tiers: [
      { minQty: 50, price: 10.4 },
      { minQty: 200, price: 9.8 },
    ],
    minQty: 50,
    sellerId: "demo-beauty",
    city: "Incheon",
    photos: ["/images/cosmetics/cosrx-blue-peptide-serum-1.webp"],
    photoCount: 5,
    verified: true,
    status: "Available",
    unitsPerBox: 150,
    description: "Collagen, adenosine, niacinamide and hyaluronic acid plumping serum.",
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
