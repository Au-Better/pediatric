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
  <p class="sk-disclaimer">This page helps you decide what to do next. It doesn't replace your child's doctor, and it can't examine your child.${
    termsLink ? ` Please read ${termsLink} too.` : ""
  }</p>

  <section class="sk-911" aria-labelledby="sk-911-title">
    <h2 id="sk-911-title">Call 911 now if your child:</h2>
    ${list(content.CALL_911)}
    <p class="sk-911-also">If you think your child swallowed something harmful, like medicine, a cleaning product or a button battery, call <strong>Poison Help at <a href="tel:18002221222">1-800-222-1222</a></strong>. It's free, confidential and open 24 hours, with interpreters.${cites(["poisonHelp"])}</p>
    <p class="sk-911-also">If your child or teen talks about suicide or is in crisis, call or text <strong><a href="tel:988">988</a></strong>, any time.${cites(["lifeline988"])}</p>
  </section>

  <p class="sk-tools">
    <button type="button" class="sk-print" data-print hidden>Print this page</button>
    <span class="sk-print-note" data-print hidden>Prints what you've picked below. To print everything, choose "Show all ages" and pick no symptoms.</span>
  </p>

  <section class="sk-other" aria-labelledby="sk-other-title">
    <h2 id="sk-other-title">Other emergencies</h2>
    <p class="sk-hint">Tap one to see what to do right now.</p>
    <div class="sk-emergencies">${otherEmergencies}</div>
  </section>

  <section class="sk-step" aria-labelledby="sk-age-title">
    <h2 id="sk-age-title"><span class="sk-num">1</span> How old is your child?</h2>
    <fieldset class="sk-chips" data-age-picker>
      <legend class="sk-sr">Age</legend>
      ${AGES.map(
        (a) =>
          `<label class="sk-chip"><input type="radio" name="sk-age" value="${a.id}"><span>${esc(a.label)}</span></label>`,
      ).join("")}
      <label class="sk-chip"><input type="radio" name="sk-age" value="" checked><span>Show all ages</span></label>
    </fieldset>
    <div class="sk-agenotes">${ageNotes}</div>
    <div class="sk-always">
      <h3>For any fever, call the doctor right away if your child:</h3>
      ${list(content.ALWAYS_CALL)}
    </div>
  </section>

  <section class="sk-step" aria-labelledby="sk-sym-title">
    <h2 id="sk-sym-title"><span class="sk-num">2</span> What's going on?</h2>
    <p class="sk-hint">Pick everything that fits. Each one shows what usually helps at home, and when to call or go in.</p>
    <fieldset class="sk-chips" data-symptom-picker>
      <legend class="sk-sr">Symptoms</legend>
      ${content.SYMPTOMS.map(
        (s) =>
          `<label class="sk-chip"><input type="checkbox" value="${s.id}"><span>${esc(s.label)}</span></label>`,
      ).join("")}
    </fieldset>
    <p class="sk-filter-note" data-filter-note hidden></p>
    <div class="sk-cards">${content.SYMPTOMS.map(symptomCard).join("")}</div>
  </section>

  <section class="sk-step" id="sk-dehydration" aria-labelledby="sk-dry-title">
    <h2 id="sk-dry-title"><span class="sk-num">3</span> Is my child getting dehydrated?</h2>
    <p class="sk-hint">Vomiting, diarrhea and fever all make children lose water. Check these signs, starting from the right.</p>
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
</div>`;
}
