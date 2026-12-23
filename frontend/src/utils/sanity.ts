import { sanityClient } from "sanity:client";
import type { PortableTextBlock } from "@portabletext/types";
import groq from "groq";

const visualEditingEnabled =
  import.meta.env.PUBLIC_SANITY_VISUAL_EDITING_ENABLED === "true";
const token = import.meta.env.SANITY_API_READ_TOKEN;

// visualEditingEnabled=true: fetch draft content with stega encoding (local/staging with Presentation tool)
// visualEditingEnabled=false: fetch published content from CDN (production)
async function loadQuery<T>(
  query: string,
  params: Record<string, any> = {},
): Promise<T> {
  return sanityClient.fetch<T>(query, params, {
    perspective: visualEditingEnabled ? "drafts" : "published",
    useCdn: !visualEditingEnabled,
    ...(visualEditingEnabled && token ? { token, stega: true } : {}),
  });
}

// Shared image projection — dereferences asset to include dimensions and LQIP
const imageProjection = `{
  ...,
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height,
  "lqip": asset->metadata.lqip,
}`;

export interface SanityImage {
  _type: "image";
  asset?: { _ref: string; _type: "reference" };
  hotspot?: { x: number; y: number; height: number; width: number };
  crop?: { top: number; bottom: number; left: number; right: number };
  alt?: string;
  /** Original image width in pixels, from asset metadata */
  width: number;
  /** Original image height in pixels, from asset metadata */
  height: number;
  /** Low-quality image placeholder (base64 data URL) */
  lqip?: string;
}

export interface Seo {
  metaTitle?: string;
  metaDescription?: string;
  ogImage?: SanityImage;
}

/** Text shared by the whole site, from the single siteSettings document. */
export interface SiteSettings {
  siteName?: string;
  splashHeadline?: string;
  splashIntro?: string;
  medicalButtonLabel?: string;
  familyButtonLabel?: string;
  /** Only an explicit true lets search engines list the site; missing or false keeps it hidden. */
  showInSearchEngines?: boolean;
  /** When the settings were last published, used as the home page's "last changed" date. */
  _updatedAt?: string;
}

/** A page as the site needs it. parentId links it to the page above it in the tree. */
export interface PageSummary {
  _id: string;
  /** When the page was last published, used as its "last changed" date. */
  _updatedAt?: string;
  title?: string;
  slug: string;
  parentId?: string | null;
  intro?: string;
  /** An interactive tool shown under the intro, picked in the Studio's "Interactive tool" field. */
  tool?:
    | "careersRoadmap"
    | "doseCalculator"
    | "billTracker"
    | "paycheckBreakdown"
    | "creditCardGuide"
    | "bankAccountsGuide"
    | "retirementGuide"
    | "researchReviews"
    | "sickChild"
    | "medicineCabinet"
    | "fluSeason"
    | "respiratoryVaccines"
    | "contraception"
    | "vaccineSafety"
    | "bellyPain"
    | "constipation"
    | "careOptions"
    | "ebola"
    | "strepColdEar"
    | "matchDay"
    | "howDoctorsThink"
    | "respiratoryCounter"
    | "teenPrivacy"
    | "chipFamilies"
    | "chipProviders"
    | "medicaidFamilies"
    | "medicaidProviders";
  body?: PortableTextBlock[];
  mainImage?: SanityImage;
  seo?: Seo;
  /** How the buttons to this page's sub-pages look, picked in the Studio's "Menu button style" field. */
  menuStyle?: "list" | "grid";
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  return loadQuery<SiteSettings | null>(
    groq`*[_id == "siteSettings"][0]{
      siteName,
      splashHeadline,
      splashIntro,
      medicalButtonLabel,
      familyButtonLabel,
      showInSearchEngines,
      _updatedAt
    }`,
  );
}

export async function getPages(): Promise<PageSummary[]> {
  return loadQuery<PageSummary[]>(
    groq`*[_type == "page" && defined(slug.current)]{
      _id,
      _updatedAt,
      title,
      menuStyle,
      "slug": slug.current,
      "parentId": parent._ref,
      intro,
      tool,
      body,
      mainImage ${imageProjection},
      seo {
        ...,
        ogImage ${imageProjection}
      }
    }`,
  );
}

