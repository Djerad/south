import Image from "next/image";
import type { Product } from "@/data/products";
import blurMap from "@/data/blur-placeholders.json";

/**
 * The one entry point for every product photo in the app (car, part,
 * cosmetic). Real photographs only — no drawings, no grey placeholder
 * boxes. A product with no verified photo should not reach this
 * component at all (see MISSING_IMAGES.md). Cars are framed 4:3, parts
 * and cosmetics square — always via an `aspect-*` wrapper around this
 * component (it fills its parent), never a pre-cropped file, so the crop
 * stays correct at every viewport.
 */
export function ProductPhoto({
  product,
  index = 0,
  className = "",
  sizes = "(min-width: 1024px) 25vw, 50vw",
  priority = false,
}: {
  product: Pick<Product, "photos" | "title">;
  index?: number;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const photos = product.photos ?? [];
  const src = photos[index] ?? photos[0];
  if (!src) return null;
  const blurDataURL = (blurMap as Record<string, string>)[src];
  return (
    <Image
      src={src}
      alt={product.title}
      fill
      sizes={sizes}
      priority={priority}
      placeholder={blurDataURL ? "blur" : "empty"}
      blurDataURL={blurDataURL}
      className={`object-cover ${className}`}
    />
  );
}
