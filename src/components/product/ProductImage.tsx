import type { Product } from "@/data/products";
import { Car } from "@/components/car/Car";
import {
  HeadlightIcon,
  AlternatorIcon,
  BrakeDiscIcon,
  CosmeticBottleIcon,
  SheetMaskIcon,
  NoodlesIcon,
  BoxIcon,
} from "./icons";

/**
 * Renders the picture for any product in the catalogue. Every product photo
 * in the app goes through this component, so real photos can replace these
 * drawings later without touching any page.
 */
export function ProductImage({ product, className = "" }: { product: Product; className?: string }) {
  if (product.kind === "car") {
    return <Car body={product.body} colour={product.colour} className={className} />;
  }
  if (product.kind === "part") {
    if (product.id.includes("headlight")) return <HeadlightIcon className={className} />;
    if (product.id.includes("alternator")) return <AlternatorIcon className={className} />;
    return <BrakeDiscIcon className={className} />;
  }
  if (product.kind === "cosmetic") {
    if (product.id.includes("sheet-masks")) return <SheetMaskIcon className={className} />;
    if (product.id.includes("noodles")) return <NoodlesIcon className={className} />;
    return <CosmeticBottleIcon className={className} />;
  }
  return <BoxIcon className={className} />;
}
