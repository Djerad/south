"use client";

import { motion } from "motion/react";
import { STEP_LABELS } from "@/lib/steps";

export function StepDots({ currentIndex }: { currentIndex: number }) {
  return (
    <div className="flex items-start w-full">
      {STEP_LABELS.map((label, i) => (
        <div key={label} className="flex-1 flex flex-col items-start last:flex-none">
          <div className="flex items-center w-full">
            <Square state={i < currentIndex ? "done" : i === currentIndex ? "current" : "future"} />
            {i < STEP_LABELS.length - 1 && (
              <div className="flex-1 h-[2px] relative bg-line">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-orange"
                  initial={false}
                  animate={{ width: i < currentIndex ? "100%" : "0%" }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                />
              </div>
            )}
          </div>
          <span
            className={`mt-2 text-[13px] ${
              i === currentIndex ? "font-bold text-ink" : i < currentIndex ? "text-ink" : "text-muted"
            }`}
          >
            {label}
          </span>
        </div>
      ))}
    </div>
  );
}

function Square({ state }: { state: "done" | "current" | "future" }) {
  if (state === "done") return <span className="w-3 h-3 bg-orange shrink-0" />;
  if (state === "current")
    return (
      <motion.span
        className="w-3 h-3 bg-white border-2 border-orange shrink-0"
        animate={{ opacity: [1, 0.55, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
    );
  return <span className="w-3 h-3 bg-line shrink-0" />;
}

export function StepBar({
  currentIndex,
  label,
  dark,
  className = "",
}: {
  currentIndex: number;
  label?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      {label && (
        <div className="flex items-baseline justify-between mb-2">
          <span className={`font-bold ${dark ? "text-white" : "text-ink"}`}>{label}</span>
          <span className={dark ? "text-white/70" : "text-muted"}>
            Step {currentIndex + 1} of {STEP_LABELS.length}
          </span>
        </div>
      )}
      <div className="flex gap-1.5">
        {STEP_LABELS.map((l, i) => (
          <div key={l} className={`flex-1 h-1 ${dark ? "bg-white/25" : "bg-line"} overflow-hidden`}>
            <motion.div
              className="h-full bg-orange"
              initial={false}
              animate={{ width: i <= currentIndex ? "100%" : "0%" }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
