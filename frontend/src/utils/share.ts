// Sharing a page from the site, used by the "Share this page" button at the foot of every page
// (components/SharePage.astro) and the Share button on each medicine cabinet card
// (components/medicine/MedicineCabinet.astro), so both behave the same way.
//
// Everything happens on the visitor's own device: the phone's or computer's own share sheet
// (the Web Share API), or its clipboard. No share service, script, cookie or log is involved,
// so nothing here needs a line in the privacy policy.

/** What happened when the device's share sheet was asked to open. */
export type ShareResult =
  /** The visitor picked an app and sent it. */
  | "shared"
  /** The visitor closed the share sheet, or one was already open. Nothing more to do. */
  | "cancelled"
  /** This browser has no share sheet, or it refused: offer another way (copy, email). */
  | "unavailable";

/**
 * Opens the device's share sheet with a page's title and address. Only the title and the link
 * are passed, no extra text, so apps like Messages and WhatsApp show the page's link preview
 * (its title, short description and picture from SiteHead.astro) as one tidy card.
 *
 * Call it straight from a tap or click: browsers open the share sheet only in answer to one.
 */
export async function openShareSheet(data: { title: string; url: string }): Promise<ShareResult> {
  if (typeof navigator.share !== "function") return "unavailable";
  try {
    await navigator.share(data);
    return "shared";
  } catch (error) {
    const name = (error as { name?: string } | null)?.name;
    // AbortError: they closed the sheet. InvalidStateError: a sheet is already open.
    if (name === "AbortError" || name === "InvalidStateError") return "cancelled";
    return "unavailable";
  }
}

/** Copies text to the clipboard. False when the browser won't allow it. */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (!navigator.clipboard) return false;
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/**
 * This page's address to share: its main address on https://aubetter.org (the canonical link in
 * the <head>, see SiteHead.astro), whatever address served it, with nothing after the path, so
 * no search words or entries typed into a tool go along with it.
 */
export function pageAddress(): string {
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href;
  return canonical || `${location.origin}${location.pathname}`;
}
