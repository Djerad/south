import type { Part, PartType, PartCondition } from "@/data/parts";

export interface PartFilterState {
  partType: string[];
  condition: string[];
  side: string[];
  priceFrom?: number;
  priceTo?: number;
  verifiedOnly: boolean;
}

export function parsePartFilters(params: URLSearchParams): PartFilterState {
  return {
    partType: params.getAll("partType"),
    condition: params.getAll("condition"),
    side: params.getAll("side"),
    priceFrom: params.get("priceFrom") ? Number(params.get("priceFrom")) : undefined,
    priceTo: params.get("priceTo") ? Number(params.get("priceTo")) : undefined,
    verifiedOnly: params.get("verified") === "1",
  };
}

export function serializePartFilters(f: PartFilterState): URLSearchParams {
  const sp = new URLSearchParams();
  f.partType.forEach((v) => sp.append("partType", v));
  f.condition.forEach((v) => sp.append("condition", v));
  f.side.forEach((v) => sp.append("side", v));
  if (f.priceFrom != null) sp.set("priceFrom", String(f.priceFrom));
  if (f.priceTo != null) sp.set("priceTo", String(f.priceTo));
  if (f.verifiedOnly) sp.set("verified", "1");
  return sp;
}

export function applyPartFilters(parts: Part[], f: PartFilterState): Part[] {
  return parts.filter((p) => {
    if (f.partType.length && !f.partType.includes(p.partType)) return false;
    if (f.condition.length && !f.condition.includes(p.condition)) return false;
    if (f.side.length && !(p.side && f.side.includes(p.side))) return false;
    if (f.priceFrom != null && p.price < f.priceFrom) return false;
    if (f.priceTo != null && p.price > f.priceTo) return false;
    if (f.verifiedOnly && !p.verified) return false;
    return true;
  });
}

export function partFilterChips(f: PartFilterState): { key: string; label: string }[] {
  const chips: { key: string; label: string }[] = [];
  if (f.priceTo != null) chips.push({ key: "priceTo", label: `Price: up to ${f.priceTo.toLocaleString("en-US")}` });
  f.partType.forEach((v) => chips.push({ key: `partType:${v}`, label: v }));
  f.condition.forEach((v) => chips.push({ key: `condition:${v}`, label: v === "new" ? "New" : "Used" }));
  f.side.forEach((v) => chips.push({ key: `side:${v}`, label: v }));
  if (f.verifiedOnly) chips.push({ key: "verified", label: "Verified seller" });
  return chips;
}

export function removePartFilterChip(f: PartFilterState, key: string): Partial<PartFilterState> {
  if (key === "priceTo") return { priceTo: undefined };
  if (key === "verified") return { verifiedOnly: false };
  const [group, value] = key.split(":");
  if (group === "partType") return { partType: f.partType.filter((v) => v !== value) };
  if (group === "condition") return { condition: f.condition.filter((v) => v !== value) };
  if (group === "side") return { side: f.side.filter((v) => v !== value) };
  return {};
}

export const ALL_PART_TYPES: PartType[] = ["Lighting", "Brakes", "Body", "Engine and transmission"];
export const ALL_PART_CONDITIONS: PartCondition[] = ["new", "used"];
export const ALL_PART_SIDES = ["Left", "Right", "Front", "Rear"] as const;
