// The site's one weekly pull of CDC numbers. src/worker.ts runs runWeeklyPulls() on the schedule
// in wrangler.jsonc (Fridays, after CDC posts its weekly reports). Each pull saves its newest
// numbers in the cdc_weekly table of the VISITS database, and pages read the newest saved row
// for their source. When CDC can't be reached, or its numbers look wrong, the row from the week
// before stays, so a page never goes blank.
//
// To add another weekly CDC pull (such as the respiratory virus counter), add a function to
// PULLS below that saves under its own source name, and read it with latestWeekly().

import { visitsDb, type D1Database } from "../d1";
import { checkFluViewReport, fetchLatestFluViewReport, type FluViewReport } from "./fluview";

type Outcome = "saved" | "same" | "kept" | "failed";

/** The newest saved row for a source, parsed, or null (no row, no database, or bad JSON). */
export async function latestWeekly<T>(source: string, db = visitsDb()): Promise<T | null> {
  if (!db) return null;
  try {
    const [res] = await db.batch([
      db
        .prepare("SELECT payload FROM cdc_weekly WHERE source = ? ORDER BY week_ending DESC LIMIT 1")
        .bind(source),
    ]);
    const payload = res?.results?.[0]?.payload;
    return typeof payload === "string" ? (JSON.parse(payload) as T) : null;
  } catch {
    return null;
  }
}

async function save(db: D1Database, source: string, weekEnding: string, payload: unknown) {
  await db.batch([
    db
      .prepare(
        "INSERT OR REPLACE INTO cdc_weekly (source, week_ending, payload, fetched_at) VALUES (?, ?, ?, ?)",
      )
      .bind(source, weekEnding, JSON.stringify(payload), new Date().toISOString()),
  ]);
}

async function log(db: D1Database, source: string, outcome: Outcome, detail: string) {
  await db.batch([
    db
      .prepare("INSERT INTO cdc_pull_log (ran_at, source, outcome, detail) VALUES (?, ?, ?, ?)")
      .bind(new Date().toISOString(), source, outcome, detail.slice(0, 500)),
    db
      .prepare("DELETE FROM cdc_pull_log WHERE ran_at < ?")
      .bind(new Date(Date.now() - 366 * 86_400_000).toISOString()),
  ]);
}

/** CDC's weekly flu report, for the flu season page's "This season so far" box. */
export const FLUVIEW = "fluview";

export type SavedFluView = FluViewReport & { deathsCarried?: true };

async function pullFluView(db: D1Database, fetcher: typeof fetch): Promise<[Outcome, string]> {
  const prev = await latestWeekly<SavedFluView>(FLUVIEW, db);
  const next = await fetchLatestFluViewReport(fetcher, prev ?? undefined);
  if (!next) return ["failed", "no weekly report could be read"];
  if (prev && next.weekEnding === prev.weekEnding) return ["same", `still week ending ${next.weekEnding}`];
  const today = new Date().toISOString().slice(0, 10);
  const checked = checkFluViewReport(next, prev, today);
  if (!checked.ok) return ["kept", checked.reason];
  await save(db, FLUVIEW, checked.report.weekEnding, checked.report);
  return ["saved", `week ending ${checked.report.weekEnding}${checked.report.deathsCarried ? ", child deaths carried from the week before" : ""}`];
}

const PULLS: Record<string, (db: D1Database, fetcher: typeof fetch) => Promise<[Outcome, string]>> = {
  [FLUVIEW]: pullFluView,
};

/** Runs every weekly pull. One failing doesn't stop the others. */
export async function runWeeklyPulls(fetcher: typeof fetch = fetch, db = visitsDb()): Promise<void> {
  if (!db) return;
  for (const [source, pull] of Object.entries(PULLS)) {
    let outcome: Outcome;
    let detail: string;
    try {
      [outcome, detail] = await pull(db, fetcher);
    } catch (err) {
      [outcome, detail] = ["failed", err instanceof Error ? err.message : String(err)];
    }
    console.log(`weekly pull ${source}: ${outcome} (${detail})`);
    try {
      await log(db, source, outcome, detail);
    } catch {
      // Logging is only for checking; the pull itself is done.
    }
  }
}
