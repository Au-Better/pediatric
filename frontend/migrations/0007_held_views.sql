-- Bursts: many one-page visits from many countries within an hour or so, none of
-- them following a link from another website. Real readers don't arrive like that;
-- a program working through the site from many home internet connections at once
-- (often in many countries) does. See src/utils/visitBursts.ts.
--
-- A burst can only be seen once it has happened, so a new visitor whose first page
-- has no link from another website (typed in, a bookmark, a link in an email, text
-- or app, an unreadable referrer, or one of the site's own pages) is held here for
-- an hour before being counted. Then:
--   * a visitor who opened two or more pages is counted, at the hour of each view;
--   * a one-page visitor is a burst when, within an hour either side, at least 4
--     such one-page visitors arrived from at least 3 countries. A burst is tallied in
--     the "skipped" table with the reason "burst" and left out of every other count;
--   * every other visitor is counted, at the hour of their view.
-- No IP address is stored here either: "hash" is the same daily visitor code the
-- "visitors" table uses (see 0001_visit_counts.sql).
--
-- "at" is when the page was viewed, in milliseconds since 1970 (UTC).
-- "settled" is 0 while the view is held and 1 once it has been counted or tallied.
-- Once settled, every detail below "settled" is cleared; the hash, time and country
-- stay a little over two hours longer, only so that later visitors can be checked
-- against them, and then the row is deleted.
CREATE TABLE IF NOT EXISTS held_views (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  at INTEGER NOT NULL,
  hash TEXT NOT NULL,
  country TEXT NOT NULL,
  settled INTEGER NOT NULL DEFAULT 0,
  -- The Albuquerque-time day and hour of the view, so it is counted when it happened.
  day TEXT,
  hour INTEGER,
  path TEXT,
  region TEXT,
  city TEXT,
  -- Where the view came from: null kind means a click from one of the site's pages.
  source_kind TEXT,
  source TEXT,
  device TEXT,
  system TEXT,
  browser TEXT,
  -- The network's number and name, for the "skipped" tally if it turns out a burst.
  network TEXT
);
CREATE INDEX IF NOT EXISTS held_views_hash ON held_views (hash, settled);
CREATE INDEX IF NOT EXISTS held_views_at ON held_views (settled, at);

-- The "skipped" table (0003_skipped_visits.sql) gains one more reason:
--   burst   a one-page visit in a burst, as described above
