// Where the "Share this page" button (components/SharePage.astro) shows, and what it says. Both
// layouts (Layout.astro and ToolLayout.astro) ask here.
import type { HeadProps } from "./pageHead";
import { canonicalUrl } from "./seo";

export interface SharePageProps {
  url: string;
  title: string;
  label: string;
  sub: string;
}

/**
 * The share button's details for a page, or undefined for a page with nothing to pass on: the
 * "Page not found" page, and any page kept out of search engines on purpose (a page still under
 * development, Jake's private "Your own visits" page, the Opinion page while it has no pieces).
 */
export function sharePageProps(pathname: string, head: HeadProps): SharePageProps | undefined {
  if (head.notFound || head.hideFromSearchEngines) return undefined;
  const url = canonicalUrl(pathname);
  const path = new URL(url).pathname;
  const forClinicians = path === "/medical-professionals" || path.startsWith("/medical-professionals/");
  return {
    url,
    title: head.title,
    label: path === "/" ? "Share Au Better" : "Share this page",
    sub: forClinicians ? "Send it to a colleague" : "Send it to family and friends",
  };
}
