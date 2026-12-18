"use client";

import { useMemo } from "react";
import { useDemoStore } from "./useDemoStore";
import type { CategoryId, Product } from "@/data/products";
import { BUYER_ID } from "@/data/buyer";

export function useAllProducts(): Product[] {
  const cars = useDemoStore((s) => s.cars);
  const parts = useDemoStore((s) => s.parts);
  const cosmetics = useDemoStore((s) => s.cosmetics);
  const other = useDemoStore((s) => s.otherProducts);
  return useMemo(
    () => [...cars, ...parts, ...cosmetics, ...other] as Product[],
    [cars, parts, cosmetics, other]
  );
}

export function useProduct(id: string | undefined): Product | undefined {
  const all = useAllProducts();
  return useMemo(() => all.find((p) => p.id === id), [all, id]);
}

/** Products visible to buyers: available listings, optionally filtered by category. */
export function useCatalogueProducts(category?: CategoryId): Product[] {
  const all = useAllProducts();
  return useMemo(
    () => all.filter((p) => p.status === "Available" && (!category || p.category === category)),
    [all, category]
  );
}

export function useCategoryCounts(): Record<CategoryId, number> {
  const all = useAllProducts();
  return useMemo(() => {
    const counts: Record<CategoryId, number> = { cars: 0, parts: 0, cosmetics: 0, other: 0 };
    for (const p of all) if (p.status === "Available") counts[p.category] += 1;
    return counts;
  }, [all]);
}

export function useMyQuotes() {
  const quotes = useDemoStore((s) => s.quotes);
  return useMemo(() => quotes.filter((q) => q.buyerId === BUYER_ID), [quotes]);
}

export function useMyOrders() {
  const orders = useDemoStore((s) => s.orders);
  return useMemo(() => orders.filter((o) => o.buyerId === BUYER_ID), [orders]);
}

export function useSellerProducts(sellerId: string) {
  const all = useAllProducts();
  return useMemo(() => all.filter((p) => p.sellerId === sellerId), [all, sellerId]);
}

export function useSellerOrders(sellerId: string) {
  const orders = useDemoStore((s) => s.orders);
  const all = useAllProducts();
  return useMemo(
    () => orders.filter((o) => all.find((p) => p.id === o.productId)?.sellerId === sellerId),
    [orders, all, sellerId]
  );
}

export function useSellerQuotes(sellerId: string) {
  const quotes = useDemoStore((s) => s.quotes);
  const all = useAllProducts();
  return useMemo(
    () => quotes.filter((q) => all.find((p) => p.id === q.productId)?.sellerId === sellerId),
    [quotes, all, sellerId]
  );
}
