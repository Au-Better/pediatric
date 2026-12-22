// The house on the home page (renderHome.ts), as SVG strings: a family's home cut open, where
// each room leads to one group of the families' pages. Every room is its own picture, so the
// house is two rooms wide on a phone and four on a computer. Same cartoon style as the site's other
// drawings: rosewood lines, honey and cream fills, never black. Colours come from the classes in
// styles/home.css, so the picture can turn from day to night; skin and hair are set per person.
import { person } from "../matchDay/matchDayArt";

/** The cat, sitting on (x, y). It shows only in the room whose light is on. */
const cat = (x: number, y: number, flip = false) =>
  `<g class="cat" transform="translate(${x} ${y})${flip ? " scale(-1 1)" : ""}"><path class="fur" d="M-8 0Q-10 -15 -1 -17Q9 -17 9 0Z"/><path class="tail" d="M8 -2Q18 -2 16 -11"/><path class="fur" d="M-10 -28L-9 -17Q-7 -11 -1 -11Q6 -11 8 -17L9 -28L4 -24H-5Z"/><circle class="eye" cx="-4" cy="-19" r="1.300"/><circle class="eye" cx="3.500" cy="-19" r="1.300"/><path class="fine thin" d="M-2 -15.500L-.3 -14.500L1.500 -15.500"/></g>`;

/** A hanging lamp and the light it throws, from the ceiling at (x, y) to the floor. */
const lamp = (x: number, y: number, drop: number, floor: number) =>
  `<path class="beam" d="M${x - 7} ${y + drop + 8}L${x - 46} ${floor}H${x + 46}L${x + 7} ${y + drop + 8}Z"/><path class="fine" d="M${x} ${y}V${y + drop}"/><path class="shade" d="M${x - 10} ${y + drop + 8}Q${x - 8} ${y + drop - 2} ${x} ${y + drop - 2}Q${x + 8} ${y + drop - 2} ${x + 10} ${y + drop + 8}Z"/>`;

const windowPane = (x: number, y: number, w: number, h: number) =>
  `<rect class="pane" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><path class="fine" d="M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}"/>`;

/** One room: its wall, what is in it, the cat, and the dark that falls when another is picked. */
const room = (x: number, y: number, inside: string, light: string) => {
  const all = `x="${x - 40}" y="${y - 40}" width="250" height="200"`;
  // "slice" keeps the floor in view and trims the edges if a room is a little wider or taller.
  return `<svg class="hh-art" viewBox="${x} ${y} 170 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false"><rect class="wall" ${all}/>${light}${inside}<rect class="dim" ${all}/></svg>`;
};

/** The bedroom: a child in bed with a thermometer, a bear, and a parent close by. */
const bedroom = room(
  35,
  130,
  windowPane(125, 147, 28, 30) +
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
  206,
  130,
  `<path class="tile" d="M160 208H420M160 229H420M210 208V250M232 208V250M254 208V250M276 208V250M298 208V250M320 208V250M342 208V250M364 208V250M386 208V250"/>` +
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
  24,
  250,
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
  200,
  250,
  `<path class="fridge" d="M331 294q0 -5 5 -5h24q5 0 5 5v75h-34z"/><path class="fine" d="M331 320H365M337 304v8M337 327v12"/><rect class="b-paper" x="344" y="327" width="15" height="18" rx="1.500"/><path class="wine-ln" d="M347.500 339v-5l4 -3.500l4 3.500v5z"/><circle class="hon" cx="351.500" cy="327" r="2"/>` +
    `<circle class="b-paper" cx="222" cy="300" r="10"/><path class="fine thin" d="M222 293.500V300L226.500 302.500"/>` +
    person({ x: 262, y: 379, s: 0.84, skin: "b", hair: "brown", cut: "short", wear: "blush", glasses: true, hands: [[-18, -39], [32, -60]] }) +
    `<g transform="translate(296 324) rotate(8)"><rect class="b-paper" x="-15" y="-10" width="30" height="20" rx="3"/><path class="wine-ln" d="M-8.500 -5v7M-12 -1.500h7M0 -4h10M0 1h10"/></g>` +
    `<path class="wood" d="M208 344h112v7H208zM216 351h7v18h-7zM305 351h7v18h-7z"/><path class="paper" d="M232 344l5 -5h30l-3 5z"/><path class="mug" d="M213 331h13v13h-13z"/><path class="fine" d="M226 334q6 0 6 4t-6 4"/><g class="steam"><path class="fine thin" d="M217 327q-2.500 -2.500 0 -5t0 -5M223 327q-2.500 -2.500 0 -5t0 -5"/></g>` +
    cat(288, 369, true),
  lamp(318, 250, 10, 370),
);

