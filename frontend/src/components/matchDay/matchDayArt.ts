// The drawings on "What is Match Day?" (renderMatchDay.ts), as SVG strings. Same cartoon style as
// the site's other scrolling pages: rosewood lines, honey and cream fills, never black. People are
// built by person(); everything else is a small function, so scenes stay short and look alike.
// Colours come from the classes in styles/match-day.css; skin and hair are set per person.

type Point = [number, number];

const SKIN = { a: "#f3d3bd", b: "#d9a27e", c: "#a86f4d", d: "#7d4c34" } as const;
const HAIR = { dark: "#3a1a14", brown: "#7a4326", honey: "#c98f35", grey: "#b7a69c" } as const;

export interface Person {
  x: number;
  y: number;
  /** 1 is about 100 units tall. */
  s?: number;
  skin: keyof typeof SKIN;
  hair: keyof typeof HAIR;
  cut: "short" | "bun" | "curly" | "long";
  /** "coat" is a medical student's or doctor's white coat with a stethoscope. */
  wear: "coat" | "honey" | "rose" | "blush" | "wine";
  /** Where the left and right hands are, from the feet (0, 0) up. */
  hands?: [Point, Point];
  mouth?: "smile" | "open" | "flat" | "sad";
  glasses?: boolean;
}

const WEAR = { coat: "#fff", honey: "#e2b04a", rose: "#ecc9bd", blush: "#f6e3b4", wine: "#9c4a50" };

export function person(p: Person): string {
  const { x, y, s = 1, mouth = "smile" } = p;
  const [l, r] = p.hands ?? [[-19, -34], [19, -34]];
  const hair = HAIR[p.hair];
  const skin = SKIN[p.skin];
  const back = {
    short: "",
    bun: `<circle cx="0" cy="-104" r="7" fill="${hair}"/>`,
    curly: `<path fill="${hair}" d="M-17 -80a8 8 0 0 1 -1 -13a8 8 0 0 1 9 -11a9 9 0 0 1 17 0a8 8 0 0 1 10 11a8 8 0 0 1 -1 13z"/>`,
    long: `<path fill="${hair}" d="M-17 -62Q-22 -103 0 -103Q22 -103 17 -62Z"/>`,
  }[p.cut];
  const fringe =
    p.cut === "curly"
      ? `<path fill="${hair}" d="M-14 -87Q-12 -101 0 -101Q12 -101 14 -87Q6 -95 0 -93Q-7 -95 -14 -87Z"/>`
      : `<path fill="${hair}" d="M-15 -84Q-16 -101 0 -101Q16 -101 15 -84Q11 -93 3 -94Q-8 -93 -15 -84Z"/>`;
  const lips = {
    smile: `<path class="fine" d="M-5 -78Q0 -73 5 -78"/>`,
    open: `<path class="mouth" d="M-5.5 -79H5.5Q4 -72 0 -72Q-4 -72 -5.5 -79Z"/>`,
    flat: `<path class="fine" d="M-4 -77H4"/>`,
    sad: `<path class="fine" d="M-4.5 -75Q0 -79 4.5 -75"/>`,
  }[mouth];
  const arm = (from: Point, to: Point, out: number) => {
    const mx = (from[0] + to[0]) / 2 + out;
    const my = (from[1] + to[1]) / 2 + 4;
    const d = `M${from[0]} ${from[1]}Q${mx} ${my} ${to[0]} ${to[1]}`;
    return `<path class="sleeve-o" d="${d}"/><path class="sleeve" style="stroke:${WEAR[p.wear]}" d="${d}"/><circle class="skin" fill="${skin}" cx="${to[0]}" cy="${to[1]}" r="4"/>`;
  };
  const coat =
    p.wear === "coat"
      ? `<path class="fine" d="M-6 -67L0 -54L6 -67M0 -54V-31"/><path class="steth" d="M-7 -66Q-10 -50 -4 -47M7 -66Q10 -54 8 -46"/><circle class="hon" cx="8" cy="-44" r="3"/>`
      : `<path class="fine" d="M-6 -67Q0 -61 6 -67"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${back}<path class="leg" d="M-7 -32V-2H-11M7 -32V-2H11"/><path class="body" fill="${WEAR[p.wear]}" d="M-16 -29Q-19 -68 0 -68Q19 -68 16 -29Q0 -25 -16 -29Z"/>${coat}${arm([-13, -58], l, -5)}${arm([13, -58], r, 5)}<circle class="skin" fill="${skin}" cx="0" cy="-84" r="15"/>${fringe}<circle class="eye" cx="-5" cy="-84" r="1.7"/><circle class="eye" cx="5" cy="-84" r="1.7"/>${p.glasses ? `<path class="fine" d="M-9.500 -84a4.500 4.500 0 1 0 9 0a4.500 4.500 0 1 0 -9 0M.5 -84a4.500 4.500 0 1 0 9 0a4.500 4.500 0 1 0 -9 0"/>` : ""}${lips}</g>`;
}

