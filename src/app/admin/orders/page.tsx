"use client";

import Link from "next/link";
import { AdminMobileHeader } from "@/components/layout/AdminMobileHeader";
import { StatusLabel } from "@/components/ui/StatusLabel";
import { useDemoStore } from "@/store/useDemoStore";
import { useAllProducts } from "@/store/selectors";
import { totalToPort } from "@/data/products";
import { formatUSD } from "@/lib/pricing";

export default function AdminOrdersPage() {
  const orders = useDemoStore((s) => s.orders);
  const products = useAllProducts();

  return (
    <div>
      <AdminMobileHeader title="Orders" />
      <div className="px-4 lg:px-10 py-6 lg:py-8">
        <h1 className="text-[22px] lg:text-[28px] font-extrabold mb-4">Orders</h1>
        <div className="border border-line overflow-x-auto">
          <table className="w-full text-[15px] min-w-[640px]">
            <thead>
              <tr className="border-b border-line text-left text-muted">
                <th className="py-3 px-4 font-normal">Order</th>
                <th className="py-3 px-4 font-normal">Product</th>
                <th className="py-3 px-4 font-normal">Buyer</th>
                <th className="py-3 px-4 font-normal">To</th>
                <th className="py-3 px-4 font-normal">Status</th>
                <th className="py-3 px-4 font-normal text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => {
                const product = products.find((p) => p.id === o.productId);
                if (!product) return null;
                const total = totalToPort(product, o.portId, o.shippingMethod, o.quantity).total;
                return (
                  <tr key={o.id} className="border-b border-line last:border-0">
                    <td className="py-3 px-4 font-bold">
                      <Link href={o.status === "Accepted" ? `/admin/payments/${o.id}` : `/admin/orders`} className="hover:underline">
                        {o.id}
                      </Link>
                    </td>
                    <td className="py-3 px-4">{product.title}</td>
                    <td className="py-3 px-4">{o.buyer.company}</td>
                    <td className="py-3 px-4">{o.buyer.country}</td>
                    <td className="py-3 px-4"><StatusLabel status={o.status === "Accepted" ? "Waiting for payment" : o.status} /></td>
                    <td className="py-3 px-4 text-right font-bold tabular-nums">USD {formatUSD(total)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
