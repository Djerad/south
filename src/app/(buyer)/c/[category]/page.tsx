"use client";

import { use, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Funnel, X, BookmarkSimple } from "@phosphor-icons/react/dist/ssr";
import { ProductCard } from "@/components/product/ProductCard";
import { CarFiltersPanel } from "@/components/catalogue/CarFiltersPanel";
import { PartsFiltersPanel } from "@/components/catalogue/PartsFiltersPanel";
import { CosmeticsFiltersPanel } from "@/components/catalogue/CosmeticsFiltersPanel";
import { SponsoredRow } from "@/components/ads/SponsoredRow";
import { adsForCategory } from "@/data/ads";
import { Sheet } from "@/components/ui/Sheet";
import { Select } from "@/components/ui/Select";
import { useCatalogueProducts } from "@/store/selectors";
import { useDemoStore } from "@/store/useDemoStore";
import { getPort } from "@/data/ports";
import type { CategoryId } from "@/data/products";
import type { Car } from "@/data/cars";
import type { Part } from "@/data/parts";
import type { Cosmetic } from "@/data/cosmetics";
import {
  parseCarFilters,
  applyCarFilters,
  activeFilterChips,
  serializeCarFilters,
  removeCarFilterChip,
  type CarFilterState,
} from "@/lib/carFilters";
import {
  parsePartFilters,
  serializePartFilters,
  applyPartFilters,
  partFilterChips,
  removePartFilterChip,
  type PartFilterState,
} from "@/lib/partFilters";
import {
  parseCosmeticFilters,
  serializeCosmeticFilters,
  applyCosmeticFilters,
  cosmeticFilterChips,
  removeCosmeticFilterChip,
  type CosmeticFilterState,
} from "@/lib/cosmeticFilters";

const TITLES: Record<CategoryId, string> = {
  cars: "Used cars",
  parts: "Parts",
  cosmetics: "Cosmetics",
  other: "Other products",
};

