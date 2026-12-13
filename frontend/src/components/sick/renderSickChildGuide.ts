// Builds the HTML of the "My kid is sick. What do I do?" guide from its content file.
//
// It is a plain function that returns a string, so the same markup serves the site (through
// SickChildGuide.astro) and a standalone preview, and the whole guide reads without JavaScript.
// The filter script (sickChildGuideClient.ts) only hides and shows parts of it.
// Only types are imported here; the content comes in as an argument.

import type { AgeId, Line, LinkKey, Source, Symptom } from "../../data/sickChild";

export interface GuideContent {
  AGES: { id: AgeId; label: string; short: string }[];
  CALL_911: Line[];
  AGE_NOTES: Record<AgeId, Line[]>;
  ALWAYS_CALL: Line[];
  OTHER_EMERGENCIES: { id: string; title: string; lines: Line[] }[];
  SYMPTOMS: Symptom[];
  DEHYDRATION: { level: "ok" | "today" | "er"; title: string; lines: Line[] }[];
  WHERE_TO_GO: { title: string; text: string }[];
  KEEP_READING: { to: LinkKey; text: string; about: string }[];
  SOURCES: Source[];
}

export interface RenderOptions {
  /** The address of each linked page, or null when that page isn't published with real content. */
  links: Record<LinkKey, string | null>;
  /**
   * What to do with a link whose page isn't live: "hide" leaves it out (the site), "mark" shows
   * it greyed with "not live yet" (the preview, so the reviewer sees where links will go).
   */
  pendingLinks: "hide" | "mark";
}

const esc = (text: string): string =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// Plain line icons, drawn in the text color.
const BACK_ICON = `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>`;
const PRINT_ICON = `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6"/><rect x="2" y="9" width="20" height="9" rx="2"/><path d="M6 14h12v7H6z"/></svg>`;

