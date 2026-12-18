"use client";

import Link from "next/link";
import { AdminMobileHeader } from "@/components/layout/AdminMobileHeader";
import { useAdminBadges } from "@/components/layout/AdminSidebar";
import { useDemoStore } from "@/store/useDemoStore";
import { useAllProducts } from "@/store/selectors";
import { totalToPort } from "@/data/products";
import { sellerCommission, formatUSD } from "@/lib/pricing";
import { formatDate } from "@/data/today";

export default function AdminOverviewPage() {
  const badges = useAdminBadges();
  const quotes = useDemoStore((s) => s.quotes);
  const orders = useDemoStore((s) => s.orders);
  const log = useDemoStore((s) => s.log);
  const products = useAllProducts();

  const paidOrders = orders.filter((o) => o.status !== "Accepted");
  const byCategory: Record<string, number> = {};
  let commission = 0;
  for (const o of paidOrders) {
    const product = products.find((p) => p.id === o.productId);
    if (!product) continue;
    const goods = totalToPort(product, o.portId, o.shippingMethod, o.quantity).goods;
    byCategory[product.category] = (byCategory[product.category] ?? 0) + goods;
    commission += sellerCommission(goods);
  }
  const salesValue = Object.values(byCategory).reduce((a, b) => a + b, 0);
  const maxCategory = Math.max(1, ...Object.values(byCategory));

  const steps = [
    { label: "Requested", value: quotes.filter((q) => q.status === "Requested").length },
    { label: "Quotation sent", value: quotes.filter((q) => q.status === "Quotation sent").length },
    { label: "Waiting for payment", value: orders.filter((o) => o.status === "Accepted").length },
    { label: "Preparing", value: orders.filter((o) => o.status === "Paid").length },
    { label: "Shipped", value: orders.filter((o) => o.status === "Shipped").length },
    { label: "Completed", value: orders.filter((o) => o.status === "Completed").length },
  ];
  const maxStep = Math.max(1, ...steps.map((s) => s.value));

  const cards = [
    { label: "Seller to approve", value: badges.approvals > 0 ? 1 : 0, href: "/admin/approvals" },
    {
      label: "Listing to approve",
      value: products.filter((p) => p.status === "Waiting for approval").length,
      href: "/admin/approvals",
    },
    { label: "Requests without a quotation", value: badges.quotations, href: "/admin/quotations" },
    { label: "Transfer to confirm", value: badges.payments, href: "/admin/payments" },
  ];

  return (
    <div>
      <AdminMobileHeader title="Overview" />
      <div className="px-4 lg:px-10 py-6 lg:py-8">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-[22px] lg:text-[28px] font-extrabold text-ink">Overview</h1>
            <p className="text-muted">{formatDate(0)}</p>
          </div>
          <button className="hidden lg:block h-11 px-4 border border-ink font-bold">Export to Excel</button>
        </div>

        <h2 className="font-extrabold text-lg mb-3">Waiting for you</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {cards.map((c) => (
            <Link key={c.label} href={c.href} className="border-t-2 border-orange bg-white p-4">
              <p className="text-[32px] font-extrabold">{c.value}</p>
              <p className="text-muted mb-3">{c.label}</p>
              <span className="text-action font-bold">Open →</span>
            </Link>
          ))}
        </div>

        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-6 lg:items-start">
          <div className="border border-line p-5 mb-6 lg:mb-0">
            <h2 className="font-extrabold text-lg mb-4">{new Date().toLocaleString("en-US", { month: "long" })}</h2>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div>
                <p className="text-muted text-[13px]">Orders</p>
                <p className="text-[28px] font-extrabold">{paidOrders.length}</p>
              </div>
              <div>
                <p className="text-muted text-[13px]">Sales value</p>
                <p className="text-[28px] font-extrabold tabular-nums">USD {formatUSD(salesValue)}</p>
              </div>
              <div>
                <p className="text-muted text-[13px]">Commission, paid orders</p>
                <p className="text-[28px] font-extrabold tabular-nums">USD {formatUSD(commission)}</p>
              </div>
            </div>
            <div className="space-y-3">
              {Object.entries(byCategory).map(([cat, value]) => (
                <div key={cat} className="flex items-center gap-3">
                  <span className="w-24 capitalize text-[15px]">{cat}</span>
                  <div className="flex-1 h-2 bg-page">
                    <div className="h-full bg-orange" style={{ width: `${(value / maxCategory) * 100}%` }} />
                  </div>
                  <span className="font-bold tabular-nums w-24 text-right">USD {formatUSD(value)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:block border border-line p-5">
            <h2 className="font-extrabold text-lg mb-4">Latest activity</h2>
            <div className="space-y-4">
              {log.slice(0, 6).map((entry) => (
                <div key={entry.id} className="flex gap-3">
                  <span className="text-muted text-[13px] w-12 shrink-0">{entry.time ?? formatDate(entry.offsetDays)}</span>
                  <div>
                    <p className="font-bold">{entry.title}</p>
                    <p className="text-muted text-[13px]">{entry.actor} · {entry.reference}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/admin/log" className="text-action font-bold block mt-4">Open the audit log</Link>
          </div>
        </div>

        <div className="border border-line p-5 mt-6">
          <h2 className="font-extrabold text-lg mb-4">Orders by step</h2>
          <div className="space-y-3">
            {steps.map((s) => (
              <div key={s.label} className="flex items-center gap-3">
                <span className="w-40 text-[15px]">{s.label}</span>
                <div className="flex-1 h-2 bg-page">
                  <div className="h-full bg-orange" style={{ width: `${(s.value / maxStep) * 100}%` }} />
                </div>
                <span className="font-bold w-6 text-right">{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:hidden border border-line p-5 mt-6">
          <h2 className="font-extrabold text-lg mb-4">Latest activity</h2>
          <div className="space-y-4">
            {log.slice(0, 4).map((entry) => (
              <div key={entry.id} className="flex gap-3">
                <span className="text-muted text-[13px] w-12 shrink-0">{entry.time ?? formatDate(entry.offsetDays)}</span>
                <div>
                  <p className="font-bold">{entry.title}</p>
                  <p className="text-muted text-[13px]">{entry.actor} · {entry.reference}</p>
                </div>
              </div>
            ))}
          </div>
          <Link href="/admin/log" className="text-action font-bold block mt-4">Open the audit log</Link>
        </div>
      </div>
    </div>
  );
}
