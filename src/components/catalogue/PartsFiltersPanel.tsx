"use client";

import { SealCheck } from "@phosphor-icons/react/dist/ssr";
import type { Part } from "@/data/parts";
import { ALL_PART_TYPES, ALL_PART_CONDITIONS, ALL_PART_SIDES, type PartFilterState } from "@/lib/partFilters";

function count<T>(parts: Part[], pick: (p: Part) => T, value: T): number {
  return parts.filter((p) => pick(p) === value).length;
}

export function PartsFiltersPanel({
  parts,
  filters,
  onChange,
}: {
  parts: Part[];
  filters: PartFilterState;
  onChange: (next: Partial<PartFilterState>) => void;
}) {
  const toggle = (list: string[], value: string) =>
    list.includes(value) ? list.filter((v) => v !== value) : [...list, value];

  const sidesPresent = ALL_PART_SIDES.filter((s) => parts.some((p) => p.side === s));

  return (
    <div className="divide-y divide-line">
      <FilterGroup title="Part type">
        <div className="flex flex-wrap gap-2">
          {ALL_PART_TYPES.filter((t) => count(parts, (p) => p.partType, t) > 0).map((t) => (
            <Chip key={t} active={filters.partType.includes(t)} onClick={() => onChange({ partType: toggle(filters.partType, t) })}>
              {t} {count(parts, (p) => p.partType, t)}
            </Chip>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Condition">
        <div className="flex flex-wrap gap-2">
          {ALL_PART_CONDITIONS.map((c) => (
            <Chip key={c} active={filters.condition.includes(c)} onClick={() => onChange({ condition: toggle(filters.condition, c) })}>
              {c === "new" ? "New" : "Used"} {count(parts, (p) => p.condition, c)}
            </Chip>
          ))}
        </div>
      </FilterGroup>

      {sidesPresent.length > 0 && (
        <FilterGroup title="Side">
          <div className="flex flex-wrap gap-2">
            {sidesPresent.map((s) => (
              <Chip key={s} active={filters.side.includes(s)} onClick={() => onChange({ side: toggle(filters.side, s) })}>
                {s} {parts.filter((p) => p.side === s).length}
              </Chip>
            ))}
          </div>
        </FilterGroup>
      )}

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

      <FilterGroup title="Seller" last>
        <Chip active={filters.verifiedOnly} onClick={() => onChange({ verifiedOnly: !filters.verifiedOnly })}>
          <SealCheck size={14} weight="fill" className="inline mr-1 -mt-0.5" />
          Verified only {parts.filter((p) => p.verified).length}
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
