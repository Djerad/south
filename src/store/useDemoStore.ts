"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CARS, type Car } from "@/data/cars";
import { PARTS, type Part } from "@/data/parts";
import { COSMETICS, type Cosmetic } from "@/data/cosmetics";
import { OTHER_PRODUCTS, type OtherProduct } from "@/data/other";
import { QUOTES, type Quote, type QuoteBuyer } from "@/data/quotes";
import { ORDERS, type Order } from "@/data/orders";
import { LOG_ENTRIES, type LogCategory } from "@/data/log";
import { SELLER_APPLICATIONS } from "@/data/sellerApplications";
import { CURRENT_BUYER, BUYER_ID, type BuyerAccount } from "@/data/buyer";
import { DEFAULT_PORT_ID, type ShippingMethod } from "@/data/ports";
import { getSeller } from "@/data/sellers";
import { calculateTotal } from "@/lib/pricing";
import { formatUSD } from "@/lib/pricing";

export type Role = "buyer" | "seller" | "admin";
export type ProductArrayKey = "cars" | "parts" | "cosmetics" | "otherProducts";

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value));
}

function seed() {
  return {
    cars: clone(CARS),
    parts: clone(PARTS),
    cosmetics: clone(COSMETICS),
    otherProducts: clone(OTHER_PRODUCTS),
    quotes: clone(QUOTES),
    orders: clone(ORDERS),
    log: clone(LOG_ENTRIES),
    sellerApplications: clone(SELLER_APPLICATIONS),
    buyerAccount: clone(CURRENT_BUYER),
    savedProductIds: ["car-tucson", "car-morning", "car-grandeur", "part-headlight-left"] as string[],
    role: "buyer" as Role,
    portId: DEFAULT_PORT_ID,
    shippingMethod: "roro" as ShippingMethod,
    geoGuessed: false,
    signedIn: true,
    nextQuoteSeq: 1043,
    nextOrderSeq: 2034,
    nextItemSeq: 1007,
  };
}

type Seed = ReturnType<typeof seed>;

export interface DemoState extends Seed {
  setRole: (role: Role) => void;
  setPort: (portId: string) => void;
  guessPortOnce: (portId: string) => void;
  setSignedIn: (signedIn: boolean) => void;
  setShippingMethod: (method: ShippingMethod) => void;
  toggleSaved: (productId: string) => void;
  resetDemo: () => void;
  updateBuyerAccount: (patch: Partial<BuyerAccount>) => void;

  submitQuoteRequest: (input: {
    productId: string;
    quantity: number;
    portId: string;
    shippingMethod: ShippingMethod;
    buyer: QuoteBuyer;
    message?: string;
  }) => string;
  sellerConfirmAvailability: (quoteId: string) => void;
  sellerRejectRequest: (quoteId: string, reason: string) => void;
  adminSendQuotation: (
    quoteId: string,
    override: { productPrice: number; portHandling: number; shipping: number; serviceFee: number },
    adminNote?: string
  ) => void;
  buyerAcceptQuotation: (quoteId: string) => string | undefined;
  buyerDeclineQuotation: (quoteId: string) => void;
  buyerUploadReceipt: (orderId: string) => void;
  adminConfirmPayment: (orderId: string) => void;
  sellerAddTracking: (
    orderId: string,
    fields: { shippingCompany: string; ship: string; trackingNumber: string; leftOffset: number; arrivalOffset: number }
  ) => void;
  markCompleted: (orderId: string) => void;

  adminApproveListing: (productId: string, kind: ProductArrayKey) => void;
  adminRejectListing: (productId: string, kind: ProductArrayKey, reason: string) => void;
  sellerAddProduct: (kind: ProductArrayKey, product: Record<string, unknown>) => string;

  adminApproveSeller: (id: string) => void;
  adminRejectSeller: (id: string, reason: string) => void;
  sellerResubmitListing: (productId: string, kind: ProductArrayKey) => void;
}

