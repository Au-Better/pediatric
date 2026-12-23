// Reads CDC's weekly flu report (FluView, "Weekly US Influenza Surveillance Report: Key Updates")
// for the "This season so far" box on the flu season page.
//
// CDC publishes one page a week, usually on Friday, at
// https://www.cdc.gov/fluview/surveillance/<year>-week-<NN>.html. In a browser,
// https://www.cdc.gov/fluview/surveillance/index.html leads to the newest one, but only by a
// script: fetched from a server it is an empty page. So the week pages themselves are tried too,
// newest first, worked out from today's date (see candidateUrls). The page has no
// data feed for these facts, so they are read from the page's own sentences. Each fact is read
// on its own and left out when its sentence isn't found, so a reworded sentence drops one line
// of the box instead of showing something wrong. Only the week and the summary are required.

export interface FluViewReport {
  /** MMWR week number, 1 to 53. */
  week: number;
  /** MMWR year of that week (week 1 can end in early January). */
  mmwrYear: number;
  /** Saturday the week ends, as YYYY-MM-DD. */
  weekEnding: string;
  /** The flu season, such as "2026-27" (week 40 through week 39 of the next year). */
  season: string;
  /** The page it was read from. */
  url: string;
  /** The day CDC last reviewed the page, as YYYY-MM-DD, when the page says. */
  reviewed?: string;
  /** CDC's own one-sentence summary ("What to know"). */
  summary: string;
  /** Influenza A viruses subtyped by public health labs this week, and the most common subtype. */
  subtyped?: { total: number; top: string; topCount: number; second?: string };
  /** Influenza A and B viruses reported by public health labs this week. */
  types?: { a: number; b: number };
  /** True when CDC says most viruses it characterized are antigenically similar to the vaccine's. */
  vaccineMatch?: true;
  /** Flu deaths in children reported for this season. */
  pediatricDeaths?: { season: number; thisWeek?: number };
}

const BASE = "https://www.cdc.gov/fluview/surveillance/";

const MONTHS = [
  "january", "february", "march", "april", "may", "june",
  "july", "august", "september", "october", "november", "december",
];

const NUMBER_WORDS: Record<string, number> = {
  no: 0, zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8,
  nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15,
  sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20,
};

/** "1,013" or "Five" to a number, or undefined. */
export function toNumber(s: string): number | undefined {
  const t = s.trim().toLowerCase();
  if (/^\d{1,3}(,\d{3})*$|^\d+$/.test(t)) return Number(t.replace(/,/g, ""));
  return NUMBER_WORDS[t];
}

