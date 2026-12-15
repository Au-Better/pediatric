// Builds the HTML of the "Flu, RSV and COVID-19 this season" counter page, and of the small card
// that links to it from the respiratory vaccines page.
//
// Plain functions that return strings, so the same markup serves the site (through
// RespiratoryCounter.astro and RespiratoryVaccines.astro) and a standalone preview. Every sentence
// with a number is built from the numbers themselves, so the page stays right as the CDC's
// numbers change each week. Only types are imported here; the content comes in as arguments.

import type { CounterSnapshot, ProtectLine, Source, VirusId } from "../../data/respiratoryCounter";

export interface RcContent {
  VIRUSES: { id: VirusId; name: string }[];
  PROTECT: ProtectLine[];
  STILL_TIME: ProtectLine;
  DATA_SOURCES: Record<"nhsn" | "respnet" | "fluview" | "nchs", { cite: string; title: string; url: string }>;
  SOURCES: Source[];
}

export interface RcRenderOptions {
  /** Addresses of linked pages, or null when that page isn't published with real content. */
  links: { vaccines: string | null; sickChild: string | null };
  /** Today, YYYY-MM-DD, to say when the numbers are older than usual. */
  today: string;
}

const esc = (text: string): string =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Escapes, then turns `**bold**` into <strong>. */
const rich = (text: string): string => esc(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

const MONTHS = [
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

/** "2026-12-05" → "December 5, 2026", or "December 5" with `noYear`. */
export function longDay(day: string, noYear = false): string {
  const [y, m, d] = day.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}${noYear ? "" : `, ${y}`}`;
}

/** Two days as a range in full month names: "October 4 to December 5, 2026", with the
 *  first year shown only when the range crosses into a new year. */
const dayRange = (from: string, to: string, joiner = "to"): string =>
  `${longDay(from, from.slice(0, 4) === to.slice(0, 4))} ${joiner} ${longDay(to)}`;

const DAY = 86_400_000;
const addDays = (day: string, days: number): string =>
  new Date(Date.parse(`${day}T00:00:00Z`) + days * DAY).toISOString().slice(0, 10);
const daysBetween = (from: string, to: string): number =>
  Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / DAY);

const whole = (n: number): string => Math.round(n).toLocaleString("en-US");
/** A rate per 100,000: whole numbers from 10 up, one decimal below. */
const rate = (n: number): string => (n >= 10 ? whole(n) : n.toFixed(1));
const sum = (list: number[]): number => list.reduce((a, b) => a + b, 0);

/** "2026-2027" or "2026-27" → "2026-27". */
const seasonLabel = (season: string): string => {
  const [a, b] = season.split("-");
  return `${a}-${b.slice(-2)}`;
};

/** Small numbers in words, as a sentence would say them. */
const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
const inWords = (n: number): string => NUMBER_WORDS[n] ?? String(n);

/** A small line of the season's weeks, highest week at the top. Decorative: the numbers are in the text. */
function sparkline(values: number[]): string {
  const w = 120;
  const h = 44;
  const pad = 4;
  const max = Math.max(...values, 1);
  const step = values.length > 1 ? (w - pad * 2) / (values.length - 1) : 0;
  const points = values.map((v, i) => [pad + i * step, h - pad - (v / max) * (h - pad * 2)]);
  const line = points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `${pad},${h - pad} ${line} ${(pad + (values.length - 1) * step).toFixed(1)},${h - pad}`;
  const [lx, ly] = points[points.length - 1];
  return `<svg class="rc-spark" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true" focusable="false"><polygon points="${area}" fill="currentColor" opacity=".14"/><polyline points="${line}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="3.4" fill="currentColor"/></svg>`;
}

/** The sentences under the season's totals, from the numbers. */
function admissionNotes(s: CounterSnapshot): string[] {
  const notes = ["Only children with a positive test are counted, so the true numbers are higher."];
  const missing = 100 - s.admissions.reportingPct;
  if (missing > 5) {
    const oneIn = Math.round(100 / missing);
    notes[0] =
      oneIn >= 2
        ? `About 1 in ${oneIn} hospitals didn't report children's admissions in the latest week, and only children with a positive test are counted, so the true numbers are higher.`
        : `Many hospitals didn't report children's admissions in the latest week, and only children with a positive test are counted, so the true numbers are higher.`;
  }
  return notes;
}

/** Last season's comparison, or "" when the CDC has no number for it. */
function lastYearLine(s: CounterSnapshot): string {
  const ly = s.rates.lastYear;
  if (!ly || ly.children <= 0) return "";
  const now = s.rates.combined.children;
  const change = (now - ly.children) / ly.children;
  const lead =
    change > 0.1
      ? "This season is running ahead of last season."
      : change < -0.1
        ? "This season is running behind last season so far."
        : "This season is running about the same as last season.";
  return `${lead} By ${longDay(ly.weekEnding)}, ${rate(ly.children)} in every 100,000 children had been hospitalized with flu, RSV or COVID-19. This season, by ${longDay(s.rates.weekEnding)}, it's ${rate(now)}.`;
}

/** The full counter page. */
export function renderCounterPage(content: RcContent, s: CounterSnapshot, options: RcRenderOptions): string {
  const { VIRUSES, PROTECT, STILL_TIME, DATA_SOURCES, SOURCES } = content;
  const sourceNumber = new Map(SOURCES.map((src, i) => [src.id, i + 1]));
  const cites = (ids: string[]): string => {
    if (!ids.length) return "";
    const parts = ids.map((id) => {
      const n = sourceNumber.get(id);
      if (!n) throw new Error(`Unknown source id "${id}" in respiratoryCounter content`);
      return `<a href="#rc-src-${id}" aria-label="Source ${n}">${n}</a>`;
    });
    return `<sup class="rc-cite">${parts.join(", ")}</sup>`;
  };

  const a = s.admissions;
  const weeks = a.weeks;
  const latest = weeks[weeks.length - 1];
  const seasonStart = addDays(weeks[0], -6);
  const season = seasonLabel(a.season);

  // The season's totals, one tile per virus.
  const tiles = VIRUSES.map((v) => {
    const values = a[v.id];
    return `
      <li class="rc-tile rc-v-${v.id}">
        <span class="rc-name">${esc(v.name)}</span>
        <span class="rc-big">${whole(sum(values))}</span>
        <span class="rc-wk">${whole(values[values.length - 1])} in the week ending ${esc(longDay(latest, true))}</span>
        ${sparkline(values)}
      </li>`;
  }).join("");

  const weekRows = weeks
    .map(
      (w, i) =>
        `<tr><th scope="row">${esc(longDay(w, true))}</th>${VIRUSES.map((v) => `<td>${whole(a[v.id][i])}</td>`).join("")}</tr>`,
    )
    .join("");

  const stale = daysBetween(latest, options.today) > 21;

  // Babies are hit hardest: hospital stays per 100,000 children by age.
  const r = s.rates;
  const ages = [
    { label: "Under 1", value: r.combined.under1 },
    { label: "1 to 4", value: r.combined.age1to4 },
    { label: "5 to 17", value: r.combined.age5to17 },
  ];
  const top = Math.max(...ages.map((x) => x.value), 1);
  const bars = ages
    .map(
      (x) => `
      <li class="rc-bar">
        <span class="rc-bar-label">${esc(x.label)}</span>
        <span class="rc-track" aria-hidden="true"><i style="width:${Math.max(2, (x.value / top) * 100).toFixed(1)}%"></i></span>
        <span class="rc-bar-num">${rate(x.value)}</span>
      </li>`,
    )
    .join("");
  const ratio = r.combined.children > 0 ? r.combined.under1 / r.combined.children : 0;
  const byVirus = [...VIRUSES].sort((x, y) => r.under1[y.id] - r.under1[x.id]);
  const babyLines: string[] = [];
  if (ratio >= 1.5) {
    babyLines.push(
      `A baby under 1 is about ${inWords(Math.round(ratio))} times as likely to have been hospitalized as the average child (${rate(r.combined.children)} per 100,000 children under 18).`,
    );
  }
  // Virus names inside a sentence: "flu" in lower case, "RSV" and "COVID-19" as they are.
  const named = (v: { id: VirusId; name: string }): string => (v.id === "flu" ? "flu" : v.name);
  babyLines.push(
    `For babies under 1, ${named(byVirus[0])} is the biggest share (${rate(r.under1[byVirus[0].id])} per 100,000), then ${named(byVirus[1])} (${rate(r.under1[byVirus[1].id])}) and ${named(byVirus[2])} (${rate(r.under1[byVirus[2].id])}).`,
  );

  const compare = lastYearLine(s);

  // Children's flu deaths.
  const f = s.fluDeaths;
  const deathsLine =
    f.count === 1
      ? `child has died from flu so far in the ${esc(f.season)} season, as reported to the CDC through ${esc(longDay(f.weekEnding))}.`
      : `children have died from flu so far in the ${esc(f.season)} season, as reported to the CDC through ${esc(longDay(f.weekEnding))}.`;

  // All ages, folded away.
  const d = s.allAgesDeaths;
  const allAges = [
    { label: "Flu", value: d.flu },
    { label: "COVID-19", value: d.covid },
    { label: "Pneumonia", value: d.pneumonia },
  ];
  const allTop = Math.max(...allAges.map((x) => x.value), 1);
  const allBars = allAges
    .map(
      (x) => `
      <li class="rc-bar">
        <span class="rc-bar-label">${esc(x.label)}</span>
        <span class="rc-track" aria-hidden="true"><i style="width:${Math.max(2, (x.value / allTop) * 100).toFixed(1)}%"></i></span>
        <span class="rc-bar-num">${whole(x.value)}</span>
      </li>`,
    )
    .join("");

  const protect = PROTECT.map(
    (p) => `<li class="rc-v-${p.virus}">${rich(p.text)}${cites(p.src)}</li>`,
  ).join("");

  const vaccinesLink = options.links.vaccines
    ? `<a class="rc-btn" href="${esc(options.links.vaccines)}">See who gets which shot, and when</a>`
    : "";
  const sickLink = options.links.sickChild
    ? ` If your child is sick now, see <a href="${esc(options.links.sickChild)}">My kid is sick</a>.`
    : "";

  const sources = SOURCES.map(
    (src) => `
      <li id="rc-src-${src.id}">
        ${esc(src.cite)} <a href="${esc(src.url)}" rel="noopener" target="_blank">${esc(src.title)}</a>.
        ${esc(src.date)}.${src.pmid ? ` PMID ${esc(src.pmid)}.` : ""}${src.doi ? ` DOI ${esc(src.doi)}.` : ""}
      </li>`,
  ).join("");
  const dataSource = (key: keyof RcContent["DATA_SOURCES"], what: string): string => {
    const src = DATA_SOURCES[key];
    return `<li><strong>${what}</strong> ${esc(src.cite)} <a href="${esc(src.url)}" rel="noopener" target="_blank">${esc(src.title)}</a>.</li>`;
  };

  return `
<div class="rc">
  <p class="rc-disclaimer">These are national numbers to help you understand the season, not medical advice for your child.${sickLink} In an emergency, call 911.</p>

  <section class="rc-section" aria-labelledby="rc-now-h">
    <h2 id="rc-now-h">Children in the hospital this season</h2>
    <p class="rc-sub">Children under 18 admitted to US hospitals with flu, RSV or COVID-19 from ${esc(dayRange(seasonStart, latest, "through"))}, as hospitals reported them to the CDC.</p>
    <ul class="rc-tiles">${tiles}</ul>
    ${admissionNotes(s).map((n) => `<p class="rc-note">${esc(n)}</p>`).join("")}
    ${
      stale
        ? `<p class="rc-note rc-stale">These are the newest numbers the CDC has published. They usually come out each week, so newer ones may be on the way.</p>`
        : ""
    }
    <details class="rc-fold">
      <summary>Week by week</summary>
      <div class="rc-table-wrap">
        <table class="rc-table">
          <caption>Children admitted each week, by the day the week ended</caption>
          <thead><tr><th scope="col">Week ending</th>${VIRUSES.map((v) => `<th scope="col">${esc(v.name)}</th>`).join("")}</tr></thead>
          <tbody>${weekRows}</tbody>
        </table>
      </div>
    </details>
  </section>

  <section class="rc-section" aria-labelledby="rc-age-h">
    <h2 id="rc-age-h">Babies are hit hardest</h2>
    <p class="rc-sub">Hospital stays this season with flu, RSV or COVID-19, per 100,000 children of each age, through ${esc(longDay(r.weekEnding))}.</p>
    <ul class="rc-bars rc-bars-age">${bars}</ul>
    ${babyLines.map((l) => `<p class="rc-note">${esc(l)}</p>`).join("")}
    ${compare ? `<p class="rc-callout">${esc(compare)}</p>` : ""}
  </section>

  <section class="rc-section" aria-labelledby="rc-deaths-h">
    <h2 id="rc-deaths-h">Children who have died</h2>
    <p class="rc-deaths"><span class="rc-big">${whole(f.count)}</span> ${deathsLine}</p>
    <p class="rc-note">The CDC's weekly count of children's deaths covers flu only, so deaths from RSV and COVID-19 aren't shown here.</p>
    <details class="rc-fold">
      <summary>Deaths at all ages, ${esc(dayRange(d.from, d.to))}</summary>
      <p>Deaths at all ages with each illness listed on the death certificate.</p>
      <ul class="rc-bars rc-bars-all">${allBars}</ul>
      <p class="rc-note">One death can list more than one of these, and pneumonia has many causes, including flu and COVID-19, so the numbers overlap. The last few weeks are still being counted and will go up. Numbers as of ${esc(longDay(d.asOf))}.</p>
    </details>
  </section>

  <section class="rc-section rc-protect" aria-labelledby="rc-protect-h">
    <h2 id="rc-protect-h">What protects your child</h2>
    <ul class="rc-protect-list">${protect}</ul>
    <p class="rc-note">${rich(STILL_TIME.text)}${cites(STILL_TIME.src)}</p>
    ${vaccinesLink}
    <p class="rc-note rc-center">Or ask about them at your child's next visit.</p>
  </section>

  <section class="rc-section rc-sources" aria-labelledby="rc-src-h">
    <h2 id="rc-src-h">Where the numbers come from</h2>
    <ul class="rc-data">
      ${dataSource("nhsn", `Children admitted (${esc(season)} season, weeks ending ${esc(dayRange(weeks[0], latest))}).`)}
      ${dataSource("respnet", `Hospital stays by age, and last season (through ${esc(longDay(r.weekEnding))}).`)}
      ${dataSource("fluview", `Children's flu deaths (week ${f.week}, ending ${esc(longDay(f.weekEnding))}).`)}
      ${dataSource("nchs", `Deaths at all ages (as of ${esc(longDay(d.asOf))}).`)}
    </ul>
    <p class="rc-note">The hospital stays by age come from hospitals in selected areas of more than a dozen states, which stand in for the whole country. The numbers are updated every week; these were read from the CDC on ${esc(longDay(s.pulledOn))}.</p>
    <h3>Vaccine advice</h3>
    <ol>${sources}</ol>
  </section>
</div>`;
}

/** The small card on other pages, linking to the counter page. */
export function renderCounterCard(content: Pick<RcContent, "VIRUSES">, s: CounterSnapshot, href: string): string {
  const a = s.admissions;
  const latest = a.weeks[a.weeks.length - 1];
  const nums = content.VIRUSES.map(
    (v) =>
      `<li class="rc-v-${v.id}"><span class="rc-card-num">${whole(sum(a[v.id]))}</span><span class="rc-card-name">${esc(v.name)}</span></li>`,
  ).join("");
  return `
<aside class="rc rc-card" aria-labelledby="rc-card-h">
  <h2 id="rc-card-h">Children in US hospitals this season</h2>
  <ul class="rc-card-nums">${nums}</ul>
  <p class="rc-card-when">Admitted from ${esc(dayRange(addDays(a.weeks[0], -6), latest, "through"))}. CDC hospital data, updated weekly.</p>
  <a class="rc-card-link" href="${esc(href)}">See the season and what protects children</a>
</aside>`;
}
