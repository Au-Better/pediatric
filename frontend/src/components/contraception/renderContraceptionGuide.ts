// Builds the HTML of the "Compare birth control" tool from its content file.
//
// It is a plain function that returns a string, so the same markup serves the site (through
// ContraceptionGuide.astro) and a standalone preview. Everything reads without JavaScript: each
// method is a <details> tile that opens by itself, and the comparison shows three methods. The
// small script (contraceptionGuideClient.ts) adds the typical/perfect switch, the "What matters
// to you?" filter and the comparison pickers.
// Only types are imported here; the content comes in as an argument.

import type { GroupId, Line, Method, Rate, Source, WishId } from "../../data/contraception";
import { methodIcon } from "./methodIcons";

export interface GuideContent {
  GROUPS: { id: GroupId; title: string; about: string }[];
  WISHES: { id: WishId; label: string; about: string }[];
  METHODS: Method[];
  NO_METHOD: Rate;
  EMERGENCY: {
    intro: Line;
    options: { name: string; when: string; get: string; lines: Line[] }[];
    notes: Line[];
  };
  TALKING: { title: string; lines: Line[] }[];
  LIMITS: Line[];
  SOURCES: Source[];
}

export interface RenderOptions {
  /** The address of the site's terms of use, or null to leave the sentence out. */
  termsHref: string | null;
  /**
   * Other pages a line can link to, written in the line's text as [[key|link text]], such as
   * [[teenPrivacy|Teen privacy laws by state]]. A page that isn't published (null or missing)
   * leaves the link text as plain text.
   */
  pageHrefs?: Record<string, string | null>;
}

/** The methods the comparison opens with. */
export const DEFAULT_COMPARE = ["implant", "combinedPill", "condom"];

const esc = (text: string): string =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const trim = (n: number): string => String(Number(n.toFixed(2)));

/**
 * A rate as a big number and its unit. Below 1 in 100 it counts per 1,000, so "0.1 in 100"
 * reads as "1 in 1,000".
 */
export function rateParts(rate: Rate): { big: string; unit: string; words: string } {
  const { value, low } = rate;
  if (value < 1) {
    const hi = value * 10;
    const lo = low !== undefined ? low * 10 : undefined;
    let big: string;
    if (lo !== undefined) big = `${trim(lo)}–${trim(hi)}`;
    else if (Number.isInteger(Number(hi.toFixed(2)))) big = trim(hi);
    else big = `${Math.floor(hi)}–${Math.ceil(hi)}`;
    return { big, unit: "in 1,000", words: `${big.replace("–", " to ")} in 1,000` };
  }
  if (low !== undefined) {
    const lo = low < 1 ? "<1" : trim(low);
    const big = `${lo}–${trim(value)}`;
    return {
      big,
      unit: "in 100",
      words: `${low < 1 ? "less than 1" : trim(low)} to ${trim(value)} in 100`,
    };
  }
  return { big: trim(value), unit: "in 100", words: `${trim(value)} in 100` };
}

/** 100 dots, ten by ten: solid for pregnancies, lighter for the top of a range. */
export function dotGrid(rate: Rate | null, cls: string): string {
  const solid = rate ? Math.round(rate.low ?? rate.value) : 0;
  const upTo = rate ? Math.round(rate.value) : 0;
  let dots = "";
  for (let i = 0; i < 100; i++) {
    const kind = i < solid ? " on" : i < upTo ? " maybe" : "";
    dots += `<i class="bc-d${kind}"></i>`;
  }
  return `<span class="bc-dots ${cls}" aria-hidden="true">${dots}</span>`;
}

const CHEVRON = `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`;

