"use client";

import type { Car } from "@/data/cars";
import type { CarFilterState } from "@/lib/carFilters";

function count<T extends string>(cars: Car[], pick: (c: Car) => T, value: T): number {
  return cars.filter((c) => pick(c) === value).length;
}

export function CarFiltersPanel({
  cars,
  filters,
  onChange,
}: {
  cars: Car[];
  filters: CarFilterState;
  onChange: (next: Partial<CarFilterState>) => void;
}) {
  const toggle = (list: string[], value: string) =>
    list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

  return (
    <div className="divide-y divide-line">
      <FilterGroup title="Make">
        <div className="flex flex-wrap gap-2">
          {["Hyundai", "Kia"].map((make) => (
            <Chip
              key={make}
              active={filters.make.includes(make)}
              onClick={() => onChange({ make: toggle(filters.make, make) })}
            >
              {make} {count(cars, (c) => c.make, make)}
            </Chip>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Price, USD">
        <div className="flex gap-3">
          <input
            type="number"
            placeholder="From"
            value={filters.priceFrom ?? ""}
            onChange={(e) => onChange({ priceFrom: e.target.value ? Number(e.target.value) : undefined })}
            className="w-full h-[46px] border border-field px-3 text-base outline-none"
          />
          <input
            type="number"
            placeholder="To"
            value={filters.priceTo ?? ""}
            onChange={(e) => onChange({ priceTo: e.target.value ? Number(e.target.value) : undefined })}
            className="w-full h-[46px] border border-field px-3 text-base outline-none"
          />
        </div>
      </FilterGroup>

      <FilterGroup title="Year">
        <div className="flex gap-3">
          <select
            value={filters.yearFrom ?? ""}
            onChange={(e) => onChange({ yearFrom: e.target.value ? Number(e.target.value) : undefined })}
            className="w-full h-[46px] border border-field px-3 text-base outline-none"
          >
            <option value="">From</option>
            {[2017, 2018, 2019, 2020, 2021, 2022].map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
          <select
            value={filters.yearTo ?? ""}
            onChange={(e) => onChange({ yearTo: e.target.value ? Number(e.target.value) : undefined })}
            className="w-full h-[46px] border border-field px-3 text-base outline-none"
          >
            <option value="">To</option>
            {[2018, 2019, 2020, 2021, 2022, 2023].map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>
      </FilterGroup>

      <FilterGroup title="Fuel">
        <div className="flex flex-wrap gap-2">
          {["diesel", "petrol"].map((fuel) => (
            <Chip key={fuel} active={filters.fuel.includes(fuel)} onClick={() => onChange({ fuel: toggle(filters.fuel, fuel) })}>
              {fuel === "diesel" ? "Diesel" : "Petrol"} {count(cars, (c) => c.fuel, fuel as Car["fuel"])}
            </Chip>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Body type">
        <div className="flex flex-wrap gap-2">
          {[
            { v: "suv", label: "SUV" },
            { v: "sedan", label: "Sedan" },
            { v: "hatch", label: "Small car" },
            { v: "truck", label: "Truck" },
          ].map((b) => (
            <Chip key={b.v} active={filters.body.includes(b.v)} onClick={() => onChange({ body: toggle(filters.body, b.v) })}>
              {b.label} {count(cars, (c) => c.body, b.v as Car["body"])}
            </Chip>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Gearbox">
        <div className="flex flex-wrap gap-2">
          {["automatic", "manual"].map((g) => (
            <Chip key={g} active={filters.gearbox.includes(g)} onClick={() => onChange({ gearbox: toggle(filters.gearbox, g) })}>
              {g === "automatic" ? "Automatic" : "Manual"} {count(cars, (c) => c.transmission, g as Car["transmission"])}
            </Chip>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Seller" last>
        <Chip active={filters.verifiedOnly} onClick={() => onChange({ verifiedOnly: !filters.verifiedOnly })}>
          Verified only {cars.filter((c) => c.verified).length}
        </Chip>
      </FilterGroup>
    </div>
  );
}

function FilterGroup({ title, children, last }: { title: string; children: React.ReactNode; last?: boolean }) {
  return (
    <div className={`py-4 ${last ? "" : ""}`}>
      <h3 className="font-bold text-ink mb-3">{title}</h3>
      {children}
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`border px-3 py-2 text-[15px] font-bold ${
        active ? "bg-ink text-white border-ink" : "border-field text-ink"
      }`}
    >
      {children}
    </button>
  );
}
