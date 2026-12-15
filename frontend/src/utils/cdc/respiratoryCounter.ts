// Reads the CDC's newest numbers for the respiratory virus counter (the families page "Flu, RSV
// and COVID-19 this season", data/respiratoryCounter.ts).
//
// utils/cdc/weekly.ts runs this in the site's one weekly CDC pull (Fridays, wrangler.jsonc),
// right after the FluView pull, and saves the result in cdc_weekly under COUNTER. Three public
// CDC data sets are read here (no key or account needed); children's flu deaths come from the
// FluView report that pull has just saved. Each part is checked on its own
// (respiratoryCounterParse.ts). A part that can't be read, fails a check or would go backward
// keeps its last good numbers, so the page never shows half-read or odd numbers.
import type { CounterSnapshot } from "../../data/respiratoryCounter";
import {
  addDays,
  fluDeathsFromReport,
  type FluViewDeathsInput,
  isSnapshot,
  NHSN_FIELDS,
  NHSN_REPORTING_FIELDS,
  parseAdmissions,
  parseAllAgesDeaths,
  parseRates,
  respnetSeason,
} from "./respiratoryCounterParse";

/** The counter's source name in cdc_weekly. */
export const COUNTER = "respiratoryCounter";

type Fetcher = (url: string, init?: RequestInit) => Promise<Response>;
type Row = Record<string, unknown>;

const SODA = "https://data.cdc.gov/resource";

const query = (dataset: string, params: Record<string, string>): string =>
  `${SODA}/${dataset}.json?${new URLSearchParams(params).toString()}`;

async function getRows(fetcher: Fetcher, url: string): Promise<Row[]> {
  const response = await fetcher(url, {
    headers: { accept: "application/json" },
    signal: AbortSignal.timeout(20_000),
  });
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  const data: unknown = await response.json();
  if (!Array.isArray(data)) throw new Error(`${url} didn't send a list`);
  return data as Row[];
}

/** NHSN (ua7e-t2fy): the newest season's weekly rows for the whole country. */
async function fetchAdmissionRows(fetcher: Fetcher): Promise<Row[]> {
  const rows = await getRows(
    fetcher,
    query("ua7e-t2fy", {
      jurisdiction: "USA",
      $select: ["weekendingdate", "respseason", ...Object.values(NHSN_FIELDS), ...NHSN_REPORTING_FIELDS].join(","),
      $order: "weekendingdate DESC",
      $limit: "60",
    }),
  );
  const season = rows[0]?.respseason;
  return rows.filter((r) => r.respseason === season);
}

const RESPNET_FILTER =
  "state='Overall' AND race='All' AND sex='All' AND rate_type='Observed' AND data_type='Cumulative Rate'";

/** RESP-NET (kvib-3txy): the newest week of this season's rates, and the same week a year earlier. */
async function fetchRates(fetcher: Fetcher, nhsnSeason: string): Promise<CounterSnapshot["rates"]> {
  const season = respnetSeason(nhsnSeason);
  // "date" is plain text (YYYY-MM-DD), so it sorts and compares as text.
  const newest = await getRows(
    fetcher,
    query("kvib-3txy", {
      $select: "date",
      $where: `season='${season}' AND surveillance_network='Combined' AND age_category='Pediatrics' AND ${RESPNET_FILTER}`,
      $order: "date DESC",
      $limit: "1",
    }),
  );
  const weekEnding = typeof newest[0]?.date === "string" ? newest[0].date.slice(0, 10) : "";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(weekEnding)) throw new Error("RESP-NET rates: no newest week");
  const lastYearWeek = addDays(weekEnding, -364);
  const [y1, y2] = season.split("-").map(Number);
  const lastSeason = `${y1 - 1}-${String(y2 - 1).padStart(2, "0")}`;
  const [thisWeek, lastYear] = await Promise.all([
    getRows(fetcher, query("kvib-3txy", { $where: `date='${weekEnding}' AND season='${season}' AND ${RESPNET_FILTER}`, $limit: "1000" })),
    getRows(fetcher, query("kvib-3txy", { $where: `date='${lastYearWeek}' AND season='${lastSeason}' AND ${RESPNET_FILTER}`, $limit: "1000" })),
  ]);
  return parseRates(thisWeek, lastYear, season, weekEnding, lastYearWeek);
}

