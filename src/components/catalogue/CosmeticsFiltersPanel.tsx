"use client";

import { SealCheck } from "@phosphor-icons/react/dist/ssr";
import type { Cosmetic } from "@/data/cosmetics";
import { ALL_COSMETIC_CATEGORIES, ALL_SKIN_TYPES, type CosmeticFilterState } from "@/lib/cosmeticFilters";

function count<T>(items: Cosmetic[], pick: (c: Cosmetic) => T, value: T): number {
  return items.filter((c) => pick(c) === value).length;
}

export function CosmeticsFiltersPanel({
  cosmetics,
  filters,
  onChange,
}: {
  cosmetics: Cosmetic[];
  filters: CosmeticFilterState;
  onChange: (next: Partial<CosmeticFilterState>) => void;
}) {
  const toggle = (list: string[], value: string) =>
    list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

  const brands = Array.from(new Set(cosmetics.map((c) => c.brand))).sort();

  return (
    <div className="divide-y divide-line">
      <FilterGroup title="Category">
        <div className="flex flex-wrap gap-2">
          {ALL_COSMETIC_CATEGORIES.filter((c) => count(cosmetics, (x) => x.cosmeticCategory, c) > 0).map((c) => (
            <Chip
              key={c}
              active={filters.cosmeticCategory.includes(c)}
              onClick={() => onChange({ cosmeticCategory: toggle(filters.cosmeticCategory, c) })}
            >
              {c} {count(cosmetics, (x) => x.cosmeticCategory, c)}
            </Chip>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Brand">
        <div className="flex flex-wrap gap-2">
          {brands.map((b) => (
            <Chip key={b} active={filters.brand.includes(b)} onClick={() => onChange({ brand: toggle(filters.brand, b) })}>
              {b} {cosmetics.filter((c) => c.brand === b).length}
            </Chip>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Skin type">
        <div className="flex flex-wrap gap-2">
          {ALL_SKIN_TYPES.filter((s) => count(cosmetics, (c) => c.skinType, s) > 0).map((s) => (
            <Chip key={s} active={filters.skinType.includes(s)} onClick={() => onChange({ skinType: toggle(filters.skinType, s) })}>
              {s} {count(cosmetics, (c) => c.skinType, s)}
            </Chip>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Price per unit, USD">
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

      <FilterGroup title="Seller" last>
        <Chip active={filters.verifiedOnly} onClick={() => onChange({ verifiedOnly: !filters.verifiedOnly })}>
          <SealCheck size={14} weight="fill" className="inline mr-1 -mt-0.5" />
          Verified only {cosmetics.filter((c) => c.verified).length}
        </Chip>
      </FilterGroup>
    </div>
  );
}

function FilterGroup({ title, children, last }: { title: string; children: React.ReactNode; last?: boolean }) {
  return (
    <div className={`py-4 ${last ? "" : ""}`}>
      <h3 className="ds-heading text-ink text-[15px] mb-3">{title}</h3>
      {children}
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`border px-3 py-2 text-[15px] font-bold ${active ? "bg-ink text-white border-ink" : "border-field text-ink"}`}
    >
      {children}
    </button>
  );
}
