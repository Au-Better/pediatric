// Turns the CDC's raw data into the counter's numbers (data/respiratoryCounter.ts), and checks
// them. Plain functions with no network or database, so they can be tested on saved data.
// utils/cdc/respiratoryCounter.ts does the fetching; utils/cdc/weekly.ts saves the result.
//
// Each part is checked on its own. A part that fails a check is left out, and the page keeps
// that part's last good numbers, with their own dates.
import type { CounterSnapshot, VirusId } from "../../data/respiratoryCounter";

type Row = Record<string, unknown>;
type Admissions = CounterSnapshot["admissions"];
type Rates = CounterSnapshot["rates"];
type FluDeaths = CounterSnapshot["fluDeaths"];
type AllAgesDeaths = CounterSnapshot["allAgesDeaths"];

const DAY = 86_400_000;
const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;

/** "2026-12-05T00:00:00.000" or "2026-12-05" → "2026-12-05", or null. */
export function isoDay(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const day = value.slice(0, 10);
  if (!ISO_DAY.test(day) || Number.isNaN(Date.parse(`${day}T00:00:00Z`))) return null;
  return day;
}

export function addDays(day: string, days: number): string {
  return new Date(Date.parse(`${day}T00:00:00Z`) + days * DAY).toISOString().slice(0, 10);
}

function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / DAY);
}

/** A whole, non-negative count below `max`, or null. */
function count(value: unknown, max: number): number | null {
  const n = typeof value === "number" ? value : typeof value === "string" ? Number(value) : NaN;
  if (!Number.isFinite(n) || n < 0 || n >= max || Math.abs(n - Math.round(n)) > 1e-9) return null;
  return Math.round(n);
}

/** A non-negative number below `max`, or null. */
function amount(value: unknown, max: number): number | null {
  const n = typeof value === "number" ? value : typeof value === "string" ? Number(value) : NaN;
  if (!Number.isFinite(n) || n < 0 || n >= max) return null;
  return n;
}

const fail = (part: string, why: string): never => {
  throw new Error(`${part}: ${why}`);
};

// ---------------------------------------------------------------------------------------------
// NHSN weekly hospital admissions (data.cdc.gov ua7e-t2fy), jurisdiction USA.

export const NHSN_FIELDS = {
  flu: "totalconfflunewadmped",
  rsv: "totalconfrsvnewadmped",
  covid: "totalconfc19newadmped",
} as const satisfies Record<VirusId, string>;

/** The share of hospitals that reported children's admissions for each virus. */
export const NHSN_REPORTING_FIELDS = [
  "totalconfflunewadmpedper",
  "totalconfrsvnewadmpedper",
  "totalconfc19newadmpedper",
] as const;

/**
 * Builds the season's weekly children's admissions from the NHSN rows of one season, in any
 * order. `today` is YYYY-MM-DD.
 */
export function parseAdmissions(rows: Row[], today: string): Admissions {
  const part = "NHSN admissions";
  if (!Array.isArray(rows) || rows.length === 0) fail(part, "no rows");
  const seasons = new Set(rows.map((r) => r.respseason));
  if (seasons.size !== 1) fail(part, "rows from more than one season");
  const season = String(rows[0].respseason ?? "");
  if (!/^\d{4}-\d{4}$/.test(season)) fail(part, `odd season "${season}"`);

  const sorted = rows
    .map((r) => ({ r, day: isoDay(r.weekendingdate) }))
    .sort((a, b) => (a.day ?? "").localeCompare(b.day ?? ""));
  const weeks: string[] = [];
  const out: Record<VirusId, number[]> = { flu: [], rsv: [], covid: [] };
  for (const { r, day } of sorted) {
    if (!day) fail(part, "a row has no week");
    if (weeks.length && daysBetween(weeks[weeks.length - 1], day!) !== 7) {
      fail(part, `weeks aren't 7 days apart at ${day}`);
    }
    weeks.push(day!);
    for (const v of Object.keys(NHSN_FIELDS) as VirusId[]) {
      const n = count(r[NHSN_FIELDS[v]], 50_000);
      if (n === null) fail(part, `${v} on ${day} is missing or out of range`);
      out[v].push(n!);
    }
  }
  if (weeks.length > 60) fail(part, "more weeks than a season has");
  const latest = weeks[weeks.length - 1];
  const age = daysBetween(latest, today);
  if (age < 0 || age > 28) fail(part, `latest week ${latest} isn't recent`);

  const last = sorted[sorted.length - 1].r;
  const pcts = NHSN_REPORTING_FIELDS.map((f) => amount(last[f], 100.0001));
  if (pcts.some((p) => p === null || p < 20)) fail(part, "hospitals reporting is missing or below 20%");

  return { season, weeks, ...out, reportingPct: Math.min(...(pcts as number[])) };
}

