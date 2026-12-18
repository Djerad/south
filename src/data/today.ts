// Demo "today" is fixed so the whole site stays consistent. All dates in the
// fake data are stored as a day offset from this date (negative = past).
export const TODAY = new Date(2026, 11, 18);

export function dateFromToday(offsetDays: number): Date {
  const d = new Date(TODAY);
  d.setDate(d.getDate() + offsetDays);
  return d;
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function formatDate(offsetDays: number): string {
  const d = dateFromToday(offsetDays);
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
}

export function formatDateShort(offsetDays: number): string {
  const d = dateFromToday(offsetDays);
  return `${d.getDate()} ${MONTHS[d.getMonth()]}`;
}
