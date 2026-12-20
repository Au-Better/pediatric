// A small, cookie-free visitor counter.
//
// Each real page view adds to today's totals in the VISITS database (Cloudflare D1).
// A visitor is counted once a day using a hash of today's random salt, their IP
// address and their browser's user agent. The IP address is never stored, and the
// salt and hashes are deleted when the day ends, so nobody can be followed from
// one day to the next. Only the daily totals, per-page counts, per-place counts
// (country, state or region, city, from Cloudflare's own lookup) and per-source
// counts (Google, Bing, another site, direct ...; see visitSources.ts) are kept,
// plus visit details: the hour (Albuquerque time), place, device kind, operating
// system and browser (see visitDevice.ts), with no version numbers or models.
//
// Jake's own devices, once marked with a one-time link, are counted apart from
// everyone else in "own_daily" (see ownVisits.ts). Nobody else gets a cookie.
//
// Crawlers and scripts are left out of those counts. Their page views are tallied
// separately in the "skipped" table, by reason and network, so it's easy to see
// what was left out and to check that no real people were.
//
// Bursts of one-page visits from many countries at once, with no link from another
// website, are left out too, and tallied in "skipped" with the reason "burst". To
// see a burst, a new visitor whose first page has no link from another website is
// held for an hour before being counted (see visitBursts.ts).
import { randomHex, sha256Hex, visitsDb, type D1Database } from "./d1";
import { isDataCenter } from "./dataCenters";
import {
  forgetOldHeldViews,
  holdView,
  settleHeldViews,
  type VisitFacts,
} from "./visitBursts";
import { countOwnVisit, OWN_VISITS_PATH } from "./ownVisits";
import { siteDay, siteTime } from "./siteTime";
import { deviceHeaders, visitDevice, type VisitDevice } from "./visitDevice";
import { UNKNOWN_SOURCE, visitSource, type VisitSource } from "./visitSources";

/**
 * Deletes a finished day's visitor codes from `table`, except for a day that still
 * has views held by the burst rule: those are counted later and need that day's
 * codes. So codes are deleted when the day is over, or about an hour later.
 */
function forgetFinishedDays(db: D1Database, table: string, day: string) {
  return db
    .prepare(
      `DELETE FROM ${table} WHERE day < ?1
       AND day NOT IN (SELECT day FROM held_views WHERE settled = 0 AND day IS NOT NULL)`,
    )
    .bind(day);
}

/** Crawlers, link previews, monitors and scripts: not people. */
const NOT_A_PERSON =
  /bot|crawl|spider|slurp|archiver|scan|monitor|uptime|headless|lighthouse|pagespeed|preview|curl|wget|python|httpclient|okhttp|go-http|java\/|node-fetch|undici|axios|facebookexternalhit|embedly|whatsapp|discord|slack|telegram|vercel|cloudflare/i;

/** Why a page view was left out of the counts. */
export type SkipReason =
  /** The browser says it's a crawler, link preview, monitor or script. */
  | "named_bot"
  /** It comes from a cloud or hosting network, not a home, work or phone one. */
  | "data_center"
  /** No preferred language: every everyday browser sends one, many scripts don't. */
  | "no_language";

/**
 * What this request is: null when it isn't a page view at all (not a page, an
 * error, a prefetch or a Studio preview), "person" when it's someone opening a
 * page, or the reason it looks automated.
 */
export function visitKind(
  request: Request,
  response: Response,
  url: URL,
): "person" | SkipReason | null {
  if (request.method !== "GET") return null;
  if (response.status !== 200) return null;
  if (!(response.headers.get("content-type") ?? "").includes("text/html"))
    return null;

  // Browser prefetches, and previews inside Sanity Studio, aren't visits.
  const purpose = `${request.headers.get("sec-purpose") ?? ""} ${request.headers.get("purpose") ?? ""}`;
  if (/prefetch|prerender/i.test(purpose)) return null;
  if (url.searchParams.has("sanity-preview-perspective")) return null;
  const referrer = request.headers.get("referer") ?? "";
  if (/\.sanity\.studio|sanity\.io/i.test(referrer)) return null;

  // The page that marks Jake's devices isn't part of the site's content.
  if (cleanPath(url.pathname) === OWN_VISITS_PATH) return null;

  const userAgent = request.headers.get("user-agent") ?? "";
  if (!userAgent || NOT_A_PERSON.test(userAgent)) return "named_bot";

  const { asn, organization } = visitNetwork(request);
  if (isDataCenter(asn, organization)) return "data_center";

  // Scripts that send a placeholder ("*") instead of a language count as none.
  const language = (request.headers.get("accept-language") ?? "").trim();
  if (!language || language === "*") return "no_language";

  return "person";
}