export function renderSickChildGuide(content: GuideContent, options: RenderOptions): string {
  const { AGES, SOURCES } = content;
  const sourceNumber = new Map(SOURCES.map((s, i) => [s.id, i + 1]));
  const ageShort = new Map(AGES.map((a) => [a.id, a.short]));

  const cites = (ids: string[] | undefined): string => {
    if (!ids?.length) return "";
    const parts = ids.map((id) => {
      const n = sourceNumber.get(id);
      if (!n) throw new Error(`Unknown source id "${id}" in sickChild content`);
      return `<a href="#sk-src-${id}" aria-label="Source ${n}">${n}</a>`;
    });
    return `<sup class="sk-cite">${parts.join(", ")}</sup>`;
  };

  const pageLink = (to: LinkKey, text: string): string => {
    const href = options.links[to];
    if (href) return `<a class="sk-link" href="${esc(href)}">${esc(text)}</a>`;
    if (options.pendingLinks === "mark") {
      return `<span class="sk-link sk-link-pending" title="This page isn't live yet">${esc(text)} <small>(not live yet)</small></span>`;
    }
    return "";
  };

  const ageAttr = (ages: AgeId[] | undefined): string =>
    ages?.length ? ` data-ages="${ages.join(" ")}"` : "";

  const ageTag = (ages: AgeId[] | undefined, label?: string): string => {
    if (!ages?.length) return "";
    const names = label ?? (ages.length === 1 ? ageShort.get(ages[0]) : agesRange(ages));
    return `<span class="sk-agetag">${esc(names ?? "")}</span> `;
  };

  // "6 months and older", "Under 6 months", or a joined list, for the tag shown before a line
  // while no age is picked.
  const agesRange = (ages: AgeId[]): string => {
    const order = AGES.map((a) => a.id);
    const idx = ages.map((a) => order.indexOf(a)).sort((x, y) => x - y);
    const contiguous = idx.every((v, i) => i === 0 || v === idx[i - 1] + 1);
    if (contiguous && idx[idx.length - 1] === order.length - 1) {
      const first = order[idx[0]];
      return first === "m3to5"
        ? "3 months and older"
        : first === "m6to11"
          ? "6 months and older"
          : first === "y1to5"
            ? "1 year and older"
            : ages.map((a) => ageShort.get(a)).join(", ");
    }
    if (contiguous && idx[0] === 0) {
      const last = order[idx[idx.length - 1]];
      return last === "m3to5"
        ? "Under 6 months"
        : last === "m6to11"
          ? "Under 1 year"
          : last === "y1to5"
            ? "Under 6 years"
            : ages.map((a) => ageShort.get(a)).join(", ");
    }
    return ages.map((a) => ageShort.get(a)).join(", ");
  };

  const lineHtml = (line: Line, tag: "li" | "p" = "li"): string => {
    const link = line.link ? pageLink(line.link.to, line.link.text) : "";
    return `<${tag}${ageAttr(line.ages)}>${ageTag(line.ages, line.ageLabel)}${esc(line.text)}${cites(line.src)}${
      link ? ` <span class="sk-more">${link}</span>` : ""
    }</${tag}>`;
  };

  const list = (lines: Line[], cls = ""): string =>
    `<ul class="sk-list${cls ? ` ${cls}` : ""}">${lines.map((l) => lineHtml(l)).join("")}</ul>`;

  const block = (title: string, cls: string, lines: Line[]): string =>
    lines.length
      ? `<div class="sk-block ${cls}"><h4>${esc(title)}</h4>${list(lines)}</div>`
      : "";

  const symptomCard = (s: Symptom): string => `
    <article class="sk-card" id="sk-sym-${s.id}" data-symptom="${s.id}">
      <h3>${esc(s.label)}</h3>
      <div class="sk-about">${s.about.map((l) => lineHtml(l, "p")).join("")}</div>
      ${block("Help at home", "sk-home", s.home)}
      ${block("Call the doctor today if", "sk-today", s.callToday)}
      ${block("Go to the emergency room now if", "sk-er", s.erNow)}
    </article>`;

  const dehydration = content.DEHYDRATION.map(
    (col) => `
      <div class="sk-dry sk-dry-${col.level}">
        <h3>${esc(col.title)}</h3>
        ${list(col.lines)}
      </div>`,
  ).join("");

  const ageNotes = AGES.map(
    (a) => `
      <div class="sk-agenote" data-ages="${a.id}" data-agenote>
        <h3>${esc(a.label)}</h3>
        ${list(content.AGE_NOTES[a.id])}
      </div>`,
  ).join("");

  const keepReading = content.KEEP_READING.map((k) => {
    const link = pageLink(k.to, k.text);
    return link ? `<li>${link}<span>${esc(k.about)}</span></li>` : "";
  }).join("");

  const sources = SOURCES.map(
    (s) => `
      <li id="sk-src-${s.id}">
        ${esc(s.cite)} <a href="${esc(s.url)}" rel="noopener" target="_blank">${esc(s.title)}</a>.
        ${esc(s.date)}.${s.pmid ? ` PMID ${esc(s.pmid)}.` : ""}${s.doi ? ` DOI ${esc(s.doi)}.` : ""}
      </li>`,
  ).join("");

  const otherEmergencies = content.OTHER_EMERGENCIES.map(
    (e) => `
      <details class="sk-emergency" id="sk-em-${e.id}">
        <summary>${esc(e.title)}</summary>
        ${list(e.lines)}
      </details>`,
  ).join("");

  const termsLink = pageLink("terms", "Before we begin");

  return `
<div class="sk-guide" data-sick-guide>
  <div class="sk-stage sk-stage-emergency" id="emergency">
    <section class="sk-911" aria-labelledby="sk-911-title">
      <h2 id="sk-911-title">Call 911 if your child:</h2>
      ${list(content.CALL_911)}
    </section>

    <section class="sk-other" aria-labelledby="sk-other-title">
      <h2 id="sk-other-title">Or if it's one of these:</h2>
      <div class="sk-emergencies">${otherEmergencies}</div>
    </section>

    <ul class="sk-lines">
      <li>Swallowed something harmful: Poison Help, <a href="tel:18002221222">1-800-222-1222</a>${cites(["poisonHelp"])}</li>
      <li>Crisis or talk of suicide: call or text <a href="tel:988">988</a>${cites(["lifeline988"])}</li>
    </ul>

    <a class="sk-continue" href="#what-to-do">Not an emergency</a>
  </div>

  <div class="sk-stage sk-stage-help" id="what-to-do">
  <div class="sk-bar">
    <a class="sk-icon sk-back" href="#emergency" data-back aria-label="Back">${BACK_ICON}</a>
    <span class="sk-dots" aria-hidden="true"><i data-dot="age"></i><i data-dot="symptoms"></i><i data-dot="advice"></i></span>
    <button type="button" class="sk-icon sk-print" data-print hidden aria-label="Print everything on this page" title="Print everything on this page">${PRINT_ICON}</button>
  </div>

  <section class="sk-q" data-q="age" aria-labelledby="sk-age-title">
    <h2 id="sk-age-title">How old is your child?</h2>
    <div class="sk-ages" role="group" aria-labelledby="sk-age-title" data-age-picker>
      ${AGES.map(
        (a) => `<button type="button" class="sk-age" data-age-choice="${a.id}">${esc(a.label)}</button>`,
      ).join("")}
    </div>
  </section>

  <section class="sk-q" data-q="symptoms" id="sk-q-symptoms" aria-labelledby="sk-sym-title">
    <h2 id="sk-sym-title">What's going on?</h2>
    <fieldset class="sk-chips" data-symptom-picker>
      <legend class="sk-sr">Symptoms. Pick all that fit.</legend>
      ${content.SYMPTOMS.map(
        (s) =>
          `<label class="sk-chip"><input type="checkbox" value="${s.id}"><span>${esc(s.label)}<i class="sk-tick" aria-hidden="true"></i></span></label>`,
      ).join("")}
    </fieldset>
    <a class="sk-continue" href="#sk-advice">Show what to do</a>
  </section>

  <div class="sk-advice" id="sk-advice">
  <p class="sk-answers" data-answers-row hidden><span data-answers></span> <a class="sk-link" href="#what-to-do">Change</a></p>

  <p class="sk-disclaimer">This page helps you decide what to do next. It doesn't replace your child's doctor, and it can't examine your child.${
    termsLink ? ` Please read ${termsLink} too.` : ""
  }</p>

  <section class="sk-step sk-first" aria-labelledby="sk-agenotes-title">
    <h2 id="sk-agenotes-title" class="sk-sr">For your child's age</h2>
    <div class="sk-agenotes">${ageNotes}</div>
    <div class="sk-always">
      <h3>For any fever, call the doctor right away if your child:</h3>
      ${list(content.ALWAYS_CALL)}
    </div>
  </section>

  <section class="sk-step" aria-labelledby="sk-cards-title">
    <h2 id="sk-cards-title">What to do</h2>
    <div class="sk-cards">${content.SYMPTOMS.map(symptomCard).join("")}</div>
  </section>

  <section class="sk-step" id="sk-dehydration" aria-labelledby="sk-dry-title">
    <h2 id="sk-dry-title">Is my child getting dehydrated?</h2>
    <p class="sk-hint">Vomiting, diarrhea and fever all make children lose water. Check the most serious signs first.</p>
    <div class="sk-drygrid">${dehydration}</div>
  </section>

  <section class="sk-step" aria-labelledby="sk-where-title">
    <h2 id="sk-where-title">Where to get care</h2>
    <ol class="sk-ladder">
      ${content.WHERE_TO_GO.map((w) => `<li><strong>${esc(w.title)}.</strong> ${esc(w.text)}</li>`).join("")}
    </ol>
    <p class="sk-gut"><strong>Trust your gut.</strong> You know your child best. If something feels wrong, call the doctor or go in, even if nothing on this page matches.</p>
  </section>

  ${
    keepReading
      ? `<section class="sk-step" aria-labelledby="sk-read-title">
    <h2 id="sk-read-title">Keep reading</h2>
    <ul class="sk-reading">${keepReading}</ul>
  </section>`
      : ""
  }

  <section class="sk-sources" aria-labelledby="sk-src-title">
    <h2 id="sk-src-title">Sources</h2>
    <ol>${sources}</ol>
  </section>
  </div>
  </div>
</div>`;
}
