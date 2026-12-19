"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CaretLeft, CaretRight, Pause, Play } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/Button";

interface Slide {
  id: string;
  photo: string;
  kicker: string;
  lines: string[];
  sub: string;
  cta: { label: string; href: string };
}

const SLIDES: Slide[] = [
  {
    id: "cars",
    photo: "/images/banners/rainy-harbor-vehicle-export-terminal.png",
    kicker: "Cars",
    lines: ["Used cars from Korea,", "inspected before export."],
    sub: "Hyundai, Kia, Genesis and more. See the full landed price before you pay.",
    cta: { label: "Browse cars", href: "/c/cars" },
  },
  {
    id: "parts",
    photo: "/images/banners/warehouse-worker-inspecting-car-parts.png",
    kicker: "Parts",
    lines: ["Genuine and aftermarket", "parts, boxed and shipped."],
    sub: "OEM and trusted brands, packed per order, ready for pickup at Incheon.",
    cta: { label: "Browse parts", href: "/c/parts" },
  },
  {
    id: "cosmetics",
    photo: "/images/banners/cosmetics-packing-modern-warehouse.png",
    kicker: "Cosmetics",
    lines: ["K-beauty, at", "wholesale prices."],
    sub: "COSRX, ACM and more, in minimum order quantities built for resellers.",
    cta: { label: "Browse cosmetics", href: "/c/cosmetics" },
  },
  {
    id: "sell",
    photo: "/images/banners/suv-boarding-cargo-ship.png",
    kicker: "Sellers",
    lines: ["Reach buyers overseas,", "we handle the rest."],
    sub: "List your cars, parts or cosmetics. SAFE TRADING builds the quotation and tracks the order.",
    cta: { label: "Apply to sell", href: "/seller/apply" },
  },
  {
    id: "trust",
    photo: "/images/banners/sunset-car-yard-inspection.png",
    kicker: "Trust",
    lines: ["Every car checked twice,", "before it ships."],
    sub: "Our team inspects and photographs every car at the yard before it's loaded.",
    cta: { label: "See how it works", href: "/how-it-works" },
  },
  {
    id: "delivery",
    photo: "/images/banners/dubai-car-handover-port.png",
    kicker: "Delivery",
    lines: ["From Incheon to your port,", "tracked all the way."],
    sub: "Follow your shipment live and meet it when it arrives.",
    cta: { label: "Track an order", href: "/orders" },
  },
];

const DURATION = 6000;

export function Banner() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progressKey, setProgressKey] = useState(0);
  const reduced = useReducedMotion();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const goTo = useCallback((i: number) => {
    setIndex((i + SLIDES.length) % SLIDES.length);
    setProgressKey((k) => k + 1);
  }, []);

  useEffect(() => {
    if (!playing || reduced) return;
    timerRef.current = setTimeout(() => goTo(index + 1), DURATION);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [index, playing, reduced, goTo]);

  const slide = SLIDES[index];

  return (
    <section
      className="relative h-[480px] lg:h-[560px] overflow-hidden bg-ink"
      onTouchStart={(e) => {
        (e.currentTarget as HTMLElement).dataset.touchX = String(e.touches[0].clientX);
      }}
      onTouchEnd={(e) => {
        const startX = Number((e.currentTarget as HTMLElement).dataset.touchX ?? 0);
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 40) goTo(index + (dx < 0 ? 1 : -1));
      }}
    >
      <AnimatePresence mode="sync">
        <motion.div
          key={slide.id}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1 }}
            animate={{ scale: reduced ? 1 : 1.06 }}
            transition={{ duration: DURATION / 1000, ease: "linear" }}
          >
            <Image
              src={slide.photo}
              alt=""
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
        </motion.div>
      </AnimatePresence>

      <div className="relative h-full max-w-[1280px] mx-auto px-4 lg:px-6 flex flex-col justify-end pb-24 lg:pb-28">
        <motion.p
          key={`kicker-${slide.id}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="text-orange font-bold tracking-wide uppercase text-[13px] mb-2"
        >
          {slide.kicker}
        </motion.p>
        <h1 className="ds-heading text-white text-[30px] leading-[1.1] lg:text-[48px] mb-3 max-w-xl">
          {slide.lines.map((line, i) => (
            <motion.span
              key={`${slide.id}-${i}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.1 + i * 0.08, ease: "easeOut" }}
              className="block"
            >
              {line}
            </motion.span>
          ))}
        </h1>
        <motion.p
          key={`sub-${slide.id}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          className="text-white/80 max-w-md mb-6"
        >
          {slide.sub}
        </motion.p>
        <motion.div
          key={`cta-${slide.id}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.45 }}
        >
          <Button href={slide.cta.href}>{slide.cta.label}</Button>
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-4 right-4 lg:left-6 lg:right-6 flex items-center gap-3">
        <div className="flex-1 flex gap-2">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === index}
              className="flex-1 h-[3px] bg-white/30 relative overflow-hidden"
            >
              {i === index && (
                <motion.span
                  key={progressKey}
                  className="absolute inset-y-0 left-0 bg-orange"
                  initial={{ width: "0%" }}
                  animate={{ width: playing && !reduced ? "100%" : "0%" }}
                  transition={{ duration: playing && !reduced ? DURATION / 1000 : 0, ease: "linear" }}
                />
              )}
              {i < index && <span className="absolute inset-0 bg-orange" />}
            </button>
          ))}
        </div>
        <button
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause banner" : "Play banner"}
          className="w-8 h-8 flex items-center justify-center bg-white/15 text-white shrink-0"
        >
          {playing ? <Pause size={14} weight="fill" /> : <Play size={14} weight="fill" />}
        </button>
        <button
          onClick={() => goTo(index - 1)}
          aria-label="Previous slide"
          className="hidden lg:flex w-8 h-8 items-center justify-center bg-white/15 text-white shrink-0"
        >
          <CaretLeft size={16} />
        </button>
        <button
          onClick={() => goTo(index + 1)}
          aria-label="Next slide"
          className="hidden lg:flex w-8 h-8 items-center justify-center bg-white/15 text-white shrink-0"
        >
          <CaretRight size={16} />
        </button>
      </div>
    </section>
  );
}
