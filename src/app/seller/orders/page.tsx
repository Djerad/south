"use client";

import Link from "next/link";
import { ProductPhoto } from "@/components/media/ProductPhoto";
import { StatusLabel } from "@/components/ui/StatusLabel";
import { useDemoStore } from "@/store/useDemoStore";
import { useSellerQuotes, useSellerOrders, useAllProducts } from "@/store/selectors";
import { sellerCommission, formatUSD } from "@/lib/pricing";
import { totalToPort } from "@/data/products";
import { formatDate } from "@/data/today";

const SELLER_ID = "demo-motors";

export default function SellerOrdersPage() {
  const quotes = useSellerQuotes(SELLER_ID).filter((q) => q.status === "Requested");
  const orders = useSellerOrders(SELLER_ID);
  const products = useAllProducts();
  const sellerConfirmAvailability = useDemoStore((s) => s.sellerConfirmAvailability);
  const sellerRejectRequest = useDemoStore((s) => s.sellerRejectRequest);

  const inProgress = orders.filter((o) => o.status !== "Completed");
  const done = orders.filter((o) => o.status === "Completed");

  return (
    <div className="px-4 lg:px-10 py-6 lg:py-8">
      <h1 className="text-[22px] lg:text-[28px] font-extrabold text-ink mb-4">Orders</h1>

      {quotes.length > 0 && (
        <div className="space-y-4 mb-8">
          {quotes.map((q) => {
            const product = products.find((p) => p.id === q.productId);
            if (!product) return null;
            const goods = totalToPort(product, q.portId, q.shippingMethod, q.quantity).goods;
            const receive = goods - sellerCommission(goods);
            return (
              <div key={q.id} className="border-2 border-ink p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-muted font-bold">{q.id}, buyer in {q.buyer.country}</span>
                  <StatusLabel status="Requested" />
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="relative w-14 h-14 bg-page shrink-0 overflow-hidden"><ProductPhoto product={product} sizes="56px" /></div>
                  <div>
                    <p className="font-bold text-ink">{product.title}</p>
                    <p className="text-[13px] text-muted">You receive <span className="font-bold text-ink">USD {formatUSD(receive)}</span></p>
                  </div>
                </div>
                <p className="font-bold mb-3">Is this {product.kind === "car" ? "car" : "item"} still available?</p>
                <button
                  onClick={() => sellerConfirmAvailability(q.id)}
                  className="w-full h-12 bg-action text-white font-bold mb-2"
                >
                  Yes, it is available
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <button onClick={() => sellerRejectRequest(q.id, "No longer available")} className="h-11 border border-ink font-bold">
                    No, reject
                  </button>
                  <button className="h-11 border border-ink font-bold">Ask a question</button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {inProgress.length > 0 && (
        <>
          <h2 className="font-extrabold text-lg mb-3">In progress</h2>
          <div className="space-y-3 mb-8">
            {inProgress.map((o) => {
              const product = products.find((p) => p.id === o.productId);
              if (!product) return null;
              const goods = totalToPort(product, o.portId, o.shippingMethod, o.quantity).goods;
              const receive = goods - sellerCommission(goods);
              return (
                <div key={o.id} className="border border-line p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-muted font-bold">{o.id}, buyer in {o.buyer.country}</span>
                    <StatusLabel status={o.status} />
                  </div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="relative w-14 h-14 bg-page shrink-0 overflow-hidden"><ProductPhoto product={product} sizes="56px" /></div>
                    <div>
                      <p className="font-bold text-ink">{product.title}</p>
                      <p className="text-[13px] text-muted">You receive <span className="font-bold text-ink">USD {formatUSD(receive)}</span></p>
                    </div>
                  </div>
                  {o.tracking ? (
                    <div className="flex items-center justify-between pt-2 border-t border-line">
                      <span className="text-muted text-[13px]">Arrives on {formatDate(o.tracking.arrivalOffset)}</span>
                      <Link href={`/seller/orders/${o.id}/tracking`} className="text-action font-bold">Tracking</Link>
                    </div>
                  ) : (
                    <Link href={`/seller/orders/${o.id}/tracking`} className="block w-full h-11 border border-ink font-bold text-center">
                      Add tracking
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}

      {done.length > 0 && (
        <>
          <h2 className="font-extrabold text-lg mb-3">Done</h2>
          <div className="space-y-3">
            {done.map((o) => {
              const product = products.find((p) => p.id === o.productId);
              if (!product) return null;
              const goods = totalToPort(product, o.portId, o.shippingMethod, o.quantity).goods;
              const receive = goods - sellerCommission(goods);
              return (
                <div key={o.id} className="border border-line p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-muted font-bold">{o.id}, buyer in {o.buyer.country}</span>
                    <StatusLabel status={o.status} />
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="relative w-14 h-14 bg-page shrink-0 overflow-hidden"><ProductPhoto product={product} sizes="56px" /></div>
                    <div>
                      <p className="font-bold text-ink">{o.quantity > 1 ? `${o.quantity} ${product.title.toLowerCase()}s` : product.title}</p>
                      <p className="text-[13px] text-muted">You received <span className="font-bold text-ink">USD {formatUSD(receive)}</span></p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {quotes.length === 0 && inProgress.length === 0 && done.length === 0 && (
        <p className="text-muted">No orders yet.</p>
      )}
    </div>
  );
}
