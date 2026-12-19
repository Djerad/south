"use client";

import Image from "next/image";
import Link from "next/link";
import type { Car } from "@/data/cars";
import blurMap from "@/data/blur-placeholders.json";

const LABELS: Record<string, string> = {
  suv: "SUV",
  sedan: "Sedan",
  hatch: "Small car",
  truck: "Truck",
};

export function BodyTypeTiles({ cars }: { cars: Car[] }) {
  const available = cars.filter((c) => c.status === "Available");
  const byBody = new Map<string, { photo: string; count: number }>();
  for (const c of available) {
    const existing = byBody.get(c.body);
    if (existing) existing.count += 1;
    else byBody.set(c.body, { photo: c.photos[0], count: 1 });
  }
  const entries = Array.from(byBody.entries()).sort((a, b) => b[1].count - a[1].count);
  if (entries.length === 0) return null;
  const [large, ...rest] = entries;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-4 lg:items-start">
      <Tile body={large[0]} photo={large[1].photo} count={large[1].count} large />
      <div className="grid grid-cols-2 lg:grid-cols-1 gap-3 lg:gap-4">
        {rest.map(([body, data]) => (
          <Tile key={body} body={body} photo={data.photo} count={data.count} />
        ))}
      </div>
    </div>
  );
}

function Tile({ body, photo, count, large }: { body: string; photo: string; count: number; large?: boolean }) {
  const blurDataURL = (blurMap as Record<string, string>)[photo];
  return (
    <Link
      href={`/c/cars?body=${body}`}
      className={`relative block overflow-hidden group ${large ? "aspect-[4/3] lg:aspect-[16/11]" : "aspect-[4/3] lg:aspect-[16/10]"}`}
    >
      <Image
        src={photo}
        alt={LABELS[body] ?? body}
        fill
        sizes={large ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 50vw, 50vw"}
        placeholder={blurDataURL ? "blur" : "empty"}
        blurDataURL={blurDataURL}
        className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
      <div className="absolute bottom-0 left-0 p-4">
        <p className={`ds-heading text-white ${large ? "text-[24px] lg:text-[28px]" : "text-[18px]"}`}>
          {LABELS[body] ?? body}
        </p>
        <p className="text-white/80 text-[13px]">{count} {count === 1 ? "car" : "cars"}</p>
      </div>
    </Link>
  );
}
