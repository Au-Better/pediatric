// The page tree as visitors see it: folder pages (see data/siteSections.ts) are skipped, so their
// pages sit straight under the main page above them. The back arrow, the breadcrumbs that search
// engines read, the sitemap, /llms.txt and the menus on each half's main page all go through here.
import {
  BUTTON_LABELS,
  CLINICIAN_GROUPS,
  FAMILIES_PAGE_ID,
  FAMILY_GROUPS,
  FOLDER_PAGE_IDS,
  MORE_TOPICS_HEADING,
  type RoomId,
  type ToolGroup,
} from "../data/siteSections";
import { isUnderDevelopment, type PageSummary } from "./sanity";

/** True for a Studio page that is only a folder, such as "I want to learn more about". */
export function isFolderPage(page: PageSummary): boolean {
  return FOLDER_PAGE_IDS.includes(page._id);
}

/** The page a visitor sees above this one: its parent, or the parent's parent past a folder. */
export function shownParent(page: PageSummary, pages: PageSummary[]): PageSummary | undefined {
  const byId = new Map(pages.map((p) => [p._id, p]));
  const seen = new Set<string>([page._id]);
  let parent = page.parentId ? byId.get(page.parentId) : undefined;
  while (parent && isFolderPage(parent) && !seen.has(parent._id)) {
    seen.add(parent._id);
    parent = parent.parentId ? byId.get(parent.parentId) : undefined;
  }
  return parent;
}

/** The text on a page's button: a clearer name from BUTTON_LABELS, or the page's title. */
export function buttonLabel(page: PageSummary): string {
  return (page.tool && BUTTON_LABELS[page.tool]) || page.title || "";
}

/**
 * The built pages a menu page lists, with each folder's pages in the folder's place. Pages still
 * under development are left out, so no button leads to a dead end.
 */
export function shownChildren(page: PageSummary, pages: PageSummary[]): PageSummary[] {
  return pages
    .filter((p) => p.parentId === page._id && !isUnderDevelopment(p, pages))
    .flatMap((p) => (isFolderPage(p) ? shownChildren(p, pages) : [p]));
}

/** One heading's buttons on a main page. A group with no heading leads the list. */
export interface PageGroup {
  heading?: string;
  /** The room of the home page's house that opens this group (see data/siteSections.ts). */
  room?: RoomId;
  pages: PageSummary[];
}

/**
 * Sorts pages into the groups of data/siteSections.ts, in that order. Pages the groups don't name
 * go last: under `leftoverHeading` when one is given, or else in a group of their own with no
 * heading at the end. Empty groups are left out.
 */
function intoGroups(
  list: PageSummary[],
  groups: ToolGroup[],
  leftoverHeading?: string,
): PageGroup[] {
  const placed = new Set<PageSummary>();
  const sorted: PageGroup[] = groups.map((group) => ({
    heading: group.heading,
    room: group.room,
    pages: group.tools.flatMap((tool) => {
      const found = list.filter((p) => p.tool === tool && !placed.has(p));
      found.forEach((p) => placed.add(p));
      return found;
    }),
  }));
  const rest = list.filter((p) => !placed.has(p));
  sorted.push({ heading: leftoverHeading, pages: rest });
  return sorted.filter((group) => group.pages.length > 0);
}

/**
 * A menu page's buttons, grouped. The families' main page sorts its pages under the headings of
 * FAMILY_GROUPS; every other menu page keeps one list, in the order of its half's groups (pages
 * the groups don't name, such as Finances, come after, in the Studio's order).
 */
export function menuGroups(page: PageSummary, pages: PageSummary[]): PageGroup[] {
  const children = shownChildren(page, pages);
  if (page._id === FAMILIES_PAGE_ID) {
    return intoGroups(children, FAMILY_GROUPS, MORE_TOPICS_HEADING);
  }
  const order = [...FAMILY_GROUPS, ...CLINICIAN_GROUPS].flatMap((g) => g.tools);
  const rank = (p: PageSummary) => {
    const i = p.tool ? order.indexOf(p.tool) : -1;
    return i === -1 ? order.length : i;
  };
  const sorted = children
    .map((p, index) => ({ p, index }))
    .sort((a, b) => rank(a.p) - rank(b.p) || a.index - b.index)
    .map(({ p }) => p);
  return sorted.length > 0 ? [{ pages: sorted }] : [];
}
