"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { NavIcon, type NavIconName } from "@/components/icons/NavIcon";
import { useDemoStore } from "@/store/useDemoStore";
import { useUiStore } from "@/store/useUiStore";
import { useMyQuotes } from "@/store/selectors";

const ITEMS: { href: string; label: string; icon: NavIconName; match: (p: string) => boolean }[] = [
  { href: "/", label: "Home", icon: "home", match: (p: string) => p === "/" },
  { href: "/browse", label: "Browse", icon: "search", match: (p: string) => p.startsWith("/browse") || p.startsWith("/c/") },
  { href: "/quotes", label: "Quotes", icon: "paper", match: (p: string) => p.startsWith("/quotes") },
  { href: "/orders", label: "Orders", icon: "cart", match: (p: string) => p.startsWith("/orders") },
  { href: "/account", label: "Account", icon: "user", match: (p: string) => p.startsWith("/account") },
];

export function BuyerBottomBar() {
  const pathname = usePathname();
  const hidden = useUiStore((s) => s.bottomBarHidden);
  const quotes = useMyQuotes();
  useDemoStore((s) => s.role);
  const openQuotes = quotes.filter((q) => q.status === "Requested" || q.status === "Quotation sent").length;

  if (hidden) return null;

  return (
    <nav
      aria-label="Buyer navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 h-16 bg-white border-t border-line flex items-stretch pb-[env(safe-area-inset-bottom)]"
    >
      {ITEMS.map((item) => {
        const active = item.match(pathname);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className="relative flex-1 flex flex-col items-center justify-center gap-1 text-[11px]"
          >
            {active && (
              <motion.span
                layoutId="bottom-bar-indicator"
                className="absolute top-0 left-3 right-3 h-[2px] bg-orange"
                transition={{ duration: 0.2, ease: "easeOut" }}
              />
            )}
            <span className="relative">
              <NavIcon name={item.icon} className={`w-6 h-6 ${active ? "text-ink" : "text-muted"}`} />
              {item.href === "/quotes" && openQuotes > 0 && (
                <span className="absolute -top-1 -right-2 min-w-[16px] h-4 px-1 bg-action text-white text-[10px] font-bold flex items-center justify-center">
                  {openQuotes}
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
