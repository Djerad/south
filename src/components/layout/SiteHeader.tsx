"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "motion/react";
import {
  CaretDown,
  FileText,
  User,
  ShieldCheck,
  SignOut,
  IdentificationCard,
} from "@phosphor-icons/react/dist/ssr";
import { GlassSearchBar } from "@/components/search/GlassSearchBar";
import { DeliverToSheet } from "./DeliverToSheet";
import { useDemoStore } from "@/store/useDemoStore";
import { useMyQuotes, useAllProducts } from "@/store/selectors";
import { PORTS } from "@/data/ports";
import { CATEGORIES } from "@/data/products";
import { formatUSD } from "@/lib/pricing";

export function SiteHeader() {
  const [deliverOpen, setDeliverOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const pathname = usePathname();
  const router = useRouter();
  const accountRef = useRef<HTMLDivElement>(null);
  const portId = useDemoStore((s) => s.portId);
  const signedIn = useDemoStore((s) => s.signedIn);
  const setSignedIn = useDemoStore((s) => s.setSignedIn);
  const buyerAccount = useDemoStore((s) => s.buyerAccount);
  const quotes = useMyQuotes();
  const products = useAllProducts();
  const openQuotes = quotes.filter((q) => q.status === "Requested" || q.status === "Quotation sent").length;
  const port = PORTS.find((p) => p.id === portId) ?? PORTS[0];
  const firstName = buyerAccount.name.split(" ")[0];

  useEffect(() => {
    if (!accountMenuOpen) return;
    const onClick = (e: MouseEvent) => {
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) setAccountMenuOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [accountMenuOpen]);

  const suggestions =
    query.length === 0
      ? []
      : products
          .filter((p) => p.title.toLowerCase().includes(query.toLowerCase()))
          .slice(0, 6)
          .map((p) => ({
            id: p.id,
            title: p.title,
            subtitle: p.category === "cars" ? undefined : p.category,
            price: `USD ${formatUSD(p.price)}`,
            photoSrc: p.photos[0],
            href: `/p/${p.id}`,
          }));

  return (
    <header className="hidden lg:block border-b border-line bg-white">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex items-center justify-between h-10 text-[13px] border-b border-line">
          <button onClick={() => setDeliverOpen(true)} className="flex items-center gap-1.5">
            <span className={`fi fi-${port.iso2} w-5 h-3.5 shrink-0`} aria-hidden />
            <span className="text-ink">
              Deliver to <span className="font-bold">{port.country}, {port.city}</span>
            </span>
            <CaretDown size={12} className="text-ink" />
          </button>
          <div className="flex items-center gap-6 text-ink">
            <span>USD</span>
            <span>English</span>
            <Link href="/how-it-works" className="hover:underline">How it works</Link>
            <Link href="/seller/apply" className="font-bold hover:underline">Sell on SAFE TRADING</Link>
          </div>
        </div>

        <div className="flex items-center gap-8 py-4">
          <Link href="/" className="shrink-0">
            <Image
              src="/images/logo/safe-trading-logo-trimmed.png"
              alt="SAFE TRADING"
              width={1655}
              height={468}
              className="h-9 w-auto"
              priority
            />
          </Link>

          <GlassSearchBar
            variant="compact"
            className="flex-1 max-w-xl"
            popularSearches={["Hyundai Tucson", "Kia Sportage", "Brake pads", "COSRX"]}
            onQuery={setQuery}
            suggestions={suggestions}
          />

          <div className="flex items-center gap-6 shrink-0">
            <Link href="/quotes" className="flex flex-col items-center text-[13px] relative">
              <span className="relative">
                <FileText size={24} />
                {openQuotes > 0 && (
                  <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-1 bg-action text-white text-[10px] font-bold flex items-center justify-center">
                    {openQuotes}
                  </span>
                )}
              </span>
              Quotes
            </Link>
            {signedIn ? (
              <div ref={accountRef} className="relative">
                <button
                  onClick={() => setAccountMenuOpen((v) => !v)}
                  className="flex flex-col items-center text-[13px]"
                >
                  <User size={24} />
                  {firstName}
                </button>
                {accountMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-56 bg-white border border-line shadow-float z-50">
                    <div className="px-4 py-3 border-b border-line">
                      <p className="font-bold text-ink truncate">{buyerAccount.name}</p>
                      <p className="text-muted text-[13px] truncate">{buyerAccount.email}</p>
                    </div>
                    <Link
                      href="/account"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-3 text-[14px] font-bold text-ink hover:bg-page"
                    >
                      <IdentificationCard size={18} /> Account
                    </Link>
                    <Link
                      href="/orders"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-3 text-[14px] font-bold text-ink hover:bg-page"
                    >
                      <FileText size={18} /> Orders
                    </Link>
                    <button
                      onClick={() => {
                        setAccountMenuOpen(false);
                        setSignedIn(false);
                        router.push(`/login?from=${encodeURIComponent(pathname)}`);
                      }}
                      className="w-full flex items-center gap-2.5 px-4 py-3 text-[14px] font-bold text-ink hover:bg-page text-left border-t border-line"
                    >
                      <SignOut size={18} /> Log out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                href={`/login?from=${encodeURIComponent(pathname)}`}
                className="flex flex-col items-center text-[13px]"
              >
                <User size={24} />
                Log in
              </Link>
            )}
          </div>
        </div>

        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            {CATEGORIES.map((c) => {
              const href = `/c/${c.id}`;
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
          <div className="flex items-center gap-2 text-trust text-[13px] font-bold">
            <ShieldCheck size={16} weight="fill" />
            Verified sellers only
          </div>
        </nav>
      </div>
      <DeliverToSheet open={deliverOpen} onClose={() => setDeliverOpen(false)} />
    </header>
  );
}
