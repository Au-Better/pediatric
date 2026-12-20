// What /llms.txt and /llms-full.txt share: the order the site's pages are listed in, and the few
// sentences about Au Better that both start with.
import type { PageSummary } from "./sanity";
import { shownParent } from "./sections";
import { listedPages } from "./seo";

/** The site's built Studio pages, grouped the way /llms.txt and /llms-full.txt list them. */
export interface SiteOutline {
  /** Top-level pages with built pages below them, each followed by those pages in site order. */
  sections: { page: PageSummary; below: PageSummary[] }[];
  /** Top-level pages with nothing built below them, such as About. */
  standalone: PageSummary[];
}

export function siteOutline(pages: PageSummary[]): SiteOutline {
  const listed = listedPages(pages);
  const listedIds = new Set(listed.map((p) => p._id));

  // The page each page sits under as visitors see it: past folder pages (see utils/sections.ts).
  const shownParentId = new Map(listed.map((p) => [p._id, shownParent(p, pages)?._id]));

  // A page's built pages below it, in the order the site shows them.
  const descendants = (parent: PageSummary): PageSummary[] =>
    listed
      .filter((p) => shownParentId.get(p._id) === parent._id)
      .flatMap((child) => [child, ...descendants(child)]);

  const topLevel = listed.filter((p) => {
    const parentId = shownParentId.get(p._id);
    return !parentId || !listedIds.has(parentId);
  });
  return {
    sections: topLevel
      .map((page) => ({ page, below: descendants(page) }))
      .filter((section) => section.below.length > 0),
    standalone: topLevel.filter((p) => descendants(p).length === 0),
  };
}

/** Who Au Better is for and what its pages are not. Both files open with it. */
export const AUDIENCE_NOTE =
  "Au Better is written for two audiences: parents, family members and patients, and medical professionals. Its resources are free and educational. They are in no way a replacement for the advice of a licensed medical professional who knows you or your loved one's situation.";

/**
 * Who stands behind the site, as the About page says. If the About page changes, change this
 * and FOUNDER in utils/seo.ts to match.
 */
export const FOUNDER_NOTE =
  "Au Better was founded in 2026 by Jake Soens, MD. Jake earned a doctor of medicine degree from the University of New Mexico in 2026 and began a pediatric residency there.";

/** How to tell how current a page is and where its facts come from. */
export const CURRENCY_NOTE =
  "Each health page and tool names its author, Jake Soens, MD, and the day he last reviewed it; other pages with content of their own show the day they were last updated. The interactive tools list the sources their facts come from.";