/** The network a request came from, as Cloudflare saw it (request.cf). */
export function visitNetwork(request: Request): {
  asn: number | undefined;
  organization: string;
} {
  const cf = (request as Request & { cf?: Record<string, unknown> }).cf;
  const asn =
    typeof cf?.asn === "number" && Number.isInteger(cf.asn)
      ? cf.asn
      : undefined;
  const organization =
    typeof cf?.asOrganization === "string"
      ? cf.asOrganization.trim().slice(0, 100)
      : "";
  return { asn, organization };
}

/** A network's number and name for the "skipped" table, like "AS16509 Amazon.com". */
export function networkLabel(request: Request): string {
  const { asn, organization } = visitNetwork(request);
  const label = [asn === undefined ? "" : `AS${asn}`, organization]
    .filter(Boolean)
    .join(" ");
  return label || "Unknown";
}

function cleanPath(pathname: string): string {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return path.slice(0, 200) || "/";
}

/** Where a visit came from, as Cloudflare saw it. Never more precise than a city. */
export interface VisitPlace {
  country: string;
  region: string;
  city: string;
}

const UNKNOWN = "Unknown";

function placePart(value: unknown): string {
  if (typeof value !== "string") return UNKNOWN;
  const text = value.trim().slice(0, 100);
  return text || UNKNOWN;
}

/**
 * The visitor's country, state or region, and city, from the location Cloudflare
 * attaches to each request (request.cf). Anything missing is "Unknown".
 */
export function visitPlace(request: Request): VisitPlace {
  const cf = (request as Request & { cf?: Record<string, unknown> }).cf;
  const code = placePart(cf?.country);
  // Cloudflare uses XX when it can't tell the country.
  const country =
    code === UNKNOWN || code.toUpperCase() === "XX"
      ? UNKNOWN
      : code.toUpperCase();
  return {
    country,
    region: placePart(cf?.region),
    city: placePart(cf?.city),
  };
}

/**
 * Counts one page view. A view from one of Jake's marked devices (a valid own-visit
 * token) goes into his own count only. Every other view, and any view whose token
 * isn't a marked device, is counted exactly as before: as a visit, or as skipped.
 */
export async function countPageView(
  request: Request,
  url: URL,
  kind: "person" | SkipReason,
  ownToken: string | null,
): Promise<void> {
  if (ownToken) {
    const db = visitsDb();
    if (db) {
      try {
        if (await countOwnVisit(db, ownToken, siteDay())) return;
      } catch (error) {
        // If the own count can't be reached, count the view like anyone's.
        console.error("Own visit counter failed", error);
      }
    }
  }
  if (kind === "person") await countVisit(request, url);
  else await countSkipped(request, kind);
}

/**
 * Adds one page view (and the visitor, if new today) to today's totals, or holds
 * it for the burst rule (visitBursts.ts), which counts it about an hour later.
 */
export async function countVisit(request: Request, url: URL): Promise<void> {
  const db = visitsDb();
  if (!db) return;

  // The day and hour come from the same moment, so they always agree.
  const now = Date.now();
  const { day, hour } = siteTime(new Date(now));
  const [, saltResult] = await db.batch([
    db
      .prepare(
        "INSERT INTO salts (day, salt) VALUES (?1, ?2) ON CONFLICT(day) DO NOTHING",
      )
      .bind(day, randomHex(32)),
    db.prepare("SELECT salt FROM salts WHERE day = ?1").bind(day),
  ]);
  const salt = saltResult?.results[0]?.salt;
  if (typeof salt !== "string") return;

  const ip = request.headers.get("cf-connecting-ip") ?? "";
  const userAgent = request.headers.get("user-agent") ?? "";
  const hash = await sha256Hex(`${salt}|${ip}|${userAgent}`);

  const facts: VisitFacts = {
    day,
    hour,
    hash,
    path: cleanPath(url.pathname),
    place: visitPlace(request),
    source: visitSource(request.headers.get("referer"), url.hostname),
    device: visitDevice(deviceHeaders(request)),
  };

  // If the hold can't be reached, count the view at once, as before the burst rule.
  let held = false;
  try {
    held = await holdView(db, now, facts, networkLabel(request));
  } catch (error) {
    console.error("Burst hold failed", error);
  }
  if (!held) await recordVisit(db, facts);

  // Count anyone held long enough. The schedule in worker.ts does this too, every
  // five minutes, so held views are counted even when nobody visits.
  try {
    await settleHeldViews(db, now, recordVisit);
  } catch (error) {
    console.error("Burst settle failed", error);
  }
}

