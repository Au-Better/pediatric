// The site's clock. Visit days and hours are in Albuquerque time (America/Denver),
// so "today" and "3 PM" mean the same thing to the counter as they do to Jake.

/** Days start and end, and hours are told, in Albuquerque time. */
export const SITE_TIME_ZONE = "America/Denver";

const DAY_AND_HOUR = new Intl.DateTimeFormat("en-CA", {
  timeZone: SITE_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  // 0-23 with midnight as 0 (plain hour12: false can show midnight as 24).
  hourCycle: "h23",
});

/**
 * The calendar day (YYYY-MM-DD) and hour (0 to 23) in the site's time zone, both
 * read from the same moment so a visit just after midnight can't get yesterday's
 * hour. When clocks fall back in November, the repeated 1 AM hour counts as one.
 */
export function siteTime(date: Date = new Date()): { day: string; hour: number } {
  const parts: Record<string, string> = {};
  for (const { type, value } of DAY_AND_HOUR.formatToParts(date))
    parts[type] = value;
  return {
    day: `${parts.year}-${parts.month}-${parts.day}`,
    hour: Number(parts.hour) % 24,
  };
}

/** Today's date in the site's time zone, as YYYY-MM-DD. */
export function siteDay(date: Date = new Date()): string {
  return siteTime(date).day;
}

