"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ProductPhoto } from "@/components/media/ProductPhoto";
import { IconHeart, IconHeartFilled } from "@/components/icons/Icons";
import type { Product } from "@/data/products";

const SLIDE_MS = 3800;

/** The product page's hero photo + thumbnail strip. Auto-advances through
 * the declared `photoCount` slots like a slideshow (pausing on hover or
 * manual pick), and gives the hero a slow Ken-Burns drift so it never
 * sits dead still — even on the many listings that only have one
 * verified photo (see MISSING_IMAGES.md), where every "slide" resolves
 * back to that same real photograph rather than inventing new ones. */
export function ProductGallery({
  product,
  saved,
  onToggleSaved,
}: {
  product: Product;
  saved: boolean;
  onToggleSaved: () => void;
}) {
  const reduced = useReducedMotion();
  const photoCount = Math.min(product.photoCount, 8);
  const [active, setActive] = useState(0);
  const [syncedId, setSyncedId] = useState(product.id);
  const [paused, setPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  if (syncedId !== product.id) {
    setSyncedId(product.id);
    setActive(0);
  }

  useEffect(() => {
    if (reduced || paused || photoCount <= 1) return;
    timerRef.current = setInterval(() => {
      setActive((i) => (i + 1) % photoCount);
    }, SLIDE_MS);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [reduced, paused, photoCount]);

  const pick = (i: number) => {
    setActive(i);
  };

  const realIndex = product.photos.length > 0 ? active % product.photos.length : 0;

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative bg-page aspect-[4/3] overflow-hidden">
        <AnimatePresence mode="sync">
          <motion.div
            key={active}
            className="absolute inset-0"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1 }}
              animate={{ scale: reduced ? 1 : 1.05 }}
              transition={{ duration: SLIDE_MS / 1000, ease: "linear" }}
            >
              <ProductPhoto product={product} index={realIndex} sizes="(min-width: 1024px) 55vw, 100vw" priority />
            </motion.div>
          </motion.div>
        </AnimatePresence>
        <span className="absolute bottom-3 right-3 bg-ink/80 text-white text-[12px] px-2 py-1 z-10">
          {active + 1} / {photoCount}
        </span>
        <button
          onClick={onToggleSaved}
          aria-label="Save"
          className="hidden lg:flex absolute top-3 right-3 p-1 z-10"
        >
          {saved ? <IconHeartFilled className="w-5 h-5" /> : <IconHeart className="w-5 h-5" />}
        </button>
      </div>
      <div className="hidden lg:flex gap-2 mt-2 overflow-x-auto">
        {Array.from({ length: photoCount }).map((_, i) => (
          <button
            key={i}
            onClick={() => pick(i)}
            aria-label={`Photo ${i + 1}`}
            className={`relative w-20 h-16 shrink-0 bg-page border overflow-hidden ${active === i ? "border-ink" : "border-line"}`}
          >
            <ProductPhoto product={product} index={i % Math.max(product.photos.length, 1)} sizes="80px" />
          </button>
        ))}
      </div>
    </div>
  );
}
