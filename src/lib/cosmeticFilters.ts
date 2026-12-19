import type { Cosmetic, CosmeticCategory, SkinType } from "@/data/cosmetics";

export interface CosmeticFilterState {
  cosmeticCategory: string[];
  brand: string[];
  skinType: string[];
  priceFrom?: number;
  priceTo?: number;
  verifiedOnly: boolean;
}

export function parseCosmeticFilters(params: URLSearchParams): CosmeticFilterState {
  return {
    cosmeticCategory: params.getAll("cosmeticCategory"),
    brand: params.getAll("brand"),
    skinType: params.getAll("skinType"),
    priceFrom: params.get("priceFrom") ? Number(params.get("priceFrom")) : undefined,
    priceTo: params.get("priceTo") ? Number(params.get("priceTo")) : undefined,
    verifiedOnly: params.get("verified") === "1",
  };
}

export function serializeCosmeticFilters(f: CosmeticFilterState): URLSearchParams {
  const sp = new URLSearchParams();
  f.cosmeticCategory.forEach((v) => sp.append("cosmeticCategory", v));
  f.brand.forEach((v) => sp.append("brand", v));
  f.skinType.forEach((v) => sp.append("skinType", v));
  if (f.priceFrom != null) sp.set("priceFrom", String(f.priceFrom));
  if (f.priceTo != null) sp.set("priceTo", String(f.priceTo));
  if (f.verifiedOnly) sp.set("verified", "1");
  return sp;
}

export function applyCosmeticFilters(cosmetics: Cosmetic[], f: CosmeticFilterState): Cosmetic[] {
  return cosmetics.filter((c) => {
    if (f.cosmeticCategory.length && !f.cosmeticCategory.includes(c.cosmeticCategory)) return false;
    if (f.brand.length && !f.brand.includes(c.brand)) return false;
    if (f.skinType.length && !f.skinType.includes(c.skinType)) return false;
    if (f.priceFrom != null && c.price < f.priceFrom) return false;
    if (f.priceTo != null && c.price > f.priceTo) return false;
    if (f.verifiedOnly && !c.verified) return false;
    return true;
  });
}

export function cosmeticFilterChips(f: CosmeticFilterState): { key: string; label: string }[] {
  const chips: { key: string; label: string }[] = [];
  if (f.priceTo != null) chips.push({ key: "priceTo", label: `Price: up to ${f.priceTo.toLocaleString("en-US")}` });
  f.cosmeticCategory.forEach((v) => chips.push({ key: `cosmeticCategory:${v}`, label: v }));
  f.brand.forEach((v) => chips.push({ key: `brand:${v}`, label: v }));
  f.skinType.forEach((v) => chips.push({ key: `skinType:${v}`, label: v === "All" ? "All skin types" : v }));
  if (f.verifiedOnly) chips.push({ key: "verified", label: "Verified seller" });
  return chips;
}

export function removeCosmeticFilterChip(f: CosmeticFilterState, key: string): Partial<CosmeticFilterState> {
  if (key === "priceTo") return { priceTo: undefined };
  if (key === "verified") return { verifiedOnly: false };
  const [group, value] = key.split(":");
  if (group === "cosmeticCategory") return { cosmeticCategory: f.cosmeticCategory.filter((v) => v !== value) };
  if (group === "brand") return { brand: f.brand.filter((v) => v !== value) };
  if (group === "skinType") return { skinType: f.skinType.filter((v) => v !== value) };
  return {};
}

export const ALL_COSMETIC_CATEGORIES: CosmeticCategory[] = ["Skin care", "Face"];
export const ALL_SKIN_TYPES: SkinType[] = ["All", "Dry", "Oily", "Combination", "Sensitive"];
