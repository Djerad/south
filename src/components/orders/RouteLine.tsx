"use client";

import { motion } from "motion/react";

/** A small Korea -> destination line with the ship's current position,
 * used on the orders list and the order tracking page. `progress` is
 * 0 (just requested) to 1 (completed). */
export function RouteLine({ progress, destIso2 }: { progress: number; destIso2: string }) {
  const pct = Math.max(0.04, Math.min(0.96, progress));
  return (
    <div className="flex items-center gap-2 w-full">
      <span className="fi fi-kr w-5 h-3.5 shrink-0" aria-label="Korea" />
      <div className="relative flex-1 h-[2px] bg-line">
        <motion.div
          className="absolute inset-y-0 left-0 bg-orange"
          initial={false}
          animate={{ width: `${pct * 100}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
        <motion.span
          className="absolute top-1/2 w-2.5 h-2.5 rounded-none bg-ink -translate-y-1/2 -translate-x-1/2"
          initial={false}
          animate={{ left: `${pct * 100}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      </div>
      <span className={`fi fi-${destIso2} w-5 h-3.5 shrink-0`} aria-hidden />
    </div>
  );
}
