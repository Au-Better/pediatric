// Which pages with an "Interactive tool" open in the tools' own layout (ToolPage.astro). Every
// tool does, except the ones listed here: long reading pages that use the field to show a guide
// and stay in the site's main layout with its menu (ContentPage.astro), such as the Research
// page's five research reviews, the medicine cabinet cards, the flu season guide, the respiratory
// vaccines page, the families' vaccine side effects page, the scrolling belly pain, constipation
// and "where to take your child" pages, the Ebola page, the strep, cold and ear infection page,
// the picture guide to Match Day, the respiratory virus counter and the four Medicaid and CHIP pages.
import type { ToolId } from "../../data/tools";

export const MAIN_LAYOUT_TOOLS = [
  "researchReviews",
  "medicineCabinet",
  "fluSeason",
  "respiratoryVaccines",
  "vaccineSafety",
  "bellyPain",
  "constipation",
  "careOptions",
  "ebola",
  "strepColdEar",
  "matchDay",
  "howDoctorsThink",
  "respiratoryCounter",
  "chipFamilies",
  "chipProviders",
  "medicaidFamilies",
  "medicaidProviders",
] as const;

export type ShellToolId = Exclude<ToolId, (typeof MAIN_LAYOUT_TOOLS)[number]>;

/** Whether a page's tool opens in the tools' own layout. */
export function opensInToolShell(tool: ToolId | undefined): tool is ShellToolId {
  return !!tool && !(MAIN_LAYOUT_TOOLS as readonly ToolId[]).includes(tool);
}
