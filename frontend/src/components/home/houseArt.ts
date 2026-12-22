// The house on the home page (renderHome.ts), as SVG strings: a cutaway of a family's home where
// each room leads to one group of the families' pages. Same cartoon style as the site's other
// drawings: rosewood lines, honey and cream fills, never black. Colours come from the classes in
// styles/home.css, so the picture can turn from day to night; skin and hair are set per person.
import { person } from "../matchDay/matchDayArt";
import type { RoomId } from "../../data/siteSections";

/** The drawing's size. The room buttons laid over it are placed in the same units. */
export const HOUSE = { w: 400, h: 448 } as const;

/** Where each room's button sits over the drawing: left, top, width, height. */
export const ROOM_BOX: Record<RoomId, [number, number, number, number]> = {
  sick: [30, 130, 180, 120],
  medicine: [210, 130, 160, 120],
  season: [0, 372, 400, 76],
  teens: [30, 250, 160, 120],
  insurance: [190, 250, 180, 120],
  match: [104, 56, 192, 74],
};

/** The cat, sitting on (x, y). It shows only in the room whose light is on. */
const cat = (x: number, y: number, flip = false) =>
  `<g class="cat" transform="translate(${x} ${y})${flip ? " scale(-1 1)" : ""}"><path class="fur" d="M-8 0Q-10 -15 -1 -17Q9 -17 9 0Z"/><path class="tail" d="M8 -2Q18 -2 16 -11"/><path class="fur" d="M-10 -28L-9 -17Q-7 -11 -1 -11Q6 -11 8 -17L9 -28L4 -24H-5Z"/><circle class="eye" cx="-4" cy="-19" r="1.300"/><circle class="eye" cx="3.500" cy="-19" r="1.300"/><path class="fine thin" d="M-2 -15.500L-.3 -14.500L1.500 -15.500"/></g>`;

/** A hanging lamp and the light it throws, from the ceiling at (x, y) to the floor. */
const lamp = (x: number, y: number, drop: number, floor: number) =>
  `<path class="beam" d="M${x - 7} ${y + drop + 8}L${x - 46} ${floor}H${x + 46}L${x + 7} ${y + drop + 8}Z"/><path class="fine" d="M${x} ${y}V${y + drop}"/><path class="shade" d="M${x - 10} ${y + drop + 8}Q${x - 8} ${y + drop - 2} ${x} ${y + drop - 2}Q${x + 8} ${y + drop - 2} ${x + 10} ${y + drop + 8}Z"/>`;

const windowPane = (x: number, y: number, w: number, h: number) =>
  `<rect class="pane" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><path class="fine" d="M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}"/>`;

/** One room: its walls, what is in it, the cat, and the dark that lifts when its light is on. */
const room = (id: RoomId, shape: string, inside: string, light = "") =>
  `<g class="room r-${id}"><clipPath id="hh-in-${id}"><path d="${shape}"/></clipPath><g clip-path="url(#hh-in-${id})"><path class="wall" d="${shape}"/>${light}${inside}<path class="dim" d="${shape}"/></g><path class="edge" d="${shape}"/></g>`;

