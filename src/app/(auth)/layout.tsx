"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

/** Keeps the relative left-to-right order of the auth pages so the swipe
 * knows which way to go: login -> signup slides one way, signup -> login
 * slides back. Verify and forgot-password sit after login in the flow. */
const ORDER: Record<string, number> = {
  "/login": 0,
  "/signup": 1,
  "/verify": 2,
  "/forgot-password": 2,
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const index = ORDER[pathname] ?? 0;

  // Track the previous route's position during render (not in an effect)
  // so the very next render already knows which way to swipe.
  const [tracked, setTracked] = useState({ pathname, index, direction: 1 });
  if (tracked.pathname !== pathname) {
    setTracked({ pathname, index, direction: index >= tracked.index ? 1 : -1 });
  }

  const dir = tracked.direction;
  return (
    <AnimatePresence initial={false}>
      <motion.div
        key={pathname}
        initial={reduced ? false : { opacity: 0, x: `${dir * 6}%` }}
        animate={{ opacity: 1, x: "0%" }}
        exit={reduced ? undefined : { opacity: 0, x: `${dir * -6}%` }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
