"use client";

import { use, useState } from "react";
import Link from "next/link";
import { AdminMobileHeader } from "@/components/layout/AdminMobileHeader";
import { StepDots, StepBar } from "@/components/ui/StepProgress";
import { StatusLabel } from "@/components/ui/StatusLabel";
import { ProductPhoto } from "@/components/media/ProductPhoto";
import { IconCheck } from "@/components/icons/Icons";
import { useDemoStore } from "@/store/useDemoStore";
import { useProduct } from "@/store/selectors";
import { getPort } from "@/data/ports";
import { formatUSD } from "@/lib/pricing";
import { formatDate } from "@/data/today";
import { orderStepIndex } from "@/lib/steps";

export default function AdminPaymentConfirmPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const order = useDemoStore((s) => s.orders.find((o) => o.id === id));
  const product = useProduct(order?.productId);
  const adminConfirmPayment = useDemoStore((s) => s.adminConfirmPayment);

  const [amount, setAmount] = useState(order?.amountReceived ?? 0);
  const [dateReceived] = useState(formatDate(0));
  const [bank, setBank] = useState(order?.bank ?? "Demo Bank, Incheon");
  const [reference, setReference] = useState(order?.transferReference ?? "");

  // Re-sync once the persisted store finishes hydrating on a hard
  // navigation (orders created this session only exist in localStorage).
  // Adjusting state during render, as React recommends, instead of in an
  // effect.
  const syncKey = `${id}:${order?.amountReceived ?? "pending"}`;
  const [syncedKey, setSyncedKey] = useState(syncKey);
  if (order && syncKey !== syncedKey) {
    setSyncedKey(syncKey);
    if (order.amountReceived != null) setAmount(order.amountReceived);
    if (order.bank) setBank(order.bank);
    if (order.transferReference) setReference(order.transferReference);
  }

  if (!order || !product) {
    return (
      <div>
        <AdminMobileHeader title="Payments" />
        <div className="p-6 text-muted">No payment selected.</div>
      </div>
    );
  }

  const port = getPort(order.portId);
  const matches = order.amountReceived != null && amount === order.amountReceived;

  return (
    <div>
      <AdminMobileHeader title="Confirm a payment" />
      <div className="px-4 lg:px-8 py-4 lg:py-6">
        <nav className="hidden lg:block text-[13px] text-muted mb-2">
          <Link href="/admin/payments" className="hover:text-ink">Payments</Link> / {order.id}
        </nav>
        <div className="hidden lg:flex items-center justify-between mb-4">
          <h1 className="text-[28px] font-extrabold">Confirm a payment</h1>
          <StatusLabel status={order.status === "Accepted" ? "Waiting for payment" : order.status} />
        </div>

        <div className="mb-6">
          <div className="lg:hidden"><StepBar currentIndex={orderStepIndex(order.status)} /></div>
          <div className="hidden lg:block"><StepDots currentIndex={orderStepIndex(order.status)} /></div>
        </div>

        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-8 lg:items-start">
          <div className="border border-ink p-5">
            <div className="flex items-center gap-4 mb-5 pb-5 border-b border-line">
              <div className="relative w-16 h-16 bg-page shrink-0 overflow-hidden"><ProductPhoto product={product} sizes="64px" /></div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-lg truncate">
                  {order.quantity > 1 ? `${order.quantity} ${product.title.toLowerCase()}` : product.title}
                </p>
                <p className="text-muted text-[13px] truncate">{product.kind === "cosmetic" ? product.size : ""} · {product.category === "cars" ? "Demo Motors" : "Demo Beauty"} to {port.city}</p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-muted text-[13px]">Buyer must pay</p>
                <p className="text-[26px] font-extrabold tabular-nums">USD {formatUSD(order.amountReceived ?? 0)}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-[15px] font-bold mb-1.5">Amount received</label>
                <div className="flex items-center h-[46px] border border-ink">
                  <span className="pl-3 text-muted">USD</span>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                    className="w-full h-full px-3 font-bold text-base outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[15px] font-bold mb-1.5">Date received</label>
                <input readOnly value={dateReceived} className="w-full h-[46px] border border-field px-3 text-base" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-[15px] font-bold mb-1.5">Transfer reference</label>
                <input
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  className="w-full h-[46px] border border-field px-3 text-base outline-none"
                />
              </div>
              <div>
                <label className="block text-[15px] font-bold mb-1.5">Bank</label>
                <input value={bank} onChange={(e) => setBank(e.target.value)} className="w-full h-[46px] border border-field px-3 text-base outline-none" />
              </div>
            </div>

            {matches && (
              <p className="bg-status-green-bg text-status-green-text font-bold px-4 py-3 mb-4 flex items-center gap-2">
                <IconCheck className="w-4 h-4" /> The amount matches the quotation
              </p>
            )}
            {order.receiptUploaded && (
              <div className="border border-line px-4 py-3 mb-4 flex items-center justify-between">
                <span>receipt.pdf, from the buyer</span>
                <span className="text-action font-bold">Open</span>
              </div>
            )}

            <button
              onClick={() => adminConfirmPayment(order.id)}
              disabled={order.status !== "Accepted"}
              className="w-full h-12 bg-action text-white font-bold disabled:opacity-50"
            >
              {order.status === "Accepted" ? "Confirm payment" : "Already confirmed"}
            </button>
            <p className="text-center text-[13px] text-muted mt-2">
              Your name and the time are saved. The buyer and the seller are told at once.
            </p>
          </div>

          <div className="hidden lg:block border border-line p-5 mt-6 lg:mt-0">
            <h2 className="font-extrabold mb-3">History of {order.id}</h2>
            <div className="divide-y divide-line">
              {[...order.history].reverse().map((h) => (
                <div key={h.label + h.offset} className="py-3">
                  <p className="font-bold">{h.label}</p>
                  <p className="text-muted text-[13px]">{h.detail}</p>
                  <p className="text-muted text-[13px]">{formatDate(h.offset)}</p>
                </div>
              ))}
            </div>
            <p className="text-muted text-[13px] flex items-center gap-2 mt-3">🛡 Nobody can edit or delete these lines.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
