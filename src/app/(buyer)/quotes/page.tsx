"use client";

import { useState } from "react";
import Link from "next/link";
import { IconSearch } from "@/components/icons/Icons";
import { ProductPhoto } from "@/components/media/ProductPhoto";
import { StatusLabel } from "@/components/ui/StatusLabel";
import { Button } from "@/components/ui/Button";
import { useMyQuotes, useAllProducts } from "@/store/selectors";
import { totalToPort } from "@/data/products";
import { formatUSD } from "@/lib/pricing";
import { formatDate } from "@/data/today";

const OPEN = ["Requested", "Quotation sent"];

export default function QuotesPage() {
  const quotes = useMyQuotes();
  const products = useAllProducts();
  const [tab, setTab] = useState<"all" | "open" | "closed">("all");

  const visible = quotes.filter((q) =>
    tab === "all" ? true : tab === "open" ? OPEN.includes(q.status) : !OPEN.includes(q.status)
  );

  if (quotes.length === 0) {
    return (
      <div>
        <div className="flex items-center justify-between h-14 px-4 border-b border-line lg:hidden">
          <h1 className="text-[22px] font-extrabold">Quotes</h1>
          <IconSearch className="w-5 h-5" />
        </div>
        <div className="max-w-[480px] mx-auto px-4 py-16 text-center">
          <div className="w-24 h-24 bg-page mx-auto mb-6 flex items-center justify-center">
            <IconSearch className="w-10 h-10 text-orange" />
          </div>
          <h2 className="text-[22px] font-extrabold mb-2">No quotations yet</h2>
          <p className="text-muted mb-6">Find a product and ask for a price.</p>
          <Button href="/browse" fullWidth>Browse products</Button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between h-14 px-4 border-b border-line lg:hidden">
        <h1 className="text-[22px] font-extrabold">Quotes</h1>
        <IconSearch className="w-5 h-5" />
      </div>

      <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-4 lg:py-8">
        <h1 className="hidden lg:block text-[28px] font-extrabold mb-4">Quotes</h1>
        <div className="flex gap-6 border-b border-line mb-4 text-[15px]">
          {[
            { id: "all", label: `All ${quotes.length}` },
            { id: "open", label: `Open ${quotes.filter((q) => OPEN.includes(q.status)).length}` },
            { id: "closed", label: `Closed ${quotes.filter((q) => !OPEN.includes(q.status)).length}` },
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

        <div className="space-y-3 lg:space-y-0 lg:border lg:border-line lg:divide-y lg:divide-line">
          {visible.map((q) => {
            const product = products.find((p) => p.id === q.productId);
            if (!product) return null;
            const total = q.priceOverride
              ? q.priceOverride.productPrice + q.priceOverride.portHandling + q.priceOverride.shipping + q.priceOverride.serviceFee
              : totalToPort(product, q.portId, q.shippingMethod, q.quantity).total;
            return (
              <div key={q.id} className={`border border-line p-4 lg:border-0 lg:p-4 ${q.status === "Quotation sent" ? "lg:bg-white" : ""}`}>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-muted font-bold">{q.id}</span>
                  <StatusLabel status={q.status} />
                </div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="relative w-14 h-14 bg-page shrink-0 overflow-hidden"><ProductPhoto product={product} sizes="56px" /></div>
                  <div>
                    <p className="font-bold text-ink">{product.title}</p>
                    <p className="font-bold tabular-nums">USD {formatUSD(total)}</p>
                  </div>
                </div>
                {q.status === "Quotation sent" && q.validUntilOffset != null && (
                  <>
                    <p className="text-status-yellow-text text-[13px] font-bold mb-3">
                      Ends in 7 days, on {formatDate(q.validUntilOffset)}
                    </p>
                    <Link href={`/quotes/${q.id}`} className="block w-full h-12 bg-action text-white font-bold flex items-center justify-center">
                      See the offer
                    </Link>
                  </>
                )}
                {q.status === "Requested" && (
                  <Link href={`/quotes/${q.id}`} className="text-action font-bold text-[15px]">
                    {q.sellerConfirmed ? "Waiting for the price" : "Waiting for the seller"}
                  </Link>
                )}
                {q.status === "Accepted" && q.orderId && (
                  <div className="flex items-center justify-between pt-2 border-t border-line">
                    <span className="text-muted text-[13px]">Now order {q.orderId}</span>
                    <Link href={`/orders/${q.orderId}`} className="text-action font-bold">Open the order</Link>
                  </div>
                )}
                {q.status === "Expired" && (
                  <div className="flex items-center justify-between pt-2 border-t border-line">
                    <span className="text-muted text-[13px]">Ended on {formatDate(q.endedOffset ?? -1)}</span>
                    <Link href={`/quotes/${q.id}`} className="text-action font-bold">Ask again</Link>
                  </div>
                )}
                {q.status === "Declined" && <p className="text-muted text-[13px]">Declined</p>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