/** Sam, the student the page follows, and Sam's parents. */
export const sam = (p: Partial<Person> & Point2): string =>
  person({ skin: "b", hair: "dark", cut: "curly", wear: "coat", ...p });
export const mom = (p: Partial<Person> & Point2): string =>
  person({ skin: "b", hair: "grey", cut: "bun", wear: "honey", ...p });
export const dad = (p: Partial<Person> & Point2): string =>
  person({ skin: "c", hair: "grey", cut: "short", wear: "wine", glasses: true, ...p });
interface Point2 {
  x: number;
  y: number;
}

/** Just a face in a circle: a student's token in the pairing story and on hospital seats. */
export function face(cx: number, cy: number, skin: keyof typeof SKIN, hair: keyof typeof HAIR, r = 13, curly = false): string {
  const k = r / 13;
  const curls = curly
    ? `<path fill="${HAIR[hair]}" d="M-13 3a6.500 6.500 0 0 1 -1 -11a7 7 0 0 1 7 -8a7.500 7.500 0 0 1 14 0a7 7 0 0 1 7 8a6.500 6.500 0 0 1 -1 11z"/>`
    : "";
  return `<g transform="translate(${cx} ${cy}) scale(${k})">${curls}<circle class="skin" fill="${SKIN[skin]}" r="13"/><path fill="${HAIR[hair]}" d="M-13 1Q-14 -15 0 -15Q14 -15 13 1Q9 -8 2 -8Q-8 -8 -13 1Z"/><circle class="eye" cx="-4.500" cy="1" r="1.600"/><circle class="eye" cx="4.500" cy="1" r="1.600"/><path class="fine" d="M-4 6Q0 9.500 4 6"/></g>`;
}

/** A hospital, standing on (x, y) at its bottom left. */
export function hospital(x: number, y: number, w: number, h: number, extra = ""): string {
  const roof = y - h;
  const mid = x + w / 2;
  const win = (wx: number, wy: number) => `<rect class="glass" x="${wx}" y="${wy}" width="13" height="13" rx="3"/>`;
  return `<rect class="wall" x="${x}" y="${roof}" width="${w}" height="${h}" rx="6"/><rect class="roof" x="${x - 5}" y="${roof - 9}" width="${w + 10}" height="13" rx="5"/><rect class="wall" x="${mid - 15}" y="${roof - 33}" width="30" height="27" rx="6"/><path class="cross" d="M${mid} ${roof - 27}V${roof - 13}M${mid - 7} ${roof - 20}H${mid + 7}"/>${win(x + 9, roof + 14)}${win(x + w - 22, roof + 14)}<path class="door" d="M${mid - 10} ${y}V${y - 21}Q${mid - 10} ${y - 27} ${mid - 4} ${y - 27}H${mid + 4}Q${mid + 10} ${y - 27} ${mid + 10} ${y - 21}V${y}Z"/>${extra}`;
}

/** An open envelope with the letter coming out. `letter` is drawn inside the letter's box. */
export function envelope(cx: number, y: number, w: number, letter: string, letterClass = ""): string {
  const h = w * 0.62;
  const x = cx - w / 2;
  return `<path class="env-in" d="M${x} ${y}L${cx} ${y - h * 0.62}L${x + w} ${y}Z"/><rect class="env-in" x="${x}" y="${y}" width="${w}" height="${h}" rx="7"/><g class="${letterClass}"><rect class="paper" x="${cx - w * 0.42}" y="${y - h * 0.95}" width="${w * 0.84}" height="${h * 1.5}" rx="6"/>${letter}</g><path class="env" d="M${x} ${y + 3}L${cx} ${y + h * 0.6}L${x + w} ${y + 3}V${y + h - 7}Q${x + w} ${y + h} ${x + w - 7} ${y + h}H${x + 7}Q${x} ${y + h} ${x} ${y + h - 7}Z"/><path class="fine" d="M${x + 5} ${y + h - 4}L${cx - w * 0.12} ${y + h * 0.5}M${x + w - 5} ${y + h - 4}L${cx + w * 0.12} ${y + h * 0.5}"/>`;
}

