// Builds the HTML of the "RSV, flu, COVID-19 and pneumonia shots" page from its content file.
//
// A plain function that returns a string, so the same markup serves the site (through
// RespiratoryVaccines.astro) and a standalone preview. The page reads in full without JavaScript;
// the script (respiratoryVaccinesClient.ts) only switches the age tabs and opens the cards.
// Only types are imported here; the content comes in as an argument.

import type { RvAge, RvLine, RvLinkKey, RvPart, RvVaccine, Source } from "../../data/respiratoryVaccines";

export interface RvContent {
  DISCLAIMER: string;
  INTRO: RvLine[];
  AGES: RvAge[];
  VACCINES: RvVaccine[];
  TOGETHER: RvLine[];
  BEFORE: RvLine[];
  AFTER: RvLine[];
  CALL_DOCTOR: RvLine[];
  CALL_911: RvLine[];
  ALSO: RvLine[];
  KEEP_READING: { to: RvLinkKey; text: string; about: string; hash?: string }[];
  SOURCES: Source[];
}

export interface RvRenderOptions {
  /** The address of each linked page, or null when that page isn't published with real content. */
  links: Record<RvLinkKey, string | null>;
  /** "hide" leaves out links to pages that aren't live (the site); "mark" greys them (the preview). */
  pendingLinks: "hide" | "mark";
  /** HTML put after the intro: the respiratory virus counter's card, once its page is published. */
  afterIntro?: string;
}

