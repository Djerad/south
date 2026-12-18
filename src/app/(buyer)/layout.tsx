"use client";

import { useEffect } from "react";
import { BuyerHeaderDesktop } from "@/components/layout/BuyerHeaderDesktop";
import { BuyerBottomBar } from "@/components/layout/BuyerBottomBar";
import { Footer } from "@/components/layout/Footer";
import { MobileFooter } from "@/components/layout/MobileFooter";
import { useDemoStore } from "@/store/useDemoStore";

export default function BuyerLayout({ children }: { children: React.ReactNode }) {
  const setRole = useDemoStore((s) => s.setRole);
  useEffect(() => {
    setRole("buyer");
  }, [setRole]);

  return (
    <>
      <BuyerHeaderDesktop />
      <main className="flex-1 flex flex-col pb-16 lg:pb-0">{children}</main>
      <Footer />
      <MobileFooter />
      <BuyerBottomBar />
    </>
  );
}
