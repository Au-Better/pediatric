// Each guide's own stylesheet, loaded only on the page that shows that guide.
//
// Every Studio page is drawn by one route (pages/[...slug].astro), and Astro gives a route one
// shared stylesheet holding the styles of every component that route could ever show. When the
// guides imported their stylesheets themselves, every Studio page downloaded all of them (about
// 11 KB) before it could show anything, whether or not it had a guide. Here each one is a separate
// file instead: ContentPage.astro and ToolPage.astro add the one their page needs to the page's
// <head> (the "stylesheets" prop of Layout.astro and ToolLayout.astro), in the same place the
// shared stylesheet loaded them before, ahead of the site's main styles.
//
// A new guide with its own stylesheet: import the file here with "?url" (not from the component)
// and add it under the guide's tool ID.
import type { ToolId } from "../data/tools";
import bellyPain from "./belly-pain.css?url";
import fluSeason from "./flu-season.css?url";
import medicineCabinet from "./medicine-cabinet.css?url";
import researchReviews from "./research-reviews.css?url";
import vaccineSafety from "./vaccine-safety.css?url";
import respiratoryVaccines from "../components/respiratory/respiratoryVaccines.css?url";
import sickChild from "../components/sick/sickChildGuide.css?url";

export const GUIDE_STYLESHEETS: Partial<Record<ToolId, string>> = {
  bellyPain,
  fluSeason,
  medicineCabinet,
  researchReviews,
  vaccineSafety,
  respiratoryVaccines,
  sickChild,
};

/** The stylesheet a page's guide needs, if it has one. */
export function guideStylesheets(tool: ToolId | undefined): string[] {
  const href = tool ? GUIDE_STYLESHEETS[tool] : undefined;
  return href ? [href] : [];
}
