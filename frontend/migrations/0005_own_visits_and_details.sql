-- Jake's own visits, counted apart, and visit details (hour, place, device, browser).
-- No cookies on visitors and no IP addresses stored. The only cookie is on devices
-- Jake marks himself with a one-time link (see src/utils/ownVisits.ts).
-- "day" is the calendar day in Albuquerque time (America/Denver), as YYYY-MM-DD.

-- One-time links that mark one of Jake's devices. Only each key's SHA-256 hash is
-- stored. A key works once; an unused key stops working after "expires_day".
-- "used_by" is the hash of the device token the key created.
CREATE TABLE IF NOT EXISTS own_links (
  key_hash TEXT PRIMARY KEY,
  created_day TEXT NOT NULL,
  expires_day TEXT NOT NULL,
  used_day TEXT,
  used_by TEXT
);

-- Jake's marked devices. Only the hash of each device's token is stored.
-- "label" describes the device when it was marked, like "Phone · iOS · Safari".
CREATE TABLE IF NOT EXISTS own_devices (
  token_hash TEXT PRIMARY KEY,
  label TEXT NOT NULL,
  added_day TEXT NOT NULL,
  last_seen_day TEXT NOT NULL
);

-- Page views from Jake's marked devices, per day. These are left out of every
-- other table (daily, pages, locations, sources, visit_details).
CREATE TABLE IF NOT EXISTS own_daily (
  day TEXT PRIMARY KEY,
  page_views INTEGER NOT NULL DEFAULT 0
);

-- Visit details per day: the hour (0 to 23, Albuquerque time), the place, and the
-- device kind, operating system and browser.
--   device   Phone, Tablet, Computer or Unknown (iPads using Safari count as Computer)
--   system   iOS, iPadOS, Android, Windows, macOS, ChromeOS, Linux, Windows Phone, Other
--   browser  Safari, Chrome, Firefox, Edge, Samsung Internet, Opera, Brave, DuckDuckGo,
--            an app's own browser ("Instagram app" ...), "In-app browser", Other ...
-- "page_views" are all page views in that hour. "visitors" counts each visitor once
-- a day per place, in the hour of their first page view from there, so a place's
-- visitors here add up to its visitors in "locations".
CREATE TABLE IF NOT EXISTS visit_details (
  day TEXT NOT NULL,
  hour INTEGER NOT NULL,
  country TEXT NOT NULL,
  region TEXT NOT NULL,
  city TEXT NOT NULL,
  device TEXT NOT NULL,
  system TEXT NOT NULL,
  browser TEXT NOT NULL,
  visitors INTEGER NOT NULL DEFAULT 0,
  page_views INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, hour, country, region, city, device, system, browser)
);

-- Today's anonymous visitor hashes per place, only used to count each visitor once
-- in "visit_details". Deleted once the day is over, like the visitors table.
CREATE TABLE IF NOT EXISTS detail_visitors (
  day TEXT NOT NULL,
  hash TEXT NOT NULL,
  country TEXT NOT NULL,
  region TEXT NOT NULL,
  city TEXT NOT NULL,
  PRIMARY KEY (day, hash, country, region, city)
);
