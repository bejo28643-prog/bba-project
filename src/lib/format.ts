const pkrFormatter = new Intl.NumberFormat("en-PK", {
  maximumFractionDigits: 0,
});

/** Format a whole-rupee PKR amount, e.g. formatPKR(2000) -> "Rs. 2,000". */
export function formatPKR(amountPkr: number): string {
  if (Number.isInteger(amountPkr)) {
    return `Rs. ${pkrFormatter.format(amountPkr)}`;
  }
  return `Rs. ${new Intl.NumberFormat("en-PK", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amountPkr)}`;
}

/** "25%" from basis points (2500 -> "25%", 2550 -> "25.5%"). */
export function formatBpsPercent(basisPoints: number): string {
  const percent = basisPoints / 100;
  return `${Number.isInteger(percent) ? percent : percent.toFixed(1)}%`;
}

const shortDateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** Format an ISO date (YYYY-MM-DD) without timezone drift. */
export function formatShortDate(isoDate: string): string {
  const date = parseIsoDate(isoDate);
  if (!date) return isoDate;
  return shortDateFormatter.format(date);
}

export function parseIsoDate(isoDate: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return null;
  const date = new Date(`${isoDate}T00:00:00Z`);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** Today's date in the runtime's local timezone, as YYYY-MM-DD. */
export function todayIso(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function addDaysIso(isoDate: string, days: number): string {
  const date = parseIsoDate(isoDate);
  if (!date) return isoDate;
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function addDaysToToday(days: number, now: Date = new Date()): string {
  return addDaysIso(todayIso(now), days);
}

/** Whole days between two ISO dates. Returns null when either date is invalid. */
export function daysBetweenIso(startIso: string, endIso: string): number | null {
  const start = parseIsoDate(startIso);
  const end = parseIsoDate(endIso);
  if (!start || !end) return null;
  return Math.round((end.getTime() - start.getTime()) / 86_400_000);
}

/** Inclusive rental day count: same start and end date = 1 day. */
export function inclusiveRentalDays(startIso: string, endIso: string): number | null {
  const diff = daysBetweenIso(startIso, endIso);
  if (diff === null || diff < 0) return null;
  return diff + 1;
}

export function pluralize(count: number, singular: string, plural = `${singular}s`): string {
  return `${count} ${count === 1 ? singular : plural}`;
}

export function initials(fullName: string): string {
  return fullName
    .replace(/\(.*?\)/g, "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
