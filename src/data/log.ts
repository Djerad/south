export type LogCategory =
  | "approvals"
  | "quotations"
  | "prices"
  | "payments"
  | "shipping"
  | "commission";

export interface LogEntry {
  id: string;
  category: LogCategory;
  title: string;
  actor: string;
  reference: string;
  from?: string;
  to?: string;
  offsetDays: number;
  time?: string;
}

export const LOG_ENTRIES: LogEntry[] = [
  {
    id: "log-1",
    category: "approvals",
    title: "Listing rejected",
    actor: "Admin Demo",
    reference: "LED headlight",
    from: "Waiting",
    to: "Rejected",
    offsetDays: 0,
    time: "10:42",
  },
  {
    id: "log-2",
    category: "quotations",
    title: "Availability confirmed",
    actor: "Demo Motors",
    reference: "Q-1042",
    offsetDays: 0,
    time: "10:15",
  },
  {
    id: "log-3",
    category: "quotations",
    title: "Quotation requested",
    actor: "Omar Demo",
    reference: "Q-1042",
    offsetDays: 0,
    time: "09:50",
  },
  {
    id: "log-4",
    category: "prices",
    title: "Price changed",
    actor: "Demo Beauty",
    reference: "sheet masks",
    from: "USD 3.30",
    to: "USD 3.10",
    offsetDays: -1,
  },
  {
    id: "log-5",
    category: "quotations",
    title: "Shipping changed",
    actor: "Admin Demo",
    reference: "O-2033",
    from: "USD 170",
    to: "USD 180",
    offsetDays: -2,
  },
  {
    id: "log-6",
    category: "shipping",
    title: "Tracking added",
    actor: "Demo Motors",
    reference: "O-2031",
    to: "DEMO48213",
    offsetDays: -2,
  },
  {
    id: "log-7",
    category: "payments",
    title: "Payment confirmed",
    actor: "Admin Demo",
    reference: "O-2031",
    from: "Accepted",
    to: "Paid, USD 15,258",
    offsetDays: -9,
  },
  {
    id: "log-8",
    category: "commission",
    title: "Commission paid",
    actor: "Demo Motors",
    reference: "O-2019",
    to: "USD 19",
    offsetDays: -6,
  },
];
