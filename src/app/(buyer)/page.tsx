"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Banner } from "@/components/home/Banner";
import { MobileTopBar } from "@/components/layout/MobileTopBar";
import { ModelRows } from "@/components/home/ModelRows";
import { BodyTypeTiles } from "@/components/home/BodyTypeTiles";
import { BrandRow } from "@/components/home/BrandRow";
import { PriceToPort } from "@/components/home/PriceToPort";
import { GlassSearchBar } from "@/components/search/GlassSearchBar";
import { ProductCard } from "@/components/product/ProductCard";
import { AdBanner } from "@/components/ads/AdBanner";
import { Button } from "@/components/ui/Button";
import { useDemoStore } from "@/store/useDemoStore";
import { useAllProducts, useCatalogueProducts } from "@/store/selectors";
import { groupCarsByModel } from "@/lib/carModels";
import { formatUSD } from "@/lib/pricing";
import { ADS } from "@/data/ads";
import type { Car } from "@/data/cars";
import blurMap from "@/data/blur-placeholders.json";

export default function HomePage() {
  const cars = useDemoStore((s) => s.cars);
  const allProducts = useAllProducts();
  const availableCars = useCatalogueProducts("cars");
  const cosmetics = useCatalogueProducts("cosmetics");
  const [query, setQuery] = useState("");

  const modelGroups = groupCarsByModel(cars as Car[]);
  const newArrivals = (availableCars as Car[])
    .slice()
    .sort((a, b) => b.year - a.year)
    .slice(0, 4);

  const suggestions =
    query.length === 0
      ? []
      : allProducts
          .filter((p) => p.title.toLowerCase().includes(query.toLowerCase()))
          .slice(0, 6)
          .map((p) => ({
            id: p.id,
            title: p.title,
            price: `USD ${formatUSD(p.price)}`,
            photoSrc: p.photos[0],
            href: `/p/${p.id}`,
          }));

  return (
    <div>
      <MobileTopBar />
      <div className="relative">
        <Banner />
        <div className="absolute inset-x-0 bottom-0 translate-y-1/2 px-4 lg:px-0 z-20">
          <div className="max-w-[720px] mx-auto">
            <GlassSearchBar
              variant="floating"
              recentSearches={["Hyundai Tucson", "DEMO-92101"]}
              popularSearches={["Kia Sportage", "Brake pads", "COSRX", "Under 10,000"]}
              onQuery={setQuery}
              suggestions={suggestions}
            />
          </div>
        </div>
      </div>

      <section className="max-w-[1280px] mx-auto px-4 lg:px-6 pt-14 lg:pt-16 pb-10 lg:pb-14">
        <div className="flex items-end justify-between mb-5">
          <h2 className="ds-heading text-[22px] lg:text-[28px] text-ink">Models in Korea right now</h2>
          <Link href="/c/cars" className="text-action font-bold text-[14px] hidden lg:flex items-center gap-1">
            See all cars <ArrowRight size={14} />
          </Link>
        </div>
        <ModelRows groups={modelGroups} />
      </section>

      <section className="max-w-[1280px] mx-auto px-4 lg:px-6 pb-10 lg:pb-14">
        <div className="flex items-end justify-between mb-5">
          <h2 className="ds-heading text-[22px] lg:text-[28px] text-ink">New arrivals</h2>
          <Link href="/c/cars" className="text-action font-bold text-[14px] flex items-center gap-1">
            See all <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-5">
          {newArrivals.map((car, i) => (
            <div key={car.id} className={i === 0 ? "col-span-2 lg:col-span-2" : ""}>
              <ProductCard product={car} index={i} />
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 lg:px-6 pb-10 lg:pb-14">
        <AdBanner ad={ADS[0]} />
      </section>

      <section className="bg-white border-y border-line py-10 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6">
          <h2 className="ds-heading text-[22px] lg:text-[28px] text-ink mb-5">Shop by body type</h2>
          <BodyTypeTiles cars={cars as Car[]} />
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 lg:px-6 py-10 lg:py-14">
        <h2 className="ds-heading text-[22px] lg:text-[28px] text-ink mb-5">Brands</h2>
        <BrandRow />
      </section>

      <section className="bg-white border-y border-line py-10 lg:py-14">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6">
          <div className="flex items-end justify-between mb-5">
            <h2 className="ds-heading text-[22px] lg:text-[28px] text-ink">Popular cosmetics</h2>
            <Link href="/c/cosmetics" className="text-action font-bold text-[14px] flex items-center gap-1">
              See all <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-5">
            {cosmetics.map((c, i) => (
              <ProductCard key={c.id} product={c} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 lg:px-6 pb-10 lg:pb-14">
        <AdBanner ad={ADS[2]} />
      </section>

      <section className="max-w-[1280px] mx-auto px-4 lg:px-6 py-10 lg:py-14">
        <h2 className="ds-heading text-[22px] lg:text-[28px] text-ink mb-5">Price to your port</h2>
        <PriceToPort />
      </section>

      <section className="relative bg-ink text-white py-12 lg:py-16 overflow-hidden">
        <Image
          src="/images/banners/car-purchase-agreement-desk.png"
          alt=""
          fill
          sizes="100vw"
          placeholder={(blurMap as Record<string, string>)["/images/banners/car-purchase-agreement-desk.png"] ? "blur" : "empty"}
          blurDataURL={(blurMap as Record<string, string>)["/images/banners/car-purchase-agreement-desk.png"]}
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/60" />
        <div className="relative max-w-[1280px] mx-auto px-4 lg:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <h2 className="ds-heading text-[24px] lg:text-[32px] mb-2">Sell with SAFE TRADING</h2>
            <p className="text-white/70 max-w-lg">
              List your cars, parts or cosmetics. We check every company, build the quotation and keep the buyer and seller
              informed at every step.
            </p>
          </div>
          <Button href="/seller/apply" className="shrink-0">Apply to sell</Button>
        </div>
      </section>
    </div>
  );
}
