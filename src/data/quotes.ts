import type { ShippingMethod } from "./ports";
import { BUYER_ID } from "./buyer";

export type QuoteStatus =
  | "Requested"
  | "Quotation sent"
  | "Accepted"
  | "Declined"
  | "Expired";

export interface QuoteBuyer {
  name: string;
  company: string;
  email: string;
  phone: string;
  city: string;
  country: string;
}

export interface QuotePriceOverride {
  productPrice: number;
  portHandling: number;
  shipping: number;
  serviceFee: number;
}

export interface Quote {
  id: string;
  buyerId: string;
  buyer: QuoteBuyer;
  productId: string;
  quantity: number;
  portId: string;
  shippingMethod: ShippingMethod;
  status: QuoteStatus;
  sellerConfirmed: boolean;
  buyerMessage?: string;
  createdHoursAgo: number;
  sentOffset?: number;
  validUntilOffset?: number;
  adminNote?: string;
  declineReason?: string;
  priceOverride?: QuotePriceOverride;
  orderId?: string;
  endedOffset?: number;
}

const OMAR: QuoteBuyer = {
  name: "Omar Demo",
  company: "Demo Imports LLC",
  email: "omar@example.com",
  phone: "+971 50 555 0142",
  city: "Dubai",
  country: "UAE",
};

export const QUOTES: Quote[] = [
  {
    id: "Q-1042",
    buyerId: BUYER_ID,
    buyer: OMAR,
    productId: "car-tucson",
    quantity: 1,
    portId: "jebel-ali",
    shippingMethod: "roro",
    status: "Requested",
    sellerConfirmed: false,
    buyerMessage: "Do you have more photos of the rear door?",
    createdHoursAgo: 2,
  },
  {
    id: "Q-1041",
    buyerId: "faris-demo",
    buyer: {
      name: "Faris Demo",
      company: "Faris Auto Parts",
      email: "faris@example.com",
      phone: "+213 55 555 0101",
      city: "Algiers",
      country: "Algeria",
    },
    productId: "part-brake-discs",
    quantity: 10,
    portId: "algiers",
    shippingMethod: "roro",
    status: "Requested",
    sellerConfirmed: false,
    createdHoursAgo: 5,
  },
  {
    id: "Q-1040",
    buyerId: "chile-demo",
    buyer: {
      name: "Camila Demo",
      company: "Camila Trading SpA",
      email: "camila@example.com",
      phone: "+56 9 5550 0199",
      city: "Iquique",
      country: "Chile",
    },
    productId: "cos-repair-cream",
    quantity: 300,
    portId: "iquique",
    shippingMethod: "roro",
    status: "Requested",
    sellerConfirmed: false,
    createdHoursAgo: 24,
  },
  {
    id: "Q-1021",
    buyerId: BUYER_ID,
    buyer: OMAR,
    productId: "car-sorento",
    quantity: 1,
    portId: "mombasa",
    shippingMethod: "roro",
    status: "Accepted",
    sellerConfirmed: true,
    createdHoursAgo: 24 * 12,
    sentOffset: -11,
    validUntilOffset: -4,
    orderId: "O-2031",
  },
  {
    id: "Q-1009",
    buyerId: BUYER_ID,
    buyer: OMAR,
    productId: "car-sportage",
    quantity: 1,
    portId: "jebel-ali",
    shippingMethod: "roro",
    status: "Expired",
    sellerConfirmed: true,
    createdHoursAgo: 24 * 25,
    sentOffset: -25,
    endedOffset: -18,
  },
];

export function getQuote(id: string): Quote | undefined {
  return QUOTES.find((q) => q.id === id);
}
