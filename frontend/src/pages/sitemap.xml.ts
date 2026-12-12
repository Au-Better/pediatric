// The sitemap at /sitemap.xml: every built page on the site, so search engines can find them all.
// It is built from the Studio on each visit, so new pages appear on their own once published.
// Pages still under development are left out, and the list is empty while "Show the site in
// search engines" is off in the Studio's Site settings (or on any address but the main one).
import type { APIRoute } from "astro";
import { getOpinions, getPages, getSiteSettings, pagePath } from "../utils/sanity";
import {
  canonicalUrl,
  isListedInSearchEngines,
  latestDay,
  listedPages,
  pageUpdatedDay,
  siteDay,
} from "../utils/seo";

const escapeXml = (text: string) =>
  text.replace(
    /[<>&'"]/g,
    (c) => `&${{ "<": "lt", ">": "gt", "&": "amp", "'": "apos", '"': "quot" }[c]};`,
  );

export const GET: APIRoute = async ({ url }) => {
  const entries: { loc: string; lastmod?: string }[] = [];

  if (await isListedInSearchEngines(url)) {
    const [pages, settings] = await Promise.all([getPages(), getSiteSettings()]);
    const listed = listedPages(pages);
    // The home page's words come from the Studio's Site settings; the Interactive Tools page
    // changes when any tool's page does. A Studio page's day is the one pageUpdatedDay gives.
    entries.push(
      {
        loc: canonicalUrl("/"),
        lastmod: settings?._updatedAt ? siteDay(settings._updatedAt) : undefined,
      },
      {
        loc: canonicalUrl("/interactive-tools"),
        lastmod: latestDay(listed.filter((p) => p.tool).map(pageUpdatedDay)),
      },
    );
    for (const page of listed) {
      entries.push({
        loc: canonicalUrl(pagePath(page, pages)),
        lastmod: pageUpdatedDay(page),
      });
    }
    // The Opinion section is listed once it has at least one published piece.
    const opinions = await getOpinions();
    if (opinions.length > 0) {
      entries.push({ loc: canonicalUrl("/opinion") });
      for (const opinion of opinions) {
        entries.push({
          loc: canonicalUrl(`/opinion/${opinion.slug}`),
          lastmod: opinion._updatedAt ? siteDay(opinion._updatedAt) : undefined,
        });
      }
    }
  }

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map(
      ({ loc, lastmod }) =>
        `  <url><loc>${escapeXml(loc)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`,
    ),
    "</urlset>",
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
