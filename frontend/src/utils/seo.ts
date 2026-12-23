// Helpers that tell search engines and AI tools what the site is and which pages to list.
// Layout.astro uses them for every page's <head>, and so do /sitemap.xml and /llms.txt.
import type { PortableTextBlock } from "@portabletext/types";
import { TOOLS, type ToolCitation } from "../data/tools";
import {
  getSiteSettings,
  isRealText,
  isUnderDevelopment,
  pagePath,
  type Opinion,
  type PageSummary,
} from "./sanity";
import { isFolderPage, shownParent } from "./sections";

export const SITE_NAME = "Au Better";
/** The site's main address, with no slash at the end. Matches `site` in astro.config.mjs. */
export const SITE_URL = "https://aubetter.org";
/** Used on the home page, in /llms.txt and on any page that has no description of its own. */
export const SITE_DESCRIPTION =
  "Au Better offers free tools and plain-language guides for families and medical professionals, serving our most important yet most vulnerable community members: children.";

/**
 * True when search engines may list the site's pages. BOTH must be true:
 * 1. "Show the site in search engines" is switched on in the Studio's Site settings, and
 * 2. the page was served from the main address (not workers.dev, a preview link, or a local copy).
 * If the setting can't be read, the answer is no rather than a guess.
 */
export async function isListedInSearchEngines(url: URL): Promise<boolean> {
  if (url.hostname !== new URL(SITE_URL).hostname) return false;
  try {
    const settings = await getSiteSettings();
    return settings?.showInSearchEngines === true;
  } catch {
    return false;
  }
}

/**
 * A page's one true address on the main site, such as https://aubetter.org/families. A slash at
 * the end is dropped, so /families and /families/ count as one page rather than two.
 */
export function canonicalUrl(pathname: string): string {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return new URL(path || "/", SITE_URL).href;
}

/** A page title with the site's name after it, as search results show it: "Finances — Au Better". */
export function withSiteName(title: string | undefined): string {
  if (!title) return SITE_NAME;
  return title.includes(SITE_NAME) ? title : `${title} — ${SITE_NAME}`;
}

/** The plain text of Studio body content, one paragraph after another. */
export function plainText(blocks: PortableTextBlock[] | undefined): string {
  return (blocks ?? [])
    .filter((block) => block._type === "block")
    .map((block) =>
      (block.children ?? [])
        .map((child) => (typeof child.text === "string" ? child.text : ""))
        .join(""),
    )
    .filter((text) => isRealText(text))
    .join(" ");
}

