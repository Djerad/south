"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import {
  IconChart,
  IconCheck,
  IconDocument,
  IconBox,
  IconCard,
  IconUser,
  IconPercent,
  IconClock,
} from "@/components/icons/Icons";
import { useDemoStore } from "@/store/useDemoStore";

const NAV = [
  { href: "/admin", label: "Overview", icon: IconChart },
  { href: "/admin/approvals", label: "Approvals", icon: IconCheck },
  { href: "/admin/quotations", label: "Quotations", icon: IconDocument },
  { href: "/admin/orders", label: "Orders", icon: IconBox },
  { href: "/admin/payments", label: "Payments", icon: IconCard },
  { href: "/sellers-and-buyers", label: "Sellers and buyers", icon: IconUser },
  { href: "/commission", label: "Commission", icon: IconPercent },
  { href: "/admin/log", label: "Audit log", icon: IconClock },
];

export function useAdminBadges() {
  const cars = useDemoStore((s) => s.cars);
  const parts = useDemoStore((s) => s.parts);
  const cosmetics = useDemoStore((s) => s.cosmetics);
  const other = useDemoStore((s) => s.otherProducts);
  const quotes = useDemoStore((s) => s.quotes);
  const orders = useDemoStore((s) => s.orders);
  const sellerApplications = useDemoStore((s) => s.sellerApplications);

  const waitingListings = [...cars, ...parts, ...cosmetics, ...other].filter(
    (p) => p.status === "Waiting for approval"
  ).length;
  const waitingSellers = sellerApplications.filter((a) => a.status === "Waiting for approval").length;
  const openQuotations = quotes.filter((q) => q.status === "Requested").length;
  const pendingPayments = orders.filter((o) => o.receiptUploaded && o.status === "Accepted").length;

  return {
    approvals: waitingListings + waitingSellers,
    quotations: openQuotations,
    payments: pendingPayments,
  };
}

export function AdminSidebar() {
  const pathname = usePathname();
  const badges = useAdminBadges();

  return (
    <aside className="hidden lg:flex w-[220px] shrink-0 bg-ink text-white flex-col min-h-[calc(100dvh-30px)]">
      <div className="px-5 py-5">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-5 h-5 bg-orange" aria-hidden />
          <span className="font-extrabold">SAFE TRADING</span>
        </div>
        <p className="text-white/50 text-[13px]">Control room</p>
      </div>
      <nav className="flex-1">
        {NAV.map((item) => {
          const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
          const badge = item.href === "/admin/approvals" ? badges.approvals
            : item.href === "/admin/quotations" ? badges.quotations
            : item.href === "/admin/payments" ? badges.payments
            : 0;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex items-center gap-3 px-5 py-3 ${active ? "bg-white/10 font-bold" : "text-white/70"}`}
            >
              {active && (
                <motion.span layoutId="admin-nav-indicator" className="absolute left-0 top-0 bottom-0 w-[3px] bg-orange" />
              )}
              <item.icon className="w-5 h-5 shrink-0" />
              <span className="flex-1">{item.label}</span>
              {badge > 0 && <span className="bg-action text-white text-[11px] font-bold px-1.5 py-0.5">{badge}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

export { NAV as ADMIN_NAV };
