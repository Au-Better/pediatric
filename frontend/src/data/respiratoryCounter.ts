// Content and numbers for the families' "Flu, RSV and COVID-19 this season" counter (tool
// "respiratoryCounter"), shown in the site's main layout by
// components/respiratory/RespiratoryCounter.astro, with a small card on the respiratory vaccines
// page.
//
// The numbers come from the CDC's public data. The site's weekly CDC pull (src/worker.ts, Fridays,
// see utils/cdc/weekly.ts) runs utils/cdc/respiratoryCounter.ts, which reads the CDC's newest
// numbers, checks them and saves them in the cdc_weekly table under "respiratoryCounter". The
// page shows the newest saved numbers, or FALLBACK_SNAPSHOT below when there are none (a preview
// with no database, or before the first weekly pull).
//
// FALLBACK_SNAPSHOT was checked by hand against the CDC's data on December 13, 2026. If you
// replace it, check every number against its source, and set contentUpdated for
// respiratoryCounter in data/tools.ts.
import { SOURCES as VACCINE_SOURCES, type Source } from "./respiratoryVaccines";

export type VirusId = "flu" | "rsv" | "covid";

/** The CDC's numbers as the page uses them. Each part carries its own dates. */
export interface CounterSnapshot {
  /** The day the numbers were read from the CDC, YYYY-MM-DD. */
  pulledOn: string;
  /**
   * Children (0 to 17) newly admitted to US hospitals with lab-confirmed flu, RSV or COVID-19,
   * week by week this season, as hospitals reported them to the CDC's National Healthcare Safety
   * Network (NHSN).
   */
  admissions: {
    /** NHSN's season, such as "2026-2027". */
    season: string;
    /** The Saturday each week ended, YYYY-MM-DD, oldest first. The first is the season's first week. */
    weeks: string[];
    flu: number[];
    rsv: number[];
    covid: number[];
    /** The lowest share (percent) of hospitals that reported children's admissions in the latest week. */
    reportingPct: number;
  };
  /**
   * Hospital stays per 100,000 children this season, from RESP-NET: hospitals in selected areas
   * of more than a dozen states that stand in for the whole country.
   */
  rates: {
    /** RESP-NET's season, such as "2026-27". */
    season: string;
    /** The week the rates run through, YYYY-MM-DD. */
    weekEnding: string;
    /** Flu, RSV and COVID-19 together, by age. "children" is everyone under 18. */
    combined: { under1: number; age1to4: number; age5to17: number; children: number };
    /** Babies under 1, for each virus. */
    under1: Record<VirusId, number>;
    /** The same week a year earlier, for children under 18. Null when the CDC has no number. */
    lastYear: { weekEnding: string; children: number } | null;
  };
  /** Children's deaths from flu reported this season, from the CDC's weekly FluView report. */
  fluDeaths: {
    /** Such as "2026-27". */
    season: string;
    count: number;
    /** The report's week number and the day that week ended, YYYY-MM-DD. */
    week: number;
    weekEnding: string;
    /** The report's own page on cdc.gov. */
    url: string;
  };
  /**
   * Deaths at all ages with each one on the death certificate, from the National Center for
   * Health Statistics. The newest weeks are incomplete and rise as certificates come in.
   */
  allAgesDeaths: {
    /** The first day of the first week counted and the last day of the last, YYYY-MM-DD. */
    from: string;
    to: string;
    /** When NCHS last updated its numbers, YYYY-MM-DD. */
    asOf: string;
    flu: number;
    covid: number;
    pneumonia: number;
  };
}

export const FALLBACK_SNAPSHOT: CounterSnapshot = {
  pulledOn: "2026-12-13",
  admissions: {
    season: "2026-2027",
    weeks: [
      "2026-10-10",
      "2026-10-17",
      "2026-10-24",
      "2026-10-31",
      "2026-11-07",
      "2026-11-14",
      "2026-11-21",
      "2026-11-28",
      "2026-12-05",
    ],
    flu: [461, 570, 726, 1034, 1376, 1596, 1840, 2140, 1944],
    rsv: [374, 521, 539, 686, 853, 1080, 1230, 1449, 1524],
    covid: [289, 295, 247, 333, 283, 355, 359, 409, 415],
    reportingPct: 79.43,
  },
  rates: {
    season: "2026-27",
    weekEnding: "2026-12-05",
    combined: { under1: 121, age1to4: 53, age5to17: 11, children: 25 },
    under1: { flu: 36, rsv: 57, covid: 28 },
    lastYear: { weekEnding: "2025-12-06", children: 18 },
  },
  fluDeaths: {
    season: "2026-27",
    count: 15,
    week: 48,
    weekEnding: "2026-12-05",
    url: "https://www.cdc.gov/fluview/surveillance/2026-week-48.html",
  },
  allAgesDeaths: {
    from: "2026-10-04",
    to: "2026-12-05",
    asOf: "2026-12-10",
    flu: 2188,
    covid: 1851,
    pneumonia: 24986,
  },
};

