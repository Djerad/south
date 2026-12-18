"use client";

import { motion, useReducedMotion } from "motion/react";

export function HeroArt({ className = "" }: { className?: string }) {
  const reduced = useReducedMotion();
  const ease = "easeOut" as const;

  return (
    <svg viewBox="0 0 640 400" className={className} role="img" aria-label="Port with containers and cars">
      <rect width="640" height="400" className="fill-orange" />

      {/* hull / ship base sliding in */}
      <motion.g
        initial={reduced ? false : { x: -120, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease }}
      >
        <path d="M0 230 L120 230 L150 300 L0 300 Z" className="fill-ink" />
        <rect x="20" y="160" width="100" height="75" className="fill-tint" />
        <rect x="35" y="130" width="46" height="34" className="fill-tint" />
        <rect x="46" y="110" width="14" height="24" className="fill-ink" />
        <rect x="42" y="150" width="70" height="8" className="fill-ink" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={28 + i * 18} y="182" width="10" height="10" className="fill-ink/70" />
        ))}
        <text x="30" y="210" className="fill-ink font-extrabold" style={{ fontSize: 22 }}>
          SAFE TRADING
        </text>
      </motion.g>

      {/* crane */}
      <g>
        <rect x="330" y="60" width="8" height="180" className="fill-ink" />
        <rect x="330" y="60" width="230" height="8" className="fill-ink" />
        <motion.rect
          x="520"
          width="36"
          height="30"
          className="fill-tint"
          initial={reduced ? false : { y: 70 }}
          animate={{ y: 95 }}
          transition={{ duration: 0.4, delay: 0.35, ease }}
        />
      </g>

      {/* containers stack */}
      <g>
        {[
          { x: 420, y: 150, w: 56, h: 40, cls: "fill-tint" },
          { x: 480, y: 150, w: 56, h: 40, cls: "fill-car-red" },
          { x: 420, y: 194, w: 56, h: 40, cls: "fill-car-black" },
          { x: 480, y: 194, w: 56, h: 40, cls: "fill-tint" },
          { x: 540, y: 172, w: 56, h: 40, cls: "fill-pressed" },
          { x: 540, y: 216, w: 56, h: 40, cls: "fill-tint" },
        ].map((c, i) => (
          <rect key={i} x={c.x} y={c.y} width={c.w} height={c.h} className={`${c.cls} stroke-ink`} strokeWidth="1" />
        ))}
      </g>

      {/* road */}
      <rect x="0" y="300" width="640" height="70" className="fill-ink" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={40 + i * 110} y="332" width="40" height="6" className="fill-white/70" />
      ))}

      {/* second, stationary car */}
      <g transform="translate(430,250) scale(1.15)">
        <ellipse cx="60" cy="96" rx="80" ry="6" className="fill-car-shade" />
        <path
          d="M10 78 C10 70 16 66 26 65 L40 64 L54 40 C58 33 66 29 76 29 L150 29 C160 29 167 33 171 40 L182 64 L206 66 C216 67 224 71 226 78 L228 90 L10 90 Z"
          className="fill-car-red"
        />
        <path
          d="M62 62 L72 42 C74 38 78 36 82 36 L140 36 C145 36 149 38 151 42 L160 62 Z"
          className="fill-car-glass"
        />
        <circle cx="54" cy="90" r="14" className="fill-ink" />
        <circle cx="188" cy="90" r="14" className="fill-ink" />
      </g>

      {/* driving-in white car */}
      <motion.g
        initial={reduced ? false : { x: -260 }}
        animate={{ x: 0 }}
        transition={{ duration: 0.6, delay: 0.1, ease }}
      >
        <g transform="translate(120,245) scale(1.3)">
          <ellipse cx="60" cy="96" rx="90" ry="6" className="fill-car-shade" />
          <path
            d="M10 78 C10 70 16 66 26 65 L40 64 L54 40 C58 33 66 29 76 29 L150 29 C160 29 167 33 171 40 L182 64 L206 66 C216 67 224 71 226 78 L228 90 L10 90 Z"
            className="fill-car-white"
          />
          <path
            d="M62 62 L72 42 C74 38 78 36 82 36 L140 36 C145 36 149 38 151 42 L160 62 Z"
            className="fill-car-glass"
          />
          <rect x="190" y="70" width="10" height="8" className="fill-car-red" />
          <motion.g
            initial={reduced ? false : { rotate: 0 }}
            animate={{ rotate: reduced ? 0 : 720 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "linear" }}
            style={{ transformOrigin: "54px 90px" }}
          >
            <circle cx="54" cy="90" r="14" className="fill-ink" />
            <circle cx="54" cy="90" r="4" className="fill-car-grey" />
            <rect x="52" y="78" width="4" height="24" className="fill-car-grey" />
          </motion.g>
          <motion.g
            initial={reduced ? false : { rotate: 0 }}
            animate={{ rotate: reduced ? 0 : 720 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "linear" }}
            style={{ transformOrigin: "188px 90px" }}
          >
            <circle cx="188" cy="90" r="14" className="fill-ink" />
            <circle cx="188" cy="90" r="4" className="fill-car-grey" />
            <rect x="186" y="78" width="4" height="24" className="fill-car-grey" />
          </motion.g>
        </g>
      </motion.g>
    </svg>
  );
}