/** Confetti scattered over a box, always the same way (the numbers only look random). */
export function confetti(x: number, y: number, w: number, h: number, n: number): string {
  const kinds = ["c-hon", "c-rose", "c-wine"];
  let out = "";
  // A fixed scramble of i, between 0 and 1.
  const mix = (v: number) => {
    const f = Math.sin(v) * 43758.5453;
    return f - Math.floor(f);
  };
  for (let i = 0; i < n; i++) {
    // One piece per column, so the box fills evenly.
    const px = Math.round(x + ((i + mix(i * 12.9898 + 1)) / n) * w);
    const py = Math.round(y + mix(i * 78.233 + 2) * h);
    const turn = (i * 47) % 180;
    out +=
      i % 3 === 0
        ? `<circle class="${kinds[i % 3]}" cx="${px}" cy="${py}" r="3.200"/>`
        : `<rect class="${kinds[i % 3]}" x="${px - 5}" y="${py - 2}" width="10" height="4.500" rx="1.500" transform="rotate(${turn} ${px} ${py})"/>`;
  }
  return out;
}

/** A tear-off calendar page. */
export function calendar(x: number, y: number, w: number, h: number, top: string, big: string, cls = ""): string {
  const band = Math.min(26, h * 0.28);
  return `<g class="${cls}"><rect class="paper" x="${x}" y="${y}" width="${w}" height="${h}" rx="9"/><path class="cal-top" d="M${x} ${y + band}V${y + 9}Q${x} ${y} ${x + 9} ${y}H${x + w - 9}Q${x + w} ${y} ${x + w} ${y + 9}V${y + band}Z"/><text class="on-dark" x="${x + w / 2}" y="${y + band * 0.72}" font-size="${band * 0.56}">${top}</text><text x="${x + w / 2}" y="${y + band + (h - band) * 0.72}" font-size="${(h - band) * 0.6}">${big}</text></g>`;
}

/** A clock showing a time, with a label under it. */
export function clock(cx: number, cy: number, r: number, hour: number, label: string): string {
  const a = ((hour % 12) / 12) * 2 * Math.PI;
  const hx = (cx + Math.sin(a) * r * 0.5).toFixed(1);
  const hy = (cy - Math.cos(a) * r * 0.5).toFixed(1);
  return `<circle class="paper" cx="${cx}" cy="${cy}" r="${r}"/><path class="ln" d="M${cx} ${cy}L${hx} ${hy}"/><path class="fine" d="M${cx} ${cy}V${cy - r * 0.74}"/><circle class="hon" cx="${cx}" cy="${cy}" r="3"/><text x="${cx}" y="${cy + r + 19}" font-size="15">${label}</text>`;
}

/** A speech bubble with one or two short lines and a tail at (tx, ty). */
export function bubble(x: number, y: number, w: number, h: number, tail: string, lines: string[], size = 15): string {
  const mid = y + h / 2 - ((lines.length - 1) * size * 1.2) / 2 + size * 0.35;
  return `<path class="paper" d="${tail}"/><rect class="paper" x="${x}" y="${y}" width="${w}" height="${h}" rx="14"/><path class="paper-fill" d="${tail}"/>${lines
    .map((t, i) => `<text x="${x + w / 2}" y="${(mid + i * size * 1.2).toFixed(1)}" font-size="${size}">${t}</text>`)
    .join("")}`;
}

/** A cardboard moving box. */
export function box(x: number, y: number, w: number, h: number): string {
  return `<rect class="card-box" x="${x}" y="${y - h}" width="${w}" height="${h}" rx="3"/><path class="fine" d="M${x + w / 2 - 6} ${y - h}V${y - h + 11}H${x + w / 2 + 6}V${y - h}"/>`;
}

/** A round tick or cross badge. */
export const tick = (cx: number, cy: number, r = 11): string =>
  `<circle class="hon" cx="${cx}" cy="${cy}" r="${r}"/><path class="ln thin" d="M${cx - r * 0.45} ${cy}l${r * 0.32} ${r * 0.38}l${r * 0.6} ${-r * 0.75}"/>`;
