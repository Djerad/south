"use client";

import { useState } from "react";
import Link from "next/link";
import { MagnifyingGlass, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { ProductPhoto } from "@/components/media/ProductPhoto";
import { StatusLabel } from "@/components/ui/StatusLabel";
import { RouteLine } from "@/components/orders/RouteLine";
import { useMyOrders, useAllProducts } from "@/store/selectors";
import { orderStepIndex } from "@/lib/steps";
import { formatUSD } from "@/lib/pricing";
import { totalToPort } from "@/data/products";
import { formatDate } from "@/data/today";
import { getPort } from "@/data/ports";

export default function OrdersPage() {
  const orders = useMyOrders();
  const products = useAllProducts();
  const [tab, setTab] = useState<"all" | "active" | "completed">("all");

  const visible = orders.filter((o) =>
    tab === "all" ? true : tab === "active" ? o.status !== "Completed" : o.status === "Completed"
  );

  return (
    <div>
      <div className="flex items-center justify-between h-14 px-4 border-b border-line lg:hidden">
        <h1 className="ds-heading text-[20px]">Orders</h1>
        <MagnifyingGlass size={20} />
      </div>

      <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-4 lg:py-8">
        <h1 className="hidden lg:block ds-heading text-[28px] mb-4">Orders</h1>
        <div className="flex gap-6 border-b border-line mb-4 text-[15px]">
          {[
            { id: "all", label: `All ${orders.length}` },
            { id: "active", label: `Active ${orders.filter((o) => o.status !== "Completed").length}` },
            { id: "completed", label: `Completed ${orders.filter((o) => o.status === "Completed").length}` },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id as typeof tab)}
              className={`pb-3 font-bold relative ${tab === t.id ? "text-ink" : "text-muted"}`}
            >
              {t.label}
              {tab === t.id && <span className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-orange" />}
            </button>
          ))}
        </div>

        {visible.length === 0 && <p className="text-muted py-12 text-center">No orders here yet.</p>}

        <div className="space-y-3">
          {visible.map((o) => {
            const product = products.find((p) => p.id === o.productId);
            if (!product) return null;
            const total = totalToPort(product, o.portId, o.shippingMethod, o.quantity).total;
            const port = getPort(o.portId);
            const progress = orderStepIndex(o.status) / 5;

            return (
              <div key={o.id} className="border border-line p-4 lg:flex lg:items-center lg:gap-6">
                <div className="flex items-center gap-3 lg:w-[280px] lg:shrink-0 mb-3 lg:mb-0">
                  <div className="relative w-16 h-16 bg-page shrink-0 overflow-hidden">
                    <ProductPhoto product={product} sizes="64px" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-muted text-[12px] font-bold">{o.id}</p>
                    <p className="font-bold text-ink truncate">{product.title}</p>
                    <p className="font-bold tabular-nums">USD {formatUSD(total)}</p>
                  </div>
                </div>

                <div className="lg:flex-1 mb-3 lg:mb-0">
                  <RouteLine progress={progress} destIso2={port.iso2} />
                  <div className="flex items-center justify-between mt-1 text-[12px] text-muted">
                    <span>Incheon</span>
                    <span>{port.city}, {port.country}</span>
                  </div>
                  {o.status === "Shipped" && o.tracking && (
                    <p className="text-[13px] text-muted mt-1">
                      Arrives <span className="font-bold text-ink">{formatDate(o.tracking.arrivalOffset)}</span>
                    </p>
                  )}
                </div>

                <div className="lg:w-[140px] lg:shrink-0 mb-3 lg:mb-0">
                  <StatusLabel status={o.status === "Accepted" ? "Waiting for payment" : o.status} />
                </div>

                <div className="lg:w-[180px] lg:shrink-0">
                  {o.status === "Accepted" && (
                    <Link href={`/orders/${o.id}/pay`} className="flex w-full h-11 bg-action text-white font-bold items-center justify-center gap-1">
                      Pay now <ArrowRight size={14} />
                    </Link>
                  )}
                  {o.status === "Shipped" && (
                    <Link href={`/orders/${o.id}`} className="flex w-full h-11 border border-ink font-bold items-center justify-center gap-1">
                      Follow the ship <ArrowRight size={14} />
                    </Link>
                  )}
                  {o.status === "Paid" && (
                    <Link href={`/orders/${o.id}`} className="flex w-full h-11 border border-ink font-bold items-center justify-center">
                      View order
                    </Link>
                  )}
                  {o.status === "Completed" && (
                    <div className="flex items-center justify-between gap-2">
                      <Link href={`/orders/${o.id}`} className="text-action font-bold text-[13px]">Invoice</Link>
                      <Link href={`/p/${product.id}`} className="text-action font-bold text-[13px]">Order again</Link>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
