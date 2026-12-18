"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { IconChart, IconGrid, IconBox, IconCard, IconCompany } from "@/components/icons/Icons";
import { useSellerQuotes, useSellerProducts, useSellerOrders } from "@/store/selectors";

const SELLER_ID = "demo-motors";

export function SellerSidebar() {
  const pathname = usePathname();
  const products = useSellerProducts(SELLER_ID);
  const quotes = useSellerQuotes(SELLER_ID);
  const orders = useSellerOrders(SELLER_ID);
  const waitingApproval = products.filter((p) => p.status === "Waiting for approval").length;
  const openOrders = quotes.filter((q) => q.status === "Requested").length + orders.filter((o) => o.status !== "Completed").length;

  const items = [
    { href: "/seller", label: "Dashboard", icon: IconChart, badge: 0 },
    { href: "/seller/listings", label: "Listings", icon: IconGrid, badge: waitingApproval },
    { href: "/seller/orders", label: "Orders", icon: IconBox, badge: openOrders },
    { href: "/seller/earnings", label: "Earnings", icon: IconCard, badge: 0 },
    { href: "/seller/company", label: "Company", icon: IconCompany, badge: 0 },
  ];

  return (
    <aside className="hidden lg:flex w-[220px] shrink-0 bg-ink text-white flex-col min-h-[calc(100dvh-30px)]">
      <div className="px-5 py-5">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-5 h-5 bg-orange" aria-hidden />
          <span className="font-extrabold">SAFE TRADING</span>
        </div>
        <p className="text-white/50 text-[13px]">Demo Motors</p>
      </div>
      <nav className="flex-1">
        {items.map((item) => {
          const active = item.href === "/seller" ? pathname === "/seller" : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex items-center gap-3 px-5 py-3 ${active ? "bg-white/10 font-bold" : "text-white/70"}`}
            >
              {active && (
                <motion.span layoutId="seller-nav-indicator" className="absolute left-0 top-0 bottom-0 w-[3px] bg-orange" />
              )}
              <item.icon className="w-5 h-5 shrink-0" />
              <span className="flex-1">{item.label}</span>
              {item.badge > 0 && (
                <span className="bg-action text-white text-[11px] font-bold px-1.5 py-0.5">{item.badge}</span>
              )}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
