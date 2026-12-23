// The site's Cloudflare Worker: Astro answers every page request, and the schedules in
// wrangler.jsonc ("triggers") run the weekly CDC pulls in utils/cdc/weekly.ts and, every
// five minutes, count visits held by the burst rule (utils/visitBursts.ts).
import { handle } from "@astrojs/cloudflare/handler";
import { runWeeklyPulls } from "./utils/cdc/weekly";
import { settleVisits } from "./utils/visits";

/** Must match the five-minute schedule in wrangler.jsonc exactly. */
const SETTLE_VISITS_CRON = "*/5 * * * *";

interface WaitUntil {
  waitUntil(promise: Promise<unknown>): void;
}

export default {
  fetch: handle,
  async scheduled(controller: { cron: string }, _env: unknown, ctx: WaitUntil) {
    if (controller.cron === SETTLE_VISITS_CRON) {
      ctx.waitUntil(
        settleVisits().catch((error) =>
          console.error("Burst settle failed", error),
        ),
      );
      return;
    }
    ctx.waitUntil(runWeeklyPulls());
  },
};
