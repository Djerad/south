"use client";

import { IconDownload } from "@/components/icons/Icons";
import { StatusLabel } from "@/components/ui/StatusLabel";
import { useSellerOrders, useAllProducts } from "@/store/selectors";
import { sellerCommission, formatUSD } from "@/lib/pricing";
import { totalToPort, type Product } from "@/data/products";
import { formatDate } from "@/data/today";
import type { Order } from "@/data/orders";

function downloadStatement(orders: Order[], products: Product[]) {
  const header = ["Order", "Product", "Country", "Status", "Sale price", "Commission", "You receive"];
  const rows = orders.map((o) => {
    const product = products.find((p) => p.id === o.productId);
    const goods = product ? totalToPort(product, o.portId, o.shippingMethod, o.quantity).goods : 0;
    const commission = sellerCommission(goods);
    return [o.id, product?.title ?? "", o.buyer.country, o.status, goods.toFixed(2), commission.toFixed(2), (goods - commission).toFixed(2)];
  });
  const csv = [header, ...rows].map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\r\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "safe-trading-earnings-statement.csv";
  a.click();
  URL.revokeObjectURL(url);
}

const SELLER_ID = "demo-motors";

export default function SellerEarningsPage() {
  const orders = useSellerOrders(SELLER_ID);
  const products = useAllProducts();

  const toBePaid = orders.filter((o) => o.status === "Shipped" || o.status === "Paid");
  const nextOrder = toBePaid[0];
  const nextProduct = nextOrder ? products.find((p) => p.id === nextOrder.productId) : undefined;
  const nextAmount = nextOrder && nextProduct
    ? (() => {
        const goods = totalToPort(nextProduct, nextOrder.portId, nextOrder.shippingMethod, nextOrder.quantity).goods;
        return goods - sellerCommission(goods);
      })()
    : 0;

  return (
    <div className="px-4 lg:px-10 py-6 lg:py-8">
      <h1 className="text-[22px] lg:text-[28px] font-extrabold text-ink mb-4">Earnings</h1>

      <div className="bg-ink text-white p-6 mb-6">
        <p className="text-white/60 text-[13px]">To be paid to you</p>
        <p className="text-[32px] font-extrabold tabular-nums mb-1">USD {formatUSD(nextAmount)}</p>
        <p className="text-white/60 text-[13px]">
          {toBePaid.length} order{toBePaid.length === 1 ? "" : "s"}
          {nextOrder?.tracking ? `, when the ship arrives on ${formatDate(nextOrder.tracking.arrivalOffset)}` : ""}
        </p>
      </div>

      <h2 className="font-extrabold text-lg mb-3">December 2026</h2>
      <div className="space-y-3 mb-6">
        {orders.map((o) => {
          const product = products.find((p) => p.id === o.productId);
          if (!product) return null;
          const goods = totalToPort(product, o.portId, o.shippingMethod, o.quantity).goods;
          const commission = sellerCommission(goods);
          return (
            <div key={o.id} className="border border-line p-4">
              <div className="flex items-center justify-between mb-3">
                <p className="font-bold text-ink">{product.title}</p>
                <StatusLabel status={o.status === "Completed" ? "Paid" : o.status === "Shipped" ? "Waiting for payment" : o.status} />
              </div>
              <p className="text-muted text-[13px] mb-3">{o.id}, to {o.buyer.country}</p>
              <Row label="Sale price" value={`USD ${formatUSD(goods)}`} />
              <Row label="Commission, 5%" value={`− USD ${formatUSD(commission)}`} />
              <div className="h-px bg-line my-2" />
              <div className="flex items-center justify-between">
                <span className="font-bold">You receive</span>
                <span className="font-extrabold text-lg tabular-nums">USD {formatUSD(goods - commission)}</span>
              </div>
            </div>
          );
        })}
      </div>

      <button
        onClick={() => downloadStatement(orders, products)}
        className="w-full h-12 border border-ink font-bold flex items-center justify-center gap-2"
      >
        <IconDownload className="w-5 h-5" /> Download the statement
      </button>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-[15px] mb-1">
      <span className="text-muted">{label}</span>
      <span className="font-bold tabular-nums">{value}</span>
    </div>
  );
}
