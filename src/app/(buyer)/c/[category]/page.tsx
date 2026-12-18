"use client";

import { use, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ProductCard } from "@/components/product/ProductCard";
import { CarFiltersPanel } from "@/components/catalogue/CarFiltersPanel";
import { Sheet } from "@/components/ui/Sheet";
import { Select } from "@/components/ui/Select";
import { useCatalogueProducts } from "@/store/selectors";
import { useDemoStore } from "@/store/useDemoStore";
import { getPort } from "@/data/ports";
import type { CategoryId } from "@/data/products";
import type { Car } from "@/data/cars";
import { parseCarFilters, applyCarFilters, activeFilterChips, type CarFilterState } from "@/lib/carFilters";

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

  const filters = useMemo(() => parseCarFilters(searchParams), [searchParams]);

  const setFilters = (patch: Partial<CarFilterState>) => {
    const next = { ...filters, ...patch };
    const sp = new URLSearchParams();
    next.make.forEach((m) => sp.append("make", m));
    next.fuel.forEach((m) => sp.append("fuel", m));
    next.body.forEach((m) => sp.append("body", m));
    next.gearbox.forEach((m) => sp.append("gearbox", m));
    if (next.priceFrom != null) sp.set("priceFrom", String(next.priceFrom));
    if (next.priceTo != null) sp.set("priceTo", String(next.priceTo));
    if (next.yearFrom != null) sp.set("yearFrom", String(next.yearFrom));
    if (next.yearTo != null) sp.set("yearTo", String(next.yearTo));
    if (next.verifiedOnly) sp.set("verified", "1");
    router.push(`/c/${category}?${sp.toString()}`, { scroll: false });
  };

  const filtered = category === "cars" ? applyCarFilters(products as Car[], filters) : products;
  const sorted = [...filtered].sort((a, b) => {
    if (sort === "price-asc") return a.price - b.price;
    if (sort === "price-desc") return b.price - a.price;
    return 0;
  });
  const chips = category === "cars" ? activeFilterChips(filters) : [];

  return (
    <div>
      <div className="flex items-center justify-between h-14 px-4 lg:hidden border-b border-line">
        <h1 className="text-[22px] font-extrabold">{TITLES[category]}</h1>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-4 lg:py-6 flex gap-8">
        {category === "cars" && (
          <aside className="hidden lg:block w-[260px] shrink-0">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold">Filters</h2>
              <button
                onClick={() => router.push(`/c/${category}`)}
                className="text-action font-bold"
              >
                Clear all
              </button>
            </div>
            <CarFiltersPanel cars={products as Car[]} filters={filters} onChange={setFilters} />
          </aside>
        )}

        <div className="flex-1 min-w-0">
          <nav className="hidden lg:block text-[13px] text-muted mb-2">
            <Link href="/" className="hover:text-ink">Home</Link> / {TITLES[category].replace("Used ", "")}
          </nav>

          <div className="hidden lg:flex items-center justify-between mb-4">
            <h1 className="text-[28px] font-extrabold text-ink">
              {TITLES[category]} <span className="text-lg font-normal text-muted">{sorted.length} available</span>
            </h1>
            <div className="flex items-center gap-3">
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
                <span key={c.key} className="bg-ink text-white text-[13px] font-bold px-3 py-1.5 flex items-center gap-2">
                  {c.label}
                </span>
              ))}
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

          {sorted.length === 0 ? (
            <p className="text-muted py-12 text-center">No products match these filters.</p>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-6">
              {sorted.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>

      {category === "cars" && (
        <Sheet open={filtersOpen} onClose={() => setFiltersOpen(false)} title="Filters" footer={
          <button onClick={() => setFiltersOpen(false)} className="w-full h-12 bg-action text-white font-bold">
            Show {sorted.length} results
          </button>
        }>
          <div className="flex justify-end mb-2 -mt-2">
            <button onClick={() => router.push(`/c/${category}`)} className="text-action font-bold text-[13px]">
              Clear all
            </button>
          </div>
          <CarFiltersPanel cars={products as Car[]} filters={filters} onChange={setFilters} />
        </Sheet>
      )}
    </div>
  );
}