const box = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}z`;

/** The bedroom: a child in bed with a thermometer, a bear, and a parent close by. */
const bedroom = room(
  "sick",
  box(30, 130, 180, 120),
  windowPane(121, 147, 28, 30) +
    person({ x: 186, y: 249, s: 0.76, skin: "c", hair: "dark", cut: "bun", wear: "wine", hands: [[-30, -44], [17, -34]] }) +
    `<path class="wood" d="M44 192q0 -6 6 -6t6 6v56h-12z"/><rect class="pillow" x="55" y="211" width="36" height="17" rx="7"/>` +
    `<circle class="skin" fill="#d9a27e" cx="80" cy="205" r="12.500"/><path fill="#3a1a14" d="M67.500 205Q66 191 80 191Q94 191 92.500 205Q88 197 81 197Q72 197 67.500 205Z"/><circle class="cheek" cx="73.500" cy="209" r="2.600"/><circle class="cheek" cx="87" cy="209" r="2.600"/><path class="fine thin" d="M73.500 204.500q2 1.600 4 0M82.500 204.500q2 1.600 4 0"/><path class="glass" d="M80.500 210.500L95 203l1.800 3.400L82 213.500z"/>` +
    `<path class="blanket" d="M58 240V226Q74 216 96 219Q128 212 158 222Q162 224 162 230V240Z"/><path class="patch" d="M104 217.500V240M132 217.500V240"/>` +
    `<path class="wood" d="M52 238h112v7H52zM156 232h8v16h-8z"/>` +
    `<g><circle class="bear" cx="140" cy="203" r="4"/><circle class="bear" cx="152" cy="203" r="4"/><ellipse class="bear" cx="146" cy="217" rx="8.500" ry="7"/><circle class="bear" cx="146" cy="207" r="7.500"/><circle class="eye" cx="143.500" cy="206" r="1.100"/><circle class="eye" cx="148.500" cy="206" r="1.100"/><circle class="eye" cx="146" cy="209" r="1.200"/></g>` +
    cat(112, 218),
  lamp(166, 130, 14, 250),
);

/** The bathroom: an open medicine cabinet, a sink, and a child showing off a bandage. */
const bathroom = room(
  "medicine",
  box(210, 130, 160, 120),
  `<path class="tile" d="M212 208H368M212 229H368M232 208V250M254 208V250M276 208V250M298 208V250M320 208V250M342 208V250"/>` +
    `<g transform="translate(0 6)"><rect class="case" x="312" y="160" width="44" height="44" rx="4"/><path class="door-o" d="M312 160L297 154V198L312 204Z"/><path class="fine" d="M313 182H355"/>` +
    `<rect class="b-hon" x="318" y="169" width="8" height="12" rx="2"/><rect class="b-wine" x="329" y="167" width="8" height="14" rx="2"/><rect class="b-paper" x="340" y="171" width="11" height="10" rx="2"/><rect class="b-paper" x="318" y="190" width="14" height="12" rx="2"/><path class="wine-ln" d="M325 192.500v7M321.500 196h7"/><rect class="b-hon" x="337" y="188" width="9" height="14" rx="2"/></g>` +
    `<path class="paper" d="M308 218H360Q359 232 344 233H324Q309 232 308 218Z"/><path class="paper" d="M327 233h14l2 16h-18z"/><path class="fine" d="M334 218v-6q0 -4 -7 -4"/>` +
    `<path class="wood" d="M232 240h36v9h-36z"/>` +
    person({ x: 250, y: 240, s: 0.68, skin: "d", hair: "dark", cut: "curly", wear: "honey", mouth: "open", hands: [[-22, -36], [27, -78]] }) +
    `<g transform="translate(263 201) rotate(-52)"><rect class="band" x="-8" y="-3.500" width="16" height="7" rx="3.500"/><path class="fine thin" d="M-2 -3V3M2 -3V3"/></g>` +
    cat(288, 249, true),
  lamp(355, 130, 8, 250),
);

/** The teenager's room: headphones, a phone, music, and a lock on the door. */
const teenRoom = room(
  "teens",
  box(30, 250, 160, 120),
  `<path class="door" d="M150 296q0 -4 4 -4h24q4 0 4 4v73h-32z"/><circle class="hon" cx="156" cy="334" r="2.200"/><path class="fine" d="M162 313v-3.500a4 4 0 0 1 8 0V313"/><rect class="hon" x="159" y="313" width="14" height="11" rx="2.500"/>` +
    `<rect class="b-paper" x="42" y="284" width="26" height="32" rx="2" transform="rotate(-4 55 300)"/><path class="heart" d="M55 309Q45 301 48.500 296Q52 292.500 55 297Q58 292.500 61.500 296Q65 301 55 309Z"/>` +
    person({ x: 104, y: 379, s: 0.8, skin: "a", hair: "brown", cut: "long", wear: "rose", hands: [[-5, -41], [6, -41]] }) +
    `<rect class="phone" x="99.500" y="336" width="10" height="15" rx="2"/><path class="phones" d="M91 312Q90 295.500 104 295.500Q118 295.500 117 312"/><rect class="hon" x="87.500" y="307" width="6.500" height="12" rx="3"/><rect class="hon" x="114" y="307" width="6.500" height="12" rx="3"/>` +
    `<path class="bag" d="M70 369Q66 346 84 347Q94 357 104 357Q115 357 125 347Q142 346 138 369Z"/>` +
    `<g class="notes"><path class="note" d="M127 304v-12l8 -2v11"/><circle class="note-d" cx="124.800" cy="304" r="2.600"/><circle class="note-d" cx="132.800" cy="301.500" r="2.600"/></g>` +
    cat(55, 369),
  lamp(128, 250, 10, 370),
);

/** The kitchen: a parent with a health insurance card, forms on the table, a mug, a fridge. */
const kitchen = room(
  "insurance",
  box(190, 250, 180, 120),
  `<path class="fridge" d="M331 294q0 -5 5 -5h24q5 0 5 5v75h-34z"/><path class="fine" d="M331 320H365M337 304v8M337 327v12"/><rect class="b-paper" x="344" y="327" width="15" height="18" rx="1.500"/><path class="wine-ln" d="M347.500 339v-5l4 -3.500l4 3.500v5z"/><circle class="hon" cx="351.500" cy="327" r="2"/>` +
    `<circle class="b-paper" cx="222" cy="300" r="10"/><path class="fine thin" d="M222 293.500V300L226.500 302.500"/>` +
    person({ x: 262, y: 379, s: 0.84, skin: "b", hair: "brown", cut: "short", wear: "blush", glasses: true, hands: [[-18, -39], [32, -60]] }) +
    `<g transform="translate(296 324) rotate(8)"><rect class="b-paper" x="-15" y="-10" width="30" height="20" rx="3"/><path class="wine-ln" d="M-8.500 -5v7M-12 -1.500h7M0 -4h10M0 1h10"/></g>` +
    `<path class="wood" d="M208 344h112v7H208zM216 351h7v18h-7zM305 351h7v18h-7z"/><path class="paper" d="M232 344l5 -5h30l-3 5z"/><path class="mug" d="M213 331h13v13h-13z"/><path class="fine" d="M226 334q6 0 6 4t-6 4"/><g class="steam"><path class="fine thin" d="M217 327q-2.500 -2.500 0 -5t0 -5M223 327q-2.500 -2.500 0 -5t0 -5"/></g>` +
    cat(288, 369, true),
  lamp(318, 250, 10, 370),
);

/** The attic, for parents of medical students: a white coat, a cap on a trunk, moving boxes. */
const attic = room(
  "match",
  "M200 24L362 130H38Z",
  `<path class="fine" d="M153 84V129M143 129h20M145 90q8 -5 16 0"/><path class="paper" d="M147 91q6 -4 12 0l8 6l-3 25h-22l-3 -25z"/><path class="fine thin" d="M149 91l4 11l4 -11M153 102v20"/><path class="steth" d="M147.500 93q-1 13 5 13t6 -8"/>` +
    `<path class="wood" d="M176 111q0 -7 7 -7h38q7 0 7 7v18h-52z"/><path class="fine" d="M176 114h52"/><rect class="hon" x="197" y="110" width="10" height="9" rx="2"/>` +
    `<g class="cap"><path class="b-wine" d="M191 95v7q11 6 22 0v-7z"/><path class="b-wine" d="M202 85l22 8.500l-22 8.500l-22 -8.500z"/><path class="tassel" d="M202 93.500l15 2.500v9"/></g>` +
    `<path class="carton" d="M240 108h32v21h-32z"/><path class="fine" d="M252 108v7h8v-7"/>` +
    cat(287, 129, true),
);

/** Snowflakes over the whole picture in winter, always in the same places. */
const flakes = [[24, 96], [70, 24], [118, 40], [290, 20], [382, 60], [388, 180], [14, 210], [388, 300], [12, 330], [150, 14], [258, 44], [344, 26]]
  .map(([x, y], i) => `<circle class="flake f${i % 3}" cx="${x}" cy="${y}" r="${i % 2 ? 2.4 : 3.2}"/>`)
  .join("");

/** The front yard, for this season's pages: a snowman in winter, a ball and a tree otherwise. */
const yard = (winter: boolean) => {
  const kid = person({ x: 188, y: 443, s: 0.62, skin: "c", hair: "dark", cut: "short", wear: "honey", mouth: "open", hands: [[-24, -74], [25, -44]] });
  const things = winter
    ? `<g><circle class="snow" cx="266" cy="427" r="16"/><circle class="snow" cx="266" cy="403" r="11"/><path class="twig" d="M252 422l-14 -9M280 422l13 -11"/><circle class="eye" cx="262" cy="401" r="1.400"/><circle class="eye" cx="270" cy="401" r="1.400"/><path class="carrot" d="M266 404l9 2l-9 2z"/><path class="scarf" d="M256.500 411q9.500 5 19 0M272 413l3 10"/><path class="b-wine" d="M257 394h18v-3h-4v-8h-10v8h-4z"/></g>` +
      // The child's wool hat and scarf.
      `<path class="hat" d="M177.500 386.500Q178 375.500 188 375.500Q198 375.500 198.500 386.500Z"/><circle class="snow" cx="188" cy="374.500" r="3"/><path class="scarf" d="M180.500 402q7.500 4 15 0M193.500 403.500l3 8.500"/>`
    : `<path class="wood" d="M263 414h8v22h-8z"/><path class="leafy" d="M267 383q15 0 16 12q8 4 3 13q-6 9 -19 8q-13 1 -19 -8q-5 -9 3 -13q1 -12 16 -12z"/><circle class="b-wine" cx="222" cy="432" r="8"/><path class="fine thin" d="M215 429q7 4 14 0"/>`;
  const shape = "M-4 386Q14 368 60 367H330Q380 367 404 380V452H-4Z";
  return `<g class="room r-season${winter ? " winter" : ""}"><path class="ground" d="${shape}"/>${kid}${things}${cat(330, 436, true)}<path class="pine" d="M372 386l13 20h-6l11 17h-36l11 -17h-6zM368 423h8v9h-8z"/><path class="dim" d="${shape}"/></g>`;
};

/** The whole picture. Decorative: the rooms' buttons over it carry the words. */
export function house(winter: boolean): string {
  return `<svg class="hh-art" viewBox="0 0 ${HOUSE.w} ${HOUSE.h}" aria-hidden="true" focusable="false">
