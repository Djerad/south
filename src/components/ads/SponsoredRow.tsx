"use client";

import Image from "next/image";
import Link from "next/link";
import type { Ad } from "@/data/ads";
import blurMap from "@/data/blur-placeholders.json";

export function SponsoredRow({ ads }: { ads: Ad[] }) {
  if (ads.length === 0) return null;
  return (
    <div className="mb-5">
      <p className="text-muted text-[12px] font-bold uppercase tracking-wide mb-2">Sponsored</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {ads.map((ad) => {
          const blurDataURL = (blurMap as Record<string, string>)[ad.image];
          return (
            <Link key={ad.id} href={ad.href} className="group relative flex h-24 overflow-hidden border border-line bg-white">
              <div className="relative w-24 shrink-0 bg-page overflow-hidden">
                <Image
                  src={ad.image}
                  alt={ad.sponsor}
                  fill
                  sizes="96px"
                  placeholder={blurDataURL ? "blur" : "empty"}
                  blurDataURL={blurDataURL}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex-1 min-w-0 px-3 py-2 flex flex-col justify-center">
                <p className="text-muted text-[11px] font-bold uppercase tracking-wide">{ad.sponsor}</p>
                <p className="font-bold text-ink text-[14px] leading-snug line-clamp-2">{ad.headline}</p>
                <p className="text-action text-[12px] font-bold mt-0.5">{ad.cta}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
