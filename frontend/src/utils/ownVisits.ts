// Jake's own visits, counted apart from everyone else's.
//
// Jake opens a one-time link (aubetter.org/own-visits?key=...) once on each of his
// devices and presses "Mark this device". That device then gets a random token in
// a cookie, and from then on its page views go into the "own_daily" table instead
// of the visitor counts. Nobody else ever gets this cookie: it is only set after a
// valid, unused link is pressed, and every other visitor is counted exactly as
// before, with no cookie.
//
// Why it can't be faked or guessed:
//   - Each link's key is 32 random bytes. Only its SHA-256 hash is stored, it works
//     once, and an unused one stops working 14 days after it was made.
//   - Opening a link only shows a button; the key is used up when the button is
//     pressed. So a link preview in a chat or email can't use it up.
//   - The device token is 32 random bytes too, and only its hash is stored. A made-up
//     cookie matches no device, so that browser is counted like any other visitor.
//   - The cookie is HttpOnly (no script on the page can read it), Secure, and only
//     sent to aubetter.org.
import { sha256Hex, randomHex, type D1Database } from "./d1";

/** The cookie that marks one of Jake's devices. */
export const OWN_COOKIE = "aub_own";

/** How long the cookie lasts: 400 days, the longest Chrome allows. */
export const OWN_COOKIE_MAX_AGE = 400 * 24 * 60 * 60;

/** Where the one-time links point. Page views here are never counted. */
export const OWN_VISITS_PATH = "/own-visits";

/** A link key or device token: 32 random bytes as 64 lowercase hex characters. */
const SECRET = /^[0-9a-f]{64}$/;

/** The value if it looks like a key or token, otherwise null. */
export function asSecret(value: string | null | undefined): string | null {
  return typeof value === "string" && SECRET.test(value) ? value : null;
}

/** Whether a device token belongs to one of Jake's marked devices. */
export async function isOwnDevice(
  db: D1Database,
  token: string,
): Promise<{ addedDay: string; label: string } | null> {
  const [result] = await db.batch([
    db
      .prepare("SELECT added_day, label FROM own_devices WHERE token_hash = ?1")
      .bind(await sha256Hex(token)),
  ]);
  const row = result?.results[0];
  return typeof row?.added_day === "string" && typeof row?.label === "string"
    ? { addedDay: row.added_day, label: row.label }
    : null;
}

/**
 * Counts a page view as Jake's own if the token is one of his devices, and returns
 * true. Returns false (counting nothing) for any other token.
 */
export async function countOwnVisit(
  db: D1Database,
  token: string,
  day: string,
): Promise<boolean> {
  const tokenHash = await sha256Hex(token);
  const [device] = await db.batch([
    db
      .prepare(
        "UPDATE own_devices SET last_seen_day = ?2 WHERE token_hash = ?1 RETURNING token_hash",
      )
      .bind(tokenHash, day),
  ]);
  if (!device?.results.length) return false;

  await db.batch([
    db
      .prepare(
        `INSERT INTO own_daily (day, page_views) VALUES (?1, 1)
         ON CONFLICT(day) DO UPDATE SET page_views = page_views + 1`,
      )
      .bind(day),
  ]);
  return true;
}

/** Whether a link key can still be used: it exists, is unused and hasn't expired. */
export async function linkIsUsable(
  db: D1Database,
  key: string,
  day: string,
): Promise<boolean> {
  const [result] = await db.batch([
    db
      .prepare(
        `SELECT 1 AS ok FROM own_links
         WHERE key_hash = ?1 AND used_day IS NULL AND expires_day >= ?2`,
      )
      .bind(await sha256Hex(key), day),
  ]);
  return Boolean(result?.results.length);
}

/**
 * Uses up a link key and marks a new device. Returns the new device's token for
 * the cookie, or null if the key is unknown, used or expired. The two steps run
 * together, so a key can only ever mark one device, even if pressed twice at once.
 */
export async function useLink(
  db: D1Database,
  key: string,
  label: string,
  day: string,
): Promise<string | null> {
  const token = randomHex(32);
  const keyHash = await sha256Hex(key);
  const tokenHash = await sha256Hex(token);
  const [used] = await db.batch([
    db
      .prepare(
        `UPDATE own_links SET used_day = ?3, used_by = ?2
         WHERE key_hash = ?1 AND used_day IS NULL AND expires_day >= ?3
         RETURNING key_hash`,
      )
      .bind(keyHash, tokenHash, day),
    db
      .prepare(
        `INSERT INTO own_devices (token_hash, label, added_day, last_seen_day)
         SELECT ?2, ?4, ?3, ?3
         WHERE EXISTS (SELECT 1 FROM own_links WHERE key_hash = ?1 AND used_by = ?2)`,
      )
      .bind(keyHash, tokenHash, day, label.slice(0, 100)),
  ]);
  return used?.results.length ? token : null;
}

/** Stops marking a device: its page views are counted like anyone's again. */
export async function forgetDevice(db: D1Database, token: string): Promise<void> {
  await db.batch([
    db
      .prepare("DELETE FROM own_devices WHERE token_hash = ?1")
      .bind(await sha256Hex(token)),
  ]);
}
