// The site's one weekly pull of CDC numbers. src/worker.ts runs runWeeklyPulls() on the schedule
// in wrangler.jsonc (Fridays at 23:00 UTC, after CDC posts its weekly reports). Each pull saves its newest
// numbers in the cdc_weekly table of the VISITS database, and pages read the newest saved row
// for their source. When CDC can't be reached, or its numbers look wrong, the row from the week
// before stays, so a page never goes blank.
//
// To add another weekly CDC pull, add a function to PULLS below that saves under its own source
// name, and read it with latestWeekly(). The respiratory virus counter is one (COUNTER).

import { visitsDb, type D1Database } from "../d1";
import { checkFluViewReport, fetchLatestFluViewReport, type FluViewReport } from "./fluview";
import { buildCounterSnapshot, COUNTER, sameNumbers } from "./respiratoryCounter";
import { isSnapshot, newerSnapshot } from "./respiratoryCounterParse";
import { FALLBACK_SNAPSHOT, type CounterSnapshot } from "../../data/respiratoryCounter";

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
  const tried: string[] = [];
  const today = new Date().toISOString().slice(0, 10);
  const next = await fetchLatestFluViewReport(fetcher, prev ?? undefined, today, tried);
  if (!next) {
    // With a week saved, newer week pages that don't exist yet (404) just mean CDC hasn't posted.
    const notYet = tried.every((t) => / HTTP 404$| not a weekly report/.test(t));
    if (prev && notYet) return ["same", `still week ending ${prev.weekEnding}; ${tried.join("; ")}`];
    return ["failed", `no weekly report could be read: ${tried.join("; ")}`];
  }
  if (prev && next.weekEnding === prev.weekEnding) return ["same", `still week ending ${next.weekEnding}`];
  const checked = checkFluViewReport(next, prev, today);
  if (!checked.ok) return ["kept", checked.reason];
  await save(db, FLUVIEW, checked.report.weekEnding, checked.report);
  return ["saved", `week ending ${checked.report.weekEnding}${checked.report.deathsCarried ? ", child deaths carried from the week before" : ""}`];
}

/** The respiratory virus counter's numbers (utils/cdc/respiratoryCounter.ts), saved under COUNTER. */
export async function latestCounter(db = visitsDb()): Promise<CounterSnapshot> {
  const saved = await latestWeekly<unknown>(COUNTER, db);
  return newerSnapshot(FALLBACK_SNAPSHOT, isSnapshot(saved) ? saved : null);
}

async function pullRespiratoryCounter(db: D1Database, fetcher: typeof fetch): Promise<[Outcome, string]> {
  const prev = await latestCounter(db);
  const fluView = await latestWeekly<SavedFluView>(FLUVIEW, db);
  const today = new Date().toISOString().slice(0, 10);
  const { snapshot, kept } = await buildCounterSnapshot(prev, fluView, fetcher, today);
  const why = kept.length ? `; kept: ${kept.join("; ")}` : "";
  const saved = await latestWeekly<unknown>(COUNTER, db);
  if (saved && sameNumbers(snapshot, prev)) return ["same", `no newer numbers${why}`];
  const week = snapshot.admissions.weeks[snapshot.admissions.weeks.length - 1];
  await save(db, COUNTER, week, snapshot);
  return ["saved", `admissions through ${week}${why}`];
}

// Run in this order: the counter takes children's flu deaths from the FluView report saved just before it.
const PULLS: Record<string, (db: D1Database, fetcher: typeof fetch) => Promise<[Outcome, string]>> = {
  [FLUVIEW]: pullFluView,
  [COUNTER]: pullRespiratoryCounter,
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
