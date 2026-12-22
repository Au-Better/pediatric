// The drawings on the home page (renderHome.ts), as SVG strings: the family at the top and one
// picture for each large tile. Same cartoon style as the site's other drawings: rosewood lines,
// honey and cream fills, never black. Colours come from the classes in styles/home.css; skin and
// hair are set per person. The parts marked "wig" move a little when a tile comes on screen or is
// pointed at. All of it is decoration: each tile's own words say where it goes.
import { person, type Person } from "../matchDay/matchDayArt";
import type { ToolId } from "../../data/tools";

const cat = (x: number, y: number, s = 1, flip = false) =>
  `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"><path class="tail" d="M8 -2Q18 -2 16 -11"/><path class="fur" d="M-8 0Q-10 -15 -1 -17Q9 -17 9 0Z"/><path class="fur" d="M-10 -28L-9 -17Q-7 -11 -1 -11Q6 -11 8 -17L9 -28L4 -24H-5Z"/><circle class="eye" cx="-4" cy="-19" r="1.300"/><circle class="eye" cx="3.500" cy="-19" r="1.300"/><path class="fine thin" d="M-2 -15.500L-.3 -14.500L1.500 -15.500"/></g>`;

/** A person with extra shapes drawn over them, in the person's own units (feet at 0, 0). */
const dressed = (p: Person, extra: string, cls = "") =>
  `<g class="${cls}">${person(p)}<g transform="translate(${p.x} ${p.y}) scale(${p.s ?? 1})">${extra}</g></g>`;

const cheeks = '<circle class="cheek" cx="-9" cy="-79" r="2.800"/><circle class="cheek" cx="9" cy="-79" r="2.800"/>';
const headphones =
  '<path class="phones" d="M-16 -85Q-17 -105 0 -105Q17 -105 16 -85"/><rect class="hon" x="-20" y="-91" width="7" height="14" rx="3"/><rect class="hon" x="13" y="-91" width="7" height="14" rx="3"/>';

/** The family, standing on the "My kid is sick" button: their feet are at the bottom edge. */
export const family = `<svg class="hf-art hf-family" viewBox="0 0 420 178" aria-hidden="true" focusable="false">${dressed({ x: 62, y: 178, s: 1.35, skin: "b", hair: "grey", cut: "bun", wear: "honey", glasses: true, hands: [[-22, -34], [27, -60]] }, "", "hop h1")}${dressed({ x: 152, y: 178, s: 1.55, skin: "c", hair: "dark", cut: "short", wear: "wine", hands: [[-24, -36], [27, -40]] }, "", "hop h2")}${dressed({ x: 226, y: 178, s: 1.05, skin: "c", hair: "dark", cut: "curly", wear: "honey", mouth: "open", hands: [[-27, -57], [25, -92]] }, "", "hop h3")}${dressed({ x: 302, y: 178, s: 1.45, skin: "d", hair: "dark", cut: "long", wear: "rose", hands: [[-20, -34], [25, -88]] }, headphones, "hop h4")}<g class="hop h5">${cat(374, 177, 1.5)}</g></svg>`;

const tile = (inside: string) =>
  `<svg class="hf-art" viewBox="0 0 200 140" aria-hidden="true" focusable="false">${inside}</svg>`;

const germ = (x: number, y: number, r: number) =>
  `<g transform="translate(${x} ${y}) scale(${r / 10})"><path class="spikes" d="M0 -15V15M-15 0H15M-10.500 -10.500L10.500 10.500M10.500 -10.500L-10.500 10.500"/><circle class="germ" r="10"/><circle class="eye" cx="-3.500" cy="-1.500" r="1.700"/><circle class="eye" cx="3.500" cy="-1.500" r="1.700"/><path class="fine" d="M-3 4.500Q0 2.500 3 4.500"/></g>`;

const flake = (x: number, y: number, r: number) => `<circle class="flake" cx="${x}" cy="${y}" r="${r}"/>`;

