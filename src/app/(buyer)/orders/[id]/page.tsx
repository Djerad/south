"use client";

import { use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { StepBar } from "@/components/ui/StepProgress";
import { ProductImage } from "@/components/product/ProductImage";
import { IconChevronLeft, IconUpload, IconDocument } from "@/components/icons/Icons";
import { useDemoStore } from "@/store/useDemoStore";
import { useProduct } from "@/store/selectors";
import { getPort } from "@/data/ports";
import { formatUSD } from "@/lib/pricing";
import { totalToPort } from "@/data/products";
import { formatDate } from "@/data/today";
import { orderStepIndex } from "@/lib/steps";

export default function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const order = useDemoStore((s) => s.orders.find((o) => o.id === id));
  const product = useProduct(order?.productId);
  const markCompleted = useDemoStore((s) => s.markCompleted);

  if (!order || !product) return <div className="p-6 text-muted">Order not found.</div>;
  const port = getPort(order.portId);
  const total = totalToPort(product, order.portId, order.shippingMethod, order.quantity).total;

  const headline =
    order.status === "Shipped" && order.tracking
      ? { label: `Expected arrival in ${port.city}`, value: formatDate(order.tracking.arrivalOffset) }
      : order.status === "Completed"
        ? { label: "Delivered", value: formatDate(order.history.at(-1)?.offset ?? 0) }
        : order.status === "Paid"
          ? { label: "Status", value: "Preparing for shipment" }
          : { label: "Status", value: "Waiting for payment" };

  return (
    <div>
      <div className="flex items-center justify-between h-14 px-4 border-b border-line lg:hidden">
        <button onClick={() => router.back()} aria-label="Back" className="p-1 -ml-1">
          <IconChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-bold">Order {order.id}</h1>
        <IconUpload className="w-5 h-5 rotate-90" />
      </div>

      <div className="bg-ink text-white px-4 lg:px-6 py-6">
        <div className="max-w-[1280px] mx-auto">
          <p className="text-white/60 text-[13px]">{headline.label}</p>
          <p className="text-[26px] lg:text-[32px] font-extrabold mb-4">{headline.value}</p>
          <StepBar currentIndex={orderStepIndex(order.status)} dark />
          <div className="flex items-center justify-between mt-2 text-[13px]">
            <span className="font-bold">{order.status}</span>
            <span className="text-white/60">Step {orderStepIndex(order.status) + 1} of 6</span>
          </div>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-6">
        <div className="flex items-center gap-3 border-b border-line pb-6 mb-6">
          <ProductImage product={product} className="w-16 h-16 bg-page p-1 shrink-0" />
          <div>
            <p className="font-bold text-ink">{product.title}</p>
            <p className="text-muted text-[13px]">{order.quantity} {product.kind === "car" ? "car" : "pieces"} · USD {formatUSD(total)} paid</p>
          </div>
        </div>

        <div className="lg:grid lg:grid-cols-2 lg:gap-10">
          <div>
            {order.tracking && (
              <div className="grid grid-cols-2 border border-line divide-x divide-line mb-6">
                <div className="p-3">
                  <p className="text-[13px] text-muted">Company and ship</p>
                  <p className="font-bold">{order.tracking.shippingCompany}, {order.tracking.ship}</p>
                </div>
                <div className="p-3">
                  <p className="text-[13px] text-muted">Tracking number</p>
                  <p className="font-bold text-action underline">{order.tracking.trackingNumber}</p>
                </div>
              </div>
            )}

            <h2 className="font-extrabold text-lg mb-3">History</h2>
            <ol className="relative border-l-2 border-line pl-5 space-y-5 mb-8">
              {[...order.history].reverse().map((h, i) => (
                <li key={h.label + h.offset} className="relative">
                  <span
                    className={`absolute -left-[26px] top-0.5 w-3 h-3 ${
                      i === 0 ? "bg-white border-2 border-orange" : "bg-orange"
                    }`}
                  />
                  <p className="font-bold">{h.label}</p>
                  <p className="text-muted text-[13px]">{h.detail}</p>
                  <p className="text-muted text-[13px]">{formatDate(h.offset)}</p>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="font-extrabold text-lg mb-3">Documents</h2>
            <div className="border border-line divide-y divide-line mb-6">
              {order.quoteId && (
                <Link href={`/quotes/${order.quoteId}`} className="flex items-center justify-between px-4 py-3">
                  <span className="flex items-center gap-2"><IconDocument className="w-5 h-5" /> Quotation</span>
                  <span className="text-action font-bold">Open</span>
                </Link>
              )}
              <Link href={`/orders/${order.id}/pay`} className="flex items-center justify-between px-4 py-3">
                <span className="flex items-center gap-2"><IconDocument className="w-5 h-5" /> Invoice</span>
                <span className="text-action font-bold">Open</span>
              </Link>
            </div>
            {order.status === "Shipped" && (
              <button
                onClick={() => markCompleted(order.id)}
                className="w-full h-12 border border-ink font-bold"
              >
                Mark as delivered
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
