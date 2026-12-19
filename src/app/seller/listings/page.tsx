"use client";

import { useState } from "react";
import { ProductPhoto } from "@/components/media/ProductPhoto";
import { StatusLabel } from "@/components/ui/StatusLabel";
import { Button } from "@/components/ui/Button";
import { useDemoStore, type ProductArrayKey } from "@/store/useDemoStore";
import { useSellerProducts } from "@/store/selectors";
import { formatUSD } from "@/lib/pricing";

const SELLER_ID = "demo-motors";

export default function SellerListingsPage() {
  const products = useSellerProducts(SELLER_ID);
  const sellerResubmitListing = useDemoStore((s) => s.sellerResubmitListing);
  const [tab, setTab] = useState<"all" | "Available" | "Waiting for approval" | "Rejected" | "Sold">("all");

  const notSold = products.filter((p) => p.status !== "Sold");
  const visible =
    tab === "all" ? notSold : products.filter((p) => p.status === tab);

  const tabs = [
    { id: "all" as const, label: "All", count: notSold.length },
    { id: "Available" as const, label: "Available", count: products.filter((p) => p.status === "Available").length },
    { id: "Waiting for approval" as const, label: "Waiting", count: products.filter((p) => p.status === "Waiting for approval").length },
    { id: "Rejected" as const, label: "Rejected", count: products.filter((p) => p.status === "Rejected").length },
    { id: "Sold" as const, label: "Sold", count: products.filter((p) => p.status === "Sold").length },
  ];

  return (
    <div className="px-4 lg:px-10 py-6 lg:py-8">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-[22px] lg:text-[28px] font-extrabold text-ink">Listings</h1>
        <Button href="/seller/add" className="hidden lg:flex">Add product</Button>
      </div>

      <div className="flex gap-6 border-b border-line mb-4 text-[15px] overflow-x-auto">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`pb-3 font-bold relative whitespace-nowrap ${tab === t.id ? "text-ink" : "text-muted"}`}
          >
            {t.label} {t.count}
            {tab === t.id && <span className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-orange" />}
          </button>
        ))}
      </div>

      <div className="lg:hidden space-y-3">
        {visible.map((p) => (
          <div key={p.id} className="border border-line p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="relative w-14 h-14 bg-page shrink-0 overflow-hidden"><ProductPhoto product={p} sizes="56px" /></div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-ink truncate">{p.title}</p>
                <p className="font-bold tabular-nums">USD {formatUSD(p.price)}</p>
              </div>
            </div>
            <StatusLabel status={p.status} className="mb-2" />
            {p.status === "Rejected" && p.rejectionReason && (
              <>
                <p className="bg-status-red-bg text-status-red-text px-3 py-2 text-[13px] mb-2">
                  &quot;{p.rejectionReason}&quot;
                </p>
                <button
                  onClick={() => sellerResubmitListing(p.id, kindOf(p))}
                  className="w-full h-11 border border-ink font-bold"
                >
                  Fix and send again
                </button>
              </>
            )}
          </div>
        ))}
      </div>

      <div className="hidden lg:block border border-line">
        <table className="w-full text-[15px]">
          <thead>
            <tr className="border-b border-line text-left text-muted">
              <th className="py-3 px-4 font-normal">Product</th>
              <th className="py-3 px-4 font-normal">Price</th>
              <th className="py-3 px-4 font-normal">Status</th>
              <th className="py-3 px-4 font-normal">Views</th>
              <th className="py-3 px-4 font-normal"></th>
            </tr>
          </thead>
          <tbody>
            {visible.map((p) => (
              <tr key={p.id} className="border-b border-line last:border-0">
                <td className="py-3 px-4">
                  <div className="flex items-center gap-3">
                    <div className="relative w-10 h-10 bg-page shrink-0 overflow-hidden"><ProductPhoto product={p} sizes="40px" /></div>
                    <span className="font-bold">{p.title}</span>
                  </div>
                </td>
                <td className="py-3 px-4 font-bold tabular-nums">USD {formatUSD(p.price)}</td>
                <td className="py-3 px-4"><StatusLabel status={p.status} /></td>
                <td className="py-3 px-4 text-muted">{Math.floor(20 + p.photoCount * 4)}</td>
                <td className="py-3 px-4 text-right">
                  {p.status === "Rejected" && (
                    <button onClick={() => sellerResubmitListing(p.id, kindOf(p))} className="text-action font-bold">
                      Fix and send again
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function kindOf(p: { category: string }): ProductArrayKey {
  if (p.category === "cars") return "cars";
  if (p.category === "parts") return "parts";
  if (p.category === "cosmetics") return "cosmetics";
  return "otherProducts";
}
