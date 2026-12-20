// /llms-full.txt: the full text of every built page on the site, in one plain-text (Markdown)
// file, for AI assistants that read a whole site at once (https://llmstxt.org). /llms.txt is the
// short guide that links to it.
//
// It holds only what the pages themselves show: each page's title, address, byline (author and
// review day) or last-updated day, intro and body text. Interactive tools work in the browser, so for a tool page it gives the
// tool's description (from data/tools.ts) and, where every visitor sees the same list, the
// sources the tool lists. It is built from the Studio on each visit, so new pages appear on their
// own once published, and like /llms.txt it isn't served while "Show the site in search engines"
// is off in the Studio's Site settings.
import type { APIRoute } from "astro";
import { TOOLS } from "../data/tools";
import { TOOLS_PAGE_ORDER } from "../data/siteSections";
import { AUDIENCE_NOTE, CURRENCY_NOTE, FOUNDER_NOTE, siteOutline } from "../utils/llms";
import { portableTextToMarkdown } from "../utils/markdown";
import { bylineDay } from "../utils/pageHead";
import {
  getOpinions,
  getPages,
  getSiteSettings,
  isRealText,
  pagePath,
  type PageSummary,
} from "../utils/sanity";
import {
  BYLINE,
  SITE_DESCRIPTION,
  SITE_NAME,
  canonicalUrl,
  formatDay,
  isListedInSearchEngines,
  listedPages,
  opinionDescription,
  pageHasOwnContent,
  pageUpdatedDay,
  siteDay,
} from "../utils/seo";

/** Square brackets taken out, so a title can't break a Markdown link. */
const linkText = (text: string) => text.replace(/[[\]]/g, "");

export const GET: APIRoute = async ({ url }) => {
  if (!(await isListedInSearchEngines(url))) {
    return new Response("Not found\n", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const [pages, settings, opinions] = await Promise.all([
    getPages(),
    getSiteSettings(),
    getOpinions(),
  ]);
  const { sections, standalone } = siteOutline(pages);
  // Built pages only: a page still under development is left out, as in the sitemap.
  const listedIds = new Set(listedPages(pages).map((p) => p._id));
  const href = (page: PageSummary) => canonicalUrl(pagePath(page, pages));

  /** One page's full text, under its title as a level-2 heading. */
  const pageText = (page: PageSummary): string => {
    const parts: string[] = [`## ${page.title || SITE_NAME}`, "", `Address: ${href(page)}`];
    // A page with the byline gives its author and the day he last reviewed it, as the page shows;
    // any other page with content of its own gives the day it last changed.
    const reviewed = bylineDay(page, pages);
    if (reviewed) {
      parts.push(`Written by: ${BYLINE.name}, ${BYLINE.role}`);
      parts.push(`Reviewed: ${formatDay(reviewed)}`);
    } else if (pageHasOwnContent(page, pages)) {
      const day = pageUpdatedDay(page);
      if (day) parts.push(`Last updated: ${formatDay(day)}`);
    }

    if (isRealText(page.intro)) parts.push("", page.intro!.trim());

    const body = portableTextToMarkdown(page.body, 1);
    if (body) parts.push("", body);

    const tool = page.tool ? TOOLS[page.tool] : undefined;
    if (tool) {
      parts.push(
        "",
        tool.kind === "guide"
          ? `This page has a reference guide. ${tool.description}`
          : `This page has an interactive tool that works in the browser. ${tool.description}`,
      );
      const citations = tool.citations?.() ?? [];
      if (citations.length > 0) {
        parts.push(
          "",
          tool.kind === "guide" ? "Sources the guide cites:" : "Sources the tool lists:",
          "",
          ...citations.map(
            (c) => `- ${c.publisher ? `${c.publisher}, ` : ""}[${linkText(c.name)}](${c.url})`,
          ),
        );
      }
    }

    const below = pages.filter((p) => p.parentId === page._id && listedIds.has(p._id));
    if (below.length > 0) {
      parts.push(
        "",
        "Pages under this one:",
        "",
        ...below.map((p) => `- [${linkText(p.title || SITE_NAME)}](${href(p)})`),
      );
    }
    return parts.join("\n");
  };

  const medicalLabel = settings?.medicalButtonLabel || "Medical professional";
  const familyLabel = settings?.familyButtonLabel || "Parent, family member, or patient";

  const text = [
    `# ${SITE_NAME}: full text`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    AUDIENCE_NOTE,
    "",
    `${FOUNDER_NOTE} ${CURRENCY_NOTE}`,
    "",
    `This file has the text of every page on ${canonicalUrl("/")}, page by page. A shorter guide with one line per page is at ${canonicalUrl("/llms.txt")}.`,
    "",
    "## Home",
    "",
    `Address: ${canonicalUrl("/")}`,
    "",
    `The home page asks visitors which of Au Better's two audiences they belong to, and sends them to [${linkText(medicalLabel)}](${canonicalUrl("/medical-professionals")}) or [${linkText(familyLabel)}](${canonicalUrl("/families")}).`,
    "",
    ...sections.flatMap(({ page, below }) => [page, ...below].flatMap((p) => [pageText(p), ""])),
    "## Interactive Tools",
    "",
    `Address: ${canonicalUrl("/interactive-tools")}`,
    "",
    "All of Au Better's interactive tools and guides in one place:",
    "",
    // The same tools, in the same order, as the Interactive Tools page shows.
    ...TOOLS_PAGE_ORDER.flatMap((id) => {
      const tool = TOOLS[id];
      const toolPage = pages.find((p) => p.tool === id);
      return toolPage
        ? [`- [${linkText(toolPage.title || tool.fallbackTitle)}](${href(toolPage)}): ${tool.description}`]
        : [];
    }),
    "",
    // The Opinion section, once it has a published piece: each piece with its author and dates.
    ...(opinions.length > 0
      ? [
          "## Opinion",
          "",
          `Address: ${canonicalUrl("/opinion")}`,
          "",
          "Signed pieces that share the author's own views. They are opinions, not medical advice for anyone's child.",
          "",
          ...opinions.flatMap((opinion) => {
            const parts = [
              `### ${opinion.title || "Opinion"}`,
              "",
              `Address: ${canonicalUrl(`/opinion/${opinion.slug}`)}`,
            ];
            if (isRealText(opinion.author)) parts.push(`Author: ${opinion.author!.trim()}`);
            if (opinion.publishedAt) parts.push(`Published: ${formatDay(opinion.publishedAt)}`);
            const updated = opinion._updatedAt ? siteDay(opinion._updatedAt) : undefined;
            if (updated) parts.push(`Last updated: ${formatDay(updated)}`);
            const summary = isRealText(opinion.summary)
              ? opinion.summary!.trim()
              : opinionDescription(opinion);
            if (summary) parts.push("", summary);
            const body = portableTextToMarkdown(opinion.body, 2);
            if (body) parts.push("", body);
            return [...parts, ""];
          }),
        ]
      : []),
    ...standalone.flatMap((p) => [pageText(p), ""]),
  ].join("\n");

  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
