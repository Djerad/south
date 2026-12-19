"use client";

import Link from "next/link";
import Image from "next/image";
import { Garage, Invoice, HandCoins, UserCircle } from "@phosphor-icons/react/dist/ssr";
import { useDemoStore } from "@/store/useDemoStore";
import { useAllProducts } from "@/store/selectors";
import { PORTS } from "@/data/ports";
import blurMap from "@/data/blur-placeholders.json";

interface QueueRow {
  id: string;
  type: "Listing" | "Seller" | "Quotation" | "Payment";
  title: string;
  buyerName: string;
  iso2?: string;
  hours: number;
  href: string;
}

export function WorkQueue() {
  const cars = useDemoStore((s) => s.cars);
  const parts = useDemoStore((s) => s.parts);
  const cosmetics = useDemoStore((s) => s.cosmetics);
  const other = useDemoStore((s) => s.otherProducts);
  const sellerApplications = useDemoStore((s) => s.sellerApplications);
  const quotes = useDemoStore((s) => s.quotes);
  const orders = useDemoStore((s) => s.orders);
  const products = useAllProducts();

  const rows: QueueRow[] = [];

  for (const p of [...cars, ...parts, ...cosmetics, ...other]) {
    if (p.status === "Waiting for approval") {
      rows.push({ id: p.id, type: "Listing", title: p.title, buyerName: "—", hours: 2, href: "/admin/approvals" });
    }
  }
  for (const a of sellerApplications) {
    if (a.status === "Waiting for approval") {
      rows.push({ id: a.id, type: "Seller", title: a.companyName, buyerName: a.contactName, hours: 48, href: "/admin/approvals" });
    }
  }
  for (const q of quotes) {
    if (q.status === "Requested") {
      const port = PORTS.find((p) => p.id === q.portId);
      rows.push({
        id: q.id,
        type: "Quotation",
        title: products.find((p) => p.id === q.productId)?.title ?? q.productId,
        buyerName: q.buyer.name,
        iso2: port?.iso2,
        hours: q.createdHoursAgo,
        href: `/admin/quotations/${q.id}`,
      });
    }
  }
  for (const o of orders) {
    if (o.receiptUploaded && o.status === "Accepted") {
      const port = PORTS.find((p) => p.id === o.portId);
      rows.push({
        id: o.id,
        type: "Payment",
        title: products.find((p) => p.id === o.productId)?.title ?? o.productId,
        buyerName: o.buyer.name,
        iso2: port?.iso2,
        hours: 20,
        href: `/admin/payments/${o.id}`,
      });
    }
  }

  rows.sort((a, b) => b.hours - a.hours);

  const iconFor = (type: QueueRow["type"]) =>
    type === "Listing" ? Garage : type === "Seller" ? UserCircle : type === "Quotation" ? Invoice : HandCoins;

  const photoFor = (id: string) => products.find((p) => p.id === id)?.photos?.[0];

  if (rows.length === 0) {
    return <p className="text-muted py-8 text-center">Nothing is waiting. The queue is clear.</p>;
  }

  return (
    <div className="divide-y divide-line">
      {rows.map((row) => {
        const Icon = iconFor(row.type);
        const photo = photoFor(row.id);
        const blurDataURL = photo ? (blurMap as Record<string, string>)[photo] : undefined;
        const late = row.hours >= 24;
        return (
          <Link key={`${row.type}-${row.id}`} href={row.href} className="flex items-center gap-3 py-3 hover:bg-page transition-colors px-2 -mx-2">
            <div className="w-11 h-11 bg-page shrink-0 relative overflow-hidden flex items-center justify-center">
              {photo ? (
                <Image src={photo} alt="" fill sizes="44px" placeholder={blurDataURL ? "blur" : "empty"} blurDataURL={blurDataURL} className="object-cover" />
              ) : (
                <Icon size={20} className="text-muted" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-bold text-ink truncate text-[14px]">{row.title}</p>
              <p className="text-muted text-[12px] flex items-center gap-1">
                <span className="inline-flex items-center gap-1 border border-field px-1.5 text-[11px] font-bold text-ink">
                  {row.type}
                </span>
                {row.iso2 && <span className={`fi fi-${row.iso2} w-3.5 h-2.5`} aria-hidden />}
                {row.buyerName}
              </p>
            </div>
            <span className={`text-[12px] font-bold shrink-0 ${late ? "text-status-red-text" : "text-muted"}`}>
              {row.hours < 24 ? `${row.hours} h` : `${Math.round(row.hours / 24)} d`}
            </span>
            <span className="hidden sm:inline-flex h-8 px-3 items-center border border-ink text-[12px] font-bold shrink-0">
              Open
            </span>
          </Link>
        );
      })}
    </div>
  );
}
