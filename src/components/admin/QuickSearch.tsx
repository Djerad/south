"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { MagnifyingGlass } from "@phosphor-icons/react/dist/ssr";
import { useDemoStore } from "@/store/useDemoStore";
import { useAllProducts } from "@/store/selectors";

export function QuickSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const products = useAllProducts();
  const orders = useDemoStore((s) => s.orders);
  const quotes = useDemoStore((s) => s.quotes);

  const close = () => {
    setOpen(false);
    setQuery("");
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
  }, [open]);

  if (typeof document === "undefined") return null;

  const q = query.toLowerCase();
  const matchedProducts = q ? products.filter((p) => p.title.toLowerCase().includes(q)).slice(0, 5) : [];
  const matchedOrders = q ? orders.filter((o) => o.id.toLowerCase().includes(q) || o.buyer.name.toLowerCase().includes(q)).slice(0, 5) : [];
  const matchedQuotes = q ? quotes.filter((o) => o.id.toLowerCase().includes(q) || o.buyer.name.toLowerCase().includes(q)).slice(0, 5) : [];
  const nothing = q && matchedProducts.length === 0 && matchedOrders.length === 0 && matchedQuotes.length === 0;

  const go = (href: string) => {
    router.push(href);
    close();
  };

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100]">
          <motion.div
            className="absolute inset-0 bg-ink/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick search"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="glass-panel absolute left-1/2 top-24 -translate-x-1/2 w-[92vw] max-w-[560px] max-h-[70vh] flex flex-col"
          >
            <div className="flex items-center gap-2 px-4 h-14 border-b border-line/60 shrink-0">
              <MagnifyingGlass size={18} className="text-muted" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search orders, cars, people…"
                className="flex-1 bg-transparent outline-none text-[15px]"
              />
              <kbd className="text-[11px] text-muted border border-field px-1.5">Esc</kbd>
            </div>
            <div className="overflow-y-auto p-2">
              {!q && <p className="text-muted text-[13px] px-3 py-6 text-center">Type to search everything.</p>}
              {nothing && <p className="text-muted text-[13px] px-3 py-6 text-center">No matches.</p>}
              {matchedOrders.length > 0 && (
                <Group title="Orders">
                  {matchedOrders.map((o) => (
                    <Row key={o.id} title={o.id} subtitle={o.buyer.name} onClick={() => go("/admin/orders")} />
                  ))}
                </Group>
              )}
              {matchedQuotes.length > 0 && (
                <Group title="Quotations">
                  {matchedQuotes.map((o) => (
                    <Row key={o.id} title={o.id} subtitle={o.buyer.name} onClick={() => go(`/admin/quotations/${o.id}`)} />
                  ))}
                </Group>
              )}
              {matchedProducts.length > 0 && (
                <Group title="Products">
                  {matchedProducts.map((p) => (
                    <Row key={p.id} title={p.title} subtitle={p.category} onClick={() => go(`/p/${p.id}`)} />
                  ))}
                </Group>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-2 last:mb-0">
      <p className="text-[11px] font-bold text-muted uppercase tracking-wide px-3 py-1">{title}</p>
      {children}
    </div>
  );
}

function Row({ title, subtitle, onClick }: { title: string; subtitle: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="w-full flex items-center justify-between px-3 py-2 text-left hover:bg-ink/5">
      <span className="font-bold text-ink text-[14px]">{title}</span>
      <span className="text-muted text-[12px] capitalize">{subtitle}</span>
    </button>
  );
}
