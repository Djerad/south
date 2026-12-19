"use client";

import { useEffect } from "react";
import { useDemoStore } from "@/store/useDemoStore";
import { guessPortIdFromBrowser } from "@/lib/geo";

/** Mounted once near the root: guesses the visitor's port from their
 * browser time zone on first visit only, never asks permission, and
 * never overrides a choice the visitor (or a later session) already made. */
export function GeoInit() {
  const guessPortOnce = useDemoStore((s) => s.guessPortOnce);
  useEffect(() => {
    const guess = guessPortIdFromBrowser();
    if (guess) guessPortOnce(guess);
  }, [guessPortOnce]);
  return null;
}
