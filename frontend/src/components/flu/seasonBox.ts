// Turns CDC's weekly flu report (utils/cdc/fluview.ts) into the "This season so far" box on the
// flu season page. Each line is written from one fact in the report and is left out when the
// report doesn't give that fact. With no saved report, the page shows SEASON_NOW from
// data/fluSeason.ts instead.

import { SEASON_NOW, type FluLine } from "../../data/fluSeason";
import type { Source } from "../../data/sickChild";
import type { FluViewReport } from "../../utils/cdc/fluview";

export interface SeasonBox {
  /** "the week ending December 12, 2026" */
  asOf: string;
  lines: FluLine[];
  /** The CDC report the box cites, in place of the dated one in data/fluSeason.ts. */
  fluViewSource?: Source;
}

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** YYYY-MM-DD to "December 12, 2026". */
export function longDay(day: string): string {
  const [y, m, d] = day.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

/** CDC's one-line summary, in plain words where it uses a phrasing we know. */
export function activityLine(summary: string): string {
  const s = summary.toLowerCase();
  const national = /nationally|across the country|in the united states|\bus\b|\bu\.s\./.test(s);
  if (national && /(decreas|declin)/.test(s) && /(elevated|high)/.test(s)) {
    return "Flu is still spreading across the country, though less than a few weeks ago.";
  }
  if (national && /(elevated|\bhigh\b)/.test(s) && !/\blow\b/.test(s)) {
    return "Flu is spreading across the country.";
  }
  if (/increas/.test(s) && /\blow\b/.test(s)) {
    return "Flu is starting to pick up, but it's still low across the country.";
  }
  if (national && /\b(low|minimal)\b/.test(s) && !/(increas|elevated|high)/.test(s)) {
    return "Flu is low across the country right now.";
  }
  // Wording we don't know: quote CDC.
  return `The CDC says: "${summary.replace(/"/g, "'")}"`;
}

/** Which kind of flu is going around, or "" when the numbers are too small to say. */
export function strainLine(r: FluViewReport): string {
  if (r.types && r.types.b > r.types.a) return "Most of the flu the CDC has tested lately is type B.";
  const sub = r.subtyped;
  if (!sub || sub.total < 30 || !["H1N1", "H3N2"].includes(sub.top)) return "";
  const share = sub.topCount / sub.total;
  if (share >= 0.9) return `Almost all of the type A flu the CDC has tested is the ${sub.top} strain.`;
  if (share >= 0.6) return `Most of the type A flu the CDC has tested is the ${sub.top} strain.`;
  if (sub.second && ["H1N1", "H3N2"].includes(sub.second)) {
    return `The CDC is finding both the ${sub.top} and ${sub.second} strains of type A flu.`;
  }
  return "";
}

/** The child death count, said plainly. "At least" when it's carried from an earlier week. */
export function deathsLine(r: FluViewReport & { deathsCarried?: true }): string {
  const n = r.pediatricDeaths?.season;
  if (n === undefined) return "";
  if (r.deathsCarried) {
    if (n < 1) return "";
    return `At least ${n.toLocaleString("en-US")} ${n === 1 ? "child" : "children"} in the US ${n === 1 ? "has" : "have"} died of flu so far this season.`;
  }
  if (n === 0) return "No children in the US have died of flu so far this season.";
  return `${n.toLocaleString("en-US")} ${n === 1 ? "child" : "children"} in the US ${n === 1 ? "has" : "have"} died of flu so far this season.`;
}

/** The vaccine reminder for the time of year, or null in summer. */
export function vaccineReminder(weekEnding: string): FluLine | null {
  const month = Number(weekEnding.slice(5, 7));
  if (month >= 8 && month <= 11) {
    return {
      text: "**Now is a good time to vaccinate.** Getting the flu vaccine by the end of October is best, and later is still worth it.",
      src: ["aapHcFlu2627", "cdcSeason", "cdcMyths"],
    };
  }
  if (month === 12 || month <= 4) {
    return {
      text: "**It isn't too late to vaccinate.** A vaccine given in December or later still protects your child while flu is spreading.",
      src: ["cdcMyths"],
    };
  }
  return null;
}

/** The box from a saved report, or SEASON_NOW when there is none. */
export function seasonBox(report: (FluViewReport & { deathsCarried?: true }) | null): SeasonBox {
  if (!report) return { asOf: SEASON_NOW.asOf, lines: SEASON_NOW.lines };
  const first = [activityLine(report.summary), strainLine(report)].filter(Boolean).join(" ");
  const lines: FluLine[] = [{ text: first, src: ["cdcFluView"] }];
  if (report.vaccineMatch) {
    lines.push({
      text: "This year's vaccine is a good match for most of the flu viruses the CDC has tested so far.",
      src: ["cdcFluView"],
    });
  }
  const deaths = deathsLine(report);
  if (deaths) lines.push({ text: deaths, src: ["cdcFluView"] });
  const reminder = vaccineReminder(report.weekEnding);
  if (reminder) lines.push(reminder);

  return {
    asOf: `the week ending ${longDay(report.weekEnding)}`,
    lines,
    fluViewSource: {
      id: "cdcFluView",
      cite: "Centers for Disease Control and Prevention. FluView.",
      title: `Weekly US influenza surveillance report: week ${report.week}, ending ${longDay(report.weekEnding)}`,
      date: report.reviewed ? longDay(report.reviewed) : `Week ending ${longDay(report.weekEnding)}`,
      url: report.url,
    },
  };
}
