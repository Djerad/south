"use client";

import { motion, useReducedMotion } from "motion/react";

/** `template.tsx` (unlike layout.tsx) remounts on every navigation into a
 * product page, even between two different products, so clicking a
 * product card always gets this small rise-and-fade entrance. */
export default function ProductTemplate({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