/** Shortens text to about the length search results show (160 characters), at a word break. */
export function shortDescription(text: string, maxLength = 160): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLength) return clean;
  const cut = clean.slice(0, maxLength - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).replace(/[\s,;:.—-]+$/, "")}…`;
}

/**
 * A Studio page's description for search results, from the first of these that has real text
 * (placeholder text is skipped): the SEO field's meta description, the intro, the body. A page
 * with an interactive tool uses the tool's own description in data/tools.ts in place of an intro
 * that is missing or only a few words long.
 * Returns undefined when none has, so the caller can fall back to the site's description.
 */
export function pageDescription(page: PageSummary): string | undefined {
  if (isRealText(page.seo?.metaDescription)) return shortDescription(page.seo!.metaDescription!);
  const tool = page.tool ? TOOLS[page.tool] : undefined;
  // A tool page whose intro is only a few words (such as "For liquid Tylenol, Motrin, or Advil.")
  // says too little on its own in search results and AI answers, so it uses the tool's fuller
  // description instead.
  if (tool && (!isRealText(page.intro) || page.intro!.trim().length < SHORT_INTRO)) {
    return shortDescription(tool.description);
  }
  if (isRealText(page.intro)) return shortDescription(page.intro!);
  const body = plainText(page.body);
  return body ? shortDescription(body) : undefined;
}

/** About how many minutes the Studio body content takes to read, at 200 words a minute. */
export function readingMinutes(blocks: PortableTextBlock[] | undefined): number | undefined {
  const words = plainText(blocks).split(/\s+/).filter(Boolean).length;
  return words > 0 ? Math.max(1, Math.round(words / 200)) : undefined;
}

/**
 * An opinion piece's description for search results, from the first of these that has real text:
 * the SEO field's meta description, the summary, the body. Undefined when none has.
 */
export function opinionDescription(opinion: Opinion): string | undefined {
  if (isRealText(opinion.seo?.metaDescription))
    return shortDescription(opinion.seo!.metaDescription!);
  if (isRealText(opinion.summary)) return shortDescription(opinion.summary!);
  const body = plainText(opinion.body);
  return body ? shortDescription(body) : undefined;
}

/** An intro shorter than this many characters is too short to describe a tool page by itself. */
const SHORT_INTRO = 80;

/** Dates on the site are the day in New Mexico, where Au Better is run. */
const SITE_TIME_ZONE = "America/Denver";

/** The day a moment fell on in New Mexico, as YYYY-MM-DD, such as "2026-11-13". */
export function siteDay(isoDateTime: string): string | undefined {
  const date = new Date(isoDateTime);
  if (Number.isNaN(date.getTime())) return undefined;
  // en-CA writes dates as YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: SITE_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

/** A YYYY-MM-DD day written out, such as "November 13, 2026". */
export function formatDay(day: string): string {
  return new Date(`${day}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** The latest of some YYYY-MM-DD days, or undefined if there are none. */
export function latestDay(days: (string | undefined)[]): string | undefined {
  return days.filter((day): day is string => !!day).sort().pop();
}

/**
 * True when a built Studio page has content of its own (a tool, text or an image), not only
 * buttons to the pages below it. Such a page shows the day it last changed at its foot.
 */
export function pageHasOwnContent(page: PageSummary, pages: PageSummary[]): boolean {
  if (isUnderDevelopment(page, pages)) return false;
  return !!(page.tool || isRealText(page.intro) || plainText(page.body) || page.mainImage);
}

/**
 * The day a Studio page last changed, as YYYY-MM-DD: the later of the day it was last published
 * in the Studio and, for a page with an interactive tool, the day the tool's facts or wording in
 * the code last changed (contentUpdated in data/tools.ts).
 */
export function pageUpdatedDay(page: PageSummary): string | undefined {
  const tool = page.tool ? TOOLS[page.tool] : undefined;
  return latestDay([page._updatedAt ? siteDay(page._updatedAt) : undefined, tool?.contentUpdated]);
}

/**
 * The Studio pages that search engines and AI tools should know about: every built page, apart
 * from folder pages, whose addresses only send visitors on (see data/siteSections.ts).
 */
export function listedPages(pages: PageSummary[]): PageSummary[] {
  return pages.filter((page) => !isUnderDevelopment(page, pages) && !isFolderPage(page));
}

/**
 * A page and the pages above it, from the top of the site down, for breadcrumbs. Folder pages are
 * skipped, as visitors never see them (see data/siteSections.ts).
 */
export function pageTrail(page: PageSummary, pages: PageSummary[]): PageSummary[] {
  const trail: PageSummary[] = [];
  const seen = new Set<string>();
  let current: PageSummary | undefined = page;
  while (current && !seen.has(current._id)) {
    seen.add(current._id);
    trail.unshift(current);
    current = shownParent(current, pages);
  }
  return trail;
}

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const FOUNDER_ID = `${SITE_URL}/about#founder`;

/**
 * Au Better's founder, as the About page describes the founder. Search engines and AI tools use this to
 * judge who stands behind the site's health information. Everything here is stated on the About
 * page; if that page changes (a new role or title), change this to match.
 */
