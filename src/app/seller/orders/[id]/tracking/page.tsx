"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import { Field } from "@/components/ui/Field";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { ProductPhoto } from "@/components/media/ProductPhoto";
import { StatusLabel } from "@/components/ui/StatusLabel";
import { IconClose, IconCamera } from "@/components/icons/Icons";
import { useDemoStore } from "@/store/useDemoStore";
import { useProduct } from "@/store/selectors";
import { useHideBottomBar } from "@/store/useUiStore";
import { getPort } from "@/data/ports";
import { formatDate } from "@/data/today";

export default function AddTrackingPage({ params }: { params: Promise<{ id: string }> }) {
  useHideBottomBar();
  const { id } = use(params);
  const router = useRouter();
  const order = useDemoStore((s) => s.orders.find((o) => o.id === id));
  const product = useProduct(order?.productId);
  const sellerAddTracking = useDemoStore((s) => s.sellerAddTracking);

  const [company, setCompany] = useState("Demo Line");
  const [ship, setShip] = useState("Ocean 7");
  const [trackingNumber, setTrackingNumber] = useState(() => `DEMO${Math.floor(10000 + Math.random() * 89999)}`);

  if (!order || !product) return <div className="p-6 text-muted">Order not found.</div>;
  const port = getPort(order.portId);

  if (order.tracking) {
    const t = order.tracking;
    return (
      <div>
        <div className="flex items-center justify-between h-14 px-4 border-b border-line lg:hidden">
          <h1 className="text-lg font-bold">Tracking</h1>
          <button onClick={() => router.back()} aria-label="Close">
            <IconClose className="w-5 h-5" />
          </button>
        </div>

        <div className="max-w-[640px] mx-auto px-4 lg:px-6 py-6">
          <div className="flex items-center gap-3 bg-page p-4 mb-6">
            <div className="relative w-16 h-16 shrink-0 overflow-hidden"><ProductPhoto product={product} sizes="64px" /></div>
            <div>
              <p className="font-bold text-ink">{product.title}</p>
              <p className="text-muted text-[13px]">{order.id}, to {port.city}, {port.country}</p>
              <StatusLabel status={order.status} className="mt-1" />
            </div>
          </div>

          <div className="space-y-4">
            <Field label="Shipping company" defaultValue={t.shippingCompany} readOnly />
            <Field label="Ship" defaultValue={t.ship} readOnly />
            <Field label="Tracking number" defaultValue={t.trackingNumber} readOnly />
            <div className="grid grid-cols-2 gap-4">
              <Field label="Left Incheon" defaultValue={formatDate(t.leftOffset)} readOnly />
              <Field label="Expected arrival" defaultValue={formatDate(t.arrivalOffset)} readOnly />
            </div>
            <p className="text-[13px] text-muted">Tracking was already sent to the buyer.</p>
          </div>
        </div>
      </div>
    );
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    sellerAddTracking(order.id, {
      shippingCompany: company,
      ship,
      trackingNumber,
      leftOffset: 0,
      arrivalOffset: 34,
    });
    router.push("/seller/orders");
  };

  return (
    <div>
      <div className="flex items-center justify-between h-14 px-4 border-b border-line lg:hidden">
        <h1 className="text-lg font-bold">Add tracking</h1>
        <button onClick={() => router.back()} aria-label="Close">
          <IconClose className="w-5 h-5" />
        </button>
      </div>

      <div className="max-w-[640px] mx-auto px-4 lg:px-6 py-6">
        <div className="flex items-center gap-3 bg-page p-4 mb-6">
          <div className="relative w-16 h-16 shrink-0 overflow-hidden"><ProductPhoto product={product} sizes="64px" /></div>
          <div>
            <p className="font-bold text-ink">{product.title}</p>
            <p className="text-muted text-[13px]">{order.id}, to {port.city}, {port.country}</p>
            {order.paidOffset != null && (
              <StatusLabel status="Paid" className="mt-1" />
            )}
          </div>
        </div>

        <form onSubmit={submit} className="space-y-4">
          <Select label="Shipping company" value={company} onChange={(e) => setCompany(e.target.value)}>
            <option>Demo Line</option>
            <option>Korea Express Lines</option>
          </Select>
          <Field label="Ship" value={ship} onChange={(e) => setShip(e.target.value)} />
          <Field
            label="Tracking number"
            value={trackingNumber}
            onChange={(e) => setTrackingNumber(e.target.value)}
          />
          <div className="grid grid-cols-2 gap-4">
            <Field label="Left Incheon" type="text" defaultValue={formatDate(0)} readOnly />
            <Field label="Expected arrival" type="text" defaultValue={formatDate(34)} readOnly />
          </div>
          <div>
            <label className="block text-[15px] font-bold text-ink mb-1.5">
              Photo of the car on the ship <span className="font-normal text-muted">optional</span>
            </label>
            <button type="button" className="w-full h-28 border border-dashed border-field flex flex-col items-center justify-center gap-2 text-muted">
              <IconCamera className="w-6 h-6" />
              Add a photo
            </button>
          </div>
          <p className="text-[13px] text-muted flex items-start gap-2">
            🔔 The buyer gets the ship, the number and the arrival date as soon as you send this.
          </p>
          <Button type="submit" fullWidth>Mark as shipped</Button>
        </form>
      </div>
    </div>
  );
}
