"use client";

import { useEffect } from "react";
import { SellerSidebar } from "@/components/layout/SellerSidebar";
import { SellerBottomBar } from "@/components/layout/SellerBottomBar";
import { useDemoStore } from "@/store/useDemoStore";

export default function SellerLayout({ children }: { children: React.ReactNode }) {
  const setRole = useDemoStore((s) => s.setRole);
  useEffect(() => {
    setRole("seller");
  }, [setRole]);

  return (
    <div className="flex flex-1 lg:flex-row flex-col bg-page">
      <SellerSidebar />
      <main className="flex-1 min-w-0 pb-16 lg:pb-0">{children}</main>
      <SellerBottomBar />
    </div>
  );
}
