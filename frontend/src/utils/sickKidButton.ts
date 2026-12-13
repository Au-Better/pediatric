// The "My kid is sick" button: a small button fixed to the bottom right corner of most pages that
// opens the sick child guide ("My kid is sick. What do I do?"). It is drawn by
// components/SickKidButton.astro and its look is in styles/global.css. This file decides where it
// goes and which pages show it.
//
// Pages that DON'T show it:
// - the sick child guide itself,
// - the Medical professional section (pages for clinicians, such as their finance tools),
// - any page whose layout is told to leave it out (Jake's private "Your own visits" page).
import { pagePath, type PageSummary } from "./sanity";

/**
 * Where the sick child guide is, for the few pages that don't load the Studio's page list (the
 * home page, Opinion, Page not found). Pages that do load it look the guide up there instead, so
 * they follow it if it is moved in the Studio. If the guide is ever moved, update this too.
 */
export const SICK_CHILD_PATH = "/families/my-kid-is-sick";

/** The Medical professional section's Studio page, and its address for pages without the list. */
const CLINICIAN_SECTION_ID = "page-medical-professionals";
const CLINICIAN_SECTION_PATH = "/medical-professionals";

/** An address without a slash at the end, so /families and /families/ count as one page. */
function trimSlash(path: string): string {
  return path.replace(/\/+$/, "") || "/";
}

/**
 * Where the "My kid is sick" button on this page goes, or undefined when this page shows no
 * button. `currentPath` is the address of the page being shown; `pages` is the Studio's page
 * list, when the page has loaded it.
 */
export function sickKidButtonHref(
  currentPath: string,
  pages?: PageSummary[],
): string | undefined {
  let href = SICK_CHILD_PATH;
  let clinicianPath = CLINICIAN_SECTION_PATH;

  if (pages) {
    const guide = pages.find((p) => p.tool === "sickChild");
    // No published guide: no button, rather than a button to a missing page.
    if (!guide) return undefined;
    href = pagePath(guide, pages);
    const clinicians = pages.find((p) => p._id === CLINICIAN_SECTION_ID);
    if (clinicians) clinicianPath = pagePath(clinicians, pages);
  }

  const here = trimSlash(currentPath);
  if (here === trimSlash(href)) return undefined;
  if (here === clinicianPath || here.startsWith(`${clinicianPath}/`)) return undefined;
  return href;
}
