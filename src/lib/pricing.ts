import { getPort, type ShippingMethod } from "@/data/ports";

export type ProductKind = "car" | "part" | "cosmetic" | "other";

export interface PriceInput {
  unitPrice: number;
  quantity: number;
  kind: ProductKind;
  portId: string;
  shippingMethod: ShippingMethod;
  /** units that fit in one 20kg box, for parts/cosmetics/other */
  unitsPerBox?: number;
}

export interface PriceBreakdown {
  goods: number;
  handling: number;
  shipping: number;
  serviceFee: number;
  total: number;
  boxes: number;
}

const CAR_HANDLING = 350;
const BOX_HANDLING = 15;
const SERVICE_FEE_RATE = 0.02;
export const SELLER_COMMISSION_RATE = 0.05;

/**
 * Single pricing function used by every screen that shows a total.
 * Car check: 2021 Hyundai Tucson, RoRo, Jebel Ali -> 16,590.
 */
export function calculateTotal(input: PriceInput): PriceBreakdown {
  const port = getPort(input.portId);
  const goods = round(input.unitPrice * input.quantity);
  const serviceFee = round(goods * SERVICE_FEE_RATE);

  if (input.kind === "car") {
    const handling = CAR_HANDLING;
    const rate = input.shippingMethod === "container" ? port.container : port.roro;
    const shipping = rate * input.quantity;
    const total = goods + handling + shipping + serviceFee;
    return { goods, handling, shipping, serviceFee, total, boxes: input.quantity };
  }

  const unitsPerBox = input.unitsPerBox ?? 1;
  const boxes = Math.max(1, Math.ceil(input.quantity / unitsPerBox));
  const handling = BOX_HANDLING;
  const shipping = port.box * boxes;
  const total = goods + handling + shipping + serviceFee;
  return { goods, handling, shipping, serviceFee, total, boxes };
}

export function sellerCommission(goods: number): number {
  return round(goods * SELLER_COMMISSION_RATE);
}

function round(n: number): number {
  return Math.round(n);
}

export function formatUSD(n: number): string {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(n);
}

export function formatUSDPrecise(n: number): string {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);
}
