"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import type { Ad } from "@/data/ads";
import blurMap from "@/data/blur-placeholders.json";

export function AdBanner({ ad }: { ad: Ad }) {
  const blurDataURL = (blurMap as Record<string, string>)[ad.image];
  return (
    <Link
      href={ad.href}
      className="group relative block h-[220px] lg:h-[260px] overflow-hidden bg-ink"
    >
      <Image
        src={ad.image}
        alt={ad.sponsor}
        fill
        sizes="(min-width: 1024px) 1280px, 100vw"
        placeholder={blurDataURL ? "blur" : "empty"}
        blurDataURL={blurDataURL}
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/40 to-transparent" />
      <span className="absolute top-3 left-3 bg-white/90 text-ink text-[11px] font-bold px-2 py-1 tracking-wide uppercase">
        Sponsored
      </span>
      <div className="absolute inset-y-0 left-0 flex flex-col justify-center gap-2 px-5 lg:px-10 max-w-[480px]">
        <p className="text-orange font-bold text-[13px] uppercase tracking-wide">{ad.sponsor}</p>
        <h3 className="ds-heading text-white text-[22px] lg:text-[28px] leading-tight">{ad.headline}</h3>
        <p className="text-white/75 text-[14px]">{ad.sub}</p>
        <span className="mt-2 inline-flex items-center gap-1.5 text-white font-bold text-[14px] w-fit border-b-2 border-orange pb-0.5">
          {ad.cta} <ArrowRight size={14} />
        </span>
      </div>
    </Link>
  );
}
