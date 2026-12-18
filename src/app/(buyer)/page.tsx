"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HeroArt } from "@/components/home/HeroArt";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";
import { Car } from "@/components/car/Car";
import { HeadlightIcon, CosmeticBottleIcon, BoxIcon } from "@/components/product/icons";
import {
  IconShieldCheck,
  IconDocument,
  IconShip,
  IconChevronRight,
  IconSearch,
  IconBell,
  IconShield,
} from "@/components/icons/Icons";
import { DeliverToSheet } from "@/components/layout/DeliverToSheet";
import { useCatalogueProducts, useCategoryCounts } from "@/store/selectors";
import { useDemoStore } from "@/store/useDemoStore";
import { PORTS } from "@/data/ports";

const CATEGORY_TILES = [
  { id: "cars", label: "Cars", shortLabel: "Cars", href: "/c/cars", art: <Car body="sedan" colour="orange" className="w-full h-full" /> },
  { id: "parts", label: "Parts", shortLabel: "Parts", href: "/c/parts", art: <HeadlightIcon className="w-full h-full" /> },
  { id: "cosmetics", label: "Cosmetics", shortLabel: "Cosmetics", href: "/c/cosmetics", art: <CosmeticBottleIcon className="w-full h-full" /> },
  { id: "other", label: "Other products", shortLabel: "Other", href: "/c/other", art: <BoxIcon className="w-full h-full" /> },
] as const;

const SAFETY = [
  {
    icon: IconShieldCheck,
    title: "Verified sellers",
    desc: "SAFE TRADING checks every company before it can sell.",
    link: "How we check sellers",
  },
  {
    icon: IconDocument,
    title: "Full price first",
    desc: "You see the product, shipping and fees before you pay.",
    link: "See a sample quotation",
  },
  {
    icon: IconShip,
    title: "Tracked orders",
    desc: "Follow your order from Incheon to your own port.",
    link: "How tracking works",
  },
];

