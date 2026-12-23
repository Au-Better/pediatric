// Builds the HTML for the "How to stay healthy this flu season" page from data/fluSeason.ts.
// Kept apart from the Astro component so a preview can be built from the same code.

import * as C from "../../data/fluSeason";
import type { FluLine, FluLinkKey } from "../../data/fluSeason";
import type { SeasonBox } from "./seasonBox";
import { lineIcon } from "../icons";

export interface RenderOptions {
  /** Where each linked page lives, or null while that page isn't live (its link is left out). */
  links: Record<FluLinkKey, string | null>;
  /** The "This season so far" box, from CDC's newest weekly report. Defaults to SEASON_NOW. */
  season?: SeasonBox;
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Escapes text and turns **words** into bold. */
const rich = (s: string) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

// Simple line drawings, one per section, in the site's one icon style (components/icons.ts).
const ICON: Record<string, string> = {
  compare: `<circle cx="9" cy="12" r="5.5"/><circle cx="15" cy="12" r="5.5"/>`,
  shield: `<path d="M12 3l7 3v5c0 4.6-3 8.3-7 10-4-1.7-7-5.4-7-10V6z"/><path d="M9 12l2 2 4-4"/>`,
  people: `<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9.5" r="2.3"/><path d="M2.5 20c.6-3.6 2.8-5.5 5.5-5.5s4.9 1.9 5.5 5.5"/><path d="M14.5 15.2c.8-.5 1.6-.7 2.5-.7 2.3 0 3.9 1.6 4.4 4.5"/>`,
  question: `<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 1 1 3.4 2.4c-.6.3-1 .8-1 1.5v.6"/><circle cx="12" cy="16.9" r=".6" fill="currentColor"/>`,
  hands: `<path d="M12 21c-4 0-7-2.8-7-6.6V9.5a1.5 1.5 0 0 1 3 0V12"/><path d="M8 12V5.5a1.5 1.5 0 0 1 3 0V11"/><path d="M11 11V4.5a1.5 1.5 0 0 1 3 0V11"/><path d="M14 11V6a1.5 1.5 0 0 1 3 0v8.4c0 3.8-2 6.6-5 6.6"/>`,
  cup: `<path d="M5 8h12v5a6 6 0 0 1-12 0z"/><path d="M17 9.5h1.5a2.5 2.5 0 0 1 0 5H16.6"/><path d="M8 3.5c0 1.2 1 1.3 1 2.5M12 3.5c0 1.2 1 1.3 1 2.5"/>`,
  pill: `<rect x="3" y="8.5" width="18" height="7" rx="3.5" transform="rotate(-35 12 12)"/><path d="M9.7 8.7l4.6 6.6"/>`,
  school: `<path d="M3 10l9-5 9 5-9 5z"/><path d="M7 12.3v4.2c1.3 1.4 3 2 5 2s3.7-.6 5-2v-4.2"/>`,
  bell: `<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2.2 2.2 0 0 0 4 0"/>`,
};
const icon = (name: string) => lineIcon(ICON[name], 'class="fs-icon"');

export function renderFluSeason(opts: RenderOptions): string {
  const season: SeasonBox = opts.season ?? { asOf: C.SEASON_NOW.asOf, lines: C.SEASON_NOW.lines };
  // The season box cites the CDC report it was written from.
  const fluView = season.fluViewSource;
  const SOURCES = fluView ? C.SOURCES.map((s) => (s.id === fluView.id ? fluView : s)) : C.SOURCES;
  // Sources are numbered in the order the page first cites them.
  const order: string[] = [];
  const num = (id: string) => {
    if (!SOURCES.some((s) => s.id === id)) throw new Error(`fluSeason: unknown source ${id}`);
    let i = order.indexOf(id);
    if (i < 0) i = order.push(id) - 1;
    return i + 1;
  };
  const cites = (ids?: string[]) =>
    ids?.length
      ? `<sup class="fs-cite">${ids
          .map((id) => {
            const n = num(id);
            return `<a href="#fs-src-${id}" aria-label="Source ${n}">${n}</a>`;
          })
          .join(", ")}</sup>`
      : "";
  const pageLink = (to: FluLinkKey, text: string) => {
    const href = opts.links[to];
    return href ? `<a class="fs-link" href="${esc(href)}">${esc(text)}</a>` : "";
  };
  const line = (l: FluLine) => {
    const link = l.link ? pageLink(l.link.to, l.link.text) : "";
    return `${rich(l.text)}${cites(l.src)}${link ? ` ${link}` : ""}`;
  };
  const list = (lines: FluLine[], cls = "fs-list") =>
    `<ul class="${cls}">${lines.map((l) => `<li>${line(l)}</li>`).join("")}</ul>`;
  const para = (l: FluLine) => `<p>${line(l)}</p>`;
  const head = (id: string, ic: string, title: string) =>
    `<h2 id="${id}">${icon(ic)}<span>${esc(title)}</span></h2>`;

  // The page in two halves, so a parent with a sick child doesn't have to scroll past the vaccine
  // to find what to do. Each half lists its sections, which double as the jump links.
  const parts: { id: string; title: string; blurb: string; sections: [string, string][] }[] = [
    {
      id: "fs-part-sick",
      title: "If your child has flu",
      blurb: "Spotting it, warning signs, care at home and flu medicine.",
      sections: [
        ["fs-cold", "Flu or a cold?"],
        ["fs-help", "When to get help"],
        ["fs-risk", "Who gets sickest"],
        ["fs-home", "Care at home"],
        ["fs-meds", "Flu medicine"],
        ["fs-school", "Back to school"],
      ],
    },
    {
      id: "fs-part-prevent",
      title: "Keeping flu away",
      blurb: "The vaccine, how many doses, shot or spray, and other ways to stay well.",
      sections: [
        ["fs-vaccine", "The vaccine"],
        ["fs-doses", "How many doses"],
        ["fs-spray", "Shot or spray"],
        ["fs-worries", "Vaccine questions"],
        ["fs-prevent", "Other ways"],
      ],
    },
  ];
  const partHead = (i: number) => {
    const p = parts[i];
    return `<header class="fs-part-head" id="${p.id}"><span class="fs-part-num">${i + 1}</span><h2 class="fs-part-title">${esc(p.title)}</h2></header>`;
  };

  const V = C.VACCINE;
  const D = V.doses;

  const body = `
<p class="fs-disclaimer">${esc(C.DISCLAIMER)}</p>

<section class="fs-911" aria-labelledby="fs-911-h">
  <h2 id="fs-911-h">Call 911 if your child:</h2>
  ${list(C.CALL_911, "fs-list")}
  ${(() => {
    const l = pageLink("sickChild", "My kid is sick. What do I do?");
    return l ? `<p class="fs-911-more">For any sick child, start with ${l}</p>` : "";
  })()}
</section>

<nav class="fs-paths" aria-label="On this page">
  ${parts
    .map(
      (p, i) => `<div class="fs-path">
    <a class="fs-path-main" href="#${p.id}"><span class="fs-part-num">${i + 1}</span><span><strong>${esc(p.title)}</strong><span class="fs-path-blurb">${esc(p.blurb)}</span></span></a>
    <div class="fs-path-links">${p.sections.map(([id, t]) => `<a href="#${id}">${esc(t)}</a>`).join("")}</div>
  </div>`,
    )
    .join("")}
</nav>

<section class="fs-season" aria-labelledby="fs-season">
  <h2 id="fs-season"><span class="fs-dot" aria-hidden="true"></span><span>This season so far</span></h2>
  <p class="fs-asof">From the CDC's report for ${esc(season.asOf)}</p>
  ${list(season.lines)}
</section>

<div class="fs-part fs-part-sick">
${partHead(0)}

<section aria-labelledby="fs-cold">
  ${head("fs-cold", "compare", "Is it flu or a cold?")}
  <div class="fs-pair">
    <div class="fs-col fs-col-flu"><h3>Flu</h3>${list(C.FLU_VS_COLD.flu)}</div>
    <div class="fs-col"><h3>Cold</h3>${list(C.FLU_VS_COLD.cold)}</div>
  </div>
  <div class="fs-aside"><h3>How long flu lasts</h3>${list(C.FLU_VS_COLD.after)}</div>
</section>

<section aria-labelledby="fs-help">
  ${head("fs-help", "bell", "When to get help")}
  <p>For anything in the red box at the top of this page, call 911.</p>
  ${C.GET_HELP.map(
    (g) => `<div class="fs-level fs-level-${g.level}"><h3>${esc(g.title)}</h3>${list(g.lines)}</div>`,
  ).join("")}
</section>

<section aria-labelledby="fs-risk">
  ${head("fs-risk", "people", "Who gets sickest")}
  ${para(C.HIGH_RISK.intro)}
  ${list(C.HIGH_RISK.groups, "fs-list fs-risk")}
  <p class="fs-note">${line(C.HIGH_RISK.note)}</p>
</section>

<section aria-labelledby="fs-home">
  ${head("fs-home", "cup", "Caring for flu at home")}
  ${list(C.HOME_CARE, "fs-list fs-roomy")}
</section>

<section aria-labelledby="fs-meds">
  ${head("fs-meds", "pill", "Flu medicine")}
  ${list(C.ANTIVIRALS, "fs-list fs-roomy")}
</section>

<section aria-labelledby="fs-school">
  ${head("fs-school", "school", "Back to school or child care")}
  ${list(C.BACK_TO_SCHOOL)}
</section>
</div>

<div class="fs-part fs-part-prevent">
${partHead(1)}

<section aria-labelledby="fs-vaccine">
  ${head("fs-vaccine", "shield", "The flu vaccine")}
  ${list(V.who)}
  <div class="fs-callout">${V.babies.map(para).join("")}</div>

  <h3>When</h3>
  ${list(V.timing)}

  <h3 id="fs-doses">How many doses?</h3>
  <ol class="fs-steps" aria-label="How many doses your child needs">
    <li class="fs-qstep">
      <p class="fs-qnum">Question 1</p>
      <p class="fs-step">${esc(D.question)}</p>
      <p class="fs-answer"><span class="fs-tag">No</span> ${line(D.no)}</p>
      <p class="fs-answer fs-answer-go"><span class="fs-tag">Yes</span> Go to question 2.</p>
    </li>
    <li class="fs-qstep">
      <p class="fs-qnum">Question 2, for ages 6 months to 8 years</p>
      <p class="fs-step">${esc(D.yesQuestion)}</p>
      <p class="fs-answer"><span class="fs-tag">Yes</span> ${line(D.yesYes)}</p>
      <p class="fs-answer fs-answer-two"><span class="fs-tag">No or not sure</span> ${line(D.yesNo)}</p>
    </li>
  </ol>
  ${list(D.notes, "fs-list fs-small")}

  <h3 id="fs-spray">Shot or nasal spray?</h3>
  <div class="fs-pair">
    <div class="fs-col">${para(V.shot)}</div>
    <div class="fs-col">${para(V.spray)}</div>
  </div>
  <div class="fs-aside"><p class="fs-aside-lead">${esc(V.sprayNot.intro)}</p>
  ${list(V.sprayNot.lines)}</div>
  ${list([V.sprayNot.after, V.home], "fs-list fs-small")}
</section>

<section aria-labelledby="fs-worries">
  ${head("fs-worries", "question", "Questions parents ask about the vaccine")}
  <div class="fs-qa">
    ${C.WORRIES.map(
      (w) => `<details><summary>${esc(w.q)}</summary>${w.a.map(para).join("")}</details>`,
    ).join("")}
  </div>
</section>

<section aria-labelledby="fs-prevent">
  ${head("fs-prevent", "hands", "Other ways to keep flu away")}
  ${list(C.PREVENT)}
</section>
</div>
`;

  // Built after the body, so the numbers follow the order of first citation.
  const sources = order
    .map((id) => {
      const s = SOURCES.find((x) => x.id === id)!;
      return `<li id="fs-src-${s.id}">${esc(s.cite)} <a href="${esc(s.url)}" rel="noopener" target="_blank">${esc(s.title)}</a>. ${esc(s.date)}.${s.pmid ? ` PMID ${esc(s.pmid)}.` : ""}${s.doi ? ` DOI ${esc(s.doi)}.` : ""}</li>`;
    })
    .join("");

  return `<div class="fs">${body}
<section class="fs-sources" aria-labelledby="fs-src-h">
  <h2 id="fs-src-h">Sources</h2>
  <ol>${sources}</ol>
</section>
</div>`;
}