const FOUNDER = {
  "@type": "Person",
  "@id": FOUNDER_ID,
  name: "Jake Soens",
  honorificSuffix: "MD",
  jobTitle: "Pediatric Resident",
  url: `${SITE_URL}/about`,
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of New Mexico" },
  affiliation: { "@type": "CollegeOrUniversity", name: "University of New Mexico" },
  // The About page: "I earned my Doctor of Medicine (MD) degree from the University of New Mexico".
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "degree",
    name: "Doctor of Medicine (MD)",
    recognizedBy: { "@type": "CollegeOrUniversity", name: "University of New Mexico" },
  },
};

/**
 * The byline on the site's health pages and tools (components/Byline.astro): who wrote and
 * reviews them, as the About page says. The structured data names the same person (FOUNDER), so
 * what search engines and AI tools read matches what the page shows. If the About page changes
 * (a new role or title), change this and FOUNDER to match.
 */
export const BYLINE = {
  name: "Jake Soens, MD",
  role: "Pediatric Resident",
  href: "/about",
} as const;

/** Who a page is written for, in schema.org terms (https://schema.org/audience). */
export type PageAudience = "families" | "medicalProfessionals";

const AUDIENCES: Record<PageAudience, Record<string, string>> = {
  families: { "@type": "PeopleAudience", audienceType: "Parents, family members and patients" },
  medicalProfessionals: { "@type": "Audience", audienceType: "Medical professionals" },
};

/** What a page is, in schema.org terms (https://schema.org/WebPage and its kinds). */
export type PageKind = "WebPage" | "AboutPage" | "CollectionPage" | "MedicalWebPage";

export interface PageInfo {
  /** The page's own name, without the site's name after it. */
  name: string;
  description?: string;
  /** The page's canonical address. */
  url: string;
  kind?: PageKind;
  /** The pages above this one, top first, then this page: shown as a breadcrumb trail. */
  breadcrumbs?: { name: string; url: string }[];
  /** YYYY-MM-DD: the day the page last changed, as the page shows it. */
  dateModified?: string;
  /**
   * YYYY-MM-DD: for a page that shows the byline (BYLINE), the day it shows as "Reviewed". Such a
   * page names the founder as its author and reviewer in the structured data, with this day as
   * the day it was last reviewed.
   */
  reviewed?: string;
  /** Who the page is written for. */
  audience?: PageAudience;
  /** The interactive tool on the page, if any: its name, what it does and its kind. */
  tool?: { name: string; description: string; category: string };
  /** The sources the page lists for its facts. */
  citations?: ToolCitation[];
  /** For a page that lists other pages (such as Interactive Tools): those pages, in order. */
  items?: { name: string; url: string; description?: string }[];
  /** For a page that is one signed piece of writing, such as an opinion piece. */
  article?: ArticleInfo;
}

/** A signed piece of writing on a page, for search engines and AI tools. */
export interface ArticleInfo {
  headline: string;
  /** The section it belongs to, such as "Opinion". */
  section: string;
  authorName?: string;
  /** The date shown on the piece, as YYYY-MM-DD. */
  datePublished?: string;
  /** When it was last changed, as a full date and time. */
  dateModified?: string;
  image?: string;
}

/**
 * The structured data (JSON-LD) that tells search engines and AI tools who runs the site and what
 * the page is. Every page carries the same Organization and WebSite, plus its own page entry.
 * The founder and founding year come from the About page; update them here if that page changes.
 */
