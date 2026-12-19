"use client";

import { use, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AdminMobileHeader } from "@/components/layout/AdminMobileHeader";
import { ProductPhoto } from "@/components/media/ProductPhoto";
import { StatusLabel } from "@/components/ui/StatusLabel";
import { Select } from "@/components/ui/Select";
import { useDemoStore } from "@/store/useDemoStore";
import { useAllProducts } from "@/store/selectors";
import { getPort } from "@/data/ports";
import { productSubtitle, totalToPort } from "@/data/products";
import { formatUSD, sellerCommission } from "@/lib/pricing";
import { formatDate } from "@/data/today";

export default function AdminQuotationBuilderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const quotes = useDemoStore((s) => s.quotes);
  const quote = quotes.find((q) => q.id === id);
  const products = useAllProducts();
  const product = products.find((p) => p.id === quote?.productId);
  const adminSendQuotation = useDemoStore((s) => s.adminSendQuotation);

  const requests = quotes.filter((q) => q.status === "Requested");

  const defaults = quote && product ? totalToPort(product, quote.portId, quote.shippingMethod, quote.quantity) : null;
  const [productPrice, setProductPrice] = useState(defaults?.goods ?? 0);
  const [portHandling, setPortHandling] = useState(defaults?.handling ?? 0);
  const [shipping, setShipping] = useState(defaults?.shipping ?? 0);
  const [serviceFee, setServiceFee] = useState(defaults?.serviceFee ?? 0);
  const [validUntil, setValidUntil] = useState(7);
  const [note, setNote] = useState("");

  // Re-sync the editable fields when switching quotes, and once more after
  // the persisted store finishes hydrating on a hard navigation (a quote
  // created this session only exists once hydration completes). Adjusting
  // state during render, as React recommends, instead of in an effect.
  const syncKey = `${id}:${defaults?.goods ?? "pending"}`;
  const [syncedKey, setSyncedKey] = useState(syncKey);
  if (defaults && syncKey !== syncedKey) {
    setSyncedKey(syncKey);
    setProductPrice(defaults.goods);
    setPortHandling(defaults.handling);
    setShipping(defaults.shipping);
    setServiceFee(defaults.serviceFee);
  }

  if (!quote || !product) {
    return (
      <div>
        <AdminMobileHeader title="Quotations" />
        <div className="p-6 text-muted">Quotation not found.</div>
      </div>
    );
  }

  const port = getPort(quote.portId);
  const total = productPrice + portHandling + shipping + serviceFee;
  const goodsCommission = sellerCommission(productPrice);
  const earns = goodsCommission + serviceFee;

  const send = () => {
    adminSendQuotation(quote.id, { productPrice, portHandling, shipping, serviceFee }, note || undefined);
    router.push("/admin/quotations");
  };

  return (
    <div>
      <AdminMobileHeader title={`Quotation ${quote.id}`} />
      <div className="lg:flex">
        <div className="hidden lg:block w-[280px] shrink-0 border-r border-line">
          <h2 className="font-extrabold text-lg px-4 py-4 border-b border-line">Requests</h2>
          {requests.map((q) => {
            const p = products.find((pp) => pp.id === q.productId);
            return (
              <Link
                key={q.id}
                href={`/admin/quotations/${q.id}`}
                className={`block px-4 py-3 border-b border-line ${q.id === quote.id ? "bg-tint border-l-2 border-l-orange" : ""}`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold">{q.id}</span>
                  <span className="text-muted text-[13px]">{q.createdHoursAgo < 24 ? `${q.createdHoursAgo} h` : `${Math.round(q.createdHoursAgo / 24)} day`}</span>
                </div>
                <p>{p?.title}</p>
                <p className="text-muted text-[13px]">{q.buyer.country}, {getPort(q.portId).city}</p>
              </Link>
            );
          })}
        </div>

        <div className="flex-1 min-w-0 p-4 lg:p-8 lg:border-r border-line">
          <div className="hidden lg:flex items-center justify-between mb-4">
            <h1 className="text-[22px] font-extrabold">{quote.id}</h1>
            <StatusLabel status={quote.status} />
          </div>
          <div className="bg-page p-4 mb-4 flex items-center gap-4">
            <div className="relative w-20 h-20 shrink-0 overflow-hidden"><ProductPhoto product={product} sizes="80px" /></div>
            <div>
              <p className="font-bold text-lg">{product.title}</p>
              <p className="text-muted text-[13px]">{productSubtitle(product)}{product.kind === "car" ? ` · ${product.itemCode}` : ""}</p>
            </div>
          </div>
          <div className="divide-y divide-line border-t border-line mb-4">
            <InfoRow label="Buyer" value={quote.buyer.company} />
            <InfoRow label="Destination" value={`${port.city}, ${quote.buyer.country}`} />
            <InfoRow label="Shipping" value={quote.shippingMethod === "roro" ? "RoRo ship" : quote.shippingMethod === "container" ? "Container" : "Box"} />
            <InfoRow label="Seller" value={product.sellerId === "demo-motors" ? "Demo Motors" : "Seoul Auto Demo"} />
          </div>
          {quote.sellerConfirmed ? (
            <p className="bg-status-green-bg text-status-green-text font-bold px-4 py-3 mb-4">✓ Seller confirmed: available</p>
          ) : (
            <p className="bg-page text-muted px-4 py-3 mb-4">Waiting for the seller to confirm availability.</p>
          )}
          {quote.buyerMessage && (
            <div className="border border-line p-4">
              <p className="text-muted text-[13px] mb-1">Message from the buyer</p>
              <p>{quote.buyerMessage}</p>
            </div>
          )}
        </div>

        <div className="lg:w-[360px] shrink-0 p-4 lg:p-8">
          <h2 className="text-lg font-extrabold mb-4">Build the quotation</h2>
          <div className="space-y-4 mb-4">
            <NumberField label="Product price" value={productPrice} onChange={setProductPrice} />
            <NumberField label="Port handling" value={portHandling} onChange={setPortHandling} />
            <NumberField label="Shipping" value={shipping} onChange={setShipping} autoFocus />
            <NumberField label="Service fee, 2%" value={serviceFee} onChange={setServiceFee} />
          </div>
          <div className="flex items-center justify-between mb-4 pt-4 border-t-2 border-ink">
            <span className="font-extrabold text-lg">Buyer pays</span>
            <span className="text-[26px] font-extrabold tabular-nums">USD {formatUSD(total)}</span>
          </div>
          <div className="bg-ink text-white p-4 mb-4">
            <div className="flex items-center justify-between mb-1">
              <span className="text-white/70">SAFE TRADING earns</span>
              <span className="font-extrabold">USD {formatUSD(earns)}</span>
            </div>
            <p className="text-white/50 text-[13px]">
              {formatUSD(goodsCommission)} commission + {formatUSD(serviceFee)} service fee. Only you see this.
            </p>
          </div>
          <Select label="Valid until" value={validUntil} onChange={(e) => setValidUntil(Number(e.target.value))} containerClassName="mb-4">
            {[3, 5, 7, 10, 14].map((d) => (
              <option key={d} value={d}>{formatDate(d)}</option>
            ))}
          </Select>
          <div className="mb-4">
            <label className="block text-[15px] font-bold text-ink mb-1.5">Note to the buyer <span className="font-normal text-muted">optional</span></label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full h-20 border border-field p-3 text-base outline-none"
            />
          </div>
          <button onClick={send} className="w-full h-12 bg-action text-white font-bold mb-2">Send quotation</button>
          <button className="w-full h-12 border border-ink font-bold">Preview as buyer</button>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2.5">
      <span className="text-muted">{label}</span>
      <span className="font-bold">{value}</span>
    </div>
  );
}

function NumberField({
  label,
  value,
  onChange,
  autoFocus,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  autoFocus?: boolean;
}) {
  return (
    <div>
      <label className="block text-[15px] text-ink mb-1.5">{label}</label>
      <div className="flex items-center h-[46px] border border-field">
        <span className="pl-3 text-muted">USD</span>
        <input
          type="number"
          value={value}
          autoFocus={autoFocus}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-full px-3 text-right font-bold text-base outline-none"
        />
      </div>
    </div>
  );
}
