"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDemoStore } from "@/store/useDemoStore";

export default function AdminQuotationsIndex() {
  const router = useRouter();
  const quotes = useDemoStore((s) => s.quotes);

  useEffect(() => {
    const target = quotes.find((q) => q.status === "Requested") ?? quotes[0];
    if (target) router.replace(`/admin/quotations/${target.id}`);
  }, [quotes, router]);

  return <div className="p-6 text-muted">No quotations yet.</div>;
}
