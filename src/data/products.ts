import { CARS, type Car } from "./cars";
import { PARTS, type Part } from "./parts";
import { COSMETICS, type Cosmetic, tieredUnitPrice } from "./cosmetics";
import { OTHER_PRODUCTS, type OtherProduct } from "./other";
import { getSeller } from "./sellers";
import { calculateTotal, type ProductKind } from "@/lib/pricing";
import type { ShippingMethod } from "./ports";

export type Product = Car | Part | Cosmetic | OtherProduct;

export type CategoryId = "cars" | "parts" | "cosmetics" | "other";

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "cars", label: "Cars" },
  { id: "parts", label: "Parts" },
  { id: "cosmetics", label: "Cosmetics" },
  { id: "other", label: "Other products" },
];

/** Static seed only — pages read live data through the store selectors instead. */
export function getAllProductsSeed(): Product[] {
  return [...CARS, ...PARTS, ...COSMETICS, ...OTHER_PRODUCTS];
}

export function findProduct(products: Product[], id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function productsByCategory(products: Product[], category: CategoryId): Product[] {
  return products.filter((p) => p.category === category);
}

export function availableProducts(products: Product[]): Product[] {
  return products.filter((p) => p.status === "Available");
}

export function productTitle(p: Product): string {
  return p.title;
}

export function productSubtitle(p: Product): string {
  if (p.kind === "car") {
    return `${p.fuel === "diesel" ? "Diesel" : "Petrol"} · ${p.mileageKm.toLocaleString("en-US")} km · ${
      p.transmission === "automatic" ? "Automatic" : "Manual"
    }`;
  }
  if (p.kind === "part") return p.sku;
  if (p.kind === "cosmetic" || p.kind === "other") return p.size;
  return "";
}

export function productUnitPrice(p: Product, qty: number): number {
  if (p.kind === "cosmetic" || p.kind === "other") return tieredUnitPrice(p, qty);
  return p.price;
}

export function productKind(p: Product): ProductKind {
  return p.kind;
}

export function productUnitsPerBox(p: Product): number {
  if (p.kind === "car") return 1;
  return p.unitsPerBox;
}

export function productMinQty(p: Product): number {
  if (p.kind === "car") return 1;
  return p.minQty;
}

export function productSellerCity(p: Product): string {
  return getSeller(p.sellerId).city;
}

export function productSellerName(p: Product): string {
  return getSeller(p.sellerId).name;
}

export function totalToPort(
  p: Product,
  portId: string,
  shippingMethod: ShippingMethod,
  quantity?: number
): ReturnType<typeof calculateTotal> {
  const qty = quantity ?? productMinQty(p);
  return calculateTotal({
    unitPrice: productUnitPrice(p, qty),
    quantity: qty,
    kind: p.kind,
    portId,
    shippingMethod,
    unitsPerBox: productUnitsPerBox(p),
  });
}
