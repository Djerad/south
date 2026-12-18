"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "motion/react";
import { IconSearch, IconDocument, IconUser, IconShield, IconChevronDown } from "@/components/icons/Icons";
import { DeliverToSheet } from "./DeliverToSheet";
import { useDemoStore } from "@/store/useDemoStore";
import { useMyQuotes } from "@/store/selectors";
import { PORTS } from "@/data/ports";
import { CATEGORIES } from "@/data/products";

export function BuyerHeaderDesktop() {
  const [deliverOpen, setDeliverOpen] = useState(false);
  const [query, setQuery] = useState("");
  const pathname = usePathname();
  const router = useRouter();
  const portId = useDemoStore((s) => s.portId);
  const quotes = useMyQuotes();
  const openQuotes = quotes.filter((q) => q.status === "Requested" || q.status === "Quotation sent").length;
  const port = PORTS.find((p) => p.id === portId) ?? PORTS[0];

  return (
    <header className="hidden lg:block border-b border-line bg-white">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex items-center justify-between h-10 text-[13px] border-b border-line">
          <button onClick={() => setDeliverOpen(true)} className="flex items-center gap-1.5">
            <IconShield className="w-4 h-4 text-orange" />
            <span className="text-ink">
              Deliver to <span className="font-bold">{port.country}, {port.city}</span>
            </span>
            <IconChevronDown className="w-3 h-3 text-ink" />
          </button>
          <div className="flex items-center gap-6 text-ink">
            <span>USD</span>
            <span>English</span>
            <Link href="/how-it-works" className="hover:underline">How it works</Link>
            <Link href="/seller/apply" className="font-bold hover:underline">Sell on SAFE TRADING</Link>
          </div>
        </div>

        <div className="flex items-center gap-8 py-5">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <span className="w-6 h-6 bg-orange" aria-hidden />
            <span>
              <span className="block text-xl font-extrabold tracking-tight leading-none">SAFE TRADING</span>
              <span className="block text-[12px] text-muted leading-none mt-1">Your Trusted Partner in Korea</span>
            </span>
          </Link>

          <form
            className="flex-1 flex h-11"
            onSubmit={(e) => {
              e.preventDefault();
              router.push(`/browse?q=${encodeURIComponent(query)}`);
            }}
          >
            <div className="flex items-center gap-1 px-3 border border-ink border-r-0 text-ink font-bold">
              All <IconChevronDown className="w-3 h-3" />
            </div>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by model, brand or part number"
              className="flex-1 border border-ink px-3 outline-none text-base"
            />
            <button type="submit" aria-label="Search" className="w-12 bg-ink text-white flex items-center justify-center shrink-0">
              <IconSearch className="w-5 h-5" />
            </button>
          </form>

          <div className="flex items-center gap-6 shrink-0">
            <Link href="/quotes" className="flex flex-col items-center text-[13px] relative">
              <span className="relative">
                <IconDocument className="w-6 h-6" />
                {openQuotes > 0 && (
                  <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 bg-action text-white text-[10px] font-bold flex items-center justify-center">
                    {openQuotes}
                  </span>
                )}
              </span>
              Quotes
            </Link>
            <Link href="/account" className="flex flex-col items-center text-[13px]">
              <IconUser className="w-6 h-6" />
              Account
            </Link>
          </div>
        </div>

        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            {CATEGORIES.map((c) => {
              const href = c.id === "cars" ? "/c/cars" : `/c/${c.id}`;
              const active = pathname.startsWith(`/c/${c.id}`);
              return (
                <Link key={c.id} href={href} className="relative py-3 font-bold text-ink">
                  {c.label}
                  {active && (
                    <motion.span
                      layoutId="buyer-cat-underline"
                      className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-orange"
                      transition={{ duration: 0.2, ease: "easeOut" }}
                    />
                  )}
                </Link>
              );
            })}
          </div>
          <Link href="/contact" className="text-muted hover:text-ink">Can&apos;t find it? Tell us what you need</Link>
        </nav>
      </div>
      <DeliverToSheet open={deliverOpen} onClose={() => setDeliverOpen(false)} />
    </header>
  );
}