export function renderContraceptionGuide(content: GuideContent, options: RenderOptions): string {
  const { METHODS, SOURCES } = content;
  // Sources are numbered in the order the page first cites them, and only cited ones are listed.
  const known = new Set(SOURCES.map((s) => s.id));
  const sourceNumber = new Map<string, number>();

  const cites = (ids: string[] | undefined): string => {
    if (!ids?.length) return "";
    const parts = [...new Set(ids)].map((id) => {
      if (!known.has(id)) throw new Error(`Unknown source id "${id}" in contraception content`);
      if (!sourceNumber.has(id)) sourceNumber.set(id, sourceNumber.size + 1);
      const n = sourceNumber.get(id);
      return `<a href="#bc-src-${id}" aria-label="Source ${n}">${n}</a>`;
    });
    return `<sup class="bc-cite">${parts.join(", ")}</sup>`;
  };
  // A line's text, with any [[key|link text]] turned into a link to that page (see pageHrefs).
  const linked = (text: string): string =>
    esc(text).replace(/\[\[(\w+)\|([^\]]+)\]\]/g, (_, key: string, label: string) => {
      const href = options.pageHrefs?.[key];
      return href ? `<a href="${esc(href)}">${label}</a>` : label;
    });
  const line = (l: Line): string => `${linked(l.text)}${cites(l.src)}`;
  const list = (lines: Line[]): string =>
    `<ul class="bc-list">${lines.map((l) => `<li>${line(l)}</li>`).join("")}</ul>`;

  // A number that the typical/perfect switch flips. Typical shows without JavaScript.
  const flipNumber = (m: Method, cls: string): string => {
    const t = rateParts(m.typical);
    const p = m.perfect ? rateParts(m.perfect) : null;
    const one = (r: { big: string; unit: string }, mode: string) =>
      `<span class="bc-num ${cls}" data-use="${mode}"><b>${esc(r.big)}</b> <span>${esc(r.unit)}</span></span>`;
    return one(t, "typical") + (p ? one(p, "perfect") : "");
  };
  const flipDots = (m: Method, cls: string): string =>
    `<span data-use="typical">${dotGrid(m.typical, cls)}</span>${
      m.perfect ? `<span data-use="perfect">${dotGrid(m.perfect, cls)}</span>` : ""
    }`;

  const hormoneWords = (m: Method): string =>
    m.hormones === "none" ? "None" : m.hormones === "progestin" ? "Progestin only" : "Estrogen and progestin";
  const stiWords = (m: Method): string =>
    m.wishes.includes("sti") ? (m.id === "condom" ? "Yes (latex)" : "Some") : "No";

  const row = (label: string, body: string): string =>
    body ? `<div class="bc-row"><dt>${esc(label)}</dt><dd>${body}</dd></div>` : "";

  const methodTile = (m: Method): string => {
    const t = rateParts(m.typical);
    const p = m.perfect ? rateParts(m.perfect) : null;
    return `
    <details class="bc-method" id="bc-m-${m.id}" data-method="${m.id}" data-wishes="${m.wishes.join(" ")}">
      <summary>
        <span class="bc-icon" aria-hidden="true">${methodIcon(m.id)}</span>
        <span class="bc-name"><strong>${esc(m.name)}</strong><small>${esc(m.tagline)}</small></span>
        ${flipNumber(m, "bc-num-tile")}
        <span class="bc-open ts-dot" aria-hidden="true">${CHEVRON}</span>
      </summary>
      <div class="bc-detail">
        ${m.brands ? `<p class="bc-brands">${esc(m.brands)}</p>` : ""}
        <div class="bc-meter">
          ${flipDots(m, "bc-dots-lg")}
          <dl class="bc-rates">
            <div><dt>Real life</dt><dd><b>${esc(t.words)}</b> get pregnant in a year</dd></div>
            ${p ? `<div><dt>Used exactly right</dt><dd><b>${esc(p.words)}</b></dd></div>` : ""}
            ${m.rateNote ? `<div class="bc-ratenote"><dd>${line(m.rateNote)}</dd></div>` : ""}
          </dl>
        </div>
        <dl class="bc-facts">
          ${row("What you do", esc(m.howOften))}
          ${row("How you get it", line(m.howToGet))}
          ${row("How it works", line(m.howItWorks))}
          ${row("Hormones", esc(hormoneWords(m)))}
          ${row("Periods", line(m.periods))}
          ${row("Other common effects", m.common.length ? list(m.common) : "")}
          ${row("Rare but serious", m.serious.length ? list(m.serious) : "")}
          ${row("Talk with a clinician first if", m.checkFirst.length ? list(m.checkFirst) : "")}
          ${row("After stopping", line(m.afterStopping))}
          ${row("Good to know", m.goodToKnow.length ? list(m.goodToKnow) : "")}
        </dl>
        <button type="button" class="ts-btn bc-add" data-compare-add="${m.id}" hidden>Compare this</button>
      </div>
    </details>`;
  };

  const groups = content.GROUPS.map((g) => {
    const methods = METHODS.filter((m) => m.group === g.id);
    return `
    <section class="bc-group" data-group="${g.id}" aria-labelledby="bc-g-${g.id}">
      <header><h3 id="bc-g-${g.id}">${esc(g.title)}</h3><p>${esc(g.about)}</p></header>
      <div class="bc-methods">${methods.map(methodTile).join("")}</div>
    </section>`;
  }).join("");

  // The Wrapped-style opening: three big numbers, swiped through on a phone.
  const byId = (id: string) => {
    const m = METHODS.find((x) => x.id === id);
    if (!m) throw new Error(`No method "${id}"`);
    return m;
  };
  const story = [
    { tone: "deep", rate: content.NO_METHOD, title: "No birth control", text: "get pregnant within a year.", icon: "" },
    { tone: "warm", rate: byId("condom").typical, title: "Condoms, as people really use them", text: "get pregnant within a year.", icon: "condom" },
    { tone: "honey", rate: byId("implant").typical, title: "The implant", text: "gets pregnant within a year.", icon: "implant" },
  ]
    .map((s, i) => {
      const r = rateParts(s.rate);
      return `
      <li class="bc-story bc-story-${s.tone}" style="--i:${i}">
        ${s.icon ? `<span class="bc-story-icon" aria-hidden="true">${methodIcon(s.icon, 'width="64" height="64"')}</span>` : ""}
        <p class="bc-story-title">${esc(s.title)}</p>
        <p class="bc-story-num"><b>${esc(r.big)}</b><span>${esc(r.unit)}</span></p>
        <p class="bc-story-text">${esc(s.text)}</p>
        ${dotGrid(s.rate, "bc-dots-story")}
      </li>`;
    })
    .join("");

  const wishes = content.WISHES.map(
    (w) =>
      `<label class="ts-choice bc-wish" title="${esc(w.about)}"><input type="checkbox" value="${w.id}" class="bc-sr"><span>${esc(w.label)}</span></label>`,
  ).join("");

  // Comparison: every method has its own column of aligned rows; the pickers choose which
  // three (two on a phone) show.
  const compareRows: { label: string; cell: (m: Method) => string }[] = [
    { label: "In a year, real life", cell: (m) => `<span class="bc-cnum">${flipNumber(m, "bc-num-cmp")}</span>${flipDots(m, "bc-dots-sm")}` },
    { label: "Used exactly right", cell: (m) => (m.perfect ? esc(rateParts(m.perfect).words) : "Not known") },
    { label: "What you do", cell: (m) => esc(m.howOften) },
    { label: "Hormones", cell: (m) => esc(hormoneWords(m)) },
    { label: "STI protection", cell: (m) => esc(stiWords(m)) },
    { label: "How you get it", cell: (m) => line(m.howToGet) },
    { label: "Periods", cell: (m) => line(m.periods) },
    { label: "After stopping", cell: (m) => line(m.afterStopping) },
  ];
  const compareCols = METHODS.map((m) => {
    const slot = DEFAULT_COMPARE.indexOf(m.id);
    return `
      <div class="bc-col" data-col="${m.id}"${slot >= 0 ? ` data-slot="${slot}"` : ""}>
        <h4><span class="bc-icon bc-icon-sm" aria-hidden="true">${methodIcon(m.id, 'width="18" height="18"')}</span>${esc(m.name)}</h4>
        ${compareRows.map((r) => `<div class="bc-cell"><span class="bc-clabel">${esc(r.label)}</span>${r.cell(m)}</div>`).join("")}
      </div>`;
  }).join("");
  const pickers = DEFAULT_COMPARE.map(
    (id, i) => `
      <label class="bc-pick" data-pick="${i}">
        <span class="bc-sr">Method ${i + 1}</span>
        <select class="ts-field" data-picker="${i}">
          ${content.GROUPS.map(
            (g) =>
              `<optgroup label="${esc(g.title)}">${METHODS.filter((m) => m.group === g.id)
                .map((m) => `<option value="${m.id}"${m.id === id ? " selected" : ""}>${esc(m.name)}</option>`)
                .join("")}</optgroup>`,
          ).join("")}
        </select>
      </label>`,
  ).join("");

  const emergency = content.EMERGENCY.options
    .map(
      (o) => `
      <li class="bc-ec">
        <h3><span class="bc-icon bc-icon-sm" aria-hidden="true">${methodIcon(/IUD/.test(o.name) ? "copperIud" : "popPill", 'width="18" height="18"')}</span>${esc(o.name)}</h3>
        <p class="bc-ec-when"><b>${esc(o.when)}</b><span>${esc(o.get)}</span></p>
        ${list(o.lines)}
      </li>`,
    )
    .join("");

  const talking = content.TALKING.map(
    (t) => `<div class="bc-talk ts-card"><h3>${esc(t.title)}</h3>${list(t.lines)}</div>`,
  ).join("");

  // Render the body first, so the source list holds only sources the page actually cites.
  const body = `
  <p class="bc-intro">Out of 100 people who use each method for a year, how many get pregnant? Tap a method for how it works, side effects and how to get it.${cites(["cdcMethods", "ct22"])}</p>

  <ol class="bc-stories" aria-label="Three numbers to start with">${story}</ol>

  <section class="bc-controls" aria-label="Show the methods">
    <div class="bc-use" data-use-switch>
      <p class="bc-label" id="bc-use-label">Show the numbers for</p>
      <div class="ts-seg bc-seg" role="group" aria-labelledby="bc-use-label">
        <button type="button" aria-pressed="true" data-use-choice="typical">Real life</button>
        <button type="button" aria-pressed="false" data-use-choice="perfect">Used exactly right</button>
      </div>
    </div>
    <fieldset class="bc-wishes" data-wishes-picker>
      <legend class="bc-label">What matters to you? <small>Pick any</small></legend>
      <div class="bc-wishlist">${wishes}</div>
      <p class="bc-count" data-wish-count aria-live="polite"></p>
    </fieldset>
  </section>

  <div class="bc-groups">${groups}</div>

  <section class="bc-section bc-compare" id="bc-compare" aria-labelledby="bc-cmp-title">
    <h2 id="bc-cmp-title">Compare side by side</h2>
    <div class="bc-pickers" data-pickers hidden>${pickers}</div>
    <div class="bc-cmp" data-compare>${compareCols}</div>
  </section>

  <section class="bc-section bc-emergency" id="bc-emergency" aria-labelledby="bc-ec-title">
    <h2 id="bc-ec-title">If it already happened: emergency contraception</h2>
    <p class="bc-lede">${line(content.EMERGENCY.intro)}</p>
    <ol class="bc-ecs">${emergency}</ol>
    ${list(content.EMERGENCY.notes)}
  </section>

  <section class="bc-section" aria-labelledby="bc-talk-title">
    <h2 id="bc-talk-title">Getting it, and talking about it</h2>
    <div class="bc-talks">${talking}</div>
  </section>

  <section class="bc-section bc-limits" aria-labelledby="bc-lim-title">
    <h2 id="bc-lim-title">What these numbers can and can't tell you</h2>
    ${list(content.LIMITS)}
  </section>

  <p class="bc-disclaimer">This page is for learning. It can't tell which method is right for you; a clinician who knows your health can help you choose.${
    options.termsHref ? ` Please read <a href="${esc(options.termsHref)}">our terms of use</a> too.` : ""
  }</p>`;

  const sources = SOURCES.filter((s) => sourceNumber.has(s.id))
    .sort((a, b) => (sourceNumber.get(a.id) ?? 0) - (sourceNumber.get(b.id) ?? 0))
    .map(
      (s) => `
      <li id="bc-src-${s.id}" value="${sourceNumber.get(s.id)}">
        ${esc(s.cite)} <a href="${esc(s.url)}" rel="noopener" target="_blank">${esc(s.title)}</a>.
        ${esc(s.date)}.${s.pmid ? ` PMID ${esc(s.pmid)}.` : ""}${s.doi ? ` DOI ${esc(s.doi)}.` : ""}
      </li>`,
    )
    .join("");

  return `
<div class="bc-guide" data-bc-guide data-use="typical">
  ${body}
  <section class="bc-sources" aria-labelledby="bc-src-title">
    <h2 id="bc-src-title">Sources</h2>
    <ol>${sources}</ol>
  </section>
</div>`;
}
