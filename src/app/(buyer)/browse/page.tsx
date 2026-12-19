"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { MagnifyingGlass, Heart, CaretRight, Package } from "@phosphor-icons/react/dist/ssr";
import { useAllProducts, useCategoryCounts } from "@/store/selectors";
import type { CategoryId } from "@/data/products";
import blurMap from "@/data/blur-placeholders.json";

const TILES: { id: CategoryId; label: string; desc: string; href: string }[] = [
  { id: "cars", label: "Cars", desc: "SUV, sedan, small car, truck", href: "/c/cars" },
  { id: "parts", label: "Parts", desc: "By part number or by car", href: "/c/parts" },
  { id: "cosmetics", label: "Cosmetics", desc: "Creams, serums, masks", href: "/c/cosmetics" },
  { id: "other", label: "Other products", desc: "Food and more", href: "/c/other" },
];

const POPULAR = ["Hyundai Tucson", "Under USD 10,000", "DEMO-92101", "Sheet masks", "Porter truck"];

export default function BrowsePage() {
  const counts = useCategoryCounts();
  const products = useAllProducts();
  const [query, setQuery] = useState("");
  const router = useRouter();

  const photoFor = (id: CategoryId) => products.find((p) => p.category === id && p.photos.length > 0)?.photos[0];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/browse?q=${encodeURIComponent(query)}`);
  };

  return (
    <div>
      <div className="flex items-center justify-between h-14 px-4 lg:hidden">
        <h1 className="ds-heading text-[20px]">Browse</h1>
        <Heart size={22} />
      </div>

      <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-4 lg:py-8">
        <form onSubmit={submit} className="flex h-12 lg:h-11 mb-6 lg:max-w-xl">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Model, brand or part number"
            className="flex-1 border border-ink border-r-0 px-3 text-base outline-none"
          />
          <button type="submit" aria-label="Search" className="w-12 bg-ink text-white flex items-center justify-center shrink-0">
            <MagnifyingGlass size={20} />
          </button>
        </form>

        <div className="lg:hidden border-t border-line">
          {TILES.map((t) => {
            const photo = photoFor(t.id);
            const blurDataURL = photo ? (blurMap as Record<string, string>)[photo] : undefined;
            return (
              <Link key={t.id} href={t.href} className="flex items-center gap-4 py-4 border-b border-line">
                <div className="relative w-16 h-16 bg-page shrink-0 overflow-hidden flex items-center justify-center">
                  {photo ? (
                    <Image src={photo} alt="" fill sizes="64px" placeholder={blurDataURL ? "blur" : "empty"} blurDataURL={blurDataURL} className="object-cover" />
                  ) : (
                    <Package size={28} className="text-muted" />
                  )}
                </div>
                <div className="flex-1">
                  <h2 className="font-bold text-ink">{t.label}</h2>
                  <p className="text-[13px] text-muted">{t.desc}</p>
                </div>
                <span className="text-muted">{counts[t.id]}</span>
                <CaretRight size={16} className="text-muted" />
              </Link>
            );
          })}
        </div>

        <div className="hidden lg:grid grid-cols-4 gap-6">
          {TILES.map((t) => {
            const photo = photoFor(t.id);
            const blurDataURL = photo ? (blurMap as Record<string, string>)[photo] : undefined;
            return (
              <Link key={t.id} href={t.href} className="bg-page flex flex-col hover:outline hover:outline-1 hover:outline-ink">
                <div className="relative h-36 bg-white overflow-hidden flex items-center justify-center">
                  {photo ? (
                    <Image src={photo} alt="" fill sizes="25vw" placeholder={blurDataURL ? "blur" : "empty"} blurDataURL={blurDataURL} className="object-cover" />
                  ) : (
                    <Package size={40} className="text-muted" />
                  )}
                </div>
                <div className="p-5">
                  <h2 className="font-bold text-ink text-lg">{t.label}</h2>
                  <p className="text-muted text-[15px]">{t.desc}</p>
                  <p className="text-muted text-[13px] mt-1">{counts[t.id]} products</p>
                </div>
              </Link>
            );
          })}
        </div>

        <h2 className="font-bold text-ink mt-8 mb-3">Popular searches</h2>
        <div className="flex flex-wrap gap-2 mb-8">
          {POPULAR.map((p) => (
            <Link
              key={p}
              href={`/browse?q=${encodeURIComponent(p)}`}
              className="border border-field px-3 py-2 font-bold text-[15px] hover:border-ink"
            >
              {p}
            </Link>
          ))}
        </div>

        <div className="bg-orange p-6">
          <h2 className="text-[22px] font-extrabold text-ink mb-2">Can&apos;t find it?</h2>
          <p className="text-ink/80 mb-4">Our team searches for it in Korea.</p>
          <Link href="/contact" className="inline-flex h-12 items-center justify-center px-5 font-bold border border-ink bg-white">
            Tell us what you need
          </Link>
        </div>
      </div>
    </div>
  );
}
