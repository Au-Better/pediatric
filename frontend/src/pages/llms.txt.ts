// /llms.txt: a short, plain-text guide to the site for AI assistants (https://llmstxt.org).
// It lists every built page with its description, grouped by the site's sections, and is built
// from the Studio on each visit, so new pages appear on their own once published. While "Show
// the site in search engines" is off in the Studio's Site settings, it isn't served.
// /llms-full.txt has the full text of the same pages.
import type { APIRoute } from "astro";
import { AUDIENCE_NOTE, CURRENCY_NOTE, FOUNDER_NOTE, siteOutline } from "../utils/llms";
import { getOpinions, getPages, pagePath, type PageSummary } from "../utils/sanity";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  canonicalUrl,
  isListedInSearchEngines,
  opinionDescription,
  pageDescription,
} from "../utils/seo";

/** One line per page: a link with the page's title, then its description. */
const line = (title: string, href: string, description?: string) =>
  `- [${title.replace(/[[\]]/g, "")}](${canonicalUrl(href)})${description ? `: ${description.replace(/\s+/g, " ")}` : ""}`;

export const GET: APIRoute = async ({ url }) => {
  if (!(await isListedInSearchEngines(url))) {
    return new Response("Not found\n", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  const pages = await getPages();
  const opinions = await getOpinions();
  const { sections, standalone } = siteOutline(pages);
  const pageLine = (page: PageSummary) =>
    line(page.title || SITE_NAME, pagePath(page, pages), pageDescription(page));

  const text = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    AUDIENCE_NOTE,
    "",
    `${FOUNDER_NOTE} ${CURRENCY_NOTE}`,
    "",
    `The full text of every page below is in one file: ${canonicalUrl("/llms-full.txt")}`,
    "",
    ...sections.flatMap(({ page, below }) => [
      `## ${page.title || SITE_NAME}`,
      "",
      pageLine(page),
      ...below.map(pageLine),
      "",
    ]),
    ...(opinions.length > 0
      ? [
          "## Opinion",
          "",
          "Signed pieces that share the author's own views. They are opinions, not medical advice.",
          "",
          line("Opinion", "/opinion", "All of Au Better's opinion pieces, newest first."),
          ...opinions.map((opinion) =>
            line(
              opinion.title || "Opinion",
              `/opinion/${opinion.slug}`,
              opinionDescription(opinion),
            ),
          ),
          "",
        ]
      : []),
    "## More from Au Better",
    "",
    line(
      "Interactive Tools",
      "/interactive-tools",
      "Au Better's interactive tools and guides for families, in one place.",
    ),
    ...standalone.map(pageLine),
    "",
  ].join("\n");

  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