export default function HomePage() {
  const cars = useCatalogueProducts("cars");
  const counts = useCategoryCounts();
  const newArrivals = cars.slice(0, 4);
  const [deliverOpen, setDeliverOpen] = useState(false);
  const [query, setQuery] = useState("");
  const portId = useDemoStore((s) => s.portId);
  const port = PORTS.find((p) => p.id === portId) ?? PORTS[0];
  const router = useRouter();

  return (
    <div className="flex flex-col">
      <div className="lg:hidden">
        <div className="flex items-center justify-between h-14 px-4 border-b border-line">
          <Link href="/" className="flex items-center gap-2">
            <span className="w-5 h-5 bg-orange" aria-hidden />
            <span className="text-lg font-extrabold">SAFE TRADING</span>
          </Link>
          <IconBell className="w-6 h-6 text-ink" />
        </div>
        <div className="px-4 py-3">
          <form
            className="flex h-12"
            onSubmit={(e) => {
              e.preventDefault();
              router.push(`/browse?q=${encodeURIComponent(query)}`);
            }}
          >
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Model, brand or part number"
              className="flex-1 border border-ink border-r-0 px-3 text-base outline-none"
            />
            <button type="submit" aria-label="Search" className="w-12 bg-ink text-white flex items-center justify-center shrink-0">
              <IconSearch className="w-5 h-5" />
            </button>
          </form>
          <button onClick={() => setDeliverOpen(true)} className="flex items-center justify-between w-full mt-3 text-[15px]">
            <span className="flex items-center gap-1.5">
              <IconShield className="w-4 h-4 text-orange" />
              Deliver to <span className="font-bold">{port.country}, {port.city}</span>
            </span>
            <span className="underline">Change</span>
          </button>
        </div>
      </div>
      <DeliverToSheet open={deliverOpen} onClose={() => setDeliverOpen(false)} />

      <section className="order-1 max-w-[1280px] mx-auto w-full px-4 lg:px-6 py-6 lg:py-10 grid lg:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-[28px] leading-tight lg:text-5xl font-extrabold text-ink mb-4">
            Cars, parts and cosmetics, direct from Korea.
          </h1>
          <p className="text-[15px] text-muted mb-6">See the full price to your own port before you pay.</p>
          <div className="hidden lg:flex gap-3">
            <Button href="/browse">Browse products</Button>
            <Button href="/request/car-tucson" variant="secondary">
              Request a quotation
            </Button>
          </div>
        </div>
        <div className="bg-page">
          <HeroArt className="w-full h-auto" />
        </div>
      </section>

      <section className="order-3 lg:order-2 bg-ink text-white">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 grid lg:grid-cols-3 gap-6 lg:gap-0 lg:divide-x divide-white/15">
          {[
            { n: 1, title: "Request a quotation", desc: "Choose a product and your port." },
            { n: 2, title: "Approve the full price", desc: "Product, shipping and fees together." },
            { n: 3, title: "Track the shipment", desc: "From Incheon to your port." },
          ].map((s) => (
            <div key={s.n} className="flex gap-4 lg:px-8 first:lg:pl-0">
              <span className="w-8 h-8 bg-orange text-ink font-bold flex items-center justify-center shrink-0">
                {s.n}
              </span>
              <div>
                <h3 className="font-bold mb-1">{s.title}</h3>
                <p className="text-white/70 text-[15px]">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="order-2 lg:order-3 max-w-[1280px] mx-auto w-full px-4 lg:px-6 py-8">
        <h2 className="text-[22px] lg:text-2xl font-extrabold text-ink mb-4">Shop by category</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
          {CATEGORY_TILES.map((t) => (
            <Link key={t.id} href={t.href} className="bg-page p-6 flex flex-col gap-3 lg:hover:outline lg:hover:outline-1 lg:hover:outline-ink">
              <div className="h-20 lg:h-28">{t.art}</div>
              <div className="flex items-center justify-between">
                <span className="font-bold text-ink lg:hidden">{t.shortLabel}</span>
                <span className="font-bold text-ink hidden lg:inline">{t.label}</span>
                <span className="text-muted text-[13px] hidden lg:inline">
                  {counts[t.id]} {counts[t.id] === 1 ? "product" : "products"}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="order-4 max-w-[1280px] mx-auto w-full px-4 lg:px-6 py-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[22px] lg:text-2xl font-extrabold text-ink">New arrivals</h2>
          <Link href="/c/cars" className="text-action font-bold hidden lg:inline">
            See all products
          </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6">
          {newArrivals.map((car, i) => (
            <ProductCard key={car.id} product={car} index={i} />
          ))}
        </div>
        <Link href="/c/cars" className="text-action font-bold block text-center mt-4 lg:hidden">
          See all
        </Link>
      </section>

      <section className="order-5 max-w-[1280px] mx-auto w-full px-4 lg:px-6 py-8 border-t border-line">
        <h2 className="text-[22px] lg:text-2xl font-extrabold text-ink mb-4">Why it is safe</h2>
        <div className="hidden lg:grid lg:grid-cols-3 border border-line divide-x divide-line">
          {SAFETY.map((s) => (
            <div key={s.title} className="p-6">
              <s.icon className="w-8 h-8 text-orange mb-4" />
              <h3 className="font-bold text-ink mb-1">{s.title}</h3>
              <p className="text-muted text-[15px] mb-3">{s.desc}</p>
              <Link href="/how-it-works" className="text-action font-bold">
                {s.link}
              </Link>
            </div>
          ))}
        </div>
        <div className="lg:hidden divide-y divide-line border-t border-line">
          {SAFETY.map((s) => (
            <Link key={s.title} href="/how-it-works" className="flex items-center gap-3 py-4">
              <s.icon className="w-6 h-6 text-orange shrink-0" />
              <div className="flex-1">
                <h3 className="font-bold text-ink">{s.title}</h3>
                <p className="text-muted text-[15px]">{s.desc}</p>
              </div>
              <IconChevronRight className="w-4 h-4 text-muted shrink-0" />
            </Link>
          ))}
        </div>
      </section>

      <section className="order-6 bg-orange">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-[22px] lg:text-[28px] font-extrabold text-ink mb-2">
              Do you sell in Korea? Reach buyers overseas.
            </h2>
            <p className="text-ink/80">Apply in four short steps. We handle the quotation and the buyer.</p>
          </div>
          <Button href="/seller/apply" variant="secondary" className="shrink-0">
            Apply to sell
          </Button>
        </div>
      </section>
    </div>
  );
}