<g class="by-night"><path class="star" d="M22 150l2 5l5 2l-5 2l-2 5l-2 -5l-5 -2l5 -2zM112 22l1.600 4l4 1.600l-4 1.600l-1.600 4l-1.600 -4l-4 -1.600l4 -1.600zM372 118l1.600 4l4 1.600l-4 1.600l-1.600 4l-1.600 -4l-4 -1.600l4 -1.600zM262 16l1.600 4l4 1.600l-4 1.600l-1.600 4l-1.600 -4l-4 -1.600l4 -1.600z"/></g>
<g class="by-day"><path class="cloud" d="M92 62q-10 0 -10 -8t10 -8q3 -10 14 -8q12 -5 16 6q11 0 11 9t-10 9zM346 118q-8 0 -8 -6t8 -7q3 -8 12 -6q9 -3 12 5q9 1 9 8t-8 6z"/></g>
<path class="chimney" d="M304 96V46h26v66z"/><path class="chimney" d="M300 40h34v9h-34z"/><g class="smoke"><path class="puff" d="M317 32q-8 -5 0 -11t0 -11"/></g>
${attic}${bedroom}${bathroom}${teenRoom}${kitchen}
<path class="roof" d="M200 8L388 131q3 9 -8 8L200 25L20 139q-11 1 -8 -8Z"/>
${yard(winter)}${winter ? `<g class="flakes">${flakes}</g>` : ""}
</svg>`;
}