/** The roof, stretched to the house's width; its lines keep their thickness. */
export const roof =
  '<svg class="hh-roof" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M13 3H87Q88.500 3 89 6L99 92Q99.400 97 97.500 97H2.500Q.600 97 1 92L11 6Q11.500 3 13 3Z"/></svg>';

export const chimney =
  '<svg class="hh-chimney" viewBox="0 0 44 110" aria-hidden="true" focusable="false"><path class="puff" d="M22 24q-8 -5 0 -11t0 -9"/><path class="brick" d="M8 38h28v80h-28z"/><path class="brick" d="M4 31h36v10h-36z"/></svg>';

/**
 * The front yard, for this season's pages: a child with a snowman in winter, or with a ball
 * under a tree the rest of the year.
 */
export const yard = (winter: boolean) => {
  const kid = person({ x: 188, y: 443, s: 0.62, skin: "c", hair: "dark", cut: "short", wear: "honey", mouth: "open", hands: [[-24, -74], [25, -44]] });
  const things = winter
    ? `<g><circle class="snow" cx="246" cy="427" r="16"/><circle class="snow" cx="246" cy="403" r="11"/><path class="twig" d="M232 422l-14 -9M260 422l13 -11"/><circle class="eye" cx="242" cy="401" r="1.400"/><circle class="eye" cx="250" cy="401" r="1.400"/><path class="carrot" d="M246 404l9 2l-9 2z"/><path class="scarf" d="M236.500 411q9.500 5 19 0M252 413l3 10"/><path class="b-wine" d="M237 394h18v-3h-4v-8h-10v8h-4z"/></g>` +
      // The child's wool hat and scarf.
      `<path class="hat" d="M177.500 386.500Q178 375.500 188 375.500Q198 375.500 198.500 386.500Z"/><circle class="snow" cx="188" cy="374.500" r="3"/><path class="scarf" d="M180.500 402q7.500 4 15 0M193.500 403.500l3 8.500"/>`
    : `<path class="wood" d="M242 414h8v28h-8z"/><path class="leafy" d="M246 380q15 0 16 12q8 4 3 14q-6 10 -19 9q-13 1 -19 -9q-5 -10 3 -14q1 -12 16 -12z"/><circle class="b-wine" cx="216" cy="434" r="8"/><path class="fine thin" d="M209 431q7 4 14 0"/>`;
  return `<svg class="hh-art" viewBox="158 368 184 80" aria-hidden="true" focusable="false">${kid}${things}${cat(290, 442, true)}<path class="pine" d="M320 394l13 20h-6l11 17h-36l11 -17h-6zM316 431h8v11h-8z"/></svg>`;
};

/** Each room's picture. The yard is drawn apart, since it runs the width of the page. */
export const ROOM_ART = { sick: bedroom, medicine: bathroom, teens: teenRoom, insurance: kitchen };

/** Clouds by day, stars by night and, in winter, snow: placed by percent across and pixels down. */
export function skyBits(winter: boolean): string {
  const at = (cls: string, list: [number, number][], inside = "") =>
    list.map(([x, y], i) => `<i class="${cls} n${i % 3}" style="left:${x}%;top:${y}px">${inside}</i>`).join("");
  const star = '<svg viewBox="0 0 14 14"><path d="M7 0l2 5l5 2l-5 2l-2 5l-2 -5l-5 -2l5 -2z"/></svg>';
  const cloud = '<svg viewBox="0 0 60 30"><path d="M10 28q-10 0 -10 -8t10 -8q3 -10 14 -8q12 -5 16 6q18 0 18 10t-10 8z"/></svg>';
  return (
    at("hh-cloud by-day", [[24, 16], [58, 8]], cloud) +
    at("hh-star by-night", [[19, 20], [35, 12], [50, 24], [66, 10], [91, 34], [3, 118]], star) +
    (winter ? at("hh-flake", [[4, 74], [15, 60], [28, 34], [43, 14], [57, 30], [72, 20], [86, 16], [95, 62], [98, 130], [1, 170]]) : "")
  );
}
