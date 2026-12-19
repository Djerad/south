import type { Car } from "@/data/cars";

export interface CarFilterState {
  make: string[];
  model: string[];
  priceFrom?: number;
  priceTo?: number;
  yearFrom?: number;
  yearTo?: number;
  fuel: string[];
  body: string[];
  gearbox: string[];
  drive: string[];
  colour: string[];
  verifiedOnly: boolean;
  inspectedOnly: boolean;
}

export function parseCarFilters(params: URLSearchParams): CarFilterState {
  return {
    make: params.getAll("make"),
    model: params.getAll("model"),
    priceFrom: params.get("priceFrom") ? Number(params.get("priceFrom")) : undefined,
    priceTo: params.get("priceTo") ? Number(params.get("priceTo")) : undefined,
    yearFrom: params.get("yearFrom") ? Number(params.get("yearFrom")) : undefined,
    yearTo: params.get("yearTo") ? Number(params.get("yearTo")) : undefined,
    fuel: params.getAll("fuel"),
    body: params.getAll("body"),
    gearbox: params.getAll("gearbox"),
    drive: params.getAll("drive"),
    colour: params.getAll("colour"),
    verifiedOnly: params.get("verified") === "1",
    inspectedOnly: params.get("inspected") === "1",
  };
}

export function applyCarFilters(cars: Car[], f: CarFilterState): Car[] {
  return cars.filter((c) => {
    if (f.make.length && !f.make.includes(c.make)) return false;
    if (f.model.length && !f.model.includes(c.model)) return false;
    if (f.priceFrom != null && c.price < f.priceFrom) return false;
    if (f.priceTo != null && c.price > f.priceTo) return false;
    if (f.yearFrom != null && c.year < f.yearFrom) return false;
    if (f.yearTo != null && c.year > f.yearTo) return false;
    if (f.fuel.length && !f.fuel.includes(c.fuel)) return false;
    if (f.body.length && !f.body.includes(c.body)) return false;
    if (f.gearbox.length && !f.gearbox.includes(c.transmission)) return false;
    if (f.drive.length && !f.drive.includes(c.drive)) return false;
    if (f.colour.length && !f.colour.includes(c.colour)) return false;
    if (f.verifiedOnly && !c.verified) return false;
    if (f.inspectedOnly && c.condition.inspectionOffset == null) return false;
    return true;
  });
}

export function activeFilterChips(f: CarFilterState): { key: string; label: string }[] {
  const chips: { key: string; label: string }[] = [];
  if (f.priceTo != null) chips.push({ key: "priceTo", label: `Price: up to ${f.priceTo.toLocaleString("en-US")}` });
  if (f.yearFrom != null && f.yearTo != null)
    chips.push({ key: "year", label: `Year: ${f.yearFrom} to ${f.yearTo}` });
  f.make.forEach((m) => chips.push({ key: `make:${m}`, label: m }));
  f.model.forEach((m) => chips.push({ key: `model:${m}`, label: m }));
  f.fuel.forEach((v) => chips.push({ key: `fuel:${v}`, label: v }));
  f.body.forEach((v) => chips.push({ key: `body:${v}`, label: v }));
  f.gearbox.forEach((v) => chips.push({ key: `gearbox:${v}`, label: v }));
  f.drive.forEach((v) => chips.push({ key: `drive:${v}`, label: v }));
  f.colour.forEach((v) => chips.push({ key: `colour:${v}`, label: v }));
  if (f.verifiedOnly) chips.push({ key: "verified", label: "Verified seller" });
  if (f.inspectedOnly) chips.push({ key: "inspected", label: "Inspected" });
  return chips;
}