/** Each virus's name on the page, in the order the page shows them. */
export const VIRUSES: { id: VirusId; name: string }[] = [
  { id: "flu", name: "Flu" },
  { id: "rsv", name: "RSV" },
  { id: "covid", name: "COVID-19" },
];

/** A line of the "What protects your child" list. `**bold**` marks the shot's name. */
export interface ProtectLine {
  virus: VirusId | "pneumococcal";
  text: string;
  /** Ids from SOURCES. */
  src: string[];
}

// The same advice, in short, as the respiratory vaccines page (data/respiratoryVaccines.ts), with
// the same sources. If that page's advice changes, change these lines too.
export const PROTECT: ProtectLine[] = [
  {
    virus: "flu",
    text: "**Flu vaccine** every year for everyone 6 months and older. Children 6 months to 8 years who haven't had at least 2 flu doses before July 1, 2026 need 2 doses this season, at least 4 weeks apart.",
    src: ["aapFluPolicy", "cdcVax2627"],
  },
  {
    virus: "rsv",
    text: "**RSV antibody shot** for babies under 8 months, unless the mother had the RSV vaccine at least 14 days before birth. Some children 8 to 19 months with certain health conditions get one for their second season.",
    src: ["cdcRsvInfants", "aapRsvPolicy"],
  },
  {
    virus: "covid",
    text: "**COVID-19 vaccine**: the AAP recommends it for every child 6 to 23 months and for older children at higher risk. The CDC recommends it for children with a weak immune system and leaves it to you and your doctor for everyone else.",
    src: ["aapCovidPolicy", "cdcCovidRoutine"],
  },
  {
    virus: "pneumococcal",
    text: "**Pneumococcal vaccine** at 2, 4 and 6 months and 12 to 15 months. It prevents a common cause of pneumonia.",
    src: ["cdcPcvHcp"],
  },
];

/** Said under the list: the flu vaccine still helps later in the season. */
export const STILL_TIME: ProtectLine = {
  virus: "flu",
  text: "It isn't too late. The flu vaccine is offered for as long as flu is going around.",
  src: ["cdcVax2627"],
};

/** Where each data source can be read. Dates come from the numbers themselves (see the page). */
export const DATA_SOURCES = {
  nhsn: {
    cite: "Centers for Disease Control and Prevention, National Healthcare Safety Network.",
    title: "Weekly Hospital Respiratory Data (HRD) Metrics by Jurisdiction, National Healthcare Safety Network (NHSN)",
    url: "https://data.cdc.gov/d/ua7e-t2fy",
  },
  respnet: {
    cite: "Centers for Disease Control and Prevention. RESP-NET.",
    title: "RESP-NET Rates and Clinical Data",
    url: "https://data.cdc.gov/d/kvib-3txy",
  },
  fluview: {
    cite: "Centers for Disease Control and Prevention. FluView.",
    title: "Weekly US Influenza Surveillance Report",
    url: "https://www.cdc.gov/fluview/surveillance/index.html",
  },
  nchs: {
    cite: "National Center for Health Statistics.",
    title: "Provisional COVID-19 Death Counts by Week Ending Date and State",
    url: "https://data.cdc.gov/d/r8kw-7aab",
  },
} as const;

/** The vaccine advice's sources, shared with the respiratory vaccines page. */
const VACCINE_SOURCE_IDS = [
  "aapFluPolicy",
  "cdcVax2627",
  "cdcRsvInfants",
  "aapRsvPolicy",
  "aapCovidPolicy",
  "cdcCovidRoutine",
  "cdcPcvHcp",
];

export const SOURCES: Source[] = VACCINE_SOURCE_IDS.map((id) => {
  const s = VACCINE_SOURCES.find((x) => x.id === id);
  if (!s) throw new Error(`Source "${id}" is missing from data/respiratoryVaccines.ts`);
  return s;
});

export type { Source };
