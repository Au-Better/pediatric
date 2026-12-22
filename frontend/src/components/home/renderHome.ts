// Builds the home page for families: the greeting, the two buttons a worried parent needs first,
// and the house, where picking a room turns on its light and lists that room's pages. The words
// and page names come from the Studio (pages/index.astro); the drawing is in houseArt.ts, the
// light switch in homeClient.ts and the look in styles/home.css.
//
// The rooms are a set of tabs, so a keyboard or screen reader moves through them as one control.
// Without its script the page lists every room's pages, one group after another.
import type { RoomId } from "../../data/siteSections";
import { ICON_LINE } from "../icons";
import { HOUSE, ROOM_BOX, house } from "./houseArt";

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
  intro: string;
  /** The sick child guide and the dose calculator, when they are published. */
  sick?: HomeLink;
  dose?: HomeLink;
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
  match: "Match Day",
};

const esc = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const icon = (body: string, size = 26) =>
  `<svg width="${size}" height="${size}" ${ICON_LINE}>${body}</svg>`;
const dot = `<span class="au-dot" aria-hidden="true">${icon('<path d="m9 6 6 6-6 6"/>', 18)}</span>`;
const thermometer = icon('<path d="M14 14.760V3.500a2.500 2.500 0 0 0-5 0v11.260a4.500 4.500 0 1 0 5 0z"/><path d="M11.500 17.500v-7"/>');
const syringe = icon('<path d="M8 8.500h8V18a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2zM12 20v2.200M12 8.500V3M9 3h6M8 12h3M8 15.500h3"/>');
const sun = icon('<circle cx="12" cy="12" r="4.500"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/>', 30);
const moon = icon('<path d="M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"/>', 30);

const percent = (part: number, whole: number) => `${((part / whole) * 100).toFixed(2)}%`;

export function renderHome(data: HomeData): string {
  const { rooms, winter } = data;
  const first = rooms[0]?.id;

  // The lowercase word "better" is set in the playful display face, as the Studio's note says.
  const intro = data.intro
    .split(/(better)/)
    .map((part) => (part === "better" ? '<span class="hh-better">better</span>' : esc(part)))
    .join("");

  const buttons = [
    data.sick &&
      `<a class="hh-sick" href="${esc(data.sick.href)}" data-hh-sick>${thermometer}<span>${esc(data.sick.label)}<small>Emergency signs come first</small></span></a>`,
    data.dose &&
      `<a class="au-tile hh-dose" href="${esc(data.dose.href)}"><span class="hh-with-icon">${syringe}${esc(data.dose.label)}</span>${dot}</a>`,
  ]
    .filter(Boolean)
    .join("");

  const signs = rooms
    .map(({ id }) => {
      const [x, y, w, h] = ROOM_BOX[id];
      const place = `left:${percent(x, HOUSE.w)};top:${percent(y, HOUSE.h)};width:${percent(w, HOUSE.w)};height:${percent(h, HOUSE.h)}`;
      const on = id === first;
      return `<button type="button" role="tab" id="room-tab-${id}" class="hh-room hh-room-${id}" style="${place}" aria-controls="room-${id}" aria-selected="${on}" tabindex="${on ? 0 : -1}" data-room="${id}"><span class="hh-sign">${ROOM_SIGNS[id]}</span></button>`;
    })
    .join("");

  const panels = rooms
    .map(
      ({ id, heading, links }) =>
        `<div role="tabpanel" id="room-${id}" class="hh-panel" aria-labelledby="room-heading-${id}"${id === first ? "" : " hidden"}><h2 id="room-heading-${id}">${esc(heading)}</h2><ul>${links
          .map((l) => `<li><a class="au-tile" href="${esc(l.href)}"><span>${esc(l.label)}</span>${dot}</a></li>`)
          .join("")}</ul></div>`,
    )
    .join("");

  return `<section class="hh" data-home data-room="${first ?? ""}" data-time="day">
<div class="hh-hello"><h1 class="au-rise">${esc(data.headline)}</h1><p class="au-rise">${intro}</p>${buttons ? `<div class="hh-first au-rise au-rise-2">${buttons}</div>` : ""}</div>
<div class="hh-scene">${house(winter)}<div role="tablist" aria-label="Rooms in the house">${signs}</div><button type="button" class="hh-sky" aria-label="Switch to night" data-sky><span class="by-day">${sun}</span><span class="by-night">${moon}</span></button></div>
<div class="hh-panels"><p class="hh-hint">Pick a room and its light comes on.</p>${panels}<p class="hh-all"><a href="${esc(data.familiesHref)}">See every page for families</a></p></div>
</section><noscript><style>.hh-panel[hidden]{display:block!important}.hh-hint,.hh-sky{display:none}</style></noscript>`;
}
