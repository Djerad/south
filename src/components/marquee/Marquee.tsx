"use client";

import { useEffect, useRef, useState } from "react";

const PX_PER_SECOND = 40;

/**
 * CSS-only endless row: the content is rendered twice back to back and the
 * whole track translates by exactly -50%, so there is never a jump. Speed
 * stays ~40px/s regardless of how much content is inside, by measuring the
 * track and setting `animation-duration` directly. Pauses on hover, touch
 * and focus (see `.marquee-row` in globals.css) and collapses to a plain
 * swipeable row under `prefers-reduced-motion` (handled globally too, but
 * we also drop the duplicate from assistive tech either way).
 */
export function Marquee({
  children,
  direction = "left",
  className = "",
  gapClassName = "gap-4",
}: {
  children: React.ReactNode;
  direction?: "left" | "right";
  className?: string;
  gapClassName?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [duration, setDuration] = useState(30);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const measure = () => {
      const fullWidth = el.scrollWidth / 2;
      if (fullWidth > 0) {
        setDuration(fullWidth / PX_PER_SECOND);
        setReady(true);
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className={`marquee-row overflow-hidden ${className}`}>
      <div
        ref={trackRef}
        className={`marquee-track flex w-max ${gapClassName}`}
        data-dir={direction}
        style={{ animationDuration: `${duration}s`, opacity: ready ? 1 : 0 }}
      >
        <div className={`flex ${gapClassName} shrink-0`}>{children}</div>
        <div className={`flex ${gapClassName} shrink-0`} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
