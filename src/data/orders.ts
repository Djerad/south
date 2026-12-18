import type { ShippingMethod } from "./ports";
import type { QuoteBuyer } from "./quotes";
import { BUYER_ID } from "./buyer";

export type OrderStatus = "Accepted" | "Paid" | "Shipped" | "Completed";

export interface OrderHistoryEntry {
  label: string;
  detail: string;
  offset: number;
}

export interface OrderTracking {
  shippingCompany: string;
  ship: string;
  trackingNumber: string;
  leftOffset: number;
  arrivalOffset: number;
  photoAdded: boolean;
}

export interface Order {
  id: string;
  quoteId?: string;
  buyerId: string;
  buyer: QuoteBuyer;
  productId: string;
  quantity: number;
  portId: string;
  shippingMethod: ShippingMethod;
  status: OrderStatus;
  acceptedOffset: number;
  paidOffset?: number;
  receiptUploaded?: boolean;
  transferReference?: string;
  amountReceived?: number;
  dateReceivedOffset?: number;
  bank?: string;
  tracking?: OrderTracking;
  history: OrderHistoryEntry[];
}

const ARBEN: QuoteBuyer = {
  name: "Arben Demo",
  company: "Arben Import SH.P.K.",
  email: "arben@example.com",
  phone: "+355 69 555 0177",
  city: "Durrës",
  country: "Albania",
};

export const ORDERS: Order[] = [
  {
    id: "O-2031",
    quoteId: "Q-1021",
    buyerId: BUYER_ID,
    buyer: {
      name: "Omar Demo",
      company: "Demo Imports LLC",
      email: "omar@example.com",
      phone: "+971 50 555 0142",
      city: "Dubai",
      country: "UAE",
    },
    productId: "car-sorento",
    quantity: 1,
    portId: "mombasa",
    shippingMethod: "roro",
    status: "Shipped",
    acceptedOffset: -11,
    paidOffset: -9,
    tracking: {
      shippingCompany: "Demo Line",
      ship: "Ocean 7",
      trackingNumber: "DEMO48213",
      leftOffset: -2,
      arrivalOffset: 34,
      photoAdded: false,
    },
    history: [
      { label: "Payment confirmed", detail: "By SAFE TRADING", offset: -9 },
      { label: "Export papers approved", detail: "Incheon", offset: -5 },
      { label: "Loaded on the ship", detail: "Port of Incheon", offset: -3 },
      { label: "At sea", detail: "Left Incheon on the RoRo ship", offset: -2 },
      { label: "Arrives in Mombasa", detail: "Expected", offset: 34 },
    ],
  },
  {
    id: "O-2019",
    buyerId: "faris-demo",
    buyer: {
      name: "Faris Demo",
      company: "Faris Auto Parts",
      email: "faris@example.com",
      phone: "+213 55 555 0101",
      city: "Algiers",
      country: "Algeria",
    },
    productId: "part-alternator",
    quantity: 4,
    portId: "durres",
    shippingMethod: "box",
    status: "Completed",
    acceptedOffset: -14,
    paidOffset: -12,
    history: [
      { label: "Quotation accepted", detail: "USD 493", offset: -14 },
      { label: "Payment confirmed", detail: "By SAFE TRADING", offset: -12 },
      { label: "Order completed", detail: "Delivered", offset: -6 },
    ],
  },
  {
    id: "O-2012",
    buyerId: BUYER_ID,
    buyer: {
      name: "Omar Demo",
      company: "Demo Imports LLC",
      email: "omar@example.com",
      phone: "+971 50 555 0142",
      city: "Dubai",
      country: "UAE",
    },
    productId: "cos-sheet-masks",
    quantity: 200,
    portId: "jebel-ali",
    shippingMethod: "box",
    status: "Completed",
    acceptedOffset: -40,
    paidOffset: -38,
    history: [
      { label: "Quotation accepted", detail: "USD 732", offset: -40 },
      { label: "Payment confirmed", detail: "By SAFE TRADING", offset: -38 },
      { label: "Order completed", detail: "Delivered", offset: -34 },
    ],
  },
  {
    id: "O-2033",
    quoteId: "Q-1038",
    buyerId: "arben-demo",
    buyer: ARBEN,
    productId: "cos-vitamin-c-serum",
    quantity: 500,
    portId: "durres",
    shippingMethod: "box",
    status: "Accepted",
    acceptedOffset: -1,
    receiptUploaded: true,
    transferReference: "DEMO-TR-88213",
    amountReceived: 2949,
    dateReceivedOffset: 0,
    bank: "Demo Bank, Incheon",
    history: [
      { label: "Quotation requested", detail: "Arben Demo · 500 pieces", offset: -2 },
      { label: "Quotation sent", detail: "Admin Demo · USD 2,949", offset: -2 },
      { label: "Shipping changed", detail: "Admin Demo · USD 170 to 180", offset: -2 },
      { label: "Quotation accepted", detail: "Arben Demo · USD 2,949", offset: -1 },
      { label: "Transfer receipt sent", detail: "Arben Demo · receipt.pdf", offset: 0 },
    ],
  },
];

export function getOrder(id: string): Order | undefined {
  return ORDERS.find((o) => o.id === id);
}
