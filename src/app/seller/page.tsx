"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ProductPhoto } from "@/components/media/ProductPhoto";
import { StatusLabel } from "@/components/ui/StatusLabel";
import { IconPlus } from "@/components/icons/Icons";
import { Bar3DChart } from "@/components/charts/Bar3DChart";
import { DonutChart } from "@/components/charts/DonutChart";
import { useDemoStore } from "@/store/useDemoStore";
import { useAllProducts, useSellerProducts, useSellerQuotes, useSellerOrders } from "@/store/selectors";
import { productSellerCity, totalToPort } from "@/data/products";
import { sellerCommission, formatUSD } from "@/lib/pricing";
import { formatDate, formatDateShort } from "@/data/today";
import { generateSalesSeries } from "@/lib/salesHistory";

const EARNINGS_SERIES = generateSalesSeries(14, 1337, 1800, 1400);

const SELLER_ID = "demo-motors";

export default function SellerDashboardPage() {
  const products = useSellerProducts(SELLER_ID);
  const quotes = useSellerQuotes(SELLER_ID);
  const orders = useSellerOrders(SELLER_ID);
  const allProducts = useAllProducts();
  const sellerConfirmAvailability = useDemoStore((s) => s.sellerConfirmAvailability);

  const active = products.filter((p) => p.status === "Available").length;
  const waiting = products.filter((p) => p.status === "Waiting for approval").length;
  const open = orders.filter((o) => o.status !== "Completed").length;
  const soldThisMonth = orders.filter((o) => o.status === "Shipped" || o.status === "Completed").length;

  const needsConfirm = quotes.find((q) => q.status === "Requested" && !q.sellerConfirmed);
  const rejectedListing = products.find((p) => p.status === "Rejected");
  const nextPayment = orders.find((o) => o.status === "Shipped") ?? orders.find((o) => o.status === "Paid");

  const todos = [
    needsConfirm && {
      key: "confirm",
      product: allProducts.find((p) => p.id === needsConfirm.productId),
      title: `Is the ${allProducts.find((p) => p.id === needsConfirm.productId)?.title.split(" ").slice(-2).join(" ")} available?`,
      desc: `${needsConfirm.id}, buyer in ${needsConfirm.buyer.country}`,
      action: "Confirm",
      onClick: () => sellerConfirmAvailability(needsConfirm.id),
    },
    {
      key: "question",
      product: allProducts.find((p) => p.category === "cars" && p.title.includes("Grandeur")),
      title: "Question on the Grandeur",
      desc: "A buyer asks for more photos of the interior",
      action: "Reply",
      href: "/seller/listings",
    },
    rejectedListing && {
      key: "rejected",
      product: rejectedListing,
      title: `${rejectedListing.title} rejected`,
      desc: rejectedListing.rejectionReason,
      action: "Fix",
      href: "/seller/listings",
    },
  ].filter(Boolean) as {
    key: string;
    product?: ReturnType<typeof useAllProducts>[number];
    title: string;
    desc?: string;
    action: string;
    href?: string;
    onClick?: () => void;
  }[];

  return (
    <div className="px-4 lg:px-10 py-6 lg:py-8">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-[22px] lg:text-[28px] font-extrabold text-ink">Good morning</h1>
          <p className="text-muted">{todos.length} things need your attention today.</p>
        </div>
        <Button href="/seller/add" className="hidden lg:flex items-center gap-2">
          <IconPlus className="w-4 h-4" /> Add product
        </Button>
      </div>

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-6 lg:items-start">
        <div className="border border-line mb-6 lg:mb-0">
          <h2 className="font-extrabold text-lg px-4 py-3 border-b border-line">To do now</h2>
          <div className="divide-y divide-line">
            {todos.map((t) => (
              <div key={t.key} className="flex items-center gap-3 px-4 py-3">
                {t.product && <div className="relative w-12 h-12 bg-page shrink-0 overflow-hidden"><ProductPhoto product={t.product} sizes="48px" /></div>}
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-ink truncate">{t.title}</p>
                  <p className="text-muted text-[13px] truncate">{t.desc}</p>
                </div>
                {t.onClick ? (
                  <button onClick={t.onClick} className="h-10 px-4 border border-ink font-bold text-[15px] shrink-0">
                    {t.action}
                  </button>
                ) : (
                  <Link href={t.href ?? "#"} className="h-10 px-4 border border-ink font-bold text-[15px] shrink-0 flex items-center">
                    {t.action}
                  </Link>
                )}
              </div>
            ))}
            {todos.length === 0 && <p className="px-4 py-6 text-muted">Nothing needs your attention.</p>}
          </div>
        </div>

        {nextPayment && (
          <div className="bg-ink text-white p-5 mb-6 lg:mb-0">
            <h3 className="font-extrabold mb-1">Next payment</h3>
            <p className="text-white/60 text-[13px] mb-4">
              {allProducts.find((p) => p.id === nextPayment.productId)?.title}, when the ship arrives
            </p>
            {(() => {
              const product = allProducts.find((p) => p.id === nextPayment.productId)!;
              const goods = totalToPort(product, nextPayment.portId, nextPayment.shippingMethod, nextPayment.quantity).goods;
              const commission = sellerCommission(goods);
              return (
                <>
                  <Row label="Sale price" value={`USD ${formatUSD(goods)}`} />
                  <Row label="Commission, 5%" value={`− USD ${formatUSD(commission)}`} />
                  <div className="h-px bg-orange my-3" />
                  <p className="text-white/60 text-[13px]">You receive</p>
                  <p className="text-[28px] font-extrabold tabular-nums">USD {formatUSD(goods - commission)}</p>
                </>
              );
            })()}
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line mt-6 mb-6">
        {[
          { label: "Active listings", value: active },
          { label: "Waiting for approval", value: waiting },
          { label: "Open orders", value: open },
          { label: "Sold this month", value: soldThisMonth },
        ].map((s) => (
          <div key={s.label} className="bg-white p-4">
            <p className="text-muted text-[13px]">{s.label}</p>
            <p className="text-[28px] font-extrabold">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-6 mb-6">
        <div className="border border-line mb-6 lg:mb-0">
          <div className="flex items-end justify-between px-4 py-3 border-b border-line">
            <h2 className="font-extrabold text-lg">Earnings, last 14 days</h2>
            <p className="text-right">
              <span className="text-muted text-[13px] block">You receive, after commission</span>
              <span className="font-extrabold text-lg tabular-nums">
                USD {formatUSD(EARNINGS_SERIES.reduce((sum, d) => sum + (d.value - sellerCommission(d.value)), 0))}
              </span>
            </p>
          </div>
          <div className="px-4 py-4">
            <Bar3DChart
              data={EARNINGS_SERIES.map((d) => ({
                label: formatDateShort(d.day - EARNINGS_SERIES.length),
                value: d.value - sellerCommission(d.value),
              }))}
            />
          </div>
        </div>
        <div className="border border-line h-fit">
          <h2 className="font-extrabold text-lg px-4 py-3 border-b border-line">Listings by category</h2>
          <div className="px-4 py-5">
            <DonutChart
              slices={[
                { label: "Cars", value: products.filter((p) => p.category === "cars").length, color: "var(--color-orange)" },
                { label: "Parts", value: products.filter((p) => p.category === "parts").length, color: "var(--color-ink)" },
              ].filter((s) => s.value > 0)}
            />
          </div>
        </div>
      </div>

      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-6">
        <div className="border border-line">
          <h2 className="font-extrabold text-lg px-4 py-3 border-b border-line">Recent orders</h2>
          <div className="divide-y divide-line">
            {orders.slice(0, 5).map((o) => {
              const product = allProducts.find((p) => p.id === o.productId);
              if (!product) return null;
              const goods = totalToPort(product, o.portId, o.shippingMethod, o.quantity).goods;
              const receive = goods - sellerCommission(goods);
              return (
                <Link key={o.id} href={`/seller/orders`} className="flex items-center gap-3 px-4 py-3">
                  <span className="text-muted font-bold w-16 shrink-0">{o.id}</span>
                  <span className="flex-1 min-w-0 truncate">{product.title}</span>
                  <span className="text-muted w-20 shrink-0 hidden sm:block">{productSellerCity(product)}</span>
                  <StatusLabel status={o.status === "Accepted" ? "Requested" : o.status} />
                  <span className="font-bold tabular-nums w-24 text-right shrink-0">USD {formatUSD(receive)}</span>
                </Link>
              );
            })}
          </div>
        </div>
        <div className="hidden lg:block border border-line mt-6 lg:mt-0 h-fit">
          <h2 className="font-extrabold text-lg px-4 py-3 border-b border-line">Most viewed this week</h2>
          <div className="px-4 py-3 space-y-3">
            {[
              { label: "Hyundai Tucson", views: 128 },
              { label: "Kia Sportage", views: 96 },
              { label: "Hyundai Grandeur", views: 54 },
            ].map((v) => (
              <div key={v.label}>
                <div className="flex items-center justify-between mb-1">
                  <span>{v.label}</span>
                  <span className="font-bold">{v.views}</span>
                </div>
                <div className="h-1.5 bg-page">
                  <div className="h-full bg-orange" style={{ width: `${(v.views / 128) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="sr-only">{formatDate(0)}</p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between mb-2">
      <span className="text-white/80">{label}</span>
      <span className="font-bold tabular-nums">{value}</span>
    </div>
  );
}