/**
 * Counts held views that have waited long enough, deletes old held rows, and
 * deletes visitor codes of finished days. Run every five minutes (worker.ts).
 */
export async function settleVisits(now: number = Date.now()): Promise<void> {
  const db = visitsDb();
  if (!db) return;
  await settleHeldViews(db, now, recordVisit);
  await forgetOldHeldViews(db, now);
  const day = siteDay(new Date(now));
  await db.batch([
    forgetFinishedDays(db, "visitors", day),
    forgetFinishedDays(db, "location_visitors", day),
    forgetFinishedDays(db, "source_visitors", day),
    forgetFinishedDays(db, "detail_visitors", day),
    db.prepare("DELETE FROM salts WHERE day < ?1").bind(day),
  ]);
}

/**
 * Adds one page view to every total: the day, the page, the place, the source and
 * the visit details. The visitor counts once a day (once a day per place and per
 * source), by their code. Used for views counted at once and for held views.
 */
export async function recordVisit(
  db: D1Database,
  facts: VisitFacts,
): Promise<void> {
  const { day, hour, hash, path, place, source, device } = facts;

  await db.batch([
    db
      .prepare("INSERT OR IGNORE INTO visitors (day, hash) VALUES (?1, ?2)")
      .bind(day, hash),
    db
      .prepare(
        `INSERT INTO daily (day, visitors, page_views) VALUES (?1, 1, 1)
         ON CONFLICT(day) DO UPDATE SET
           page_views = page_views + 1,
           visitors = (SELECT COUNT(*) FROM visitors WHERE day = ?1)`,
      )
      .bind(day),
    db
      .prepare(
        `INSERT INTO pages (day, path, views) VALUES (?1, ?2, 1)
         ON CONFLICT(day, path) DO UPDATE SET views = views + 1`,
      )
      .bind(day, path),
    // Finished days' codes are no longer needed: forget them.
    forgetFinishedDays(db, "visitors", day),
    db.prepare("DELETE FROM salts WHERE day < ?1").bind(day),
  ]);

  // Places are counted separately, so a problem here never loses the totals above.
  try {
    await countPlace(db, day, hash, place);
  } catch (error) {
    console.error("Visitor place counter failed", error);
  }

  // Sources too, so a problem here never loses the totals or places above.
  try {
    await countSource(db, day, hash, source);
  } catch (error) {
    console.error("Visitor source counter failed", error);
  }

  // Details too, so a problem here never loses anything above.
  try {
    await countDetails(db, day, hour, hash, place, device);
  } catch (error) {
    console.error("Visitor detail counter failed", error);
  }
}

/**
 * Adds one page view to the visit details for this hour, place, device and browser.
 * A visitor counts there once a day per place: in the hour of their first page view
 * from that place. So for any place, the visitors across all hours add up to that
 * place's visitors in the "locations" table.
 *
 * The visitor check comes before the visitor is noted, in one batch, which D1 runs
 * as a single transaction, so two page views at once can't both count as new.
 */