export default function CategoryPage({ params }: { params: Promise<{ category: CategoryId }> }) {
  const { category } = use(params);
  const router = useRouter();
  const searchParams = useSearchParams();
  const products = useCatalogueProducts(category);
  const portId = useDemoStore((s) => s.portId);
  const port = getPort(portId);

  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sort, setSort] = useState<"newest" | "price-asc" | "price-desc">("newest");
  const [priceView, setPriceView] = useState<"korea" | "total">(category === "cars" ? "total" : "korea");
  const [savedSearch, setSavedSearch] = useState(false);

  const carFilters = useMemo(() => parseCarFilters(searchParams), [searchParams]);
  const partFilters = useMemo(() => parsePartFilters(searchParams), [searchParams]);
  const cosmeticFilters = useMemo(() => parseCosmeticFilters(searchParams), [searchParams]);

  const setFilters = (patch: Record<string, unknown>) => {
    let sp: URLSearchParams;
    if (category === "cars") sp = serializeCarFilters({ ...carFilters, ...patch } as CarFilterState);
    else if (category === "parts") sp = serializePartFilters({ ...partFilters, ...patch } as PartFilterState);
    else if (category === "cosmetics") sp = serializeCosmeticFilters({ ...cosmeticFilters, ...patch } as CosmeticFilterState);
    else sp = new URLSearchParams();
    router.push(`/c/${category}?${sp.toString()}`, { scroll: false });
  };

  const removeChip = (key: string) => {
    if (category === "cars") return setFilters(removeCarFilterChip(carFilters, key));
    if (category === "parts") return setFilters(removePartFilterChip(partFilters, key));
    if (category === "cosmetics") return setFilters(removeCosmeticFilterChip(cosmeticFilters, key));
  };

  const filtered =
    category === "cars"
      ? applyCarFilters(products as Car[], carFilters)
      : category === "parts"
        ? applyPartFilters(products as Part[], partFilters)
        : category === "cosmetics"
          ? applyCosmeticFilters(products as Cosmetic[], cosmeticFilters)
          : products;
  const sorted = [...filtered].sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    return 0;
  });
  const chips =
    category === "cars"
      ? activeFilterChips(carFilters)
      : category === "parts"
        ? partFilterChips(partFilters)
        : category === "cosmetics"
          ? cosmeticFilterChips(cosmeticFilters)
          : [];
  const hasFilters = category === "cars" || category === "parts" || category === "cosmetics";

  // When nothing matches, name one filter to drop so the visitor isn't stuck.
  const relaxSuggestion = (() => {
    if (sorted.length > 0) return null;
    if (category === "cars") {
      for (const key of ["priceTo", "yearFrom", "make", "body", "fuel", "gearbox", "drive", "colour"] as const) {
        const base = { ...carFilters } as CarFilterState;
        if (key === "priceTo") base.priceTo = undefined;
        else if (key === "yearFrom") {
          base.yearFrom = undefined;
          base.yearTo = undefined;
        } else base[key] = [];
        if (applyCarFilters(products as Car[], base).length > 0) {
          return { key, label: chips.find((c) => c.key.startsWith(key))?.label ?? key };
        }
      }
      return null;
    }
    if (hasFilters && chips.length > 0) return { key: "__all__", label: "all filters" };
    return null;
  })();

  return (
    <div>
      <div className="flex items-center justify-between h-14 px-4 lg:hidden border-b border-line">
        <h1 className="ds-heading text-[20px]">{TITLES[category]}</h1>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-4 lg:py-6 flex gap-8">
        {hasFilters && (
          <aside className="hidden lg:block w-[260px] shrink-0">
            <div className="flex items-center justify-between mb-4">
              <h2 className="ds-heading text-lg">Filters</h2>
              <button onClick={() => router.push(`/c/${category}`)} className="text-action font-bold">
                Clear all
              </button>
            </div>
            {category === "cars" && <CarFiltersPanel cars={products as Car[]} filters={carFilters} onChange={setFilters} />}
            {category === "parts" && <PartsFiltersPanel parts={products as Part[]} filters={partFilters} onChange={setFilters} />}
            {category === "cosmetics" && (
              <CosmeticsFiltersPanel cosmetics={products as Cosmetic[]} filters={cosmeticFilters} onChange={setFilters} />
            )}
          </aside>
        )}

        <div className="flex-1 min-w-0">
          <nav className="hidden lg:block text-[13px] text-muted mb-2">
            <Link href="/" className="hover:text-ink">Home</Link> / {TITLES[category].replace("Used ", "")}
          </nav>

          <div className="hidden lg:flex items-center justify-between mb-4">
            <h1 className="ds-heading text-[28px] text-ink">
              {TITLES[category]} <span className="text-lg font-normal text-muted">{sorted.length} available</span>
            </h1>
            <div className="flex items-center gap-3">
              {hasFilters && (
                <button
                  onClick={() => setSavedSearch((v) => !v)}
                  className={`h-11 px-4 border font-bold flex items-center gap-2 ${
                    savedSearch ? "border-ink bg-ink text-white" : "border-field text-ink"
                  }`}
                >
                  <BookmarkSimple size={16} weight={savedSearch ? "fill" : "regular"} />
                  {savedSearch ? "Search saved" : "Save this search"}
                </button>
              )}
              <div className="flex border border-ink">
                <button
                  onClick={() => setPriceView("korea")}
                  className={`h-11 px-4 font-bold ${priceView === "korea" ? "bg-ink text-white" : "bg-white text-ink"}`}
                >
                  Price in Korea
                </button>
                <button
                  onClick={() => setPriceView("total")}
                  className={`h-11 px-4 font-bold border-l border-ink ${priceView === "total" ? "bg-ink text-white" : "bg-white text-ink"}`}
                >
                  Total to {port.city}
                </button>
              </div>
              <Select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} aria-label="Sort">
                <option value="newest">Newest first</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
              </Select>
            </div>
          </div>

          <div className="flex items-center gap-3 mb-4 lg:hidden">
            <button
              onClick={() => setFiltersOpen(true)}
              className="h-11 px-4 border border-field font-bold flex items-center gap-2"
            >
              <Funnel size={16} />
              Filters {chips.length > 0 && <span className="bg-action text-white text-[11px] px-1.5">{chips.length}</span>}
            </button>
            <Select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} aria-label="Sort" containerClassName="flex-1">
              <option value="newest">Newest</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </Select>
          </div>

          {chips.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {chips.map((c) => (
                <button
                  key={c.key}
                  onClick={() => removeChip(c.key)}
                  className="bg-ink text-white text-[13px] font-bold pl-3 pr-2 py-1.5 flex items-center gap-2"
                >
                  {c.label} <X size={12} />
                </button>
              ))}
              <button onClick={() => router.push(`/c/${category}`)} className="text-action text-[13px] font-bold px-2">
                Clear all
              </button>
            </div>
          )}

          {category === "cars" && (
            <div className="flex lg:hidden items-center justify-between mb-4 text-[15px]">
              <span className="font-bold">{sorted.length} cars</span>
              <div className="flex border border-ink">
                <button
                  onClick={() => setPriceView("korea")}
                  className={`h-10 px-3 font-bold ${priceView === "korea" ? "bg-ink text-white" : "bg-white text-ink"}`}
                >
                  In Korea
                </button>
                <button
                  onClick={() => setPriceView("total")}
                  className={`h-10 px-3 font-bold border-l border-ink ${priceView === "total" ? "bg-ink text-white" : "bg-white text-ink"}`}
                >
                  Total to {port.city}
                </button>
              </div>
            </div>
          )}

          <SponsoredRow ads={adsForCategory(category)} />

          {sorted.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-bold text-ink mb-1">No {TITLES[category].toLowerCase()} match these filters.</p>
              {relaxSuggestion && (
                <button
                  onClick={() =>
                    relaxSuggestion.key === "__all__" ? router.push(`/c/${category}`) : removeChip(relaxSuggestion.key)
                  }
                  className="text-action font-bold"
                >
                  {relaxSuggestion.key === "__all__" ? "Clear all filters to see results" : `Remove "${relaxSuggestion.label}" to see results`}
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-6">
              {sorted.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>

      {hasFilters && (
        <Sheet
          open={filtersOpen}
          onClose={() => setFiltersOpen(false)}
          title="Filters"
          footer={
            <button onClick={() => setFiltersOpen(false)} className="w-full h-12 bg-action text-white font-bold">
              Show {sorted.length} {sorted.length === 1 ? TITLES[category].replace(/s$/, "").toLowerCase() : TITLES[category].toLowerCase()}
            </button>
          }
        >
          <div className="flex justify-end mb-2 -mt-2">
            <button onClick={() => router.push(`/c/${category}`)} className="text-action font-bold text-[13px]">
              Clear all
            </button>
          </div>
          {category === "cars" && <CarFiltersPanel cars={products as Car[]} filters={carFilters} onChange={setFilters} />}
          {category === "parts" && <PartsFiltersPanel parts={products as Part[]} filters={partFilters} onChange={setFilters} />}
          {category === "cosmetics" && (
            <CosmeticsFiltersPanel cosmetics={products as Cosmetic[]} filters={cosmeticFilters} onChange={setFilters} />
          )}
        </Sheet>
      )}
    </div>
  );
}
