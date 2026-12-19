"use client";

import { useMemo } from "react";
import { motion, useReducedMotion } from "motion/react";
import { worldCountryPaths, project, MAP_WIDTH, MAP_HEIGHT, INCHEON, type MapPoint } from "@/lib/worldMap";

export function RouteMap({ destination }: { destination: MapPoint }) {
  const countries = useMemo(() => worldCountryPaths(), []);
  const reduced = useReducedMotion();
  const from = project(INCHEON);
  const to = project(destination);
  const midX = (from[0] + to[0]) / 2;
  const midY = Math.min(from[1], to[1]) - 50;
  const d = `M ${from[0]} ${from[1]} Q ${midX} ${midY} ${to[0]} ${to[1]}`;

  return (
    <svg viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`} className="w-full h-auto block">
      <rect width={MAP_WIDTH} height={MAP_HEIGHT} fill="#15171a" />
      {countries.map((c) => (
        <path key={c.id} d={c.d} fill="#2a2d32" stroke="#1a1c1f" strokeWidth={0.5} />
      ))}
      <motion.path
        d={d}
        fill="none"
        stroke="#FF6600"
        strokeWidth={2}
        strokeDasharray="5 5"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.3, ease: "easeInOut" }}
      />
      {!reduced && (
        <circle r={5} fill="#ffffff" stroke="#FF6600" strokeWidth={2}>
          <animateMotion dur="5s" repeatCount="indefinite" path={d} />
        </circle>
      )}
      <circle cx={from[0]} cy={from[1]} r={4.5} fill="#FF6600" stroke="#15171a" strokeWidth={1.5} />
      <text x={from[0] + 8} y={from[1] + 4} fill="#fff" fontSize={12} fontWeight={700}>Incheon</text>
      <circle cx={to[0]} cy={to[1]} r={4.5} fill="#FF6600" stroke="#15171a" strokeWidth={1.5} />
    </svg>
  );
}
