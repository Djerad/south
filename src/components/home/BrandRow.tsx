"use client";

import { Marquee } from "@/components/marquee/Marquee";

const BRANDS = ["COSRX", "Laneige", "Innisfree", "Beauty of Joseon", "Some By Mi", "Missha", "ACM", "Dove", "Clear"];

export function BrandRow() {
  return (
    <Marquee gapClassName="gap-3">
      {BRANDS.map((b) => (
        <div
          key={b}
          className="w-[180px] h-20 shrink-0 border border-line flex items-center justify-center px-4 bg-white"
        >
          <span className="ds-heading text-ink text-[20px] text-center leading-none">{b}</span>
        </div>
      ))}
    </Marquee>
  );
}
