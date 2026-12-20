// The burst rule: leaves out of the visitor counts bursts of one-page visits from
// many countries at once, none of them following a link from another website.
//
// Why: some programs read a site through many home internet connections at once,
// often in many countries, so each page they open looks like a new visitor with an
// everyday browser. The rest of the bot filter (visits.ts) can't catch them, because
// it looks at one page view at a time. On Dec 18 and Dec 19, 2026, two such bursts
// (8 and 26 "visitors", one page each, from 6 and 17 countries, within a few hours
// of midnight Albuquerque time) were counted as real people.
//
// How: a new visitor whose first page has no link from another website is held in
// the "held_views" table for an hour (HOLD_MS) before being counted. Then:
//   - a visitor who opened two or more pages is counted, at the hour of each view;
//   - a one-page visitor is a burst when, within an hour either side, at least
//     BURST_MIN_VISITORS such one-page visitors arrived from at least
//     BURST_MIN_COUNTRIES countries. Their view goes into the "skipped" tally with
//     the reason "burst", like any other left-out view, by network;
//   - everyone else is counted, at the hour they visited.
// Visitors who arrive by a link from another website (Google, Facebook ...), and
// anyone already counted today, are never held: they're counted at once.
//
// What it can't tell apart, since the counter keeps no IP addresses or cookies: a
// real person who opens one page, with no link from another site, during a burst
// (most likely between midnight and 5 AM, when the two bursts so far came) is left
// out with the burst. A burst that opens two or more pages per connection, or that
// comes from one or two countries, or fewer than 4 connections in two hours, is
// still counted.
//
// Nothing new is kept for long: a held view's details (page, place, device, network)
// are cleared as soon as it's settled, and the rest (the daily visitor code, the
// time and the country) is deleted a little over two hours later.
import type { D1Database } from "./d1";
import type { VisitDevice } from "./visitDevice";
import type { SourceKind, VisitSource } from "./visitSources";

/** How far apart, either way, visits of one burst can be. */
export const BURST_WINDOW_MS = 60 * 60 * 1000;
/** How many one-page visitors it takes, within the window, to make a burst. */
export const BURST_MIN_VISITORS = 4;
/** How many different countries they must come from (an unknown country doesn't count). */
export const BURST_MIN_COUNTRIES = 3;
/** How long a held view waits: long enough to see the window after it. */
export const HOLD_MS = BURST_WINDOW_MS;
/** How long a settled view's code, time and country are kept, to judge later visitors. */
export const KEEP_MS = HOLD_MS + BURST_WINDOW_MS + 15 * 60 * 1000;

/** Everything the counter needs to count one page view. */
export interface VisitFacts {
  /** Albuquerque-time day (YYYY-MM-DD) and hour (0 to 23) of the view. */
  day: string;
  hour: number;
  /** Today's anonymous visitor code (see visits.ts). */
  hash: string;
  path: string;
  place: { country: string; region: string; city: string };
  /** Where the view came from, or null for a click from one of the site's own pages. */
  source: VisitSource | null;
  device: VisitDevice;
}

/** Counts one page view in every total (visits.ts recordVisit). */
export type RecordVisit = (db: D1Database, facts: VisitFacts) => Promise<void>;

/**
 * Whether a new visitor's first page could be the start of a burst: no link from
 * another website. That's no referrer at all, a referrer that can't be read, or a
 * page of the site itself (which a visitor can't have clicked from if they haven't
 * been seen today: the Dec 19 burst came this way).
 */
export function mightBeBurst(source: VisitSource | null): boolean {
  return source === null || source.kind === "direct" || source.kind === "unknown";
}

/** One visitor who was held: when they arrived, from where, and how many pages they opened. */
export interface Arrival {
  hash: string;
  /** When their first held page was viewed, in milliseconds since 1970 (UTC). */
  at: number;
  country: string;
  views: number;
}

/**
 * Whether this visitor is part of a burst: they opened one page, and within
 * BURST_WINDOW_MS either side at least BURST_MIN_VISITORS one-page visitors (them
 * included) arrived from at least BURST_MIN_COUNTRIES known countries.
 */
export function isBurst(visitor: Arrival, arrivals: readonly Arrival[]): boolean {
  if (visitor.views !== 1) return false;
  const near = new Map<string, Arrival>([[visitor.hash, visitor]]);
  for (const other of arrivals)
    if (other.views === 1 && Math.abs(other.at - visitor.at) <= BURST_WINDOW_MS)
      near.set(other.hash, other);
  const countries = new Set(
    [...near.values()].map((a) => a.country).filter((c) => c && c !== "Unknown"),
  );
  return near.size >= BURST_MIN_VISITORS && countries.size >= BURST_MIN_COUNTRIES;
}

/**
 * Holds this page view instead of counting it, when it's from a visitor already held,
 * or from a new visitor (not counted today) whose page has no link from another
 * website. Returns true when it was held. One statement, so the check and the hold
 * can't be split by another view.
 */