export function structuredData(page: PageInfo): Record<string, unknown> {
  const pageId = `${page.url}#webpage`;
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
        width: 480,
        height: 561,
      },
      description: SITE_DESCRIPTION,
      foundingDate: "2026",
      founder: { "@id": FOUNDER_ID },
    },
    FOUNDER,
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      publisher: { "@id": ORGANIZATION_ID },
      inLanguage: "en-US",
    },
    {
      "@type": page.kind ?? "WebPage",
      "@id": pageId,
      url: page.url,
      name: page.name,
      ...(page.description ? { description: page.description } : {}),
      isPartOf: { "@id": WEBSITE_ID },
      publisher: { "@id": ORGANIZATION_ID },
      inLanguage: "en-US",
      ...(page.dateModified ? { dateModified: page.dateModified } : {}),
      // A page with the byline is written and reviewed by the founder, as it says; any other page
      // with a last-changed day is credited to Au Better.
      ...(page.reviewed
        ? {
            author: { "@id": FOUNDER_ID },
            reviewedBy: { "@id": FOUNDER_ID },
            lastReviewed: page.reviewed,
          }
        : page.dateModified
          ? { author: { "@id": ORGANIZATION_ID } }
          : {}),
      ...(page.audience ? { audience: AUDIENCES[page.audience] } : {}),
      ...(page.kind === "AboutPage" ? { mainEntity: { "@id": ORGANIZATION_ID } } : {}),
      ...(page.tool ? { mainEntity: { "@id": `${page.url}#tool` } } : {}),
      ...(page.items && page.items.length > 0 ? { mainEntity: { "@id": `${page.url}#list` } } : {}),
      ...(page.citations && page.citations.length > 0
        ? {
            citation: page.citations.map((c) => ({
              "@type": "CreativeWork",
              name: c.name,
              url: c.url,
              ...(c.publisher ? { publisher: { "@type": "Organization", name: c.publisher } } : {}),
            })),
          }
        : {}),
      ...(page.breadcrumbs && page.breadcrumbs.length > 1
        ? { breadcrumb: { "@id": `${page.url}#breadcrumb` } }
        : {}),
    },
  ];

  if (page.tool) {
    graph.push({
      "@type": "WebApplication",
      "@id": `${page.url}#tool`,
      name: page.tool.name,
      description: page.tool.description,
      url: page.url,
      applicationCategory: page.tool.category,
      operatingSystem: "Any",
      isAccessibleForFree: true,
      inLanguage: "en-US",
      publisher: { "@id": ORGANIZATION_ID },
      ...(page.audience ? { audience: AUDIENCES[page.audience] } : {}),
    });
  }

  if (page.items && page.items.length > 0) {
    graph.push({
      "@type": "ItemList",
      "@id": `${page.url}#list`,
      itemListElement: page.items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: item.url,
        ...(item.description ? { description: item.description } : {}),
      })),
    });
  }

  if (page.article) {
    const { headline, section, authorName, datePublished, dateModified, image } = page.article;
    graph.push({
      "@type": "Article",
      "@id": `${page.url}#article`,
      headline,
      articleSection: section,
      // Pieces by Jake point to the same Person entry as the site's founder.
      ...(authorName
        ? {
            author:
              authorName.trim() === FOUNDER.name
                ? { "@id": FOUNDER_ID }
                : { "@type": "Person", name: authorName },
          }
        : {}),
      ...(datePublished ? { datePublished } : {}),
      ...(dateModified ? { dateModified } : {}),
      ...(image ? { image } : {}),
      ...(page.description ? { description: page.description } : {}),
      publisher: { "@id": ORGANIZATION_ID },
      mainEntityOfPage: { "@id": pageId },
      isPartOf: { "@id": WEBSITE_ID },
      inLanguage: "en-US",
    });
  }

  if (page.breadcrumbs && page.breadcrumbs.length > 1) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${page.url}#breadcrumb`,
      itemListElement: page.breadcrumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: crumb.url,
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}

/** JSON for a <script type="application/ld+json"> tag, with "<" escaped so text can't end the tag early. */
export function jsonForScriptTag(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** A Studio page's breadcrumb trail: Home, the pages above it, then the page itself. */
export function breadcrumbsFor(page: PageSummary, pages: PageSummary[]) {
  return [
    { name: "Home", url: canonicalUrl("/") },
    ...pageTrail(page, pages).map((p) => ({
      name: p.title || SITE_NAME,
      url: canonicalUrl(pagePath(p, pages)),
    })),
  ];
}
