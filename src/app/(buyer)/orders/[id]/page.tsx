"use client";

import { use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { CaretLeft, Export, FileText } from "@phosphor-icons/react/dist/ssr";
import { StepBar } from "@/components/ui/StepProgress";
import { ProductPhoto } from "@/components/media/ProductPhoto";
import { RouteMap } from "@/components/orders/RouteMap";
import { useDemoStore } from "@/store/useDemoStore";
import { useProduct } from "@/store/selectors";
import { getPort } from "@/data/ports";
import { formatUSD } from "@/lib/pricing";
import { totalToPort } from "@/data/products";
import { formatDate } from "@/data/today";
import { orderStepIndex } from "@/lib/steps";
import { PORT_COORDS, INCHEON } from "@/lib/worldMap";

export default function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const order = useDemoStore((s) => s.orders.find((o) => o.id === id));
  const product = useProduct(order?.productId);
  const markCompleted = useDemoStore((s) => s.markCompleted);

  if (!order || !product) return <div className="p-6 text-muted">Order not found.</div>;
  const port = getPort(order.portId);
  const total = totalToPort(product, order.portId, order.shippingMethod, order.quantity).total;
  const destination = PORT_COORDS[order.portId] ?? INCHEON;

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
          <CaretLeft size={22} />
        </button>
        <h1 className="ds-heading text-[17px]">Order {order.id}</h1>
        <Export size={20} />
      </div>

      <div className="bg-ink text-white">
        {(order.status === "Shipped" || order.status === "Paid") && (
          <RouteMap destination={destination} />
        )}
        <div className="px-4 lg:px-6 py-6">
          <div className="max-w-[1280px] mx-auto">
            <p className="text-white/60 text-[13px]">{headline.label}</p>
            <p className="ds-heading text-[26px] lg:text-[36px] mb-4">{headline.value}</p>
            <StepBar currentIndex={orderStepIndex(order.status)} dark />
            <div className="flex items-center justify-between mt-2 text-[13px]">
              <span className="font-bold">{order.status}</span>
              <span className="text-white/60">Step {orderStepIndex(order.status) + 1} of 6</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 lg:px-6 py-6">
        <div className="flex items-center gap-3 border-b border-line pb-6 mb-6">
          <div className="relative w-16 h-16 bg-page shrink-0 overflow-hidden">
            <ProductPhoto product={product} sizes="64px" />
          </div>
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

            <h2 className="ds-heading text-lg mb-3">History</h2>
            <ol className="relative border-l-2 border-line pl-5 space-y-5 mb-8">
              {[...order.history].reverse().map((h, i) => (
                <motion.li
                  key={h.label + h.offset}
                  className="relative"
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.08, ease: "easeOut" }}
                >
                  {i === 0 ? (
                    <motion.span
                      className="absolute -left-[26px] top-0.5 w-3 h-3 bg-white border-2 border-orange"
                      animate={{ opacity: [1, 0.5, 1] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                  ) : (
                    <span className="absolute -left-[26px] top-0.5 w-3 h-3 bg-orange" />
                  )}
                  <p className="font-bold">{h.label}</p>
                  <p className="text-muted text-[13px]">{h.detail}</p>
                  <p className="text-muted text-[13px]">{formatDate(h.offset)}</p>
                </motion.li>
              ))}
            </ol>
          </div>

          <div>
            <h2 className="ds-heading text-lg mb-3">Documents</h2>
            <div className="border border-line divide-y divide-line mb-6">
              {order.quoteId && (
                <Link href={`/quotes/${order.quoteId}`} className="flex items-center justify-between px-4 py-3">
                  <span className="flex items-center gap-2"><FileText size={18} /> Quotation</span>
                  <span className="text-action font-bold">Open</span>
                </Link>
              )}
              <Link href={`/orders/${order.id}/pay`} className="flex items-center justify-between px-4 py-3">
                <span className="flex items-center gap-2"><FileText size={18} /> Invoice</span>
                <span className="text-action font-bold">Open</span>
              </Link>
            </div>
            {order.status === "Shipped" && (
              <button onClick={() => markCompleted(order.id)} className="w-full h-12 border border-ink font-bold">
                Mark as delivered
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
