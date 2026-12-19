"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Heart, SealCheck } from "@phosphor-icons/react/dist/ssr";
import type { Product } from "@/data/products";
import { productSubtitle, productSellerCity, totalToPort } from "@/data/products";
import { ProductPhoto } from "@/components/media/ProductPhoto";
import { formatUSD } from "@/lib/pricing";
import { getPort } from "@/data/ports";
import { useDemoStore } from "@/store/useDemoStore";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const portId = useDemoStore((s) => s.portId);
  const shippingMethod = useDemoStore((s) => s.shippingMethod);
  const saved = useDemoStore((s) => s.savedProductIds.includes(product.id));
  const toggleSaved = useDemoStore((s) => s.toggleSaved);
  const port = getPort(portId);
  const total = totalToPort(product, portId, shippingMethod);
  const aspect = product.kind === "car" ? "aspect-[4/3]" : "aspect-square";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.3, ease: "easeOut", delay: Math.min(index * 0.05, 0.4) }}
      className="group border border-line bg-white flex flex-col lg:hover:border-ink transition-colors"
    >
      <Link href={`/p/${product.id}`} className="flex flex-col flex-1">
        <div className={`relative bg-page ${aspect} overflow-hidden`}>
          <div className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-0">
            <ProductPhoto product={product} index={0} />
          </div>
          {product.photos.length > 1 && (
            <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <ProductPhoto product={product} index={1} />
            </div>
          )}
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={(e) => {
              e.preventDefault();
              toggleSaved(product.id);
            }}
            aria-label={saved ? "Remove from saved" : "Save product"}
            className="absolute top-2 right-2 p-1.5 bg-white/90"
          >
            <Heart size={18} weight={saved ? "fill" : "regular"} className={saved ? "text-action" : "text-ink"} />
          </motion.button>
          {product.kind === "car" && (
            <span className="absolute bottom-2 left-2 bg-ink/80 text-white text-[12px] px-1.5 py-0.5">
              {product.year} · {product.mileageKm.toLocaleString("en-US")} km
            </span>
          )}
        </div>
        <div className="p-3 flex flex-col gap-1 flex-1">
          <h3 className="ds-heading text-ink text-[15px] leading-snug">{product.title}</h3>
          <p className="text-[13px] text-muted">{productSubtitle(product)}</p>
          <p className="text-[13px] text-muted flex items-center gap-1">
            {productSellerCity(product)}
            {product.verified && (
              <span className="text-trust font-bold flex items-center gap-0.5">
                <SealCheck size={14} weight="fill" /> Verified
              </span>
            )}
          </p>
          <p className="font-bold text-ink tabular-nums mt-1">USD {formatUSD(product.price)}</p>
        </div>
      </Link>
      <div className="flex items-center justify-between bg-tint px-3 py-2 text-[13px]">
        <span className="flex items-center gap-1.5 text-ink">
          <span className={`fi fi-${port.iso2} w-4 h-3 shrink-0`} aria-hidden /> Total to {port.city}
        </span>
        <span className="font-bold text-ink tabular-nums">USD {formatUSD(total.total)}</span>
      </div>
    </motion.div>
  );
}
