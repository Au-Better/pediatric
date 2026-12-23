// What a Studio page tells browsers, search engines, AI tools and link previews in its <head>,
// worked out in one place for both kinds of Studio page: regular pages (ContentPage.astro, in
// Layout.astro) and interactive tool pages (ToolPage.astro, in ToolLayout.astro). Keeping it in
// one place means moving a tool into its own layout changes nothing that search engines or AI
// tools see.

import { TOOLS } from "../data/tools";
import { urlFor } from "./image";
import { isRealText, isUnderDevelopment, pagePath, type PageSummary } from "./sanity";
import { shownParent } from "./sections";
import {
  SITE_DESCRIPTION,
  breadcrumbsFor,
  pageDescription,
  pageHasOwnContent,
  pageUpdatedDay,
  withSiteName,
  type PageAudience,
  type PageInfo,
  type PageKind,
} from "./seo";

/** What SiteHead.astro puts in a page's <head>. Both layouts take these. */
export interface HeadProps {
  /** The full title for the browser tab and search results, such as "Finances — Au Better". */
  title: string;
  description?: string;
  image?: string;
  /** Alt text for `image` when it's shared. */
  imageAlt?: string;
  /**
   * True keeps search engines from listing this page, whatever the Studio setting says,
   * such as for a page that is still under development.
   */
  hideFromSearchEngines?: boolean;
  /** True on the "Page not found" page, which names no address of its own. */
  notFound?: boolean;
  /**
   * What the page is, for the structured data that search engines and AI tools read: its name
   * without the site's name, its kind, its breadcrumb trail, and where known the day it last
   * changed, who it's for, its tool and its sources. Leave out for a plain web page.
   */
  page?: Omit<PageInfo, "url" | "description">;
}

/**
 * The day a page last changed, as YYYY-MM-DD, for a page with content of its own (a tool, text or
 * an image, not only buttons to the pages below it). The page shows it at its foot and tells
 * search engines and AI tools the same day, so they can tell how current it is. It is the later of
 * when the page was last published in the Studio and when its tool's facts last changed in the
 * code (data/tools.ts). Undefined for a page that is only a menu or is under development.
 */
export function pageUpdated(page: PageSummary, pages: PageSummary[]): string | undefined {
  return pageHasOwnContent(page, pages) ? pageUpdatedDay(page) : undefined;
}

/**
 * The day a page shows as "Reviewed" in its byline ("Written by Jake Soens, MD", see BYLINE in
 * utils/seo.ts), or undefined for a page without one. Every page with an interactive tool or
 * guide has the byline, and so does a topic page for families with its own text (under "I want to
 * learn more about"). The About page, the terms of use, the privacy policy and menu pages don't.
 *
 * The day is the day the page last changed (pageUpdated), because each change goes up only once
 * Jake has reviewed it, as the About page says: "I review each page before it goes up and update
 * it when guidance changes." A page with a byline shows this day there instead of a "Last
 * updated" line at its foot.
 */
export function bylineDay(page: PageSummary, pages: PageSummary[]): string | undefined {
  const updated = pageUpdated(page, pages);
  if (!updated) return undefined;
  return page.tool || isFamilyTopicPage(page, pages) ? updated : undefined;
}

/** A page with no tool and no pages below it under "I want to learn more about" (/families/learn/). */
function isFamilyTopicPage(page: PageSummary, pages: PageSummary[]): boolean {
  return (
    !page.tool &&
    !pages.some((p) => p.parentId === page._id) &&
    pagePath(page, pages).startsWith("/families/learn/")
  );
}

/** Where a page's back button goes: the page above it, or home for a page at the top of the site. */
export function backLink(
  page: PageSummary,
  pages: PageSummary[],
): { href: string; parent?: PageSummary } {
  // Past a folder page ("I want to learn more about"), straight to the main page above it.
  const parent = shownParent(page, pages);
  return parent ? { href: pagePath(parent, pages), parent } : { href: "/" };
}

/** Everything a Studio page puts in its <head>. */
export function pageHeadProps(page: PageSummary, pages: PageSummary[]): HeadProps {
  // A page with no real content yet (only placeholder text, see isUnderDevelopment) shows the
  // "Under development… check back soon" page, and asks search engines not to list it.
  const underDevelopment = isUnderDevelopment(page, pages);
  const pagePathname = pagePath(page, pages);

  // What search engines, AI tools and link previews show for the page. The Studio's SEO fields
  // win when filled in; otherwise the title gets "— Au Better" after it, and the description
  // comes from the intro or body (placeholder text is skipped), or the site's description if
  // neither has real text yet.
  const title = page.seo?.metaTitle || withSiteName(page.title);
  const description = underDevelopment
    ? "This page is under development. Check back soon."
    : pageDescription(page) || SITE_DESCRIPTION;

  // The page's interactive tool, and the sources it lists when that list is the same for everyone.
  const toolInfo = page.tool && !underDevelopment ? TOOLS[page.tool] : undefined;

  // Medical pages (a tool marked medical in data/tools.ts, and topic pages under "I want to learn
  // more about" that have no tool) are marked as medical pages; the About page as an about page.
  const kind: PageKind =
    toolInfo?.medical || isFamilyTopicPage(page, pages)
      ? "MedicalWebPage"
      : page.slug === "about" && !page.parentId
        ? "AboutPage"
        : "WebPage";

  // Who the page is written for, from the section it sits in.
  const audience: PageAudience | undefined = pagePathname.startsWith("/families")
    ? "families"
    : pagePathname.startsWith("/medical-professionals")
      ? "medicalProfessionals"
      : undefined;

  const imageSource = page.seo?.ogImage ?? page.mainImage;
  const image = imageSource
    ? urlFor(imageSource).width(1200).height(630).fit("crop").auto("format").quality(80).url()
    : undefined;

  return {
    title,
    description,
    image,
    imageAlt: page.seo?.ogImage?.alt || page.mainImage?.alt || undefined,
    hideFromSearchEngines: underDevelopment,
    page: {
      name: page.title || "Au Better",
      kind,
      breadcrumbs: breadcrumbsFor(page, pages),
      dateModified: pageUpdated(page, pages),
      reviewed: bylineDay(page, pages),
      audience,
      tool:
        toolInfo?.kind === "app"
          ? {
              name: page.title || toolInfo.fallbackTitle,
              description: toolInfo.description,
              category: toolInfo.category,
            }
          : undefined,
      citations: toolInfo?.citations?.(),
    },
  };
}

/** True for Placeholder intros ("Placeholder: …"), which aren't shown. */
export function showsIntro(page: PageSummary): boolean {
  return isRealText(page.intro);
}
