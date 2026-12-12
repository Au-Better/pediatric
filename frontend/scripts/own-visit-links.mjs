// Makes one-time links that mark Jake's own devices (see src/utils/ownVisits.ts).
//
//   node scripts/own-visit-links.mjs 3
//
// Prints the links, then the SQL that saves their hashes in the VISITS database.
// Run the SQL on aubetter-visits (Cloudflare dashboard → D1 → Console, or
// `npx wrangler d1 execute aubetter-visits --remote --command "..."`), then open
// each link once on one device and press "Mark this device".
//
// The keys themselves are never saved anywhere, so keep the links private until
// they're used. Each works once, and an unused one stops working after 14 days.
import { createHash, randomBytes } from "node:crypto";

const DAYS_VALID = 14;
const count = Number(process.argv[2] ?? "1");
if (!Number.isInteger(count) || count < 1 || count > 10) {
  console.error("Give a number of links from 1 to 10.");
  process.exit(1);
}

/** A date in Albuquerque time, as YYYY-MM-DD. */
function siteDay(date) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Denver",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

const today = siteDay(new Date());
const expires = new Date(`${today}T12:00:00Z`);
expires.setUTCDate(expires.getUTCDate() + DAYS_VALID);
const expiresDay = expires.toISOString().slice(0, 10);

const rows = [];
console.log(`Links (each works once; unused ones stop working after ${expiresDay}):`);
for (let i = 0; i < count; i++) {
  const key = randomBytes(32).toString("hex");
  const hash = createHash("sha256").update(key).digest("hex");
  rows.push(`('${hash}', '${today}', '${expiresDay}')`);
  console.log(`https://aubetter.org/own-visits?key=${key}`);
}
console.log("\nSQL:");
console.log(
  `INSERT INTO own_links (key_hash, created_day, expires_day) VALUES ${rows.join(", ")};`,
);
