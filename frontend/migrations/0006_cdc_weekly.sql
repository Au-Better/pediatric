-- Numbers the site saves from CDC's weekly reports, so pages can show this week's figures
-- without asking CDC on every page view. Filled once a week by the scheduled job in
-- src/worker.ts (see src/utils/cdc/weekly.ts). Nothing here is about visitors.

-- One row per report and week. "source" names the report, such as 'fluview' (CDC's weekly flu
-- report). "week_ending" is the Saturday the week ends, as YYYY-MM-DD. "payload" is the JSON the
-- page reads. "fetched_at" is when it was saved (UTC, ISO 8601).
CREATE TABLE IF NOT EXISTS cdc_weekly (
  source TEXT NOT NULL,
  week_ending TEXT NOT NULL,
  payload TEXT NOT NULL,
  fetched_at TEXT NOT NULL,
  PRIMARY KEY (source, week_ending)
);

-- What each weekly run did, for checking that it works: 'saved', 'same' (no newer week yet),
-- 'kept' (CDC's numbers looked wrong, so last week's stay) or 'failed'. Rows older than a year
-- are deleted by the job.
CREATE TABLE IF NOT EXISTS cdc_pull_log (
  ran_at TEXT NOT NULL,
  source TEXT NOT NULL,
  outcome TEXT NOT NULL,
  detail TEXT
);
