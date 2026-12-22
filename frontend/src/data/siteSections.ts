// How the site's two halves are laid out: which Studio pages are only folders, the order of the
// buttons on each half's main page, and the headings the families' topics are sorted under. The
// families' main page (/families), the medical professionals' main page (/medical-professionals)
// and the Interactive Tools page all follow this file, so they always list pages the same way.
//
// - A folder page ("I want to learn more about", "Education") only holds pages. Its pages are
//   listed straight on the main page above it, so nobody taps through a folder, and its own
//   address sends visitors to that main page. The pages keep their addresses
//   (/families/learn/…, /medical-professionals/education/…).
// - A page is placed by its interactive tool. A new page the lists below don't name still shows
//   up by itself: on the families' main page under "More topics", and at the end elsewhere.

import type { ToolId } from "./tools";

/** The two halves' main pages, by their Studio ids. */
export const FAMILIES_PAGE_ID = "page-families";
export const CLINICIANS_PAGE_ID = "page-medical-professionals";

/** Studio pages that are only folders: their pages are listed on the main page above them. */
export const FOLDER_PAGE_IDS: readonly string[] = ["page-families-learn", "page-medical-education"];

/** The rooms of the house on the home page (components/home), one for each group of pages. */
export type RoomId = "sick" | "medicine" | "season" | "teens" | "insurance" | "match";

/** A group of pages under one heading. A group with no heading leads the list. */
export interface ToolGroup {
  heading?: string;
  tools: ToolId[];
  /**
   * The room of the home page's house that opens this group. The first group has none: its pages
   * are the two large buttons above the house. A group added without a room is on the families'
   * main page but not in the house.
   */
  room?: RoomId;
}

/** The families' main page, the home page and their part of Interactive Tools, in this order. */
export const FAMILY_GROUPS: ToolGroup[] = [
  { tools: ["sickChild", "doseCalculator"] },
  {
    heading: "When your child is sick",
    room: "sick",
    tools: ["bellyPain", "strepColdEar", "constipation", "careOptions"],
  },
  {
    heading: "Medicines and vaccines",
    room: "medicine",
    tools: ["medicineCabinet", "vaccineSafety", "respiratoryVaccines"],
  },
  {
    heading: "This season",
    room: "season",
    tools: ["fluSeason", "respiratoryCounter", "ebola"],
  },
  {
    heading: "For teens",
    room: "teens",
    tools: ["contraception", "teenPrivacy", "careersRoadmap"],
  },
  {
    heading: "Health insurance",
    room: "insurance",
    tools: ["medicaidFamilies", "chipFamilies"],
  },
  { heading: "For parents of medical students", room: "match", tools: ["matchDay"] },
];

/** The heading for families' pages that none of the groups above names. */
export const MORE_TOPICS_HEADING = "More topics";

/**
 * The medical professionals' part of Interactive Tools, in this order. Their main page lists the
 * same pages, with the finance tools behind the Finances button.
 */
export const CLINICIAN_GROUPS: ToolGroup[] = [
  { tools: ["researchReviews", "medicaidProviders", "chipProviders"] },
  {
    heading: "Finances",
    tools: [
      "paycheckBreakdown",
      "billTracker",
      "creditCardGuide",
      "bankAccountsGuide",
      "retirementGuide",
    ],
  },
];

/**
 * A shorter or clearer name for a page's button than its title, where the title alone doesn't say
 * what the page is about. The page's own title is unchanged.
 */
export const BUTTON_LABELS: Partial<Record<ToolId, string>> = {
  bellyPain: "Belly pain: where does it hurt?",
};

/** Every tool and guide in the order the Interactive Tools page and /llms-full.txt list them. */
export const TOOLS_PAGE_ORDER: ToolId[] = [...FAMILY_GROUPS, ...CLINICIAN_GROUPS].flatMap(
  (group) => group.tools,
);
