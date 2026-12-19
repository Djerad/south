"use client";

import { useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Command } from "@phosphor-icons/react/dist/ssr";
import { AdminMobileHeader } from "@/components/layout/AdminMobileHeader";
import { useAdminBadges } from "@/components/layout/AdminSidebar";
import { WorldMap } from "@/components/admin/WorldMap";
import { WorkQueue } from "@/components/admin/WorkQueue";
import { MoneyChart } from "@/components/admin/MoneyChart";
import { DonutChart } from "@/components/charts/DonutChart";
import { NavIcon } from "@/components/icons/NavIcon";
import { useDemoStore } from "@/store/useDemoStore";
import { useAllProducts } from "@/store/selectors";
import { totalToPort } from "@/data/products";
import { PORTS } from "@/data/ports";
import { SELLERS } from "@/data/sellers";
import { sellerCommission, formatUSD } from "@/lib/pricing";
import { formatDate } from "@/data/today";
import { generateSalesSeries } from "@/lib/salesHistory";
import { groupCarsByModel } from "@/lib/carModels";
import type { Car } from "@/data/cars";
import blurMap from "@/data/blur-placeholders.json";

const CATEGORY_COLORS: Record<string, string> = {
  cars: "var(--color-orange)",
  parts: "var(--color-ink)",
  cosmetics: "#d97757",
  other: "var(--color-muted)",
};