/** The pages with a large picture tile, in order: each one's short name, colour and drawing. */
export const PICTURE_TILES: { tool: ToolId; name: string; tone: string; art: string }[] = [
  {
    tool: "bellyPain",
    name: "Belly pain",
    tone: "honey",
    art: tile(
      dressed(
        { x: 100, y: 190, s: 1.7, skin: "d", hair: "dark", cut: "curly", wear: "rose", mouth: "sad", hands: [[-6, -43], [7, -41]] },
        '<path class="fine" d="M-10 -89.500l6 -2.500M10 -89.500l-6 -2.500"/>',
      ) + '<g class="wig"><path class="zap" d="M46 98l-9 7l11 5l-10 8M154 98l9 7l-11 5l10 8"/></g>',
    ),
  },
  {
    tool: "strepColdEar",
    name: "Strep, cold or ear?",
    tone: "rose",
    art: tile(
      dressed(
        { x: 100, y: 190, s: 1.7, skin: "a", hair: "brown", cut: "short", wear: "honey", mouth: "flat", hands: [[-19, -32], [12, -70]] },
        `${cheeks}<circle class="nose" cx="0" cy="-80.500" r="3"/><path class="scarf" d="M-13 -66q13 6 26 0M-9 -64l-3 16"/><path class="paper" d="M4 -78q5 -6 9 -1q6 0 4 6q1 6 -6 5q-6 2 -7 -4z"/>`,
      ) + `<g class="wig">${germ(34, 44, 11)}${germ(166, 34, 9)}${germ(172, 92, 7)}</g>`,
    ),
  },
  {
    tool: "constipation",
    name: "Constipation",
    tone: "dark",
    art: tile(
      `<path class="paper" d="M64 44h72q6 0 6 6v36H58V50q0 -6 6 -6z"/><path class="fine" d="M124 56h10"/><path class="paper" d="M50 84h100q5 0 5 5t-5 5H50q-5 0 -5 -5t5 -5z"/><path class="paper" d="M54 94h92q-2 24 -24 31v20H78V125Q56 118 54 94z"/>${cat(88, 44, 1.15)}<g class="wig"><path class="paper" d="M166 74h22v44q-6 5 -11 0t-11 0z"/><ellipse class="paper" cx="177" cy="73" rx="12" ry="12"/><circle class="hole" cx="177" cy="73" r="4"/></g>`,
    ),
  },
  {
    tool: "careOptions",
    name: "Where to go",
    tone: "light",
    art: tile(
      `<path class="wood" d="M95 12h10v132H95z"/><g class="wig"><path class="b-wine" d="M58 22h78l16 14l-16 14H58z"/><path class="white-ln" d="M97 28v16M89 36h16"/></g><path class="b-hon" d="M142 58H64L48 72l16 14h78z"/><path class="fine" d="M88 74l11 -9l11 9v8H88zM99 82v-5"/><path class="b-rose" d="M58 94h78l16 14l-16 14H58z"/><path class="fine" d="M86 101h17v13H86zM103 107l8 -5v12l-8 -5"/><path class="hill" d="M-4 142V134Q60 120 110 131T204 128V142Z"/>`,
    ),
  },
  {
    tool: "doseCalculator",
    name: "Dose calculator",
    tone: "rose",
    art: tile(
      `<path class="b-hon" d="M36 62q0 -10 10 -12v-10h32v10q10 2 10 12v84H36z"/><path class="b-wine" d="M42 22h40v18H42z"/><path class="fine" d="M50 26v10M58 26v10M66 26v10M74 26v10"/><path class="paper" d="M36 74h52v40H36z"/><path class="drop" d="M62 80C70 90 72 95 72 98a10 10 0 0 1 -20 0C52 95 54 90 62 80Z"/><g class="wig"><g transform="translate(140 76) rotate(28)"><path class="paper" d="M-14 -34h28v62q0 6 -6 6h-16q-6 0 -6 -6z"/><path class="liquid" d="M-12 0h24v27q0 5 -5 5h-14q-5 0 -5 -5z"/><path class="fine" d="M-14 -20h9M-14 -6h9M-14 8h9M-14 20h9"/><path class="b-wine" d="M-4 -62h8v58h-8zM-15 -68h30v8h-30zM-13 -5h26v7h-26z"/><path class="paper" d="M-4 34h8v13h-8z"/></g></g>`,
    ),
  },
  {
    tool: "fluSeason",
    name: "Flu season",
    tone: "dark",
    art: tile(
      `<g class="wig">${flake(26, 30, 5)}${flake(58, 62, 3.500)}${flake(150, 22, 4)}${flake(178, 58, 5)}${flake(38, 98, 4)}${flake(166, 100, 3.500)}</g><circle class="snow" cx="100" cy="132" r="40"/><circle class="snow" cx="100" cy="72" r="28"/><path class="b-wine2" d="M76 48h48v-7h-9V18H85v23h-9z"/><circle class="eye" cx="91" cy="67" r="3"/><circle class="eye" cx="109" cy="67" r="3"/><path class="carrot" d="M100 74l20 4l-20 4z"/><path class="glass" d="M96 88l30 10l-2 5.500l-30 -10z"/><path class="scarf wide" d="M77 98q23 13 46 0M114 102l7 24"/>`,
    ),
  },
  {
    tool: "medicineCabinet",
    name: "Medicine cabinet",
    tone: "light",
    art: tile(
      `<path class="b-rose" d="M66 24L30 12V150L66 140Z"/><circle class="hon" cx="38" cy="82" r="3.500"/><rect class="case" x="64" y="24" width="108" height="124" rx="6"/><path class="shelf" d="M66 80H170M66 134H170"/><g class="wig"><rect class="b-hon" x="76" y="48" width="20" height="31" rx="4"/><rect class="b-wine" x="78" y="40" width="16" height="9" rx="2"/></g><rect class="b-wine" x="104" y="42" width="18" height="37" rx="4"/><path class="white-ln" d="M108 56h10M108 63h10"/><path class="b-rose" d="M130 58h30v21h-30z"/><path class="fine" d="M136 65h18M136 71h12"/><rect class="paper" x="76" y="102" width="38" height="31" rx="5"/><path class="wine-ln" d="M95 109v17M86.500 117.500h17"/><path class="b-hon" d="M126 108q0 -5 5 -5h10q5 0 5 5v25h-20z"/><path class="b-wine" d="M151 112h12v21h-12z"/>`,
    ),
  },
  {
    tool: "vaccineSafety",
    name: "Vaccine side effects",
    tone: "honey",
    art: tile(
      dressed(
        { x: 96, y: 190, s: 1.7, skin: "b", hair: "dark", cut: "bun", wear: "blush", mouth: "open", hands: [[-20, -32], [33, -80]] },
        '<g transform="translate(26 -61) rotate(-62)"><rect class="band" x="-10" y="-4.500" width="20" height="9" rx="4.500"/><path class="fine thin" d="M-3 -4V4M3 -4V4"/></g>',
      ) + '<g class="wig"><path class="heart" d="M34 58Q18 45 24 36Q31 30 34 39Q37 30 44 36Q50 45 34 58ZM176 100Q163 90 168 82Q174 77 176 84Q179 77 184 82Q189 90 176 100Z"/></g>',
    ),
  },
];