// ---------------------------------------------------------------------------------------------
// RESP-NET hospitalization rates (data.cdc.gov kvib-3txy): cumulative observed rates, all races,
// both sexes, all sites ("Overall").

const RESPNET_NETWORKS: Record<VirusId | "combined", string> = {
  flu: "FluSurv-NET",
  rsv: "RSV-NET",
  covid: "COVID-NET",
  combined: "Combined",
};

/** Finds one cumulative rate in RESP-NET rows. */
function respnetRate(rows: Row[], network: string, age: string): number | null {
  const found = rows.filter(
    (r) =>
      r.surveillance_network === network &&
      r.age_category === age &&
      r.data_type === "Cumulative Rate" &&
      r.rate_type === "Observed" &&
      r.state === "Overall" &&
      r.race === "All" &&
      r.sex === "All",
  );
  if (found.length !== 1) return null;
  return amount(found[0].estimate, 10_000);
}

/** The RESP-NET season, "2026-27", for NHSN's "2026-2027". */
export function respnetSeason(nhsnSeason: string): string {
  const [a, b] = nhsnSeason.split("-");
  return `${a}-${b.slice(2)}`;
}

/**
 * Builds the rates from the RESP-NET rows of one week (`thisWeek`) and the rows of the same week
 * a year earlier (`lastYearRows`, may be empty).
 */
export function parseRates(
  thisWeek: Row[],
  lastYearRows: Row[],
  season: string,
  weekEnding: string,
  lastYearWeek: string,
): Rates {
  const part = "RESP-NET rates";
  const need = (network: string, age: string): number => {
    const n = respnetRate(thisWeek, network, age);
    if (n === null) fail(part, `${network} ${age} is missing`);
    return n!;
  };
  const combined = {
    under1: need(RESPNET_NETWORKS.combined, "0-<1 yr"),
    age1to4: need(RESPNET_NETWORKS.combined, "1-4 yr"),
    age5to17: need(RESPNET_NETWORKS.combined, "5-17 yr"),
    children: need(RESPNET_NETWORKS.combined, "Pediatrics"),
  };
  const under1 = {
    flu: need(RESPNET_NETWORKS.flu, "0-<1 yr"),
    rsv: need(RESPNET_NETWORKS.rsv, "0-<1 yr"),
    covid: need(RESPNET_NETWORKS.covid, "0-<1 yr"),
  };
  // The children's rate sits between its youngest and oldest age groups.
  if (combined.children > combined.under1 || combined.children < combined.age5to17) {
    fail(part, "the children's rate doesn't fit its age groups");
  }
  const last = respnetRate(lastYearRows, RESPNET_NETWORKS.combined, "Pediatrics");
  return {
    season,
    weekEnding,
    combined,
    under1,
    lastYear: last === null ? null : { weekEnding: lastYearWeek, children: last },
  };
}

// ---------------------------------------------------------------------------------------------
// Children's flu deaths come from the CDC's weekly FluView report, which the flu season page's
// weekly pull already reads and saves (utils/cdc/fluview.ts, source "fluview" in cdc_weekly).
// The counter takes the count from that saved report rather than reading the page twice.

/** Whether an address is on the CDC's FluView pages. */
export function isFluViewReport(url: string): boolean {
  return /^https:\/\/www\.cdc\.gov\/fluview\//.test(url);
}

/** The parts of a saved FluView report the counter uses (see FluViewReport in utils/cdc/fluview.ts). */
export interface FluViewDeathsInput {
  week: number;
  weekEnding: string;
  season: string;
  url: string;
  pediatricDeaths?: { season: number };
  /** Set when this week's page gave no new count and last week's was carried over. */
  deathsCarried?: true;
}