const pad = (n: number) => String(n).padStart(2, "0");
const isoDay = (d: Date) => `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;

/** "December 5, 2026" or "Dec. 5, 2026" to YYYY-MM-DD, or undefined. */
export function parseDay(s: string): string | undefined {
  const m = /^([A-Za-z]{3,9})\.? (\d{1,2}), (\d{4})$/.exec(s.trim());
  if (!m) return undefined;
  const mi = MONTHS.findIndex((name) => name.startsWith(m[1].toLowerCase()));
  if (mi < 0) return undefined;
  const d = new Date(Date.UTC(Number(m[3]), mi, Number(m[2])));
  return d.getUTCMonth() === mi ? isoDay(d) : undefined;
}

/** First day (Sunday) of MMWR week 1 of a year: the first week with at least 4 days in it. */
function mmwrYearStart(year: number): number {
  const jan1 = Date.UTC(year, 0, 1);
  const dow = new Date(jan1).getUTCDay();
  return jan1 + (dow <= 3 ? -dow : 7 - dow) * 86_400_000;
}

/** The MMWR year and week of the week that ends on a Saturday given as YYYY-MM-DD. */
export function mmwrWeek(weekEnding: string): { year: number; week: number } {
  const start = Date.parse(`${weekEnding}T00:00:00Z`) - 6 * 86_400_000;
  let year = Number(weekEnding.slice(0, 4)) + 1;
  while (mmwrYearStart(year) > start) year--;
  return { year, week: Math.floor((start - mmwrYearStart(year)) / (7 * 86_400_000)) + 1 };
}

/** The flu season a week belongs to, such as "2026-27". */
export function seasonOf(mmwrYear: number, week: number): string {
  const first = week >= 40 ? mmwrYear : mmwrYear - 1;
  return `${first}-${pad((first + 1) % 100)}`;
}

/** The season named in a sentence ("2026-2027" or "2026-27"), if any. */
function seasonIn(sentence: string): string | undefined {
  const m = /\b(20\d\d)\s*[-–]\s*(?:20)?(\d\d)\b/.exec(sentence);
  return m ? `${m[1]}-${m[2]}` : undefined;
}

/** The page's visible text: no tags, scripts or styles; entities decoded; spaces collapsed. */
export function pageText(html: string): string {
  return html
    .replace(/<(script|style|noscript|template)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;|&#160;|&#xa0;/gi, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&rsquo;|&lsquo;/g, "'")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&ndash;/g, "–")
    .replace(/&mdash;/g, "—")
    .replace(/[   ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Splits text into sentences, at a full stop followed by a space and a capital letter. */
function sentences(text: string): string[] {
  return text.split(/(?<=[.!?])\s+(?=[A-Z"“(])/);
}

/** Subtype names as parents know them. */
function subtypeName(raw: string): string {
  const s = raw.replace(/\s/g, "").toUpperCase();
  if (s.startsWith("H1N1")) return "H1N1";
  if (s.startsWith("H3N2")) return "H3N2";
  if (s.startsWith("H5")) return "H5";
  return s;
}

/**
 * Reads one FluView weekly page. Returns null when the page isn't a weekly report or its week
 * or summary can't be found. `html` is the page as fetched; `url` is where it came from.
 */
export function parseFluViewReport(html: string, url: string): FluViewReport | null {
  const text = pageText(html);

  const title = /Key Updates for Week (\d{1,2}),? ending ([A-Za-z]{3,9}\.? \d{1,2}, \d{4})/.exec(text);
  if (!title) return null;
  const weekEnding = parseDay(title[2]);
  if (!weekEnding || new Date(`${weekEnding}T00:00:00Z`).getUTCDay() !== 6) return null;
  const { year: mmwrYear, week } = mmwrWeek(weekEnding);
  if (week !== Number(title[1])) return null;
  const season = seasonOf(mmwrYear, week);

  // "What to know": CDC's one-sentence summary. The first key point is the fallback.
  const wtk = /What to know:? (.{10,300}?[.!])(?= |$)/i.exec(text);
  const kp = /Key Points:? (.{10,300}?[.!])(?= |$)/i.exec(text);
  const summary = [wtk?.[1], kp?.[1]].find((s) => s && /\b(flu|influenza)\b/i.test(s));
  if (!summary) return null;

  // Cite the week's own page rather than "current week", whose content changes every week.
  const ownUrl = /\/index\.html$/.test(url) && week >= 10 ? `${BASE}${mmwrYear}-week-${week}.html` : url;
  const report: FluViewReport = { week, mmwrYear, weekEnding, season, url: ownUrl, summary };

  const reviewed = /(?:last reviewed on|Last Reviewed:?)\s*([A-Za-z]{3,9}\.? \d{1,2}, \d{4})/i.exec(text)
    ?? /<time[^>]*datetime="(\d{4}-\d{2}-\d{2})/i.exec(html)
    ?? /\bUpdated:?\s*([A-Za-z]{3,9}\.? \d{1,2}, \d{4})/.exec(text);
  if (reviewed) report.reviewed = /^\d{4}-/.test(reviewed[1]) ? reviewed[1] : parseDay(reviewed[1]);

  const all = sentences(text);

  // "... of the 1,013 influenza viruses reported by public health laboratories, 989 were
  // influenza A and 24 were influenza B."
  const types =
    /of the ([\d,]+) influenza viruses reported by public health laboratories, ([\d,]+) were influenza A and ([\d,]+) were influenza B/i.exec(text);
  if (types) {
    const total = toNumber(types[1]);
    const a = toNumber(types[2]);
    const b = toNumber(types[3]);
    if (total && a !== undefined && b !== undefined && a + b === total) report.types = { a, b };
  }

  // "Of the 776 influenza A viruses subtyped, 774 (99.7%) were influenza A(H1N1)pdm09 and 2
  // (0.3%) were A(H3N2)." Week 41 adds "during Week 41" and "none were A(H3N2)".
  const sub = /Of the ([\d,]+) influenza A viruses subtyped(?: during Week \d{1,2})?, (.+?)\.(?= |$)/i.exec(text);
  if (sub) {
    const total = toNumber(sub[1]);
    const parts = [...sub[2].matchAll(/([\d,]+) \(([\d.]+)%\) were (?:influenza )?A\s?\(([^)]+)\)/gi)]
      .map((m) => ({ count: toNumber(m[1]) ?? NaN, name: subtypeName(m[3]) }))
      .filter((p) => Number.isFinite(p.count))
      .sort((x, y) => y.count - x.count);
    const sum = parts.reduce((t, p) => t + p.count, 0);
    if (total && parts.length && sum <= total && sum >= total * 0.95) {
      report.subtyped = {
        total,
        top: parts[0].name,
        topCount: parts[0].count,
        ...(parts[1] && parts[1].count > 0 ? { second: parts[1].name } : {}),
      };
    }
  }
  // Week 49 of 2026-27, when every one was the same: "All 744 influenza A viruses subtyped were
  // A(H1N1)pdm09."
  if (!report.subtyped) {
    const one = /All ([\d,]+) influenza A viruses subtyped(?: during Week \d{1,2})? were (?:influenza )?A\s?\(([^)]+)\)/i.exec(text);
    const total = one ? toNumber(one[1]) : undefined;
    if (one && total) report.subtyped = { total, top: subtypeName(one[2]), topCount: total };
  }

  // "The majority of viruses characterized at CDC remain antigenically similar to the influenza
  // vaccine reference viruses ..."
  if (
    all.some(
      (s) =>
        /\b(majority|most)\b/i.test(s) &&
        /antigenically similar to the (?:influenza )?vaccine reference virus/i.test(s) &&
        !/\b(not|less|fewer|reduced|minority)\b/i.test(s),
    )
  ) {
    report.vaccineMatch = true;
  }

  // "Five pediatric deaths associated with seasonal influenza virus infection occurring during the
  // 2026-2027 influenza season were reported to CDC this week for a total of 15 deaths this
  // season." Sentences about an earlier season are skipped.
  for (const s of all) {
    if (!/pediatric deaths?|deaths? (?:in|among) children/i.test(s)) continue;
    const named = seasonIn(s);
    if (named && named !== season && `${named.slice(0, 4)}-${named.slice(-2)}` !== season) continue;
    const total =
      /(?:for a (?:season )?total of|bringing the (?:season )?total (?:to|of)|for a cumulative total of)\s+([\d,]+|[a-z]+)\s+(?:influenza-associated\s+)?(?:pediatric\s+)?deaths?/i.exec(s);
    if (!total || !/this season|\bseason\b/i.test(s.slice(total.index))) continue;
    const seasonCount = toNumber(total[1]);
    if (seasonCount === undefined) continue;
    const week0 = /^(\w+|[\d,]+) pediatric deaths?/i.exec(s);
    const thisWeek = week0 ? toNumber(week0[1]) : undefined;
    report.pediatricDeaths = {
      season: seasonCount,
      ...(thisWeek !== undefined && thisWeek <= seasonCount ? { thisWeek } : {}),
    };
    break;
  }

  return report;
}

/** The Saturdays that end the `count` most recent weeks before `today` (YYYY-MM-DD), newest first. */
export function recentWeekEndings(today: string, count: number): string[] {
  const t = Date.parse(`${today}T00:00:00Z`) - 86_400_000; // a week ending today isn't reported yet
  const lastSaturday = t - ((new Date(t).getUTCDay() + 1) % 7) * 86_400_000;
  return Array.from({ length: count }, (_, k) => isoDay(new Date(lastSaturday - k * 7 * 86_400_000)));
}

/** A week's page, in both spellings for weeks 1 to 9 ("week-03" and "week-3"). */
function weekUrls(weekEnding: string): string[] {
  const { year, week } = mmwrWeek(weekEnding);
  const urls = [`${BASE}${year}-week-${pad(week)}.html`];
  if (week < 10) urls.push(`${BASE}${year}-week-${week}.html`);
  return urls;
}

/**
 * Pages to try, in order: the "current week" page, then each week page newer than `after` (the
 * newest week already saved), newest first. The weeks are the four before `today`, plus the
 * three after `after`, so a saved week and a missed week or two are both covered.
 */
export function candidateUrls(after?: { weekEnding: string }, today = isoDay(new Date())): string[] {
  const weeks = new Set(recentWeekEndings(today, 4));
  if (after) {
    const t0 = Date.parse(`${after.weekEnding}T00:00:00Z`);
    for (let k = 1; k <= 3; k++) weeks.add(isoDay(new Date(t0 + k * 7 * 86_400_000)));
  }
  const newer = [...weeks]
    .filter((w) => w < today && (!after || w > after.weekEnding))
    .sort()
    .reverse();
  return [`${BASE}index.html`, ...newer.flatMap(weekUrls)];
}

/** A week page named in a page's HTML, such as the target of the "current week" page's redirect. */
export function linkedWeekUrl(html: string): string | undefined {
  const m = /(?:https:\/\/www\.cdc\.gov)?\/fluview\/surveillance\/(\d{4})-week-(\d{1,2})\.html/.exec(html);
  return m ? `${BASE}${m[1]}-week-${m[2]}.html` : undefined;
}

export type Fetcher = (url: string, init?: RequestInit) => Promise<Response>;

/**
 * Fetches the newest weekly report CDC has posted. `after` is the newest week already saved.
 * Returns the newest report found, or null. When `tried` is given, each address tried is added to
 * it with what came back, so a failed pull can say why.
 */
export async function fetchLatestFluViewReport(
  fetcher: Fetcher,
  after?: { weekEnding: string },
  today = isoDay(new Date()),
  tried: string[] = [],
): Promise<FluViewReport | null> {
  let best: FluViewReport | null = null;
  const queue = candidateUrls(after, today);
  const seen = new Set<string>();
  while (queue.length) {
    const url = queue.shift()!;
    if (seen.has(url)) continue;
    seen.add(url);
    const name = url.slice(BASE.length);
    try {
      const res = await fetcher(url, {
        redirect: "follow",
        headers: { "user-agent": "AuBetter/1.0 (+https://aubetter.org)", accept: "text/html" },
      });
      if (!res.ok) {
        tried.push(`${name} HTTP ${res.status}`);
        continue;
      }
      const html = await res.text();
      const report = parseFluViewReport(html, res.url || url);
      if (!report) {
        // The "current week" page may name the week it sends browsers to: try that next.
        const linked = linkedWeekUrl(html);
        if (linked && !seen.has(linked)) queue.unshift(linked);
        tried.push(`${name} not a weekly report${linked ? ` (links ${linked.slice(BASE.length)})` : ""}`);
        continue;
      }
      tried.push(`${name} week ${report.week}`);
      if (!best || report.weekEnding > best.weekEnding) best = report;
      // Week pages are tried newest first, so the first one read is the newest. The "current week"
      // page counts only when it is newer than the week already saved.
      if (!url.endsWith("index.html") || !after || best.weekEnding > after.weekEnding) break;
    } catch (err) {
      tried.push(`${name} ${err instanceof Error ? err.message : String(err)}`.slice(0, 120));
    }
  }
  return best;
}

/**
 * Checks a new report against the last one saved. Returns the report to save (with the death
 * count carried over when this week's page doesn't give one), or a reason to keep the old one.
 */
export function checkFluViewReport(
  next: FluViewReport,
  prev: FluViewReport | null,
  today: string,
): { ok: true; report: FluViewReport & { deathsCarried?: true } } | { ok: false; reason: string } {
  if (next.weekEnding > today) return { ok: false, reason: `week ending ${next.weekEnding} is in the future` };
  if (prev && next.weekEnding < prev.weekEnding) {
    return { ok: false, reason: `week ending ${next.weekEnding} is older than the saved ${prev.weekEnding}` };
  }
  const report: FluViewReport & { deathsCarried?: true } = { ...next };
  const sameSeason = prev && prev.season === next.season;
  const prevDeaths = sameSeason ? prev.pediatricDeaths?.season : undefined;
  if (report.pediatricDeaths) {
    const n = report.pediatricDeaths.season;
    // Counts this season only go up, and never by hundreds in one week.
    if (prevDeaths !== undefined && (n < prevDeaths || n - prevDeaths > 150)) {
      report.pediatricDeaths = { season: prevDeaths };
      report.deathsCarried = true;
    }
  } else if (prevDeaths !== undefined) {
    report.pediatricDeaths = { season: prevDeaths };
    report.deathsCarried = true;
  }
  return { ok: true, report };
}
