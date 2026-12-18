"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { Product } from "@/data/products";
import { productSubtitle, productSellerCity, totalToPort } from "@/data/products";
import { ProductImage } from "./ProductImage";
import { IconHeart, IconHeartFilled } from "@/components/icons/Icons";
import { IconShieldCheck } from "@/components/icons/Icons";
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

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.25, ease: "easeOut", delay: Math.min(index * 0.04, 0.3) }}
      className="group border border-line bg-white flex flex-col lg:hover:border-ink transition-colors"
    >
      <Link href={`/p/${product.id}`} className="flex flex-col flex-1">
        <div className="relative bg-page aspect-[4/3] flex items-center justify-center p-4">
          <ProductImage product={product} className="w-full h-full" />
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleSaved(product.id);
            }}
            aria-label={saved ? "Remove from saved" : "Save product"}
            className="absolute top-2 right-2 p-1 text-ink"
          >
            {saved ? <IconHeartFilled className="w-5 h-5" /> : <IconHeart className="w-5 h-5" />}
          </button>
          <span className="absolute bottom-2 left-2 bg-ink/80 text-white text-[12px] px-1.5 py-0.5 flex items-center gap-1">
            {product.photoCount}
          </span>
        </div>
        <div className="p-3 flex flex-col gap-1 flex-1">
          <h3 className="font-bold text-ink text-[15px] leading-snug">{product.title}</h3>
          <p className="text-[13px] text-muted">{productSubtitle(product)}</p>
          <p className="text-[13px] text-muted flex items-center gap-1">
            {productSellerCity(product)}
            {product.verified && (
              <span className="text-trust font-bold flex items-center gap-0.5">
                <IconShieldCheck className="w-3.5 h-3.5" /> Verified
              </span>
            )}
          </p>
          <p className="font-bold text-ink tabular-nums mt-1">USD {formatUSD(product.price)}</p>
        </div>
      </Link>
      <div className="flex items-center justify-between bg-tint px-3 py-2 text-[13px]">
        <span className="text-ink">Total to {port.city}</span>
        <span className="font-bold text-ink tabular-nums">USD {formatUSD(total.total)}</span>
      </div>
    </motion.div>
  );
}
