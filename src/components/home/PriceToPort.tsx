"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Boat } from "@phosphor-icons/react/dist/ssr";
import { ProductCard } from "@/components/product/ProductCard";
import { PORTS } from "@/data/ports";
import { useDemoStore } from "@/store/useDemoStore";
import { useAllProducts } from "@/store/selectors";

const SAMPLE_CAR_IDS = ["car-tucson", "car-sportage", "car-grandeur"];

export function PriceToPort() {
  const portId = useDemoStore((s) => s.portId);
  const setPort = useDemoStore((s) => s.setPort);
  const products = useAllProducts();
  const [hoverId, setHoverId] = useState(portId);
  const activeId = hoverId;
  const port = PORTS.find((p) => p.id === activeId) ?? PORTS[0];
  const cars = SAMPLE_CAR_IDS.map((id) => products.find((p) => p.id === id)).filter((p) => !!p);

  return (
    <div>
      <div className="border border-line bg-white p-5 mb-6">
        <div className="flex items-center gap-3 mb-4">
          <Boat size={20} className="icon-duo" weight="duotone" />
          <p className="text-[15px] text-muted">
            Incheon <span className="text-ink font-bold">→</span> {port.city}, {port.country}
          </p>
        </div>
        <div className="relative h-10 mb-4">
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] bg-line" />
          <motion.div
            key={activeId}
            className="absolute top-1/2 -translate-y-1/2 h-[2px] bg-orange left-0"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
          />
          <span className="absolute left-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-ink" />
          <motion.span
            key={`dot-${activeId}`}
            className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-orange"
            initial={{ left: "0%" }}
            animate={{ left: "calc(100% - 10px)" }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {PORTS.map((p) => (
            <button
              key={p.id}
              onClick={() => setPort(p.id)}
              onMouseEnter={() => setHoverId(p.id)}
              onMouseLeave={() => setHoverId(portId)}
              className={`flex items-center gap-2 h-10 px-3 border text-[13px] font-bold ${
                p.id === portId ? "border-ink bg-ink text-white" : "border-field text-ink"
              }`}
            >
              <span className={`fi fi-${p.iso2} w-4 h-3 shrink-0`} aria-hidden />
              {p.country}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {cars.map((car, i) => (
          <ProductCard key={car!.id} product={car!} index={i} />
        ))}
      </div>
    </div>
  );
}
