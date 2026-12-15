// The site's Cloudflare Worker: Astro answers every page request, and the weekly schedule in
// wrangler.jsonc ("triggers") runs the CDC pulls in utils/cdc/weekly.ts.
import { handle } from "@astrojs/cloudflare/handler";
import { runWeeklyPulls } from "./utils/cdc/weekly";

interface WaitUntil {
  waitUntil(promise: Promise<unknown>): void;
}

export default {
  fetch: handle,
  async scheduled(_controller: unknown, _env: unknown, ctx: WaitUntil) {
    ctx.waitUntil(runWeeklyPulls());
  },
};
