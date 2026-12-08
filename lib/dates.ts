// Helpers for the "MM.YYYY" date strings used in constants.

export const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export type YearMonth = { year: number; month: number };

export function parseMonth(value: string): YearMonth {
  const [month, year] = value.split(".").map(Number);
  return { year, month };
}

/** "03.2024" → "March 2024" */
export function formatMonth(value: string): string {
  const { year, month } = parseMonth(value);
  return `${MONTH_NAMES[month - 1]} ${year}`;
}

/** "03.2024" → "2024-03" (ISO 8601 year-month, for JSON-LD). */
export function toIsoMonth(value: string): string {
  const { year, month } = parseMonth(value);
  return `${year}-${String(month).padStart(2, "0")}`;
}

/** { start: "03.2024" } → "March 2024 – present" */
export function formatPeriod(period: { start: string; end?: string }): string {
  return `${formatMonth(period.start)} – ${period.end ? formatMonth(period.end) : "present"}`;
}

export function monthsBetween(start: string, end: YearMonth): number {
  const from = parseMonth(start);
  return Math.max(0, (end.year - from.year) * 12 + (end.month - from.month));
}

export function formatDuration(totalMonths: number): string {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts: string[] = [];
  if (years > 0) parts.push(`${years} year${years === 1 ? "" : "s"}`);
  if (months > 0 || parts.length === 0) {
    parts.push(`${months} month${months === 1 ? "" : "s"}`);
  }
  return parts.join(" and ");
}
