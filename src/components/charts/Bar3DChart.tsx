"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { formatUSD } from "@/lib/pricing";

export interface Bar3DPoint {
  label: string;
  value: number;
}

const W = 640;
const H = 240;
const PAD_X = 20;
const PAD_TOP = 24;
const PAD_BOTTOM = 36;
const DEPTH_X = 9;
const DEPTH_Y = 7;

/** An isometric-look 3D column chart: each bar is drawn as three shaded
 * polygons (front, top, side) so it reads as a real block, not a flat
 * rectangle. Used on the seller dashboard to feel distinct from the
 * admin control room's flat SVG chart. */
export function Bar3DChart({ data }: { data: Bar3DPoint[] }) {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const max = Math.max(...data.map((d) => d.value), 1) * 1.15;
  const innerW = W - PAD_X * 2 - DEPTH_X;
  const slot = innerW / data.length;
  const barWidth = slot * 0.5;
  const groundY = H - PAD_BOTTOM;

  const xFor = (i: number) => PAD_X + i * slot + (slot - barWidth) / 2;
  const heightFor = (v: number) => Math.max(2, (v / max) * (H - PAD_TOP - PAD_BOTTOM - DEPTH_Y));

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block overflow-visible">
        <line x1={PAD_X} x2={W - PAD_X} y1={groundY} y2={groundY} stroke="var(--color-line)" strokeWidth={1} />

        {data.map((d, i) => {
          const x = xFor(i);
          const h = heightFor(d.value);
          const yTop = groundY - h;
          const hovered = hoverIndex === i;
          const front = hovered ? "var(--color-action)" : "var(--color-orange)";
          const top = hovered ? "#ff8a47" : "#ffb37a";
          const side = hovered ? "#b33d00" : "#cc5200";

          return (
            <motion.g
              key={d.label + i}
              onMouseEnter={() => setHoverIndex(i)}
              onMouseLeave={() => setHoverIndex(null)}
              style={{ cursor: "pointer", transformOrigin: `${x + barWidth / 2}px ${groundY}px` }}
              initial={reduced ? false : { scaleY: 0, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{ duration: 0.45, delay: i * 0.03, ease: "easeOut" }}
            >
              {/* side face */}
              <polygon
                points={`${x + barWidth},${yTop} ${x + barWidth + DEPTH_X},${yTop - DEPTH_Y} ${x + barWidth + DEPTH_X},${groundY - DEPTH_Y} ${x + barWidth},${groundY}`}
                fill={side}
              />
              {/* top face */}
              <polygon
                points={`${x},${yTop} ${x + DEPTH_X},${yTop - DEPTH_Y} ${x + barWidth + DEPTH_X},${yTop - DEPTH_Y} ${x + barWidth},${yTop}`}
                fill={top}
              />
              {/* front face */}
              <rect x={x} y={yTop} width={barWidth} height={h} fill={front} />
            </motion.g>
          );
        })}

        {data.map((d, i) => {
          const x = xFor(i) + barWidth / 2;
          if (data.length > 10 && i % 2 !== 0) return null;
          return (
            <text key={`label-${i}`} x={x} y={H - 10} textAnchor="middle" fontSize={11} fill="var(--color-muted)">
              {d.label}
            </text>
          );
        })}
      </svg>

      {hoverIndex != null && (
        <div className="absolute top-0 right-0 bg-white border border-line px-3 py-2 text-[13px] shadow-float-sm pointer-events-none">
          <p className="font-bold text-ink">{data[hoverIndex].label}</p>
          <p className="tabular-nums">USD {formatUSD(data[hoverIndex].value)}</p>
        </div>
      )}
    </div>
  );
}
