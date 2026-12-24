// People for the scrolling guides' drawings, in the same cartoon style as the home page and
// "What is Match Day?": they are built by person() and face() in ../matchDay/matchDayArt.ts.
// These helpers only place them by the drawing's own coordinates (where the feet stand, how
// tall the person is, where the hands go), so a guide can swap a figure without doing the sums.
// Colours: every fill is written as an inline style, so a guide's own class rules (its .body or
// .hon, for example) can't repaint a person. The line styles are in each guide's stylesheet,
// under the guide's drawing id and the class "ppl".
import { face, person, type Person } from "../matchDay/matchDayArt";

type Point = [number, number];
type Look = Pick<Person, "skin" | "hair" | "cut" | "wear" | "mouth" | "glasses">;

/** Inline every fill so guide styles can't override it. */
const solid = (svg: string) => svg.replace(/ fill="(#[0-9a-fA-F]{3,8})"/g, ' style="fill:$1"');

/** The person's height in their own units, from the feet to the top of the head. */
const HEIGHT = 101;

/**
 * A standing person whose feet are at `feet` and the top of whose head is at `top`, in the
 * drawing's own units. `hands`, if given, are where the left and right hands go, also in the
 * drawing's units. `flip` mirrors the person (for one facing the other way).
 */
export function standing(look: Look, feet: Point, top: number, hands?: [Point, Point], flip = false): string {
  const s = (feet[1] - top) / HEIGHT;
  const local = (p: Point): Point => [((p[0] - feet[0]) / s) * (flip ? -1 : 1), (p[1] - feet[1]) / s];
  // Mirrored, the hand on the drawing's left belongs to the person's right arm.
  const own = hands ? ((flip ? [local(hands[1]), local(hands[0])] : [local(hands[0]), local(hands[1])]) as [Point, Point]) : undefined;
  const body = person({ ...look, x: 0, y: 0, s: 1, hands: own });
  return `<g class="ppl" transform="translate(${feet[0]} ${feet[1]}) scale(${flip ? -s : s} ${s})">${solid(body)}</g>`;
}

const MOUTH = { smile: "", flat: "M-4 7H4", sad: "M-4 8.500Q0 5 4 8.500" } as const;

/** A face: a head with hair, eyes and a mouth, its centre at (cx, cy) and radius r. */
export function head(
  cx: number,
  cy: number,
  r: number,
  look: Pick<Person, "skin" | "hair">,
  curly = false,
  mouth: keyof typeof MOUTH = "smile",
): string {
  let svg = solid(face(cx, cy, look.skin, look.hair, r, curly));
  if (MOUTH[mouth]) svg = svg.replace('d="M-4 6Q0 9.500 4 6"', `d="${MOUTH[mouth]}"`);
  return `<g class="ppl">${svg}</g>`;
}

/**
 * Head and shoulders, as on a phone or a screen: the head's centre at (cx, cy), radius r, and the
 * shoulders running down to `bottom`.
 */
export function bust(cx: number, cy: number, r: number, look: Pick<Person, "skin" | "hair" | "wear">, bottom: number, curly = false): string {
  const wear = { coat: "#fff", honey: "#e2b04a", rose: "#ecc9bd", blush: "#f6e3b4", wine: "#9c4a50" }[look.wear];
  const w = r * 1.75;
  const top = cy + r * 0.95;
  const coat =
    look.wear === "coat"
      ? `<path class="fine" d="M${cx - r * 0.42} ${top + r * 0.05}L${cx} ${top + r * 0.95}L${cx + r * 0.42} ${top + r * 0.05}"/><path class="steth" d="M${cx - r * 0.5} ${top + r * 0.1}Q${cx - r * 0.7} ${top + r * 1.3} ${cx} ${top + r * 1.45}Q${cx + r * 0.7} ${top + r * 1.3} ${cx + r * 0.5} ${top + r * 0.1}"/>`
      : `<path class="fine" d="M${cx - r * 0.4} ${top + r * 0.05}Q${cx} ${top + r * 0.45} ${cx + r * 0.4} ${top + r * 0.05}"/>`;
  return `<g class="ppl"><path class="body" style="fill:${wear}" d="M${cx - w} ${bottom}V${top + r * 0.9}Q${cx - w} ${top} ${cx} ${top}Q${cx + w} ${top} ${cx + w} ${top + r * 0.9}V${bottom}Z"/>${coat}${solid(face(cx, cy, look.skin, look.hair, r, curly))}</g>`;
}
