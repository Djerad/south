"use client";

import { use, useState } from "react";
import Link from "next/link";
import { notFound, useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { StatusLabel } from "@/components/ui/StatusLabel";
import { ProductPhoto } from "@/components/media/ProductPhoto";
import { Reviews } from "@/components/product/Reviews";
import { DeliverToSheet } from "@/components/layout/DeliverToSheet";
import {
  IconHeart,
  IconHeartFilled,
  IconUpload,
  IconShield,
  IconShieldCheck,
  IconChevronLeft,
} from "@/components/icons/Icons";
import { useProduct } from "@/store/selectors";
import { useDemoStore } from "@/store/useDemoStore";
import { useHideBottomBar } from "@/store/useUiStore";
import { getSeller } from "@/data/sellers";
import { getPort } from "@/data/ports";
import { formatUSD } from "@/lib/pricing";
import { productSubtitle, productUnitPrice, productUnitsPerBox } from "@/data/products";
import { calculateTotal } from "@/lib/pricing";
import { formatDate } from "@/data/today";

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  useHideBottomBar();
  const { id } = use(params);
  const product = useProduct(id);
  const router = useRouter();
  const saved = useDemoStore((s) => s.savedProductIds.includes(id));
  const toggleSaved = useDemoStore((s) => s.toggleSaved);
  const portId = useDemoStore((s) => s.portId);
  const globalShipping = useDemoStore((s) => s.shippingMethod);
  const [shippingMethod, setShippingMethod] = useState(globalShipping);
  const [quantity, setQuantity] = useState<number | undefined>(undefined);
  const [deliverOpen, setDeliverOpen] = useState(false);
  const [activePhoto, setActivePhoto] = useState(0);

  if (!product) notFound();

  const port = getPort(portId);
  const qty = quantity ?? (product.kind === "cosmetic" || product.kind === "other" ? product.minQty : 1);
  const breakdown = calculateTotal({
    unitPrice: productUnitPrice(product, qty),
    quantity: qty,
    kind: product.kind,
    portId,
    shippingMethod,
    unitsPerBox: productUnitsPerBox(product),
  });
  const seller = getSeller(product.sellerId);
  const photoCount = Math.min(product.photoCount, 8);

  return (
    <div>
      <div className="flex items-center justify-between h-14 px-4 lg:hidden border-b border-line">
        <button onClick={() => router.back()} aria-label="Back" className="p-1 -ml-1">
          <IconChevronLeft className="w-6 h-6" />
        </button>
        <div className="flex items-center gap-4">
          <button onClick={() => toggleSaved(id)} aria-label="Save">
            {saved ? <IconHeartFilled className="w-5 h-5" /> : <IconHeart className="w-5 h-5" />}
          </button>
          <IconUpload className="w-5 h-5 rotate-90" aria-hidden />
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto lg:px-6 lg:py-6">
        <nav className="hidden lg:block text-[13px] text-muted mb-3 px-6 lg:px-0">
          <Link href="/" className="hover:text-ink">Home</Link> /{" "}
          <Link href={`/c/${product.category}`} className="hover:text-ink capitalize">
            {product.category}
          </Link>
          {product.kind === "car" && (
            <>
              {" "}/ {product.make} / {product.model}
            </>
          )}
        </nav>

        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-10">
          <div>
            <div className="relative bg-page aspect-[4/3] overflow-hidden">
              <ProductPhoto product={product} sizes="(min-width: 1024px) 55vw, 100vw" priority />
              <span className="absolute bottom-3 right-3 bg-ink/80 text-white text-[12px] px-2 py-1">
                {activePhoto + 1} / {product.photoCount}
              </span>
              <button
                onClick={() => toggleSaved(id)}
                aria-label="Save"
                className="hidden lg:flex absolute top-3 right-3 p-1"
              >
                {saved ? <IconHeartFilled className="w-5 h-5" /> : <IconHeart className="w-5 h-5" />}
              </button>
            </div>
            <div className="hidden lg:flex gap-2 mt-2 overflow-x-auto">
              {Array.from({ length: photoCount }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActivePhoto(i)}
                  className={`relative w-20 h-16 shrink-0 bg-page border overflow-hidden ${activePhoto === i ? "border-ink" : "border-line"}`}
                >
                  <ProductPhoto product={product} sizes="80px" />
                </button>
              ))}
            </div>

            <div className="px-4 lg:px-0 py-4 lg:py-6">
              <div className="flex items-center gap-2 mb-2">
                <StatusLabel status={product.status} />
                {product.kind === "car" && <span className="text-muted text-[13px]">Item {product.itemCode}</span>}
              </div>
              <h1 className="text-[22px] lg:text-[28px] font-extrabold text-ink mb-1">{product.title}</h1>
              <p className="text-[15px] text-muted mb-4">{productSubtitle(product)}</p>

              {product.kind === "car" && (
                <>
                  <div className="grid grid-cols-3 border border-line divide-x divide-line mb-4">
                    <Spec label="Year" value={String(product.year)} />
                    <Spec label="Mileage" value={`${product.mileageKm.toLocaleString("en-US")} km`} />
                    <Spec label="Fuel" value={product.fuel === "diesel" ? "Diesel" : "Petrol"} />
                  </div>
                  <div className="grid grid-cols-3 border border-line divide-x divide-line mb-6">
                    <Spec label="Gearbox" value={product.transmission === "automatic" ? "Automatic" : "Manual"} />
                    <Spec label="Engine" value={`${product.engine} litre`} />
                    <Spec label="Steering" value={product.steering} />
                  </div>
                  <h2 className="text-lg font-extrabold mb-3">Condition report</h2>
                  <div className="divide-y divide-line border-t border-line mb-6">
                    <ConditionRow label="Accident" value={product.condition.accident} ok />
                    <ConditionRow label="Flood damage" value={product.condition.floodDamage} ok={product.condition.floodDamage === "No"} />
                    <ConditionRow label="Taxi or rental use" value={product.condition.taxiOrRentalUse} ok={product.condition.taxiOrRentalUse === "No"} />
                    <ConditionRow label="Odometer" value={product.condition.odometer} ok />
                    <ConditionRow label="Known faults" value={product.condition.knownFaults} warn={product.condition.knownFaults !== "None"} />
                    {product.condition.inspectionOffset != null && (
                      <ConditionRow label="Inspection" value={formatDate(product.condition.inspectionOffset)} ok />
                    )}
                  </div>
                </>
              )}

              {product.kind === "part" && (
                <>
                  <div className="bg-page px-4 py-3 flex items-center justify-between mb-6">
                    <div>
                      <p className="text-muted text-[13px]">Part number</p>
                      <p className="font-bold text-lg">{product.sku}</p>
                    </div>
                    <button
                      onClick={() => navigator.clipboard?.writeText(product.sku)}
                      className="h-10 px-3 border border-ink font-bold text-[15px]"
                    >
                      Copy
                    </button>
                  </div>
                  <h2 className="text-lg font-extrabold mb-3">Fits these cars</h2>
                  <table className="w-full text-[15px] mb-6">
                    <thead>
                      <tr className="text-muted text-left border-b border-line">
                        <th className="py-2 font-normal">Make</th>
                        <th className="py-2 font-normal">Model</th>
                        <th className="py-2 font-normal">Years</th>
                      </tr>
                    </thead>
                    <tbody>
                      {product.fitsCars.map((f) => (
                        <tr key={f.model} className="border-b border-line">
                          <td className="py-2">{f.make}</td>
                          <td className="py-2">{f.model}</td>
                          <td className="py-2">{f.years}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className="text-action font-bold mb-6">Not sure? Send us your car number (VIN)</p>
                </>
              )}

              {(product.kind === "cosmetic" || product.kind === "other") && (
                <>
                  <div className="flex gap-3 mb-4">
                    {product.tiers.map((t, i) => (
                      <div
                        key={t.minQty}
                        className={`border px-4 py-3 ${
                          qty >= t.minQty && (i === product.tiers.length - 1 || qty < product.tiers[i + 1].minQty)
                            ? "border-ink"
                            : "border-field"
                        }`}
                      >
                        <p className="text-muted text-[13px]">
                          {t.minQty.toLocaleString("en-US")}
                          {i < product.tiers.length - 1 ? ` to ${product.tiers[i + 1].minQty - 1}` : " or more"}
                        </p>
                        <p className="font-bold text-lg tabular-nums">USD {t.price.toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mb-6">
                    <p className="font-bold mb-1.5">Quantity</p>
                    <p className="text-muted text-[13px] mb-2">Minimum {product.minQty.toLocaleString("en-US")} pieces</p>
                    <div className="flex items-center border border-ink w-fit">
                      <button
                        onClick={() => setQuantity(Math.max(product.minQty, qty - 50))}
                        className="w-12 h-12 font-bold text-xl"
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="w-20 text-center font-bold tabular-nums">{qty.toLocaleString("en-US")}</span>
                      <button
                        onClick={() => setQuantity(qty + 50)}
                        className="w-12 h-12 font-bold text-xl"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </>
              )}

              <div className="bg-page px-4 py-4 flex items-center justify-between mb-6 lg:hidden">
                <div>
                  <p className="font-bold text-ink">{seller.name}</p>
                  <p className="text-muted text-[13px]">{seller.city} · 5 listings</p>
                </div>
                {seller.verified && (
                  <span className="text-trust font-bold flex items-center gap-1 shrink-0">
                    <IconShieldCheck className="w-4 h-4" /> Verified
                  </span>
                )}
              </div>

              <h2 className="text-lg font-extrabold mb-3 lg:hidden">What happens next</h2>
              <ol className="space-y-3 mb-6 lg:hidden">
                {[
                  "The seller confirms the car",
                  "We send you the full price",
                  "You accept it, then you pay",
                ].map((step, i) => (
                  <li key={step} className="flex items-center gap-3">
                    <span className="w-8 h-8 bg-orange text-ink font-bold flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-[15px]">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <aside className="px-4 lg:px-0">
            <div className="lg:sticky lg:top-6 border-t lg:border border-line pt-4 lg:pt-6 lg:px-6 lg:pb-6">
              <div className="flex items-center justify-between mb-3">
                <button onClick={() => setDeliverOpen(true)} className="flex items-center gap-1.5 font-bold text-[15px]">
                  <IconShield className="w-4 h-4 text-orange" /> {port.country}, {port.city}
                </button>
                <button onClick={() => setDeliverOpen(true)} className="text-action underline text-[13px]">
                  Change
                </button>
              </div>

              {product.kind === "car" && (
                <div className="flex border border-ink mb-4">
                  <button
                    onClick={() => setShippingMethod("roro")}
                    className={`flex-1 h-11 font-bold ${shippingMethod === "roro" ? "bg-ink text-white" : "bg-white text-ink"}`}
                  >
                    RoRo ship
                  </button>
                  <button
                    onClick={() => setShippingMethod("container")}
                    className={`flex-1 h-11 font-bold border-l border-ink ${shippingMethod === "container" ? "bg-ink text-white" : "bg-white text-ink"}`}
                  >
                    Container
                  </button>
                </div>
              )}

              <div className="divide-y divide-line border-t border-line">
                <Row label={product.kind === "car" ? "Price in Korea, FOB Incheon" : "Price in Korea"} value={breakdown.goods} />
                <Row label={product.kind === "car" ? "Export papers and port handling" : "Export papers and handling"} value={breakdown.handling} />
                <Row
                  label={
                    product.kind === "car"
                      ? `Shipping to ${port.city}, ${shippingMethod === "roro" ? "RoRo" : "Container"}`
                      : `Shipping, ${breakdown.boxes} box${breakdown.boxes > 1 ? "es" : ""}`
                  }
                  value={breakdown.shipping}
                />
                <Row label="Service fee, 2%" value={breakdown.serviceFee} />
              </div>
              <div className="bg-tint px-4 py-4 mt-0 flex items-center justify-between">
                <div>
                  <p className="font-bold text-ink">Estimated total</p>
                  <p className="text-[13px] text-muted">Estimate. Your quotation confirms the final price.</p>
                </div>
                <p className="text-[26px] lg:text-[30px] font-extrabold tabular-nums" aria-live="polite">
                  USD {formatUSD(breakdown.total)}
                </p>
              </div>

              <Button href={`/request/${product.id}`} fullWidth className="mt-4 hidden lg:flex">
                Request quotation
              </Button>
              <p className="text-center text-[13px] text-muted mt-2 hidden lg:block">No payment now</p>
            </div>

            <div className="hidden lg:flex mt-4 border border-line px-5 py-4 items-start justify-between">
              <div>
                <p className="font-bold text-ink">{seller.name}</p>
                <p className="text-muted text-[13px]">{seller.city} · 5 listings</p>
                <p className="text-muted text-[13px] mt-2 max-w-[260px]">
                  Sold by {seller.name} through the SAFE TRADING marketplace.
                </p>
              </div>
              {seller.verified && (
                <span className="text-trust font-bold flex items-center gap-1 shrink-0">
                  <IconShieldCheck className="w-4 h-4" /> Verified
                </span>
              )}
            </div>
          </aside>
        </div>

        <div className="px-4 lg:px-0 pt-8 lg:pt-10 pb-28 lg:pb-16 border-t border-line mt-8 lg:mt-10 max-w-[800px]">
          <Reviews productId={product.id} kind={product.kind} />
        </div>
      </div>

      <div className="lg:hidden fixed bottom-0 inset-x-0 bg-white border-t border-line px-4 py-3 flex items-center justify-between gap-4 pb-[calc(env(safe-area-inset-bottom)+12px)]">
        <div>
          <p className="text-[13px] text-muted">Total to {port.city}</p>
          <p className="font-extrabold text-[22px] tabular-nums" aria-live="polite">USD {formatUSD(breakdown.total)}</p>
        </div>
        <Button href={`/request/${product.id}`}>Request quotation</Button>
      </div>

      <DeliverToSheet open={deliverOpen} onClose={() => setDeliverOpen(false)} />
    </div>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-3">
      <p className="text-[13px] text-muted">{label}</p>
      <p className="font-bold text-ink">{value}</p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between py-3">
      <span className="text-[15px] text-ink">{label}</span>
      <span className="font-bold tabular-nums">USD {formatUSD(value)}</span>
    </div>
  );
}

function ConditionRow({ label, value, ok, warn }: { label: string; value: string; ok?: boolean; warn?: boolean }) {
  return (
    <div className="flex items-center justify-between py-3">
      <span className="text-[15px] text-ink">{label}</span>
      <span className={`font-bold flex items-center gap-1 ${warn ? "text-status-yellow-text" : ok ? "text-status-green-text" : "text-ink"}`}>
        {warn ? "⚠" : "✓"} {value}
      </span>
    </div>
  );
}