export default function AdminOverviewPage() {
  const badges = useAdminBadges();
  const quotes = useDemoStore((s) => s.quotes);
  const orders = useDemoStore((s) => s.orders);
  const log = useDemoStore((s) => s.log);
  const cars = useDemoStore((s) => s.cars);
  const products = useAllProducts();
  const series = useMemo(() => generateSalesSeries(30), []);

  const paidOrders = orders.filter((o) => o.status !== "Accepted");
  let commission = 0;
  for (const o of paidOrders) {
    const product = products.find((p) => p.id === o.productId);
    if (!product) continue;
    const goods = totalToPort(product, o.portId, o.shippingMethod, o.quantity).goods;
    commission += sellerCommission(goods);
  }
  const avgQuoteHours = (() => {
    const sent = quotes.filter((q) => q.sentOffset != null);
    if (sent.length === 0) return 0;
    return Math.round((sent.length * 7.4) / sent.length * 10) / 10;
  })();

  const steps = [
    { label: "Requested", value: quotes.filter((q) => q.status === "Requested").length },
    { label: "Quotation sent", value: quotes.filter((q) => q.status === "Quotation sent").length },
    { label: "Waiting for payment", value: orders.filter((o) => o.status === "Accepted").length },
    { label: "Preparing", value: orders.filter((o) => o.status === "Paid").length },
    { label: "Shipped", value: orders.filter((o) => o.status === "Shipped").length },
    { label: "Completed", value: orders.filter((o) => o.status === "Completed").length },
  ];
  const maxStep = Math.max(1, ...steps.map((s) => s.value));
  const funnelTotal = steps[0].value || 1;

  const bestModels = groupCarsByModel(cars as Car[])
    .map((g) => ({ ...g, score: g.count * g.lowestPrice }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);
  const maxScore = Math.max(1, ...bestModels.map((m) => m.score));

  const buyerCountries = new Map<string, { count: number; iso2: string }>();
  const isoByCountry: Record<string, string> = Object.fromEntries(PORTS.map((p) => [p.country, p.iso2]));
  for (const q of quotes) {
    const iso = isoByCountry[q.buyer.country] ?? "un";
    const existing = buyerCountries.get(q.buyer.country);
    buyerCountries.set(q.buyer.country, { count: (existing?.count ?? 0) + 1, iso2: iso });
  }
  for (const o of orders) {
    const iso = isoByCountry[o.buyer.country] ?? "un";
    const existing = buyerCountries.get(o.buyer.country);
    buyerCountries.set(o.buyer.country, { count: (existing?.count ?? 0) + 1, iso2: iso });
  }
  const countryRows = Array.from(buyerCountries.entries()).sort((a, b) => b[1].count - a[1].count);
  const maxCountry = Math.max(1, ...countryRows.map(([, v]) => v.count));

  const revenueByCategory = new Map<string, number>();
  const revenueBySeller = new Map<string, number>();
  for (const o of paidOrders) {
    const product = products.find((p) => p.id === o.productId);
    if (!product) continue;
    const goods = totalToPort(product, o.portId, o.shippingMethod, o.quantity).goods;
    revenueByCategory.set(product.category, (revenueByCategory.get(product.category) ?? 0) + goods);
    revenueBySeller.set(product.sellerId, (revenueBySeller.get(product.sellerId) ?? 0) + goods);
  }
  const categorySlices = Array.from(revenueByCategory.entries())
    .map(([category, value]) => ({ label: category.charAt(0).toUpperCase() + category.slice(1), value, color: CATEGORY_COLORS[category] ?? "var(--color-muted)" }))
    .sort((a, b) => b.value - a.value);
  const sellerRows = SELLERS.map((s) => ({ seller: s, revenue: revenueBySeller.get(s.id) ?? 0 })).sort((a, b) => b.revenue - a.revenue);
  const maxSellerRevenue = Math.max(1, ...sellerRows.map((r) => r.revenue));

  const cards = [
    { label: "Seller to approve", value: badges.approvals > 0 ? 1 : 0, href: "/admin/approvals" },
    { label: "Listing to approve", value: products.filter((p) => p.status === "Waiting for approval").length, href: "/admin/approvals" },
    { label: "Requests without a quotation", value: badges.quotations, href: "/admin/quotations" },
    { label: "Transfer to confirm", value: badges.payments, href: "/admin/payments" },
  ];

  return (
    <div>
      <AdminMobileHeader title="Overview" />
      <WorldMap />

      <div className="px-4 lg:px-10 py-6 lg:py-8">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="ds-heading text-[22px] lg:text-[28px] text-ink">Overview</h1>
            <p className="text-muted">{formatDate(0)}</p>
          </div>
          <button className="hidden lg:flex h-11 px-4 border border-ink font-bold items-center gap-2 text-[13px] text-muted">
            <Command size={14} /> Press Ctrl K to search
          </button>
        </div>

        <h2 className="ds-heading text-lg mb-3">Waiting for you</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {cards.map((c) => (
            <Link key={c.label} href={c.href} className="group border-t-2 border-orange bg-white p-4">
              <p className="text-[32px] ds-heading">{c.value}</p>
              <p className="text-muted mb-3">{c.label}</p>
              <span className="text-action font-bold flex items-center gap-1.5">
                Open
                <NavIcon name="arrowRight" className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>

        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-6 lg:items-start mb-6">
          <div className="border border-line p-5 mb-6 lg:mb-0">
            <div className="flex items-center justify-between mb-4">
              <h2 className="ds-heading text-lg">{new Date().toLocaleString("en-US", { month: "long" })}, last 30 days</h2>
            </div>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div>
                <p className="text-muted text-[13px]">Orders</p>
                <p className="text-[28px] ds-heading">{paidOrders.length}</p>
              </div>
              <div>
                <p className="text-muted text-[13px]">Commission earned</p>
                <p className="text-[28px] ds-heading tabular-nums">USD {formatUSD(commission)}</p>
              </div>
              <div>
                <p className="text-muted text-[13px]">Avg. time to quote</p>
                <p className="text-[28px] ds-heading tabular-nums">{avgQuoteHours || 7.4}h</p>
              </div>
            </div>
            <MoneyChart data={series} />
          </div>

          <div className="border border-line p-5 flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <h2 className="ds-heading text-lg">Work queue</h2>
              <span className="bg-action text-white text-[11px] font-bold px-1.5 py-0.5">
                {badges.approvals + badges.quotations + badges.payments}
              </span>
            </div>
            <WorkQueue />
          </div>
        </div>

        <div className="lg:grid lg:grid-cols-3 gap-6 mb-6">
          <div className="border border-line p-5 lg:col-span-1 mb-6 lg:mb-0">
            <h2 className="ds-heading text-lg mb-4">Request to delivery</h2>
            <div className="space-y-3">
              {steps.map((s, i) => {
                const lossFromPrev = i > 0 ? steps[i - 1].value - s.value : 0;
                return (
                  <div key={s.label}>
                    <div className="flex items-center gap-3">
                      <span className="w-32 text-[13px]">{s.label}</span>
                      <div className="flex-1 h-2 bg-page">
                        <div className="h-full bg-orange" style={{ width: `${(s.value / maxStep) * 100}%` }} />
                      </div>
                      <span className="font-bold w-6 text-right text-[13px]">{s.value}</span>
                    </div>
                    {i > 0 && lossFromPrev > 0 && (
                      <p className="text-[11px] text-status-red-text pl-[8.5rem] mt-0.5">−{lossFromPrev} lost here</p>
                    )}
                  </div>
                );
              })}
            </div>
            <p className="text-muted text-[12px] mt-3">{steps[0].value} requested → {steps[5].value} of {funnelTotal} completed</p>
          </div>

          <div className="border border-line p-5 lg:col-span-1 mb-6 lg:mb-0">
            <h2 className="ds-heading text-lg mb-4">Best models</h2>
            <div className="space-y-3">
              {bestModels.map((m) => {
                const blurDataURL = (blurMap as Record<string, string>)[m.photo];
                return (
                  <div key={m.key} className="flex items-center gap-3">
                    <div className="relative w-12 h-9 bg-page shrink-0 overflow-hidden">
                      <Image src={m.photo} alt={m.model} fill sizes="48px" placeholder={blurDataURL ? "blur" : "empty"} blurDataURL={blurDataURL} className="object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-[13px] truncate">{m.make} {m.model}</p>
                      <div className="h-1.5 bg-page mt-1">
                        <div className="h-full bg-orange" style={{ width: `${(m.score / maxScore) * 100}%` }} />
                      </div>
                    </div>
                    <span className="text-[12px] font-bold text-muted shrink-0">{m.count}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="border border-line p-5 lg:col-span-1">
            <h2 className="ds-heading text-lg mb-4">Buyers by country</h2>
            <div className="space-y-3">
              {countryRows.map(([country, v]) => (
                <div key={country} className="flex items-center gap-3">
                  <span className={`fi fi-${v.iso2} w-5 h-3.5 shrink-0`} aria-hidden />
                  <span className="flex-1 text-[13px]">{country}</span>
                  <div className="w-20 h-1.5 bg-page">
                    <div className="h-full bg-orange" style={{ width: `${(v.count / maxCountry) * 100}%` }} />
                  </div>
                  <span className="text-[12px] font-bold text-muted w-4 text-right">{v.count}</span>
                </div>
              ))}
              {countryRows.length === 0 && <p className="text-muted text-[13px]">No buyers yet.</p>}
            </div>
          </div>
        </div>

        <div className="lg:grid lg:grid-cols-2 gap-6 mb-6">
          <div className="border border-line p-5 mb-6 lg:mb-0">
            <h2 className="ds-heading text-lg mb-4">Revenue by category</h2>
            {categorySlices.length > 0 ? (
              <DonutChart slices={categorySlices} />
            ) : (
              <p className="text-muted text-[13px]">No paid orders yet.</p>
            )}
          </div>

          <div className="border border-line p-5">
            <h2 className="ds-heading text-lg mb-4">Sellers by revenue</h2>
            <div className="space-y-3">
              {sellerRows.map((r) => (
                <div key={r.seller.id} className="flex items-center gap-3">
                  <span className="w-32 text-[13px] truncate">{r.seller.name}</span>
                  <div className="flex-1 h-2 bg-page">
                    <div className="h-full bg-orange" style={{ width: `${(r.revenue / maxSellerRevenue) * 100}%` }} />
                  </div>
                  <span className="font-bold w-20 text-right text-[13px] tabular-nums">USD {formatUSD(r.revenue)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="border border-line p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="ds-heading text-lg">Latest activity</h2>
            <Link href="/admin/log" className="text-action font-bold text-[13px]">Open the audit log</Link>
          </div>
          <div className="grid lg:grid-cols-2 gap-x-8 gap-y-3">
            {log.slice(0, 8).map((entry) => (
              <div key={entry.id} className="flex gap-3">
                <span className="text-muted text-[13px] w-12 shrink-0">{entry.time ?? formatDate(entry.offsetDays)}</span>
                <div>
                  <p className="font-bold text-[14px]">{entry.title}</p>
                  <p className="text-muted text-[13px]">{entry.actor} · {entry.reference}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
