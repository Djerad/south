"use client";

import { use, useEffect } from "react";
import { useRouter } from "next/navigation";
import { StepBar, StepDots } from "@/components/ui/StepProgress";
import { IconCopy, IconCamera, IconDownload, IconChevronLeft, IconCheck } from "@/components/icons/Icons";
import { useDemoStore } from "@/store/useDemoStore";
import { useHideBottomBar } from "@/store/useUiStore";
import { getPort } from "@/data/ports";
import { formatUSD } from "@/lib/pricing";
import { orderStepIndex } from "@/lib/steps";
import type { Order } from "@/data/orders";

function downloadInvoice(order: Order, amount: number, city: string) {
  const lines = [
    "SAFE TRADING — invoice",
    "",
    `Order: ${order.id}`,
    `Billed to: ${order.buyer.name}${order.buyer.company ? `, ${order.buyer.company}` : ""}`,
    `Destination: ${city}, ${order.buyer.country}`,
    "",
    `Amount due: USD ${formatUSD(amount)}`,
    "",
    "Pay by bank transfer to SAFE TRADING (demo), Demo Bank, Incheon.",
    `Write "${order.id}" as the transfer reference.`,
    "",
    "This is a demo document. No real invoice is issued.",
  ];
  const blob = new Blob([lines.join("\r\n")], { type: "text/plain;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `safe-trading-invoice-${order.id}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function PayPage({ params }: { params: Promise<{ id: string }> }) {
  useHideBottomBar();
  const { id } = use(params);
  const router = useRouter();
  const order = useDemoStore((s) => s.orders.find((o) => o.id === id));
  const buyerUploadReceipt = useDemoStore((s) => s.buyerUploadReceipt);

  useEffect(() => {
    if (order && order.status !== "Accepted") router.replace(`/orders/${id}`);
  }, [order, id, router]);

  if (!order) return <div className="p-6 text-muted">Order not found.</div>;
  if (order.status !== "Accepted") return null;
  const port = getPort(order.portId);
  const amount = order.amountReceived ?? 0;

  return (
    <div>
      <div className="flex items-center justify-between h-14 px-4 border-b border-line lg:hidden">
        <button onClick={() => router.back()} aria-label="Back" className="p-1 -ml-1">
          <IconChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-bold">Order {order.id}</h1>
        <span className="w-6" />
      </div>

      <div className="px-4 lg:px-6 py-4 bg-page border-b border-line">
        <div className="max-w-[720px] mx-auto">
          <div className="lg:hidden flex items-center justify-between mb-2">
            <span className="font-bold">Accepted</span>
            <span className="text-muted text-[13px]">Step {orderStepIndex(order.status) + 1} of 6</span>
          </div>
          <div className="lg:hidden"><StepBar currentIndex={orderStepIndex(order.status)} /></div>
          <div className="hidden lg:block"><StepDots currentIndex={orderStepIndex(order.status)} /></div>
        </div>
      </div>

      <div className="max-w-[720px] mx-auto px-4 lg:px-6 py-6">
        <h2 className="text-[22px] lg:text-[28px] font-extrabold mb-1">Pay by bank transfer</h2>
        <p className="text-muted mb-6">Order {order.id}, to {port.city}</p>

        <div className="bg-ink text-white px-5 py-5 mb-px">
          <p className="text-white/60 text-[13px]">Amount to send</p>
          <div className="flex items-center justify-between">
            <p className="text-[30px] font-extrabold tabular-nums">USD {formatUSD(amount || 0)}</p>
            <CopyRow value={`${amount}`} iconOnly />
          </div>
        </div>
        <div className="border border-line border-t-0 divide-y divide-line mb-6">
          <DetailRow label="Name" value="SAFE TRADING (demo)" />
          <DetailRow label="Bank" value="Demo Bank, Incheon" />
          <DetailRow label="Account" value="0000 0000 0000" />
          <DetailRow label="Bank code" value="DEMOKRSE" />
        </div>

        <div className="border-2 border-orange bg-tint px-5 py-4 flex items-center justify-between mb-6">
          <div>
            <p className="text-[13px]">Write this reference in your transfer</p>
            <p className="font-extrabold text-lg">{order.id}</p>
          </div>
          <CopyRow value={order.id} iconOnly />
        </div>

        <p className="text-[13px] text-muted mb-8 flex items-start gap-2">
          <span>🛡</span> The order changes to &quot;Paid&quot; only after SAFE TRADING checks its bank account.
        </p>

        {order.receiptUploaded ? (
          <div className="border border-status-green-text bg-status-green-bg px-4 py-3 flex items-center gap-2 font-bold text-status-green-text mb-3">
            <IconCheck className="w-5 h-5" /> Receipt added. Waiting for SAFE TRADING to confirm.
          </div>
        ) : (
          <button
            onClick={() => buyerUploadReceipt(order.id)}
            className="w-full h-12 bg-action text-white font-bold flex items-center justify-center gap-2 mb-3"
          >
            <IconCamera className="w-5 h-5" /> Add the transfer receipt
          </button>
        )}
        <button
          onClick={() => downloadInvoice(order, amount, port.city)}
          className="w-full h-12 border border-ink font-bold flex items-center justify-center gap-2"
        >
          <IconDownload className="w-5 h-5" /> Download the invoice
        </button>
      </div>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between px-4 py-3">
      <div>
        <p className="text-[13px] text-muted">{label}</p>
        <p className="font-bold">{value}</p>
      </div>
      <CopyRow value={value} iconOnly />
    </div>
  );
}

function CopyRow({ value, iconOnly }: { value: string; iconOnly?: boolean }) {
  return (
    <button
      onClick={() => navigator.clipboard?.writeText(value)}
      aria-label={`Copy ${value}`}
      className={iconOnly ? "p-1" : "flex items-center gap-1 font-bold"}
    >
      <IconCopy className="w-5 h-5" />
    </button>
  );
}
