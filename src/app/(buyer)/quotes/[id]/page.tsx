"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { StatusLabel } from "@/components/ui/StatusLabel";
import { StepDots, StepBar } from "@/components/ui/StepProgress";
import { ProductPhoto } from "@/components/media/ProductPhoto";
import { IconUpload } from "@/components/icons/Icons";
import { useDemoStore } from "@/store/useDemoStore";
import { useProduct } from "@/store/selectors";
import { useHideBottomBar } from "@/store/useUiStore";
import { getPort } from "@/data/ports";
import { formatUSD } from "@/lib/pricing";
import { productSubtitle, totalToPort } from "@/data/products";
import { formatDate } from "@/data/today";
import { quoteStepIndex } from "@/lib/steps";

export default function QuoteDetailPage({ params }: { params: Promise<{ id: string }> }) {
  useHideBottomBar();
  const { id } = use(params);
  const router = useRouter();
  const quote = useDemoStore((s) => s.quotes.find((q) => q.id === id));
  const buyerAcceptQuotation = useDemoStore((s) => s.buyerAcceptQuotation);
  const buyerDeclineQuotation = useDemoStore((s) => s.buyerDeclineQuotation);
  const product = useProduct(quote?.productId);

  if (!quote || !product) {
    return <div className="p-6 text-muted">Quote not found.</div>;
  }

  const port = getPort(quote.portId);
  const breakdown = quote.priceOverride ?? totalToPort(product, quote.portId, quote.shippingMethod, quote.quantity);
  const total =
    "total" in breakdown
      ? breakdown.total
      : breakdown.productPrice + breakdown.portHandling + breakdown.shipping + breakdown.serviceFee;
  const goods = "goods" in breakdown ? breakdown.goods : breakdown.productPrice;
  const handling = "handling" in breakdown ? breakdown.handling : breakdown.portHandling;
  const shipping = breakdown.shipping;
  const serviceFee = breakdown.serviceFee;

  const accept = () => {
    const orderId = buyerAcceptQuotation(quote.id);
    if (orderId) router.push(`/orders/${orderId}/pay`);
  };

  return (
    <div>
      <div className="flex items-center justify-between h-14 px-4 border-b border-line lg:hidden">
        <button onClick={() => router.back()} aria-label="Back" className="p-1 -ml-1">‹</button>
        <h1 className="text-lg font-bold">Quotation</h1>
        <IconUpload className="w-5 h-5 rotate-90" />
      </div>

      <div className="px-4 lg:px-6 py-4 lg:py-6 bg-page border-b border-line">
        <div className="max-w-[1280px] mx-auto">
          <div className="lg:hidden flex items-center justify-between mb-2">
            <span className="font-bold">{quote.status}</span>
            <span className="text-muted text-[13px]">Step {quoteStepIndex(quote.status) + 1} of 6</span>
          </div>
          <div className="lg:hidden">
            <StepBar currentIndex={quoteStepIndex(quote.status)} />
          </div>
          <div className="hidden lg:block">
            <StepDots currentIndex={quoteStepIndex(quote.status)} />
          </div>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-6 lg:grid lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-8 lg:items-start">
        <div className="border border-line">
          <div className="h-2 bg-orange" />
          <div className="p-5 lg:p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="w-4 h-4 bg-orange" />
                  <span className="font-extrabold text-lg">SAFE TRADING</span>
                </div>
                <p className="text-muted text-[15px]">Your Trusted Partner in Korea</p>
                <p className="text-muted text-[15px]">Incheon, South Korea</p>
              </div>
              <div className="text-right">
                <p className="text-[22px] lg:text-[28px] font-extrabold">Quotation</p>
                <p className="text-muted font-bold">{quote.id}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6 text-[15px]">
              <div>
                <p className="text-muted">Buyer</p>
                <p className="font-bold">{quote.buyer.company}</p>
                <p className="text-muted">{quote.buyer.city}, {quote.buyer.country}</p>
              </div>
              <div>
                <p className="text-muted">Seller</p>
                <p className="font-bold">Demo Motors</p>
                <p className="text-muted">Incheon, Korea</p>
              </div>
              <div>
                <p className="text-muted">Issued</p>
                <p className="font-bold">{formatDate(quote.sentOffset ?? 0)}</p>
              </div>
              <div>
                <p className="text-muted">Valid until</p>
                <p className="font-bold">{formatDate(quote.validUntilOffset ?? 7)}</p>
              </div>
            </div>

            <div className="border-t border-ink pt-4 mb-4 flex items-center gap-4">
              <div className="relative w-16 h-16 bg-page shrink-0 overflow-hidden"><ProductPhoto product={product} sizes="64px" /></div>
              <div className="flex-1">
                <p className="font-bold text-ink">{product.title}</p>
                <p className="text-muted text-[13px]">
                  {productSubtitle(product)}
                  {product.kind === "car" ? ` · Item ${product.itemCode}` : ""}
                </p>
              </div>
              <div className="text-right">
                <p className="text-muted text-[13px]">Quantity</p>
                <p className="font-bold">{quote.quantity}</p>
              </div>
            </div>

            <div className="divide-y divide-line border-t border-line">
              <QRow label="Price in Korea, FOB Incheon" value={goods} />
              <QRow label="Export papers and port handling" value={handling} />
              <QRow label={`Shipping to ${port.city}, ${quote.shippingMethod === "roro" ? "RoRo" : "Container"}`} value={shipping} />
              <QRow label="Service fee, 2%" value={serviceFee} />
            </div>
            <div className="flex items-center justify-between pt-4 mt-2 border-t-2 border-ink">
              <p className="text-lg font-extrabold">Total to {port.city}</p>
              <p className="text-[26px] lg:text-[30px] font-extrabold tabular-nums">USD {formatUSD(total)}</p>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-4 bg-page p-4 text-[15px]">
              <div>
                <p className="text-muted">Delivery term</p>
                <p className="font-bold">CFR {port.city}</p>
              </div>
              <div>
                <p className="text-muted">Payment</p>
                <p className="font-bold">Bank transfer</p>
              </div>
              <div>
                <p className="text-muted">Planned departure</p>
                <p className="font-bold">Early next month</p>
              </div>
            </div>
          </div>
        </div>

        <aside className="mt-6 lg:mt-0">
          {quote.status === "Quotation sent" && (
            <div className="border border-ink p-5 mb-4">
              <span className="inline-block bg-tint text-action font-bold px-3 py-1.5 text-[13px] mb-3">
                Waiting for your answer
              </span>
              <p className="text-[30px] font-extrabold tabular-nums mb-1">USD {formatUSD(total)}</p>
              <p className="text-muted text-[13px] mb-4">
                This offer ends in {Math.max(1, quote.validUntilOffset ?? 7)} days.
              </p>
              <Button fullWidth onClick={accept} className="mb-3">
                Accept quotation
              </Button>
              <div className="grid grid-cols-2 gap-3">
                <Button variant="secondary" href="/contact">Ask a question</Button>
                <button onClick={() => buyerDeclineQuotation(quote.id)} className="text-muted underline">
                  Decline
                </button>
              </div>
            </div>
          )}
          {quote.status === "Requested" && (
            <div className="border border-line p-5 mb-4 bg-page">
              <p className="font-bold text-ink mb-1">
                {quote.sellerConfirmed ? "Seller confirmed availability" : "Waiting for the seller"}
              </p>
              <p className="text-muted text-[15px]">
                {quote.sellerConfirmed
                  ? "SAFE TRADING is preparing your quotation."
                  : "We are asking Demo Motors to confirm this item is still available."}
              </p>
            </div>
          )}
          {quote.status === "Accepted" && quote.orderId && (
            <div className="border border-line p-5 mb-4 bg-page">
              <p className="font-bold text-ink mb-3">You accepted this quotation.</p>
              <Button href={`/orders/${quote.orderId}`} fullWidth>Open the order</Button>
            </div>
          )}
          {(quote.status === "Declined" || quote.status === "Expired") && (
            <div className="border border-line p-5 mb-4 bg-page">
              <StatusLabel status={quote.status} />
              <p className="text-muted text-[15px] mt-3">
                {quote.status === "Expired" ? "This offer is no longer valid." : "You declined this quotation."}
              </p>
            </div>
          )}

          <div className="border border-line p-5">
            <h3 className="font-bold text-ink mb-3">What happens next</h3>
            <ul className="space-y-2 text-[15px]">
              <li className="flex gap-2"><span className="text-action">✓</span> You accept and receive the transfer details.</li>
              <li className="flex gap-2"><span className="text-action">✓</span> We confirm your payment.</li>
              <li className="flex gap-2"><span className="text-action">✓</span> The seller prepares the order and you follow it.</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}

function QRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-center justify-between py-3 text-[15px]">
      <span>{label}</span>
      <span className="font-bold tabular-nums">USD {formatUSD(value)}</span>
    </div>
  );
}
