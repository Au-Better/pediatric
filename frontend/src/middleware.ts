import { defineMiddleware } from "astro:middleware";
import { asSecret, OWN_COOKIE } from "./utils/ownVisits";
import { countPageView, visitKind } from "./utils/visits";

type WaitUntil = { waitUntil(promise: Promise<unknown>): void };

// Counts page views after the page is sent, so visitors never wait on it.
// Crawlers and scripts are tallied separately and left out of the counts.
// Views from Jake's marked devices go into his own count (see utils/ownVisits.ts).
export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();

  try {
    const kind = visitKind(context.request, response, context.url);
    if (kind) {
      // Only Jake's marked devices carry this cookie; everyone else has none.
      const ownToken = asSecret(context.cookies.get(OWN_COOKIE)?.value);
      const counting = countPageView(
        context.request,
        context.url,
        kind,
        ownToken,
      ).catch((error) => console.error("Visitor counter failed", error));
      const cfContext = (context.locals as { cfContext?: WaitUntil }).cfContext;
      if (cfContext) cfContext.waitUntil(counting);
      else await counting;
    }
  } catch (error) {
    console.error("Visitor counter failed", error);
  }

  return response;
});