const esc = (text: string): string =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Escapes, then turns `**bold**` into <strong>. */
const rich = (text: string): string => esc(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

/** A small shield in each vaccine's colour. */
const SHIELD = `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M12 2.5 4.5 5.4v6.1c0 4.7 3.2 8.6 7.5 10 4.3-1.4 7.5-5.3 7.5-10V5.4L12 2.5Z" fill="currentColor" opacity=".22"/><path d="M12 2.5 4.5 5.4v6.1c0 4.7 3.2 8.6 7.5 10 4.3-1.4 7.5-5.3 7.5-10V5.4L12 2.5Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="m8.6 12.1 2.4 2.4 4.6-4.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export function renderRespiratoryVaccines(content: RvContent, options: RvRenderOptions): string {
  const { SOURCES, VACCINES } = content;
  const sourceNumber = new Map(SOURCES.map((s, i) => [s.id, i + 1]));
  const shortName = new Map(VACCINES.map((v) => [v.id, v.title]));

  const cites = (ids: string[] | undefined): string => {
    if (!ids?.length) return "";
    const parts = ids.map((id) => {
      const n = sourceNumber.get(id);
      if (!n) throw new Error(`Unknown source id "${id}" in respiratoryVaccines content`);
      return `<a href="#rv-src-${id}" aria-label="Source ${n}">${n}</a>`;
    });
    return `<sup class="rv-cite">${parts.join(", ")}</sup>`;
  };

  const pageLink = (to: RvLinkKey, text: string, hash?: string): string => {
    const href = options.links[to];
    if (href) return `<a class="rv-link" href="${esc(href)}${hash ? `#${esc(hash)}` : ""}">${esc(text)}</a>`;
    if (options.pendingLinks === "mark") {
      return `<span class="rv-link rv-pending" title="This page isn't live yet">${esc(text)} <em>(not live yet)</em></span>`;
    }
    return "";
  };

  const line = (l: RvLine): string => {
    const link = l.link ? pageLink(l.link.to, l.link.text, l.link.hash) : "";
    return `<li>${rich(l.text)}${cites(l.src)}${link ? ` ${link}` : ""}</li>`;
  };
  const list = (lines: RvLine[] | undefined): string =>
    lines?.length ? `<ul>${lines.map(line).join("")}</ul>` : "";

  // Who gets what: one tab per age. Without the script, every age shows, one after another.
  const tabs = content.AGES.map(
    (a, i) =>
      `<button type="button" role="tab" class="rv-tab" id="rv-tab-${a.id}" aria-controls="rv-age-${a.id}" aria-selected="${i === 0}" data-age="${a.id}">${esc(a.label)}</button>`,
  ).join("");
  const panels = content.AGES.map(
    (a) => `
      <div class="rv-agepanel" role="tabpanel" id="rv-age-${a.id}" aria-labelledby="rv-tab-${a.id}" data-agepanel="${a.id}">
        <h3 class="rv-agetitle">${esc(a.label)}</h3>
        <ul class="rv-agelist">
          ${a.lines
            .map(
              (l) => `
          <li class="rv-v-${l.vaccine}">
            <a class="rv-tag" href="#rv-${l.vaccine}" data-open="rv-${l.vaccine}">${esc(shortName.get(l.vaccine) ?? l.vaccine)}</a>
            <span>${rich(l.text)}${cites(l.src)}</span>
          </li>`,
            )
            .join("")}
        </ul>
      </div>`,
  ).join("");

  const part = (p: RvPart): string => {
    if (p.kind === "differ") {
      return `
        <div class="rv-part rv-differ"><span class="rv-label">${esc(p.label)}</span>
          ${list(p.lines)}
          <div class="rv-cols">
            <div class="rv-col"><span class="rv-who">The AAP</span>${list(p.aap)}</div>
            <div class="rv-col"><span class="rv-who">The CDC</span>${list(p.cdc)}</div>
          </div>
        </div>`;
    }
    return `<div class="rv-part"><span class="rv-label">${esc(p.label)}</span>${list(p.lines)}</div>`;
  };

  const cards = VACCINES.map(
    (v) => `
    <article class="rv-card rv-v-${v.id}" id="rv-${v.id}">
      <button class="rv-face" type="button" aria-expanded="false" aria-controls="rv-${v.id}-back">
        <span class="rv-icon">${SHIELD}</span>
        <span class="rv-title">${esc(v.title)}</span>
        <span class="rv-use">${esc(v.use)}</span>
        <span class="rv-names">${esc(v.names)}</span>
        <span class="rv-foot"><span class="rv-stat">${esc(v.stat)}</span><span class="rv-hint">Tap to open</span></span>
      </button>
      <div class="rv-back" id="rv-${v.id}-back">
        ${v.parts.map(part).join("")}
      </div>
    </article>`,
  ).join("");

  const keepReading = content.KEEP_READING.map((k) => {
    const link = pageLink(k.to, k.text, k.hash);
    return link ? `<li>${link}<span>${esc(k.about)}</span></li>` : "";
  }).join("");

  const sources = SOURCES.map(
    (s) => `
      <li id="rv-src-${s.id}">
        ${esc(s.cite)} <a href="${esc(s.url)}" rel="noopener" target="_blank">${esc(s.title)}</a>.
        ${esc(s.date)}.${s.pmid ? ` PMID ${esc(s.pmid)}.` : ""}${s.doi ? ` DOI ${esc(s.doi)}.` : ""}
      </li>`,
  ).join("");

  return `
<div class="rv" data-rv>
  <p class="rv-disclaimer">${esc(content.DISCLAIMER)}</p>

  <div class="rv-intro">
    ${content.INTRO.map((l) => `<p>${rich(l.text)}${cites(l.src)}</p>`).join("")}
  </div>

  ${options.afterIntro ?? ""}

  <section class="rv-section" aria-labelledby="rv-who-h">
    <h2 id="rv-who-h">Who gets what</h2>
    <div class="rv-tabs" role="tablist" aria-label="Your child's age" hidden data-tabs>${tabs}</div>
    <div class="rv-ages">${panels}</div>
  </section>

  <section class="rv-section" aria-labelledby="rv-shots-h">
    <h2 id="rv-shots-h">The four shots</h2>
    <p class="rv-sub">Tap a card for what it prevents, how well it works, and side effects.</p>
    <div class="rv-deck">${cards}</div>
  </section>

  <section class="rv-section" aria-labelledby="rv-together-h">
    <h2 id="rv-together-h">Several at one visit</h2>
    ${list(content.TOGETHER)}
  </section>

  <section class="rv-section" aria-labelledby="rv-before-h">
    <h2 id="rv-before-h">Before the shot</h2>
    ${list(content.BEFORE)}
  </section>

  <section class="rv-section" id="rv-after" aria-labelledby="rv-after-h">
    <h2 id="rv-after-h">After the shot</h2>
    ${list(content.AFTER)}
    <div class="rv-box rv-box-doctor">
      <h3>Call the doctor</h3>
      ${list(content.CALL_DOCTOR)}
    </div>
    <div class="rv-box rv-box-911">
      <h3>Call 911</h3>
      ${list(content.CALL_911)}
    </div>
    ${list(content.ALSO)}
  </section>

  ${
    keepReading
      ? `<section class="rv-section rv-read" aria-labelledby="rv-read-h">
    <h2 id="rv-read-h">Keep reading</h2>
    <ul>${keepReading}</ul>
  </section>`
      : ""
  }

  <section class="rv-section rv-sources" aria-labelledby="rv-src-h">
    <h2 id="rv-src-h">Sources</h2>
    <ol>${sources}</ol>
  </section>
</div>`;
}
