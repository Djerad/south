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

export function serializeCarFilters(f: CarFilterState): URLSearchParams {
  const sp = new URLSearchParams();
  f.make.forEach((m) => sp.append("make", m));
  f.model.forEach((m) => sp.append("model", m));
  f.fuel.forEach((m) => sp.append("fuel", m));
  f.body.forEach((m) => sp.append("body", m));
  f.gearbox.forEach((m) => sp.append("gearbox", m));
  f.drive.forEach((m) => sp.append("drive", m));
  f.colour.forEach((m) => sp.append("colour", m));
  if (f.priceFrom != null) sp.set("priceFrom", String(f.priceFrom));
  if (f.priceTo != null) sp.set("priceTo", String(f.priceTo));
  if (f.yearFrom != null) sp.set("yearFrom", String(f.yearFrom));
  if (f.yearTo != null) sp.set("yearTo", String(f.yearTo));
  if (f.verifiedOnly) sp.set("verified", "1");
  if (f.inspectedOnly) sp.set("inspected", "1");
  return sp;
}

export function removeCarFilterChip(f: CarFilterState, key: string): Partial<CarFilterState> {
  if (key === "priceTo") return { priceTo: undefined };
  if (key === "year") return { yearFrom: undefined, yearTo: undefined };
  if (key === "verified") return { verifiedOnly: false };
  if (key === "inspected") return { inspectedOnly: false };
  const [group, value] = key.split(":");
  if (group === "make") return { make: f.make.filter((v) => v !== value) };
  if (group === "model") return { model: f.model.filter((v) => v !== value) };
  if (group === "fuel") return { fuel: f.fuel.filter((v) => v !== value) };
  if (group === "body") return { body: f.body.filter((v) => v !== value) };
  if (group === "gearbox") return { gearbox: f.gearbox.filter((v) => v !== value) };
  if (group === "drive") return { drive: f.drive.filter((v) => v !== value) };
  if (group === "colour") return { colour: f.colour.filter((v) => v !== value) };
  return {};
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
