"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Boat, Clock, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { ProductCard } from "@/components/product/ProductCard";
import { RouteMap } from "@/components/orders/RouteMap";
import { PORTS } from "@/data/ports";
import { PORT_COORDS } from "@/lib/worldMap";
import { useDemoStore } from "@/store/useDemoStore";
import { useAllProducts } from "@/store/selectors";

const SAMPLE_CAR_IDS = ["car-tucson", "car-sportage", "car-grandeur"];

export function PriceToPort() {
  const portId = useDemoStore((s) => s.portId);
  const setPort = useDemoStore((s) => s.setPort);
  const products = useAllProducts();
  const [hoverId, setHoverId] = useState<string | null>(null);
  const activeId = hoverId ?? portId;
  const port = PORTS.find((p) => p.id === activeId) ?? PORTS[0];
  const destination = PORT_COORDS[activeId] ?? PORT_COORDS[PORTS[0].id];
  const cars = SAMPLE_CAR_IDS.map((id) => products.find((p) => p.id === id)).filter((p) => !!p);

  return (
    <div>
      <div className="border border-line bg-white overflow-hidden mb-6 lg:grid lg:grid-cols-[1.3fr_1fr]">
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeId}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <RouteMap destination={destination} />
            </motion.div>
          </AnimatePresence>
          <div className="absolute top-4 left-4 right-4 flex items-center gap-2 text-white">
            <Boat size={20} className="icon-duo shrink-0" weight="duotone" />
            <p className="text-[14px] lg:text-[15px] font-bold">
              Incheon <span className="text-orange">→</span> {port.city}, {port.country}
            </p>
          </div>
          <div className="absolute bottom-4 left-4 flex items-center gap-4 text-white/80 text-[12px]">
            <span className="flex items-center gap-1.5">
              <Clock size={14} /> {port.transitDays[0]}–{port.transitDays[1]} days at sea
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={14} weight="fill" /> Door-to-port RoRo
            </span>
          </div>
        </div>

        <div className="p-5">
          <p className="text-muted text-[13px] font-bold mb-3">Pick a destination</p>
          <div className="flex flex-wrap gap-2">
            {PORTS.map((p) => (
              <button
                key={p.id}
                onClick={() => setPort(p.id)}
                onMouseEnter={() => setHoverId(p.id)}
                onMouseLeave={() => setHoverId(null)}
                className={`flex items-center gap-2 h-10 px-3 border text-[13px] font-bold transition-colors ${
                  p.id === portId ? "border-ink bg-ink text-white" : "border-field text-ink hover:border-ink"
                }`}
              >
                <span className={`fi fi-${p.iso2} w-4 h-3 shrink-0`} aria-hidden />
                {p.country}
              </button>
            ))}
          </div>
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
