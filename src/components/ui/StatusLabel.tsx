"use client";

import { motion, AnimatePresence } from "motion/react";
import { statusStyle, STATUS_BG } from "@/lib/status";

export function StatusLabel({ status, className = "" }: { status: string; className?: string }) {
  const key = statusStyle(status);
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={status}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15, ease: "easeOut" }}
        className={`inline-flex items-center px-2 py-1 text-[13px] font-bold ${STATUS_BG[key]} ${className}`}
      >
        {status}
      </motion.span>
    </AnimatePresence>
  );
}
