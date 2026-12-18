export const STEP_LABELS = [
  "Requested",
  "Quotation sent",
  "Accepted",
  "Paid",
  "Shipped",
  "Completed",
] as const;

export function quoteStepIndex(status: string): number {
  switch (status) {
    case "Requested":
      return 0;
    case "Quotation sent":
      return 1;
    case "Accepted":
      return 2;
    default:
      return 0;
  }
}

export function orderStepIndex(status: string): number {
  switch (status) {
    case "Accepted":
      return 2;
    case "Paid":
      return 3;
    case "Shipped":
      return 4;
    case "Completed":
      return 5;
    default:
      return 2;
  }
}
