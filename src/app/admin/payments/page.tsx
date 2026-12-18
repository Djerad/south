"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDemoStore } from "@/store/useDemoStore";

export default function AdminPaymentsIndex() {
  const router = useRouter();
  const orders = useDemoStore((s) => s.orders);

  useEffect(() => {
    const target = orders.find((o) => o.receiptUploaded && o.status === "Accepted") ?? orders[0];
    if (target) router.replace(`/admin/payments/${target.id}`);
  }, [orders, router]);

  return <div className="p-6 text-muted">No payments to confirm.</div>;
}
