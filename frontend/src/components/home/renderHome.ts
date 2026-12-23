// Builds the home page for families: a greeting with the family standing on the "My kid is sick"
// button, eight picture tiles that each open a page, and the other family pages as plain buttons.
// Everything is one tap away. The words and page names come from the Studio (pages/index.astro);
// the drawings and the tiles' short names are in homeArt.ts and the look in styles/home.css.
import { ICON_LINE } from "../icons";
import { family } from "./homeArt";

export interface HomeLink {
  label: string;
  href: string;
}

export interface HomeTile extends HomeLink {
  /** Its colour: "honey", "rose", "light" or "dark" (styles/home.css). */
  tone: string;
  art: string;
}

export interface HomeData {
  headline: string;
  /**
   * The Studio's intro. Its last sentence, the question, goes under the greeting; the sentences
   * before it, what Au Better is for, go at the foot of the page.
   */
  intro: string;
  /** The sick child guide, when it is published. */
  sick?: HomeLink;
  tiles: HomeTile[];
  /** The families' other pages, which have no picture tile. */
  more: HomeLink[];
  /** The families' main page, which lists everything. */
  familiesHref: string;
}

const esc = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** The lowercase word "better" is set in the playful display face, as the Studio's note says. */
const withBetter = (text: string) =>
  text
    .split(/(better)/)
    .map((part) => (part === "better" ? '<span class="hf-better">better</span>' : esc(part)))
    .join("");

const icon = (body: string, size: number) =>
  `<svg width="${size}" height="${size}" ${ICON_LINE}>${body}</svg>`;
const dot = `<span class="au-dot" aria-hidden="true">${icon('<path d="m9 6 6 6-6 6"/>', 18)}</span>`;
const thermometer = icon('<path d="M14 14.760V3.500a2.500 2.500 0 0 0-5 0v11.260a4.500 4.500 0 1 0 5 0z"/><path d="M11.500 17.500v-7"/>', 32);

export function renderHome(data: HomeData): string {
  const sentences = data.intro.trim().split(/(?<=[.!?])\s+/);
  const question = sentences.pop() ?? "";
  const mission = sentences.join(" ");

  const sick = data.sick
    ? `<a class="hf-sick" href="${esc(data.sick.href)}" data-hf-sick>${thermometer}<span>${esc(data.sick.label)}<small>Emergency signs come first</small></span></a>`
    : "";
  const tiles = data.tiles
    .map(
      (t) =>
        `<li><a class="hf-tile hf-${t.tone}" href="${esc(t.href)}" data-hf-tile><span>${esc(t.label)}</span>${t.art}</a></li>`,
    )
    .join("");
  const more = data.more
    .map((l) => `<li><a class="au-tile" href="${esc(l.href)}"><span>${esc(l.label)}</span>${dot}</a></li>`)
    .join("");

  return `<div class="hf" data-home>
<section class="hf-hero"><div class="hf-hello"><h1>${esc(data.headline)}</h1><p>${withBetter(question)}</p></div><div class="hf-stand">${family}${sick}</div></section>
${tiles ? `<section aria-labelledby="hf-tiles"><h2 id="hf-tiles">What's going on?</h2><ul class="hf-tiles">${tiles}</ul></section>` : ""}
${more ? `<section aria-labelledby="hf-more"><h2 id="hf-more">More for families</h2><ul class="hf-more">${more}</ul></section>` : ""}
<div class="hf-foot">${mission ? `<p>${withBetter(mission)}</p>` : ""}<p><a href="${esc(data.familiesHref)}">See every page for families</a></p></div>
</div>`;
}
