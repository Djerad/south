"use client";

import { motion, useReducedMotion } from "motion/react";

export interface DonutSlice {
  label: string;
  value: number;
  color: string;
}

const SIZE = 160;
const STROKE = 22;
const R = (SIZE - STROKE) / 2;
const C = 2 * Math.PI * R;

export function DonutChart({ slices }: { slices: DonutSlice[] }) {
  const reduced = useReducedMotion();
  const total = slices.reduce((s, d) => s + d.value, 0) || 1;
  const fractions = slices.map((s) => s.value / total);
  const cumulativeOffsets = fractions.map((_, i) => fractions.slice(0, i).reduce((a, b) => a + b, 0));

  return (
    <div className="flex items-center gap-6">
      <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} className="shrink-0 -rotate-90">
        <circle cx={SIZE / 2} cy={SIZE / 2} r={R} fill="none" stroke="var(--color-line)" strokeWidth={STROKE} />
        {slices.map((s, i) => {
          const frac = s.value / total;
          const dash = frac * C;
          const dashoffset = -cumulativeOffsets[i] * C;
          return (
            <motion.circle
              key={s.label}
              cx={SIZE / 2}
              cy={SIZE / 2}
              r={R}
              fill="none"
              stroke={s.color}
              strokeWidth={STROKE}
              strokeDasharray={`${dash} ${C - dash}`}
              initial={reduced ? false : { strokeDashoffset: 0 }}
              animate={{ strokeDashoffset: dashoffset }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: "easeOut" }}
            />
          );
        })}
      </svg>
      <div className="flex flex-col gap-2">
        {slices.map((s) => (
          <div key={s.label} className="flex items-center gap-2 text-[13px]">
            <span className="w-2.5 h-2.5 shrink-0" style={{ backgroundColor: s.color }} />
            <span className="text-ink font-bold">{s.label}</span>
            <span className="text-muted">{s.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
