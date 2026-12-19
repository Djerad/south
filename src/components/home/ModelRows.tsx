"use client";

import Image from "next/image";
import Link from "next/link";
import { Marquee } from "@/components/marquee/Marquee";
import type { CarModelGroup } from "@/lib/carModels";
import { formatUSD } from "@/lib/pricing";
import blurMap from "@/data/blur-placeholders.json";

function Tile({ group }: { group: CarModelGroup }) {
  const blurDataURL = (blurMap as Record<string, string>)[group.photo];
  return (
    <Link
      href={`/c/cars?model=${encodeURIComponent(group.model)}`}
      className="relative w-[220px] shrink-0 bg-white border border-line lg:hover:border-ink transition-colors"
    >
      <div className="relative aspect-[4/3] bg-page">
        <Image
          src={group.photo}
          alt={`${group.make} ${group.model}`}
          fill
          sizes="220px"
          placeholder={blurDataURL ? "blur" : "empty"}
          blurDataURL={blurDataURL}
          className="object-cover"
        />
      </div>
      <div className="p-3">
        <p className="ds-heading text-ink text-[16px]">
          {group.make} {group.model}
          {group.exportName && <span className="text-muted font-normal text-[13px]"> ({group.exportName})</span>}
        </p>
        <div className="flex items-center justify-between mt-1 text-[13px]">
          <span className="text-muted">{group.count} {group.count === 1 ? "car" : "cars"}</span>
          <span className="font-bold text-ink">from USD {formatUSD(group.lowestPrice)}</span>
        </div>
      </div>
    </Link>
  );
}

export function ModelRows({ groups }: { groups: CarModelGroup[] }) {
  if (groups.length === 0) return null;
  return (
    <div className="space-y-4">
      <Marquee gapClassName="gap-4">
        {groups.map((g) => (
          <Tile key={g.key} group={g} />
        ))}
      </Marquee>
      <div className="hidden lg:block">
        <Marquee direction="right" gapClassName="gap-4">
          {[...groups].reverse().map((g) => (
            <Tile key={`r-${g.key}`} group={g} />
          ))}
        </Marquee>
      </div>
    </div>
  );
}