/**
 * Builds a page's web address by walking up its parents, such as "/families/learn/vaccines".
 * The seen-set stops a page list that loops back on itself from running forever.
 */
export function pagePath(page: PageSummary, pages: PageSummary[]): string {
  const byId = new Map(pages.map((p) => [p._id, p]));
  const segments: string[] = [];
  const seen = new Set<string>();
  let current: PageSummary | undefined = page;
  while (current && !seen.has(current._id)) {
    seen.add(current._id);
    segments.unshift(current.slug);
    current = current.parentId ? byId.get(current.parentId) : undefined;
  }
  return `/${segments.join("/")}`;
}

/**
 * True when text is written out: not empty and not placeholder text, which starts with the word
 * "Placeholder", as in the starter pages ("Placeholder: a short summary of this topic.").
 */
export function isRealText(text: string | null | undefined): boolean {
  const trimmed = text?.trim() ?? "";
  return trimmed !== "" && !/^placeholder\b/i.test(trimmed);
}

/**
 * True when a Studio page has no real content yet, so the site shows the "Under development…
 * check back soon" page in its place. A page counts as built as soon as it has any one of:
 * - pages under it (it works as a menu),
 * - an interactive tool,
 * - a main image,
 * - intro or body text that isn't placeholder text, or anything else in the body (a code block,
 *   an inline image).
 * Placeholder text is text that starts with the word "Placeholder", as in the starter pages
 * ("Placeholder: a short summary of this topic."). So once real text replaces it in the Studio
 * and is published, the page shows on its own, with no change to the code.
 */
export function isUnderDevelopment(page: PageSummary, pages: PageSummary[]): boolean {
  if (pages.some((p) => p.parentId === page._id)) return false;
  if (page.tool || page.mainImage) return false;
  if (isRealText(page.intro)) return false;

  for (const block of page.body ?? []) {
    if (block._type !== "block") return false;
    // Anything inside a line of text other than plain text (such as an inline image) is content.
    if ((block.children ?? []).some((child) => child._type !== "span")) return false;
    const text = (block.children ?? [])
      .map((child) => (typeof child.text === "string" ? child.text : ""))
      .join("");
    if (isRealText(text)) return false;
  }
  return true;
}

/** An opinion piece from the Studio's "Opinion pieces", shown in the site's Opinion section. */
export interface Opinion {
  _id: string;
  /** When the piece was last published, used as its "last changed" date. */
  _updatedAt?: string;
  title?: string;
  slug: string;
  author?: string;
  /** The date shown on the piece, as YYYY-MM-DD. */
  publishedAt?: string;
  summary?: string;
  mainImage?: SanityImage;
  body?: PortableTextBlock[];
  /** IDs of the site pages linked at the end of the piece, in the order the Studio lists them. */
  relatedPageIds?: string[];
  seo?: Seo;
}

/**
 * Every published opinion piece that has a web address, newest date first. Pieces with the same
 * date keep the order they were first created in, newest first.
 */
export async function getOpinions(): Promise<Opinion[]> {
  return loadQuery<Opinion[]>(
    groq`*[_type == "opinion" && defined(slug.current)] | order(publishedAt desc, _createdAt desc){
      _id,
      _updatedAt,
      title,
      "slug": slug.current,
      author,
      publishedAt,
      summary,
      body,
      "relatedPageIds": relatedPages[]._ref,
      mainImage ${imageProjection},
      seo {
        ...,
        ogImage ${imageProjection}
      }
    }`,
  );
}

/**
 * True once the Studio has at least one published opinion piece with a web address. The site
 * menu shows its Opinion link only then, so visitors aren't sent to an empty section. It asks
 * for a single yes or no, not the pieces themselves, so it adds almost nothing to a page's load.
 */
export async function hasOpinions(): Promise<boolean> {
  return loadQuery<boolean>(groq`count(*[_type == "opinion" && defined(slug.current)][0...1]) > 0`);
}
