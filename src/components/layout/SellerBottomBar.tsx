"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { IconChart, IconGrid, IconPlus } from "@/components/icons/Icons";
import { NavIcon } from "@/components/icons/NavIcon";
import { useUiStore } from "@/store/useUiStore";
import { useSellerProducts, useSellerQuotes, useSellerOrders } from "@/store/selectors";

const SELLER_ID = "demo-motors";

const ITEMS = [
  { href: "/seller", label: "Dashboard", icon: IconChart },
  { href: "/seller/listings", label: "Listings", icon: IconGrid },
  { href: "/seller/add", label: "Add", icon: IconPlus },
  { href: "/seller/orders", label: "Orders", icon: "cart" as const },
  { href: "/seller/earnings", label: "Earnings", icon: "paper" as const },
];

export function SellerBottomBar() {
  const pathname = usePathname();
  const hidden = useUiStore((s) => s.bottomBarHidden);
  const products = useSellerProducts(SELLER_ID);
  const quotes = useSellerQuotes(SELLER_ID);
  const orders = useSellerOrders(SELLER_ID);
  const waitingApproval = products.filter((p) => p.status === "Waiting for approval").length;
  const openOrders = quotes.filter((q) => q.status === "Requested").length + orders.filter((o) => o.status !== "Completed").length;

  if (hidden) return null;

  return (
    <nav
      aria-label="Seller navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 h-16 bg-white border-t border-line flex items-stretch pb-[env(safe-area-inset-bottom)]"
    >
      {ITEMS.map((item) => {
        const active = item.href === "/seller" ? pathname === "/seller" : pathname.startsWith(item.href);
        const badge = item.href === "/seller/listings" ? waitingApproval : item.href === "/seller/orders" ? openOrders : 0;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className="relative flex-1 flex flex-col items-center justify-center gap-1 text-[11px]"
          >
            {active && (
              <motion.span layoutId="seller-bottom-indicator" className="absolute top-0 left-3 right-3 h-[2px] bg-orange" />
            )}
            <span className="relative">
              {typeof item.icon === "string" ? (
                <NavIcon name={item.icon} className={`w-6 h-6 ${active ? "text-ink" : "text-muted"}`} />
              ) : (
                <item.icon className={`w-6 h-6 ${active ? "text-ink" : "text-muted"}`} />
              )}
              {badge > 0 && (
                <span className="absolute -top-1 -right-2 min-w-[16px] h-4 px-1 bg-action text-white text-[10px] font-bold flex items-center justify-center">
                  {badge}
                </span>
              )}
            </span>
            <span className={active ? "text-ink font-bold" : "text-muted"}>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