export async function holdView(
  db: D1Database,
  at: number,
  facts: VisitFacts,
  network: string,
): Promise<boolean> {
  const { day, hour, hash, path, place, source, device } = facts;
  const [result] = await db.batch([
    db
      .prepare(
        `INSERT INTO held_views
           (at, hash, country, day, hour, path, region, city,
            source_kind, source, device, system, browser, network)
         SELECT ?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14
         WHERE EXISTS (SELECT 1 FROM held_views WHERE hash = ?2 AND settled = 0)
            OR (?15 = 1 AND NOT EXISTS (SELECT 1 FROM visitors WHERE day = ?4 AND hash = ?2))
         RETURNING id`,
      )
      .bind(
        at,
        hash,
        place.country,
        day,
        hour,
        path,
        place.region,
        place.city,
        source?.kind ?? null,
        source?.source ?? null,
        device.device,
        device.system,
        device.browser,
        network,
        mightBeBurst(source) ? 1 : 0,
      ),
  ]);
  return (result?.results.length ?? 0) > 0;
}

interface HeldRow {
  id: number;
  at: number;
  day: string;
  hour: number;
  path: string;
  country: string;
  region: string;
  city: string;
  source_kind: string | null;
  source: string | null;
  device: string;
  system: string;
  browser: string;
  network: string;
}

function factsOf(row: HeldRow, hash: string): VisitFacts {
  return {
    day: row.day,
    hour: Number(row.hour),
    hash,
    path: row.path,
    place: { country: row.country, region: row.region, city: row.city },
    source:
      row.source_kind === null
        ? null
        : { kind: row.source_kind as SourceKind, source: String(row.source) },
    device: {
      device: row.device as VisitDevice["device"],
      system: row.system,
      browser: row.browser,
    },
  };
}

/**
 * Settles every visitor held for HOLD_MS or longer: counts them with `record`, or
 * tallies their view as a burst. Safe to run from two places at once: each visitor's
 * views are claimed in one statement, so only one run settles them.
 */
export async function settleHeldViews(
  db: D1Database,
  now: number,
  record: RecordVisit,
): Promise<void> {
  const [dueResult] = await db.batch([
    db
      .prepare(
        `SELECT hash, MIN(at) AS first_at FROM held_views WHERE settled = 0
         GROUP BY hash HAVING MIN(at) <= ?1 ORDER BY first_at`,
      )
      .bind(now - HOLD_MS),
  ]);
  const due = dueResult?.results ?? [];
  if (due.length === 0) return;

  // Every held visitor still on record, with their first page's time and country.
  // (SQLite gives the country of the row that has the earliest time.)
  const [arrivalResult] = await db.batch([
    db.prepare(
      `SELECT hash, MIN(at) AS at, country, COUNT(*) AS views,
              MAX(settled) AS any_settled
       FROM held_views GROUP BY hash`,
    ),
  ]);
  const rows = arrivalResult?.results ?? [];
  const arrivals: Arrival[] = rows.map((r) => ({
    hash: String(r.hash),
    at: Number(r.at),
    country: String(r.country),
    views: Number(r.views),
  }));
  const settledBefore = new Set(
    rows.filter((r) => Number(r.any_settled) === 1).map((r) => String(r.hash)),
  );

  for (const item of due) {
    const hash = String(item.hash);
    const visitor = arrivals.find((a) => a.hash === hash);
    if (!visitor) continue;

    const [claimed, counted] = await db.batch([
      db
        .prepare(
          `UPDATE held_views SET settled = 1 WHERE hash = ?1 AND settled = 0
           RETURNING id, at, day, hour, path, country, region, city,
                     source_kind, source, device, system, browser, network`,
        )
        .bind(hash),
      // Counted already today (a view that came in at the very moment of the hold)?
      db
        .prepare("SELECT 1 FROM visitors WHERE hash = ?1 LIMIT 1")
        .bind(hash),
    ]);
    const views = ((claimed?.results ?? []) as unknown as HeldRow[]).sort(
      (a, b) => Number(a.at) - Number(b.at) || Number(a.id) - Number(b.id),
    );
    if (views.length === 0) continue; // Another run settled them.

    // A visitor partly settled before, or already counted, is a real visit or a
    // returning one: never a new burst.
    const burst =
      !settledBefore.has(hash) &&
      (counted?.results.length ?? 0) === 0 &&
      isBurst(visitor, arrivals);

    let done = 0;
    try {
      for (const view of views) {
        if (burst) {
          await db.batch([
            db
              .prepare(
                `INSERT INTO skipped (day, reason, network, views) VALUES (?1, 'burst', ?2, 1)
                 ON CONFLICT(day, reason, network) DO UPDATE SET views = views + 1`,
              )
              .bind(view.day, view.network || "Unknown"),
          ]);
        } else {
          await record(db, factsOf(view, hash));
        }
        done += 1;
      }
    } catch (error) {
      // Put back what wasn't counted, so the next run counts it.
      const left = views.slice(done).map((v) => Number(v.id));
      await db.batch([
        db
          .prepare(
            `UPDATE held_views SET settled = 0
             WHERE id IN (SELECT value FROM json_each(?1))`,
          )
          .bind(JSON.stringify(left)),
      ]);
      throw error;
    }

    // Settled: forget the details, keep only the code, time and country for a while.
    await db.batch([
      db
        .prepare(
          `UPDATE held_views SET day = NULL, hour = NULL, path = NULL, region = NULL,
             city = NULL, source_kind = NULL, source = NULL, device = NULL,
             system = NULL, browser = NULL, network = NULL
           WHERE hash = ?1 AND settled = 1`,
        )
        .bind(hash),
    ]);
  }
}

/** Deletes settled views older than KEEP_MS. */
export async function forgetOldHeldViews(db: D1Database, now: number): Promise<void> {
  await db.batch([
    db
      .prepare("DELETE FROM held_views WHERE settled = 1 AND at < ?1")
      .bind(now - KEEP_MS),
  ]);
}
