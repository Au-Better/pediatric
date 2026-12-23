// The byline at the foot of every health page and tool, just before its sources: who wrote the
// page and the day it was last reviewed, such as "Written by Jake Soens, MD · Pediatric Resident ·
// Reviewed December 15, 2026". The name links to the About page.
//
// It is built here as HTML so that every page can place it in the same spot: the guides that are
// drawn from strings (flu season, respiratory vaccines, the counter, my kid is sick, birth control,
// the medicine cabinet) put it in their HTML right before their "Sources" section, the Astro guides
// put it before theirs, and components/Byline.astro wraps it for the React tools and plain pages.
// The structured data in the page's <head> says the same (BYLINE in utils/seo.ts and bylineDay in
// utils/pageHead.ts) and doesn't depend on where the byline sits. Styles: .au-byline in
// styles/global.css.
import { BYLINE, formatDay } from "./seo";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** The byline for a page last reviewed on `day` (YYYY-MM-DD, the page's bylineDay). */
export function bylineHtml(day: string): string {
  return (
    `<div class="au-byline">` +
    `<span class="au-byline-mark" aria-hidden="true">JS</span>` +
    `<span class="au-byline-text">` +
    `<span class="au-byline-name">Written by <a href="${esc(BYLINE.href)}">${esc(BYLINE.name)}</a></span>` +
    `<span class="au-byline-meta">${esc(BYLINE.role)} <span aria-hidden="true">·</span> ` +
    `Reviewed <time datetime="${esc(day)}">${esc(formatDay(day))}</time></span>` +
    `</span>` +
    `</div>`
  );
}

/**
 * Puts the byline into a guide's HTML right before the section that `marker` opens (its sources).
 * Fails the build if the marker isn't there, so the byline can't silently go missing.
 */
export function bylineBefore(html: string, marker: string, byline: string | undefined): string {
  if (!byline) return html;
  const at = html.indexOf(marker);
  if (at < 0) throw new Error(`Byline: "${marker}" not found in the guide's HTML`);
  return html.slice(0, at) + byline + html.slice(at);
}
