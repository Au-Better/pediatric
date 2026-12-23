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
// and add it under the guide's tool ID. A page that also shows another guide's part, like the
// respiratory vaccines page with the counter's card, lists both files, in the order they load.
import type { ToolId } from "../data/tools";
import bellyPain from "./belly-pain.css?url";
import constipation from "./constipation.css?url";
import careOptions from "./care-options.css?url";
import ebola from "./ebola.css?url";
import strepColdEar from "./strep-cold-ear.css?url";
import matchDay from "./match-day.css?url";
import howDoctorsThink from "./how-doctors-think.css?url";
import fluSeason from "./flu-season.css?url";
import publicCoverage from "./public-coverage.css?url";
import medicineCabinet from "./medicine-cabinet.css?url";
import researchReviews from "./research-reviews.css?url";
import vaccineSafety from "./vaccine-safety.css?url";
import respiratoryVaccines from "../components/respiratory/respiratoryVaccines.css?url";
import respiratoryCounter from "../components/respiratory/respiratoryCounter.css?url";
import sickChild from "../components/sick/sickChildGuide.css?url";
import contraception from "../components/contraception/contraceptionGuide.css?url";
import teenPrivacy from "../components/teenPrivacy/teenPrivacyGuide.css?url";

export const GUIDE_STYLESHEETS: Partial<Record<ToolId, string[]>> = {
  bellyPain: [bellyPain],
  constipation: [constipation],
  careOptions: [careOptions],
  ebola: [ebola],
  strepColdEar: [strepColdEar],
  matchDay: [matchDay],
  howDoctorsThink: [howDoctorsThink],
  fluSeason: [fluSeason],
  medicineCabinet: [medicineCabinet],
  researchReviews: [researchReviews],
  vaccineSafety: [vaccineSafety],
  // The respiratory vaccines page shows the counter's card after its intro.
  respiratoryVaccines: [respiratoryVaccines, respiratoryCounter],
  respiratoryCounter: [respiratoryCounter],
  sickChild: [sickChild],
  contraception: [contraception],
  teenPrivacy: [teenPrivacy],
  chipFamilies: [publicCoverage],
  chipProviders: [publicCoverage],
  medicaidFamilies: [publicCoverage],
  medicaidProviders: [publicCoverage],
};

/** The stylesheets a page's guide needs, if it has any. */
export function guideStylesheets(tool: ToolId | undefined): string[] {
  return (tool && GUIDE_STYLESHEETS[tool]) || [];
}
