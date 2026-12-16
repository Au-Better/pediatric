// Shared by the vaccine page's 10,000-square grids (DotGrid.astro and ScrollGrid.astro). Each grid
// is 100 by 100 squares of 10 units. Marked squares fill from the top left, row by row: dark
// squares up to the low end of a mark's range, light squares up to its high end. A handful of
// marked squares get an outline so they can be found at phone size.
import type { DotGrid } from "../../data/vaccineSafety";

export const COLS = 100;
export const CELL = 10;
export const TOTAL = COLS * COLS;

export type Box = { x: number; y: number; w: number; h: number };

/** The rectangles that cover squares start (inclusive) to end (exclusive), counted row by row. */
export function boxes(start: number, end: number): Box[] {
  const out: Box[] = [];
  while (start < end) {
    const row = Math.floor(start / COLS);
    const col = start % COLS;
    if (col === 0 && end - start >= COLS) {
      const rows = Math.floor((end - start) / COLS);
      out.push({ x: 0, y: row * CELL, w: COLS * CELL, h: rows * CELL });
      start += rows * COLS;
    } else {
      const n = Math.min(COLS - col, end - start);
      out.push({ x: col * CELL, y: row * CELL, w: n * CELL, h: CELL });
      start += n;
    }
  }
  return out;
}

/** A count under 1 draws no square (its line says "fewer than 1"); anything else is rounded. */
export const squares = (n: number) => (n < 1 ? 0 : Math.round(n));

/** The dark, light and outlined rectangles for one grid's marks. */
export function marked(grid: DotGrid, id: string) {
  let next = 0;
  const dark: Box[] = [];
  const light: Box[] = [];
  const ringed: Box[] = [];
  for (const m of grid.marks) {
    const [lowRate, highRate] = m.per10k;
    if (lowRate > highRate) throw new Error(`Dot grid ${id}: range ${lowRate} to ${highRate} is backwards`);
    const low = squares(lowRate);
    const high = squares(highRate);
    if (next + high > TOTAL) throw new Error(`Dot grid ${id}: more than ${TOTAL} squares marked`);
    dark.push(...boxes(next, next + low));
    light.push(...boxes(next + low, next + high));
    if (high > 0 && high <= 40) ringed.push(...boxes(next, next + high));
    next += high;
  }
  return { dark, light, ringed };
}

/** One square of a pattern tile, as SVG markup. */
export const square = (fill: string, opacity = 1) =>
  `<rect x="1.5" y="1.5" width="7" height="7" rx="2" fill="${fill}" fill-opacity="${opacity}"/>`;

/** The screen-reader description of one grid. */
export const gridLabel = (grid: DotGrid) =>
  `Grid of 10,000 squares, one for each of ${grid.who.replace(/^10,000 /, "")}. ${grid.marks
    .map((m) => `${m.lead} ${m.text}`)
    .join(" ")}`;