function nowTime(): string {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

function findKind(
  state: Pick<DemoState, "cars" | "parts" | "cosmetics" | "otherProducts">,
  productId: string
): ProductArrayKey | undefined {
  if (state.cars.some((c) => c.id === productId)) return "cars";
  if (state.parts.some((p) => p.id === productId)) return "parts";
  if (state.cosmetics.some((c) => c.id === productId)) return "cosmetics";
  if (state.otherProducts.some((p) => p.id === productId)) return "otherProducts";
  return undefined;
}

function productTitleFor(
  state: Pick<DemoState, "cars" | "parts" | "cosmetics" | "otherProducts">,
  productId: string
): string {
  const all = [...state.cars, ...state.parts, ...state.cosmetics, ...state.otherProducts];
  return all.find((p) => p.id === productId)?.title ?? productId;
}

function productSellerId(
  state: Pick<DemoState, "cars" | "parts" | "cosmetics" | "otherProducts">,
  productId: string
): string {
  const all = [...state.cars, ...state.parts, ...state.cosmetics, ...state.otherProducts];
  return all.find((p) => p.id === productId)?.sellerId ?? "demo-motors";
}

export const useDemoStore = create<DemoState>()(
  persist(
    (set, get) => ({
      ...seed(),

      setRole: (role) => set({ role }),
      setPort: (portId) => set({ portId }),
      setSignedIn: (signedIn) => set({ signedIn }),
      guessPortOnce: (portId) =>
        set((s) => (s.geoGuessed ? {} : { portId, geoGuessed: true })),
      setShippingMethod: (shippingMethod) => set({ shippingMethod }),
      toggleSaved: (productId) =>
        set((s) => ({
          savedProductIds: s.savedProductIds.includes(productId)
            ? s.savedProductIds.filter((id) => id !== productId)
            : [...s.savedProductIds, productId],
        })),
      resetDemo: () => set(seed()),
      updateBuyerAccount: (patch) =>
        set((s) => ({ buyerAccount: { ...s.buyerAccount, ...patch } })),

      submitQuoteRequest: (input) => {
        const id = `Q-${get().nextQuoteSeq}`;
        const quote: Quote = {
          id,
          buyerId: BUYER_ID,
          buyer: input.buyer,
          productId: input.productId,
          quantity: input.quantity,
          portId: input.portId,
          shippingMethod: input.shippingMethod,
          status: "Requested",
          sellerConfirmed: false,
          buyerMessage: input.message,
          createdHoursAgo: 0,
        };
        set((s) => ({
          quotes: [quote, ...s.quotes],
          nextQuoteSeq: s.nextQuoteSeq + 1,
          log: [
            {
              id: `log-${Date.now()}`,
              category: "quotations",
              title: "Quotation requested",
              actor: input.buyer.name,
              reference: id,
              offsetDays: 0,
              time: nowTime(),
            },
            ...s.log,
          ],
        }));
        return id;
      },

      sellerConfirmAvailability: (quoteId) =>
        set((s) => {
          const quote = s.quotes.find((q) => q.id === quoteId);
          const sellerName = quote ? getSeller(productSellerId(s, quote.productId)).name : "Seller";
          return {
            quotes: s.quotes.map((q) => (q.id === quoteId ? { ...q, sellerConfirmed: true } : q)),
            log: [
              {
                id: `log-${Date.now()}`,
                category: "quotations" as LogCategory,
                title: "Availability confirmed",
                actor: sellerName,
                reference: quoteId,
                offsetDays: 0,
                time: nowTime(),
              },
              ...s.log,
            ],
          };
        }),

      sellerRejectRequest: (quoteId, reason) =>
        set((s) => ({
          quotes: s.quotes.map((q) =>
            q.id === quoteId ? { ...q, status: "Declined", declineReason: reason } : q
          ),
          log: [
            {
              id: `log-${Date.now()}`,
              category: "quotations",
              title: "Request declined",
              actor: "Seller",
              reference: quoteId,
              to: reason,
              offsetDays: 0,
              time: nowTime(),
            },
            ...s.log,
          ],
        })),

      adminSendQuotation: (quoteId, override, adminNote) =>
        set((s) => {
          const total =
            override.productPrice + override.portHandling + override.shipping + override.serviceFee;
          return {
            quotes: s.quotes.map((q) =>
              q.id === quoteId
                ? {
                    ...q,
                    status: "Quotation sent",
                    priceOverride: override,
                    adminNote,
                    sentOffset: 0,
                    validUntilOffset: 7,
                  }
                : q
            ),
            log: [
              {
                id: `log-${Date.now()}`,
                category: "quotations",
                title: "Quotation sent",
                actor: "Admin Demo",
                reference: quoteId,
                to: `USD ${formatUSD(total)}`,
                offsetDays: 0,
                time: nowTime(),
              },
              ...s.log,
            ],
          };
        }),

      buyerAcceptQuotation: (quoteId) => {
        const s = get();
        const quote = s.quotes.find((q) => q.id === quoteId);
        if (!quote) return undefined;
        const kind = findKind(s, quote.productId);
        const unitPrice = quote.priceOverride
          ? quote.priceOverride.productPrice / quote.quantity
          : undefined;
        const total = quote.priceOverride
          ? quote.priceOverride.productPrice +
            quote.priceOverride.portHandling +
            quote.priceOverride.shipping +
            quote.priceOverride.serviceFee
          : calculateTotal({
              unitPrice: unitPrice ?? 0,
              quantity: quote.quantity,
              kind: kind === "cars" ? "car" : kind === "parts" ? "part" : kind === "cosmetics" ? "cosmetic" : "other",
              portId: quote.portId,
              shippingMethod: quote.shippingMethod,
            }).total;
        const orderId = `O-${s.nextOrderSeq}`;
        const order: Order = {
          id: orderId,
          quoteId: quote.id,
          buyerId: quote.buyerId,
          buyer: quote.buyer,
          productId: quote.productId,
          quantity: quote.quantity,
          portId: quote.portId,
          shippingMethod: quote.shippingMethod,
          status: "Accepted",
          acceptedOffset: 0,
          amountReceived: total,
          history: [{ label: "Quotation accepted", detail: `USD ${formatUSD(total)}`, offset: 0 }],
        };
        set({
          quotes: s.quotes.map((q) => (q.id === quoteId ? { ...q, status: "Accepted", orderId } : q)),
          orders: [order, ...s.orders],
          nextOrderSeq: s.nextOrderSeq + 1,
          log: [
            {
              id: `log-${Date.now()}`,
              category: "quotations",
              title: "Quotation accepted",
              actor: quote.buyer.name,
              reference: quote.id,
              to: `USD ${formatUSD(total)}`,
              offsetDays: 0,
              time: nowTime(),
            },
            ...s.log,
          ],
        });
        return orderId;
      },

      buyerDeclineQuotation: (quoteId) =>
        set((s) => ({
          quotes: s.quotes.map((q) => (q.id === quoteId ? { ...q, status: "Declined" } : q)),
        })),

      buyerUploadReceipt: (orderId) =>
        set((s) => ({
          orders: s.orders.map((o) =>
            o.id === orderId
              ? {
                  ...o,
                  receiptUploaded: true,
                  transferReference: o.transferReference ?? `DEMO-TR-${Math.floor(10000 + Math.random() * 89999)}`,
                  bank: o.bank ?? "Demo Bank, Incheon",
                  history: [
                    ...o.history,
                    { label: "Transfer receipt sent", detail: o.buyer.name, offset: 0 },
                  ],
                }
              : o
          ),
          log: [
            {
              id: `log-${Date.now()}`,
              category: "payments",
              title: "Transfer receipt sent",
              actor: s.orders.find((o) => o.id === orderId)?.buyer.name ?? "Buyer",
              reference: orderId,
              offsetDays: 0,
              time: nowTime(),
            },
            ...s.log,
          ],
        })),

      adminConfirmPayment: (orderId) =>
        set((s) => {
          const order = s.orders.find((o) => o.id === orderId);
          const kind = order ? findKind(s, order.productId) : undefined;
          return {
            orders: s.orders.map((o) =>
              o.id === orderId
                ? {
                    ...o,
                    status: "Paid",
                    paidOffset: 0,
                    history: [...o.history, { label: "Payment confirmed", detail: "By SAFE TRADING", offset: 0 }],
                  }
                : o
            ),
            cars: kind === "cars" && order ? s.cars.map((c) => (c.id === order.productId ? { ...c, status: "Reserved" } : c)) : s.cars,
            log: [
              {
                id: `log-${Date.now()}`,
                category: "payments",
                title: "Payment confirmed",
                actor: "Admin Demo",
                reference: orderId,
                from: "Accepted",
                to: "Paid",
                offsetDays: 0,
                time: nowTime(),
              },
              ...s.log,
            ],
          };
        }),

      sellerAddTracking: (orderId, fields) =>
        set((s) => {
          const order = s.orders.find((o) => o.id === orderId);
          const kind = order ? findKind(s, order.productId) : undefined;
          return {
            orders: s.orders.map((o) =>
              o.id === orderId
                ? {
                    ...o,
                    status: "Shipped",
                    tracking: { ...fields, photoAdded: false },
                    history: [
                      ...o.history,
                      { label: "At sea", detail: `Left Incheon on the RoRo ship`, offset: fields.leftOffset },
                    ],
                  }
                : o
            ),
            cars: kind === "cars" && order ? s.cars.map((c) => (c.id === order.productId ? { ...c, status: "Sold" } : c)) : s.cars,
            log: [
              {
                id: `log-${Date.now()}`,
                category: "shipping",
                title: "Tracking added",
                actor: order ? getSeller(productSellerId(s, order.productId)).name : "Seller",
                reference: orderId,
                to: fields.trackingNumber,
                offsetDays: 0,
                time: nowTime(),
              },
              ...s.log,
            ],
          };
        }),

      markCompleted: (orderId) =>
        set((s) => ({
          orders: s.orders.map((o) =>
            o.id === orderId
              ? { ...o, status: "Completed", history: [...o.history, { label: "Order completed", detail: "Delivered", offset: 0 }] }
              : o
          ),
        })),

      adminApproveListing: (productId, kind) =>
        set((s) => {
          const update = (arr: { id: string; status: string; rejectionReason?: string; missingPhoto?: string }[]) =>
            arr.map((p) => (p.id === productId ? { ...p, status: "Available", rejectionReason: undefined, missingPhoto: undefined } : p));
          return {
            ...(kind === "cars" ? { cars: update(s.cars) as Car[] } : {}),
            ...(kind === "parts" ? { parts: update(s.parts) as Part[] } : {}),
            ...(kind === "cosmetics" ? { cosmetics: update(s.cosmetics) as Cosmetic[] } : {}),
            ...(kind === "otherProducts" ? { otherProducts: update(s.otherProducts) as OtherProduct[] } : {}),
            log: [
              {
                id: `log-${Date.now()}`,
                category: "approvals",
                title: "Listing approved",
                actor: "Admin Demo",
                reference: productTitleFor(s, productId),
                from: "Waiting",
                to: "Available",
                offsetDays: 0,
                time: nowTime(),
              },
              ...s.log,
            ],
          };
        }),

      adminRejectListing: (productId, kind, reason) =>
        set((s) => {
          const update = (arr: { id: string; status: string; rejectionReason?: string }[]) =>
            arr.map((p) => (p.id === productId ? { ...p, status: "Rejected", rejectionReason: reason } : p));
          return {
            ...(kind === "cars" ? { cars: update(s.cars) as Car[] } : {}),
            ...(kind === "parts" ? { parts: update(s.parts) as Part[] } : {}),
            ...(kind === "cosmetics" ? { cosmetics: update(s.cosmetics) as Cosmetic[] } : {}),
            ...(kind === "otherProducts" ? { otherProducts: update(s.otherProducts) as OtherProduct[] } : {}),
            log: [
              {
                id: `log-${Date.now()}`,
                category: "approvals",
                title: "Listing rejected",
                actor: "Admin Demo",
                reference: productTitleFor(s, productId),
                from: "Waiting",
                to: "Rejected",
                offsetDays: 0,
                time: nowTime(),
              },
              ...s.log,
            ],
          };
        }),

      sellerAddProduct: (kind, product) => {
        const s = get();
        const seq = s.nextItemSeq + 1;
        const id = `${kind}-new-${seq}`;
        const base = { id, status: "Waiting for approval", verified: true, ...product };
        set((state) => ({
          ...(kind === "cars" ? { cars: [...state.cars, base as unknown as Car] } : {}),
          ...(kind === "parts" ? { parts: [...state.parts, base as unknown as Part] } : {}),
          ...(kind === "cosmetics" ? { cosmetics: [...state.cosmetics, base as unknown as Cosmetic] } : {}),
          ...(kind === "otherProducts" ? { otherProducts: [...state.otherProducts, base as unknown as OtherProduct] } : {}),
          nextItemSeq: seq,
          log: [
            {
              id: `log-${Date.now()}`,
              category: "approvals",
              title: "Listing submitted",
              actor: getSeller((product as { sellerId?: string }).sellerId ?? "demo-motors").name,
              reference: (product as { title?: string }).title ?? id,
              offsetDays: 0,
              time: nowTime(),
            },
            ...state.log,
          ],
        }));
        return id;
      },

      sellerResubmitListing: (productId, kind) =>
        set((s) => {
          const update = (arr: { id: string; status: string; rejectionReason?: string }[]) =>
            arr.map((p) => (p.id === productId ? { ...p, status: "Waiting for approval", rejectionReason: undefined } : p));
          return {
            ...(kind === "cars" ? { cars: update(s.cars) as Car[] } : {}),
            ...(kind === "parts" ? { parts: update(s.parts) as Part[] } : {}),
            ...(kind === "cosmetics" ? { cosmetics: update(s.cosmetics) as Cosmetic[] } : {}),
            ...(kind === "otherProducts" ? { otherProducts: update(s.otherProducts) as OtherProduct[] } : {}),
            log: [
              {
                id: `log-${Date.now()}`,
                category: "approvals",
                title: "Listing resubmitted",
                actor: getSeller(productSellerId(s, productId)).name,
                reference: productTitleFor(s, productId),
                offsetDays: 0,
                time: nowTime(),
              },
              ...s.log,
            ],
          };
        }),

      adminApproveSeller: (id) =>
        set((s) => ({
          sellerApplications: s.sellerApplications.map((a) => (a.id === id ? { ...a, status: "Available" } : a)),
          log: [
            {
              id: `log-${Date.now()}`,
              category: "approvals",
              title: "Seller approved",
              actor: "Admin Demo",
              reference: s.sellerApplications.find((a) => a.id === id)?.companyName ?? id,
              offsetDays: 0,
              time: nowTime(),
            },
            ...s.log,
          ],
        })),

      adminRejectSeller: (id, reason) =>
        set((s) => ({
          sellerApplications: s.sellerApplications.map((a) =>
            a.id === id ? { ...a, status: "Rejected" } : a
          ),
          log: [
            {
              id: `log-${Date.now()}`,
              category: "approvals",
              title: "Seller rejected",
              actor: "Admin Demo",
              reference: s.sellerApplications.find((a) => a.id === id)?.companyName ?? id,
              to: reason,
              offsetDays: 0,
              time: nowTime(),
            },
            ...s.log,
          ],
        })),
    }),
    { name: "safe-trading-demo-v2" }
  )
);

export function findProductKind(
  state: Pick<DemoState, "cars" | "parts" | "cosmetics" | "otherProducts">,
  productId: string
): ProductArrayKey | undefined {
  return findKind(state, productId);
}
