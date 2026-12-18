"use client";

import { useState } from "react";
import Link from "next/link";
import { IconSearch } from "@/components/icons/Icons";
import { ProductImage } from "@/components/product/ProductImage";
import { StatusLabel } from "@/components/ui/StatusLabel";
import { StepBar } from "@/components/ui/StepProgress";
import { useMyOrders, useAllProducts } from "@/store/selectors";
import { orderStepIndex } from "@/lib/steps";
import { formatUSD } from "@/lib/pricing";
import { totalToPort } from "@/data/products";
import { formatDate } from "@/data/today";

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
        <h1 className="text-[22px] font-extrabold">Orders</h1>
        <IconSearch className="w-5 h-5" />
      </div>

      <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-4 lg:py-8">
        <h1 className="hidden lg:block text-[28px] font-extrabold mb-4">Orders</h1>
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

        <div className="space-y-3">
          {visible.map((o) => {
            const product = products.find((p) => p.id === o.productId);
            if (!product) return null;
            const total = totalToPort(product, o.portId, o.shippingMethod, o.quantity).total;
            return (
              <div key={o.id} className="border border-line p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-muted font-bold">{o.id}</span>
                  <StatusLabel status={o.status === "Accepted" ? "Waiting for payment" : o.status} />
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <ProductImage product={product} className="w-14 h-14 bg-page p-1 shrink-0" />
                  <div>
                    <p className="font-bold text-ink">{product.title}</p>
                    <p className="font-bold tabular-nums">USD {formatUSD(total)}</p>
                  </div>
                </div>
                {o.status === "Shipped" && o.tracking && (
                  <p className="text-[13px] text-muted mb-2">
                    Arrives in {o.portId} <span className="font-bold text-ink">{formatDate(o.tracking.arrivalOffset)}</span>
                  </p>
                )}
                <StepBar currentIndex={orderStepIndex(o.status)} className="mb-3" />
                {o.status === "Accepted" && (
                  <Link href={`/orders/${o.id}/pay`} className="block w-full h-12 bg-action text-white font-bold flex items-center justify-center">
                    See the transfer details
                  </Link>
                )}
                {o.status === "Shipped" && (
                  <Link href={`/orders/${o.id}`} className="block w-full h-12 border border-ink font-bold flex items-center justify-center">
                    Follow the ship
                  </Link>
                )}
                {o.status === "Paid" && (
                  <Link href={`/orders/${o.id}`} className="text-action font-bold">View order</Link>
                )}
                {o.status === "Completed" && (
                  <div className="flex items-center justify-between pt-2 border-t border-line">
                    <Link href={`/orders/${o.id}`} className="text-action font-bold">Invoice</Link>
                    <Link href={`/p/${product.id}`} className="text-action font-bold">Order again</Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
