"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { Button } from "@/components/ui/Button";
import { IconClose } from "@/components/icons/Icons";
import { ProductPhoto } from "@/components/media/ProductPhoto";
import { useDemoStore } from "@/store/useDemoStore";
import { useHideBottomBar, useUiStore } from "@/store/useUiStore";
import { useProduct } from "@/store/selectors";
import { getPort } from "@/data/ports";
import { formatUSD } from "@/lib/pricing";
import { totalToPort } from "@/data/products";
import { CURRENT_BUYER } from "@/data/buyer";

export default function RequestSentPage() {
  useHideBottomBar();
  const router = useRouter();
  const lastQuoteId = useUiStore((s) => s.lastQuoteId);
  const quote = useDemoStore((s) => s.quotes.find((q) => q.id === lastQuoteId));
  const product = useProduct(quote?.productId);

  useEffect(() => {
    if (!quote) router.replace("/");
  }, [quote, router]);

  if (!quote || !product) return null;
  const port = getPort(quote.portId);
  const total = totalToPort(product, quote.portId, quote.shippingMethod, quote.quantity);

  return (
    <div>
      <div className="flex items-center justify-between h-14 px-4 border-b border-line">
        <h1 className="text-lg font-bold">Request sent</h1>
        <button onClick={() => router.push("/")} aria-label="Close">
          <IconClose className="w-5 h-5" />
        </button>
      </div>

      <div className="max-w-[480px] mx-auto px-4 py-8">
        <motion.svg
          viewBox="0 0 24 24"
          className="w-16 h-16 bg-status-green-text mb-6"
          style={{ padding: 8 }}
        >
          <motion.path
            d="M4 12.5 L9.5 18 L20 6"
            fill="none"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="square"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </motion.svg>

        <h2 className="text-[22px] font-extrabold mb-2">Request {quote.id} is sent</h2>
        <p className="text-muted mb-6">A copy is in your inbox, {CURRENT_BUYER.email}.</p>

        <div className="flex items-center gap-3 bg-page p-3 mb-6">
          <div className="relative w-16 h-16 overflow-hidden"><ProductPhoto product={product} sizes="64px" /></div>
          <div>
            <p className="font-bold text-ink">{product.title}</p>
            <p className="text-[13px] text-muted">
              {port.city}, {quote.shippingMethod === "roro" ? "RoRo ship" : quote.shippingMethod === "container" ? "Container" : "Box"}
            </p>
            <p className="text-[13px] text-muted">
              Estimated total <span className="font-bold text-ink">USD {formatUSD(total.total)}</span>
            </p>
          </div>
        </div>

        <h3 className="font-extrabold mb-3">What happens next</h3>
        <ol className="space-y-3 mb-8">
          {[
            { title: "The seller confirms the car", desc: "We ask the seller now." },
            { title: "We send you the full price", desc: "You get an email and a number on Quotes." },
            { title: "You accept or decline", desc: "You pay nothing before that." },
          ].map((s, i) => (
            <li key={s.title} className="flex gap-3">
              <span className="w-8 h-8 bg-orange text-ink font-bold flex items-center justify-center shrink-0">
                {i + 1}
              </span>
              <div>
                <p className="font-bold">{s.title}</p>
                <p className="text-muted text-[15px]">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>

        <Button href="/quotes" fullWidth className="mb-3">
          See my quotes
        </Button>
        <Button href="/browse" variant="secondary" fullWidth>
          Keep browsing
        </Button>
      </div>
    </div>
  );
}
