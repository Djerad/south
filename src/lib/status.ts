export type StatusStyleKey = "grey" | "yellow" | "orange" | "blue" | "green" | "red";

const STATUS_STYLE: Record<string, StatusStyleKey> = {
  Draft: "grey",
  Expired: "grey",
  Sold: "grey",
  Cancelled: "grey",
  Waiting: "yellow",
  "Waiting for payment": "yellow",
  "Waiting for approval": "yellow",
  Requested: "yellow",
  "Waiting for approval ": "yellow",
  "Quotation sent": "orange",
  Reserved: "orange",
  Preparing: "orange",
  Shipped: "blue",
  "On its way to the port": "blue",
  Available: "green",
  Accepted: "green",
  Paid: "green",
  Completed: "green",
  Rejected: "red",
  Declined: "red",
  "Payment problem": "red",
};

export function statusStyle(status: string): StatusStyleKey {
  return STATUS_STYLE[status] ?? "grey";
}

export const STATUS_BG: Record<StatusStyleKey, string> = {
  grey: "bg-status-grey-bg text-status-grey-text",
  yellow: "bg-status-yellow-bg text-status-yellow-text",
  orange: "bg-status-orange-bg text-status-orange-text",
  blue: "bg-status-blue-bg text-status-blue-text",
  green: "bg-status-green-bg text-status-green-text",
  red: "bg-status-red-bg text-status-red-text",
};
