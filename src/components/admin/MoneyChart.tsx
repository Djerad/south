"use client";

import { useState } from "react";
import { motion } from "motion/react";
import type { DayPoint } from "@/lib/salesHistory";
import { formatUSD } from "@/lib/pricing";

const W = 640;
const H = 220;
const PAD = 28;

export function MoneyChart({ data }: { data: DayPoint[] }) {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const max = Math.max(...data.map((d) => Math.max(d.value, d.priorValue))) * 1.1;
  const barWidth = (W - PAD * 2) / data.length;

  const x = (i: number) => PAD + i * barWidth + barWidth / 2;
  const y = (v: number) => H - PAD - (v / max) * (H - PAD * 2);

  const priorLine = data.map((d, i) => `${i === 0 ? "M" : "L"} ${x(i)} ${y(d.priorValue)}`).join(" ");
  const hovered = hoverIndex != null ? data[hoverIndex] : null;

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block">
        {[0.25, 0.5, 0.75, 1].map((f) => (
          <line
            key={f}
            x1={PAD}
            x2={W - PAD}
            y1={H - PAD - f * (H - PAD * 2)}
            y2={H - PAD - f * (H - PAD * 2)}
            stroke="var(--color-line)"
            strokeWidth={1}
          />
        ))}

        {data.map((d, i) => (
          <motion.rect
            key={d.day}
            x={x(i) - barWidth * 0.3}
            width={barWidth * 0.6}
            y={y(d.value)}
            height={H - PAD - y(d.value)}
            fill={hoverIndex === i ? "var(--color-action)" : "var(--color-orange)"}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            style={{ transformOrigin: `${x(i)}px ${H - PAD}px` }}
            transition={{ duration: 0.4, delay: i * 0.01, ease: "easeOut" }}
            onMouseEnter={() => setHoverIndex(i)}
            onMouseLeave={() => setHoverIndex(null)}
          />
        ))}

        <path d={priorLine} fill="none" stroke="var(--color-muted)" strokeWidth={1.5} strokeDasharray="3 3" />

        {hovered && (
          <line x1={x(hoverIndex!)} x2={x(hoverIndex!)} y1={PAD} y2={H - PAD} stroke="var(--color-ink)" strokeWidth={1} strokeDasharray="2 2" />
        )}
      </svg>

      <div className="flex items-center justify-between text-[12px] text-muted mt-1 px-1">
        <span>Day 1</span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-[2px] bg-muted inline-block" style={{ borderTop: "1.5px dashed var(--color-muted)" }} /> Month before
        </span>
        <span>Day {data.length}</span>
      </div>

      {hovered && (
        <div className="absolute top-2 right-2 bg-white border border-line px-3 py-2 text-[13px] shadow-float-sm">
          <p className="font-bold text-ink">Day {hovered.day}</p>
          <p className="tabular-nums">USD {formatUSD(hovered.value)}</p>
          <p className="text-muted tabular-nums">was USD {formatUSD(hovered.priorValue)}</p>
        </div>
      )}
    </div>
  );
}
