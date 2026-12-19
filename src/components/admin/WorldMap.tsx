"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { worldCountryPaths, project, MAP_WIDTH, MAP_HEIGHT, INCHEON, PORT_COORDS } from "@/lib/worldMap";
import { useDemoStore } from "@/store/useDemoStore";
import { useAllProducts } from "@/store/selectors";
import { getPort } from "@/data/ports";
import { formatUSD } from "@/lib/pricing";
import { totalToPort } from "@/data/products";

export function WorldMap() {
  const router = useRouter();
  const reduced = useReducedMotion();
  const countries = useMemo(() => worldCountryPaths(), []);
  const orders = useDemoStore((s) => s.orders);
  const products = useAllProducts();
  const [hover, setHover] = useState<string | null>(null);

  const incheonXY = project(INCHEON);
  const routes = orders
    .filter((o) => o.status !== "Completed")
    .map((o) => {
      const coord = PORT_COORDS[o.portId];
      if (!coord) return null;
      const port = getPort(o.portId);
      const product = products.find((p) => p.id === o.productId);
      if (!product) return null;
      const total = totalToPort(product, o.portId, o.shippingMethod, o.quantity).total;
      return { order: o, xy: project(coord), port, product, total };
    })
    .filter((r): r is NonNullable<typeof r> => r !== null);

  return (
    <div className="relative bg-ink">
      <svg viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`} className="w-full h-auto block">
        <rect width={MAP_WIDTH} height={MAP_HEIGHT} fill="#15171a" />
        {countries.map((c) => (
          <path key={c.id} d={c.d} fill="#2a2d32" stroke="#1a1c1f" strokeWidth={0.5} />
        ))}

        {routes.map(({ order, xy, port, product, total }) => {
          const isHover = hover === order.id;
          const midX = (incheonXY[0] + xy[0]) / 2;
          const midY = Math.min(incheonXY[1], xy[1]) - 40;
          const d = `M ${incheonXY[0]} ${incheonXY[1]} Q ${midX} ${midY} ${xy[0]} ${xy[1]}`;
          return (
            <g key={order.id}>
              <motion.path
                d={d}
                fill="none"
                stroke="#FF6600"
                strokeWidth={isHover ? 2 : 1.2}
                strokeDasharray="4 4"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: isHover ? 1 : 0.55 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
              />
              {reduced ? (
                <circle cx={xy[0]} cy={xy[1]} r={isHover ? 4.5 : 3.5} fill="#FF6600" />
              ) : (
                <circle r={isHover ? 4.5 : 3.5} fill="#FF6600">
                  <animateMotion dur="4s" repeatCount="indefinite" path={d} />
                </circle>
              )}
              <g
                transform={`translate(${xy[0]}, ${xy[1]})`}
                onMouseEnter={() => setHover(order.id)}
                onMouseLeave={() => setHover(null)}
                onClick={() => router.push(order.status === "Accepted" ? `/admin/payments/${order.id}` : "/admin/orders")}
                className="cursor-pointer"
              >
                <circle r={9} fill="#FF6600" opacity={0.18} />
                <circle r={4} fill="#FF6600" stroke="#15171a" strokeWidth={1.5} />
              </g>
              {isHover && (
                <foreignObject x={xy[0] + 12} y={xy[1] - 36} width={200} height={76}>
                  <div className="bg-white text-ink text-[12px] px-3 py-2 shadow-float">
                    <p className="font-bold">{order.id} · {port.city}</p>
                    <p className="text-muted">{product.title}</p>
                    <p className="font-bold tabular-nums">USD {formatUSD(total)}</p>
                  </div>
                </foreignObject>
              )}
            </g>
          );
        })}

        <g transform={`translate(${incheonXY[0]}, ${incheonXY[1]})`}>
          <motion.circle
            r={10}
            fill="#FF6600"
            opacity={0.25}
            animate={{ r: [8, 14, 8], opacity: [0.3, 0.05, 0.3] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          />
          <circle r={4.5} fill="#FF6600" stroke="#15171a" strokeWidth={1.5} />
          <text x={9} y={4} fill="#ffffff" fontSize={12} fontWeight={700}>Incheon</text>
        </g>
      </svg>

      <div className="absolute bottom-3 left-4 flex items-center gap-4 text-white/70 text-[12px]">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 bg-orange inline-block" /> Active order route
        </span>
        <span>{routes.length} ship{routes.length === 1 ? "" : "s"} at sea or awaiting payment</span>
      </div>
    </div>
  );
}