async function countDetails(
  db: D1Database,
  day: string,
  hour: number,
  hash: string,
  place: VisitPlace,
  device: VisitDevice,
): Promise<void> {
  const { country, region, city } = place;
  await db.batch([
    db
      .prepare(
        `INSERT INTO visit_details
           (day, hour, country, region, city, device, system, browser, visitors, page_views)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8,
           CASE WHEN EXISTS (
             SELECT 1 FROM detail_visitors
             WHERE day = ?1 AND hash = ?9 AND country = ?3 AND region = ?4 AND city = ?5
           ) THEN 0 ELSE 1 END,
           1)
         ON CONFLICT(day, hour, country, region, city, device, system, browser) DO UPDATE SET
           visitors = visitors + excluded.visitors,
           page_views = page_views + 1`,
      )
      .bind(
        day,
        hour,
        country,
        region,
        city,
        device.device,
        device.system,
        device.browser,
        hash,
      ),
    db
      .prepare(
        `INSERT OR IGNORE INTO detail_visitors (day, hash, country, region, city)
         VALUES (?1, ?2, ?3, ?4, ?5)`,
      )
      .bind(day, hash, country, region, city),
    // Finished days' detail codes are no longer needed: forget them.
    forgetFinishedDays(db, "detail_visitors", day),
  ]);
}

/** Adds one page view (and the visitor, if new to this place today) to the place's totals. */
async function countPlace(
  db: D1Database,
  day: string,
  hash: string,
  place: VisitPlace,
): Promise<void> {
  const { country, region, city } = place;
  await db.batch([
    db
      .prepare(
        `INSERT OR IGNORE INTO location_visitors (day, hash, country, region, city)
         VALUES (?1, ?2, ?3, ?4, ?5)`,
      )
      .bind(day, hash, country, region, city),
    db
      .prepare(
        `INSERT INTO locations (day, country, region, city, visitors, page_views)
         VALUES (?1, ?2, ?3, ?4, 1, 1)
         ON CONFLICT(day, country, region, city) DO UPDATE SET
           page_views = page_views + 1,
           visitors = (SELECT COUNT(*) FROM location_visitors
                       WHERE day = ?1 AND country = ?2 AND region = ?3 AND city = ?4)`,
      )
      .bind(day, country, region, city),
    // Finished days' per-place codes are no longer needed: forget them.
    forgetFinishedDays(db, "location_visitors", day),
  ]);
}

/**
 * Adds one page view (and the visitor, if new to this source today) to the
 * source's totals. A click from one of the site's own pages (source null) counts
 * toward whatever first brought this visitor today; if that wasn't seen (they
 * arrived before midnight, or before sources were counted), it counts as unknown.
 */
async function countSource(
  db: D1Database,
  day: string,
  hash: string,
  found: VisitSource | null,
): Promise<void> {
  let source = found;
  if (!source) {
    const [first] = await db.batch([
      db
        .prepare(
          `SELECT kind, source FROM source_visitors
           WHERE day = ?1 AND hash = ?2 ORDER BY rowid LIMIT 1`,
        )
        .bind(day, hash),
    ]);
    const row = first?.results[0];
    source =
      typeof row?.kind === "string" && typeof row?.source === "string"
        ? { kind: row.kind as VisitSource["kind"], source: row.source }
        : UNKNOWN_SOURCE;
  }

  const { kind, source: name } = source;
  await db.batch([
    db
      .prepare(
        `INSERT OR IGNORE INTO source_visitors (day, hash, kind, source)
         VALUES (?1, ?2, ?3, ?4)`,
      )
      .bind(day, hash, kind, name),
    db
      .prepare(
        `INSERT INTO sources (day, kind, source, visitors, page_views)
         VALUES (?1, ?2, ?3, 1, 1)
         ON CONFLICT(day, kind, source) DO UPDATE SET
           page_views = page_views + 1,
           visitors = (SELECT COUNT(*) FROM source_visitors
                       WHERE day = ?1 AND kind = ?2 AND source = ?3)`,
      )
      .bind(day, kind, name),
    // Finished days' per-source codes are no longer needed: forget them.
    forgetFinishedDays(db, "source_visitors", day),
  ]);
}

/**
 * Adds one page view to today's tally of views left out, by reason and network.
 * Nothing about the visitor is kept: no IP address, browser or hash.
 */
export async function countSkipped(
  request: Request,
  reason: SkipReason,
): Promise<void> {
  const db = visitsDb();
  if (!db) return;

  await db.batch([
    db
      .prepare(
        `INSERT INTO skipped (day, reason, network, views) VALUES (?1, ?2, ?3, 1)
         ON CONFLICT(day, reason, network) DO UPDATE SET views = views + 1`,
      )
      .bind(siteDay(), reason, networkLabel(request)),
  ]);
}
