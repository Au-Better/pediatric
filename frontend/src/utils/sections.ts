// The page tree as visitors see it: folder pages (see data/siteSections.ts) are skipped, so their
// pages sit straight under the main page above them. The back arrow, the breadcrumbs that search
// engines read, the sitemap, /llms.txt and the menus on each half's main page all go through here.
import {
  BUTTON_LABELS,
  CLINICIAN_GROUPS,
  CLINICIANS_PAGE_ID,
  FAMILIES_PAGE_ID,
  FAMILY_GROUPS,
  FOLDER_PAGE_IDS,
  MORE_TOPICS_HEADING,
  type ToolGroup,
} from "../data/siteSections";
import { isUnderDevelopment, pagePath, type PageSummary } from "./sanity";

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

/** One part of a page's label: its words, and where it leads, if anywhere. */
export interface LabelPart {
  text: string;
  href?: string;
}

/**
 * The small label over a page's title that tells visitors where they are, such as
 * "For families · This season" or "For clinicians · Finances" (components/PageLabel.astro).
 * The first part names the half of the site and leads to its main page; the second names the
 * page's group on the families' side, or the page above it on the clinicians' side. Pages outside
 * the two halves (About, the terms, the privacy policy) get no label.
 */
export function pageLabel(page: PageSummary, pages: PageSummary[]): LabelPart[] {
  const byId = new Map(pages.map((p) => [p._id, p]));
  let root: PageSummary = page;
  const seen = new Set<string>([page._id]);
  while (root.parentId && byId.has(root.parentId) && !seen.has(root.parentId)) {
    seen.add(root.parentId);
    root = byId.get(root.parentId)!;
  }
  const isFamilies = root._id === FAMILIES_PAGE_ID;
  const isClinicians = root._id === CLINICIANS_PAGE_ID;
  if (!isFamilies && !isClinicians) return [];
  const side: LabelPart = {
    text: isFamilies ? "For families" : "For clinicians",
    href: page._id === root._id ? undefined : pagePath(root, pages),
  };
  // A half's own main page gets no label when its title already says the same thing
  // (the clinicians' page is titled "For clinicians"), so the words don't show twice.
  if (page._id === root._id) return page.title === side.text ? [] : [side];
  if (isFamilies) {
    const group = page.tool ? FAMILY_GROUPS.find((g) => g.tools.includes(page.tool!)) : undefined;
    const heading = group ? group.heading : page.tool ? MORE_TOPICS_HEADING : undefined;
    return heading ? [side, { text: heading }] : [side];
  }
  const parent = shownParent(page, pages);
  return parent && parent._id !== root._id
    ? [side, { text: parent.title ?? "", href: pagePath(parent, pages) }]
    : [side];
}