/** Children's flu deaths this season from a saved FluView report, or null when it has no fresh count. */
export function fluDeathsFromReport(report: FluViewDeathsInput | null): FluDeaths | null {
  if (!report || report.deathsCarried || !report.pediatricDeaths) return null;
  const n = count(report.pediatricDeaths.season, 2_000);
  const weekEnding = isoDay(report.weekEnding);
  if (n === null || !weekEnding || !/^\d{4}-\d{2}$/.test(report.season) || !isFluViewReport(report.url)) {
    return null;
  }
  if (!Number.isInteger(report.week) || report.week < 1 || report.week > 53) return null;
  return { season: report.season, count: n, week: report.week, weekEnding, url: report.url };
}

// ---------------------------------------------------------------------------------------------
// NCHS provisional deaths (data.cdc.gov r8kw-7aab), United States, "By Week" rows.

/** Adds up this season's weekly deaths, from the season's first day (`from`, YYYY-MM-DD). */
export function parseAllAgesDeaths(rows: Row[], from: string): AllAgesDeaths {
  const part = "NCHS deaths";
  const weekly = rows
    .filter((r) => r.group === "By Week" && r.state === "United States")
    .map((r) => ({ r, day: isoDay(r.week_ending_date) }))
    .filter((x): x is { r: Row; day: string } => !!x.day && x.day > from)
    .sort((a, b) => a.day.localeCompare(b.day));
  if (!weekly.length) fail(part, "no weeks this season");
  if (new Set(weekly.map((w) => w.day)).size !== weekly.length) fail(part, "a week appears twice");
  for (let i = 1; i < weekly.length; i++) {
    if (daysBetween(weekly[i - 1].day, weekly[i].day) !== 7) fail(part, "a week is missing");
  }
  if (daysBetween(from, weekly[0].day) !== 6) fail(part, "the first week doesn't start the season");

  const sum = (field: string): number =>
    weekly.reduce((total, { r, day }) => {
      const n = count(r[field], 1_000_000);
      if (n === null) fail(part, `${field} on ${day} is missing`);
      return total + n!;
    }, 0);
  const asOf = isoDay(weekly[weekly.length - 1].r.data_as_of);
  if (!asOf) fail(part, "no data-as-of date");
  return {
    from,
    to: weekly[weekly.length - 1].day,
    asOf: asOf!,
    flu: sum("influenza_deaths"),
    covid: sum("covid_19_deaths"),
    pneumonia: sum("pneumonia_deaths"),
  };
}

// ---------------------------------------------------------------------------------------------
// Checking a whole snapshot, as saved in the database or bundled with the site.

/** Whether a value has the shape of a CounterSnapshot with sensible numbers. */
export function isSnapshot(value: unknown): value is CounterSnapshot {
  try {
    const s = value as CounterSnapshot;
    if (!s || typeof s !== "object" || !isoDay(s.pulledOn)) return false;
    const a = s.admissions;
    const n = a.weeks.length;
    if (!n || !a.weeks.every((w) => isoDay(w) === w)) return false;
    for (const v of ["flu", "rsv", "covid"] as const) {
      if (a[v].length !== n || a[v].some((x) => count(x, 50_000) === null)) return false;
    }
    if (amount(a.reportingPct, 100.0001) === null) return false;
    const r = s.rates;
    if (!isoDay(r.weekEnding) || typeof r.season !== "string") return false;
    const nums = [...Object.values(r.combined), ...Object.values(r.under1)];
    if (nums.length !== 7 || nums.some((x) => amount(x, 10_000) === null)) return false;
    if (r.lastYear && (!isoDay(r.lastYear.weekEnding) || amount(r.lastYear.children, 10_000) === null)) {
      return false;
    }
    const f = s.fluDeaths;
    if (count(f.count, 2_000) === null || !isoDay(f.weekEnding) || !isFluViewReport(f.url)) return false;
    const d = s.allAgesDeaths;
    if (!isoDay(d.from) || !isoDay(d.to) || !isoDay(d.asOf)) return false;
    if ([d.flu, d.covid, d.pneumonia].some((x) => count(x, 10_000_000) === null)) return false;
    return true;
  } catch {
    return false;
  }
}

/** The newer of two snapshots, by their latest admissions week, then the day they were read. */
export function newerSnapshot(a: CounterSnapshot, b: CounterSnapshot | null): CounterSnapshot {
  if (!b) return a;
  const aw = a.admissions.weeks[a.admissions.weeks.length - 1];
  const bw = b.admissions.weeks[b.admissions.weeks.length - 1];
  if (aw !== bw) return aw > bw ? a : b;
  return a.pulledOn >= b.pulledOn ? a : b;
}
