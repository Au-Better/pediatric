// Builds the home page for families: a short greeting, then the house. "My kid is sick" is the
// large button in the roof, and picking a room lights it and opens its pages right under it. The
// words and page names come from the Studio (pages/index.astro); the drawings are in houseArt.ts,
// the light switch in homeClient.ts and the look in styles/home.css.
//
// Each room is a plain button that shows or hides its list. Without the script every list shows.
import type { RoomId } from "../../data/siteSections";
import { ICON_LINE } from "../icons";
import { ROOM_ART, chimney, roof, skyBits, yard } from "./houseArt";

export interface HomeLink {
  label: string;
  href: string;
}

export interface HomeRoom {
  id: RoomId;
  /** The heading the families' main page uses for the same pages. */
  heading: string;
  links: HomeLink[];
}

export interface HomeData {
  headline: string;
  /**
   * The Studio's intro. Its last sentence, the question, goes above the house; the sentences
   * before it, what Au Better is for, go under the house.
   */
  intro: string;
  /** The sick child guide, when it is published. */
  sick?: HomeLink;
  rooms: HomeRoom[];
  /** The families' main page, which lists everything. */
  familiesHref: string;
  /** True from December to February, when the front yard has snow and a snowman. */
  winter: boolean;
}

/** The short name on each room's sign. */
const ROOM_SIGNS: Record<RoomId, string> = {
  sick: "Sick day",
  medicine: "Meds and shots",
  season: "This season",
  teens: "Teens",
  insurance: "Insurance",
};

const esc = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** The lowercase word "better" is set in the playful display face, as the Studio's note says. */
const withBetter = (text: string) =>
  text
    .split(/(better)/)
    .map((part) => (part === "better" ? '<span class="hh-better">better</span>' : esc(part)))
    .join("");

const icon = (body: string, size = 26) =>
  `<svg width="${size}" height="${size}" ${ICON_LINE}>${body}</svg>`;
const dot = `<span class="au-dot" aria-hidden="true">${icon('<path d="m9 6 6 6-6 6"/>', 18)}</span>`;
const thermometer = icon('<path d="M14 14.760V3.500a2.500 2.500 0 0 0-5 0v11.260a4.500 4.500 0 1 0 5 0z"/><path d="M11.500 17.500v-7"/>', 30);
const sun = icon('<circle cx="12" cy="12" r="4.500"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/>', 34);
const moon = icon('<path d="M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"/>', 34);

export function renderHome(data: HomeData): string {
  const { rooms, winter } = data;
  const sentences = data.intro.trim().split(/(?<=[.!?])\s+/);
  const question = sentences.pop() ?? "";
  const mission = sentences.join(" ");

  const button = ({ id }: HomeRoom, art: string) =>
    `<button type="button" class="hh-room hh-room-${id}" aria-expanded="false" aria-controls="room-${id}" data-room="${id}">${art}<span class="hh-sign">${ROOM_SIGNS[id]}</span></button>`;
  const panel = ({ id, heading, links }: HomeRoom) =>
    `<div id="room-${id}" class="hh-panel hh-panel-${id}" hidden><h2>${esc(heading)}</h2><ul>${links
      .map((l) => `<li><a class="au-tile" href="${esc(l.href)}"><span>${esc(l.label)}</span>${dot}</a></li>`)
      .join("")}</ul></div>`;

  const indoors = rooms
    .map((r) => (r.id === "season" ? "" : button(r, ROOM_ART[r.id]) + panel(r)))
    .join("");
  const season = rooms.find((r) => r.id === "season");
  const sick = data.sick
    ? `<a class="hh-sick" href="${esc(data.sick.href)}" data-hh-sick>${thermometer}<span>${esc(data.sick.label)}<small>Emergency signs come first</small></span></a>`
    : "";

  return `<section class="hh" data-home data-room="" data-time="day">
<div class="hh-hello"><h1 class="au-rise">${esc(data.headline)}</h1><p class="au-rise">${withBetter(question)}</p></div>
<div class="hh-scene">${skyBits(winter)}<button type="button" class="hh-sky" aria-label="Switch to night" data-sky><span class="by-day">${sun}</span><span class="by-night">${moon}</span></button>
<div class="hh-top">${chimney}${roof}${sick}</div>
<div class="hh-house">${indoors}</div>
${season ? `<div class="hh-yard${winter ? " is-winter" : ""}">${button(season, yard(winter))}${panel(season)}</div>` : ""}</div>
<div class="hh-foot"><p class="hh-all"><a href="${esc(data.familiesHref)}">See every page for families</a></p>${mission ? `<p>${withBetter(mission)}</p>` : ""}</div>
</section><noscript><style>.hh-panel[hidden]{display:block!important}.hh-sky{display:none}</style></noscript>`;
}
