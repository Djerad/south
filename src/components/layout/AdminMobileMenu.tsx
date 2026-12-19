"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { IconClose, IconGrid, IconSignOut } from "@/components/icons/Icons";
import { ADMIN_NAV, useAdminBadges } from "./AdminSidebar";
import { useUiStore } from "@/store/useUiStore";
import { useDemoStore } from "@/store/useDemoStore";

export function AdminMobileMenu() {
  const open = useUiStore((s) => s.adminMenuOpen);
  const setOpen = useUiStore((s) => s.setAdminMenuOpen);
  const badges = useAdminBadges();
  const router = useRouter();
  const setRole = useDemoStore((s) => s.setRole);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, setOpen]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <motion.div
            className="absolute inset-0 bg-ink/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label="Admin menu"
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute inset-y-0 left-0 w-[280px] bg-ink text-white flex flex-col"
          >
            <div className="flex items-center justify-between px-5 h-14 border-b border-white/15">
              <div className="flex items-center gap-2">
                <span className="bg-white p-0.5 shrink-0 inline-flex">
                  <Image src="/images/logo/safe-trading-icon-512.png" alt="" width={512} height={512} className="w-5 h-5" />
                </span>
                <span className="font-extrabold">SAFE TRADING</span>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close">
                <IconClose className="w-5 h-5" />
              </button>
            </div>
            <div className="px-5 py-4 border-b border-white/15">
              <span className="w-12 h-12 bg-action font-bold flex items-center justify-center text-lg mb-2">AD</span>
              <p className="font-bold">Admin Demo</p>
              <p className="text-white/50 text-[13px]">Owner</p>
            </div>
            <nav className="flex-1 overflow-y-auto">
              {ADMIN_NAV.map((item) => {
                const badge = item.href === "/admin/approvals" ? badges.approvals
                  : item.href === "/admin/quotations" ? badges.quotations
                  : item.href === "/admin/payments" ? badges.payments
                  : 0;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 px-5 py-4 text-white/90"
                  >
                    <item.icon className="w-5 h-5 shrink-0" />
                    <span className="flex-1 font-bold">{item.label}</span>
                    {badge > 0 && <span className="bg-action text-white text-[11px] font-bold px-1.5 py-0.5">{badge}</span>}
                  </Link>
                );
              })}
            </nav>
            <div className="border-t border-white/15">
              <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-3 px-5 py-4 text-white/90">
                <IconGrid className="w-5 h-5" /> <span className="font-bold">See the website</span>
              </Link>
              <button
                onClick={() => {
                  setOpen(false);
                  setRole("buyer");
                  router.push("/");
                }}
                className="w-full flex items-center gap-3 px-5 py-4 text-white/90"
              >
                <IconSignOut className="w-5 h-5" /> <span className="font-bold">Sign out</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