/** NCHS (r8kw-7aab): this season's weekly deaths for the whole country, all ages. */
async function fetchAllAgesDeaths(fetcher: Fetcher, from: string): Promise<CounterSnapshot["allAgesDeaths"]> {
  const rows = await getRows(
    fetcher,
    query("r8kw-7aab", {
      state: "United States",
      $where: `week_ending_date > '${from}T00:00:00.000'`,
      $order: "week_ending_date",
      $limit: "100",
    }),
  );
  return parseAllAgesDeaths(rows, from);
}

const lastOf = (list: string[]): string => list[list.length - 1];
const message = (error: unknown): string => (error instanceof Error ? error.message : String(error));

/**
 * Builds this week's counter numbers on top of `previous` (the last saved numbers, or the
 * bundled ones). `fluView` is the newest saved FluView report. Returns the new numbers and the
 * parts that kept their old numbers, with why.
 */
export async function buildCounterSnapshot(
  previous: CounterSnapshot,
  fluView: FluViewDeathsInput | null,
  fetcher: Fetcher,
  today: string,
): Promise<{ snapshot: CounterSnapshot; kept: string[] }> {
  const kept: string[] = [];

  let admissions = previous.admissions;
  try {
    const fresh = parseAdmissions(await fetchAdmissionRows(fetcher), today);
    const older =
      fresh.season < admissions.season ||
      (fresh.season === admissions.season && lastOf(fresh.weeks) < lastOf(admissions.weeks));
    if (older) kept.push(`NHSN admissions: week ${lastOf(fresh.weeks)} is older than the saved one`);
    else admissions = fresh;
  } catch (error) {
    kept.push(message(error));
  }

  let rates = previous.rates;
  try {
    const fresh = await fetchRates(fetcher, admissions.season);
    if (fresh.season === rates.season && fresh.weekEnding < rates.weekEnding) {
      kept.push(`RESP-NET rates: week ${fresh.weekEnding} is older than the saved one`);
    } else rates = fresh;
  } catch (error) {
    kept.push(message(error));
  }

  let fluDeaths = previous.fluDeaths;
  const freshDeaths = fluDeathsFromReport(fluView);
  if (!freshDeaths) {
    kept.push("FluView: no new count of children's flu deaths");
  } else if (
    freshDeaths.season < fluDeaths.season ||
    (freshDeaths.season === fluDeaths.season && freshDeaths.weekEnding < fluDeaths.weekEnding)
  ) {
    kept.push(`FluView: week ${freshDeaths.week} is older than the saved one`);
  } else if (freshDeaths.season === fluDeaths.season && freshDeaths.count < fluDeaths.count) {
    // A season's count only grows; a smaller one means the report was misread.
    kept.push(`FluView: count ${freshDeaths.count} is lower than the saved ${fluDeaths.count}`);
  } else fluDeaths = freshDeaths;

  let allAgesDeaths = previous.allAgesDeaths;
  try {
    const fresh = await fetchAllAgesDeaths(fetcher, addDays(admissions.weeks[0], -6));
    if (fresh.from === allAgesDeaths.from && fresh.to < allAgesDeaths.to) {
      kept.push(`NCHS deaths: week ${fresh.to} is older than the saved one`);
    } else allAgesDeaths = fresh;
  } catch (error) {
    kept.push(message(error));
  }

  const snapshot: CounterSnapshot = { pulledOn: today, admissions, rates, fluDeaths, allAgesDeaths };
  if (!isSnapshot(snapshot)) throw new Error("the new numbers failed the final check");
  return { snapshot, kept };
}

/** Whether two snapshots hold the same numbers (the day they were read aside). */
export function sameNumbers(a: CounterSnapshot, b: CounterSnapshot): boolean {
  return JSON.stringify({ ...a, pulledOn: "" }) === JSON.stringify({ ...b, pulledOn: "" });
}
