// Dates, numbers and sources for "What is Match Day?", the picture guide for parents of medical
// students (components/matchDay/renderMatchDay.ts). Each statement on the page names the sources
// it rests on by id; they are numbered in the order listed here.
//
// UPDATE EVERY SPRING. The dates below are for the 2027 Main Residency Match. After Match Day,
// put in the next year's dates (NRMP posts them about a year ahead) and the newest match rates
// (NRMP's press release on Match Day), check the early matches again, and set contentUpdated for
// "matchDay" in data/tools.ts.
//
// The match rates come from NRMP's public press release. Its "Results and Data" book asks for
// NRMP's permission before its data are used, so nothing on the page is taken from it.
import type { Source } from "./sickChild";

export const MATCH = {
  year: 2027,
  /** The last day for students to certify their ranked lists. */
  listsDue: "March 3",
  /** Match Week, Monday to Friday, as days of March. */
  week: [15, 16, 17, 18, 19],
  matchDay: "Friday, March 19, 2027",
} as const;

/**
 * Of every 100 who turned in a ranked list, how many matched to a first-year position in 2026.
 * US schools: MD seniors 93.5% (19,567 of 20,934) and DO seniors 93.2% (7,928 of 8,503), 93.4%
 * together. US citizens at schools outside the US and Canada: 70.0%.
 */
export const RATES = { year: 2026, usSchools: 93, usCitizensAbroad: 70 } as const;

/** Matches that give their results before March, soonest first. */
export const EARLY = [
  { who: "Military", when: "Dec 9", source: "aamcMilitary" },
  { who: "Eye surgeons", when: "Jan 25", source: "opdaEyes" },
  { who: "Urologists", when: "Feb 1", source: "auaUrology" },
] as const;

const READ = "No date given; read December 21, 2026";

export const SOURCES: Source[] = [
  {
    id: "nrmpIntro",
    cite: "National Resident Matching Program (NRMP).",
    title: "Introduction to the 2027 Main Residency Match for applicants",
    date: "August 2026",
    url: "https://www.nrmp.org/wp-content/uploads/2026/08/2027-MRM-Intro-for-Applicants.pdf",
  },
  {
    id: "bls",
    cite: "US Bureau of Labor Statistics.",
    title: "Occupational Outlook Handbook: physicians and surgeons",
    date: "Last modified August 27, 2026",
    url: "https://www.bls.gov/ooh/healthcare/physicians-and-surgeons.htm",
  },
  {
    id: "eras",
    cite: "Association of American Medical Colleges (AAMC).",
    title: "2027 ERAS residency timeline",
    date: "2026",
    url: "https://students-residents.aamc.org/eras-tools-and-worksheets-residency-applicants/2027-eras-residency-timeline",
  },
  {
    id: "nrmpCalendar",
    cite: "NRMP.",
    title: "2027 Main Residency Match calendar for applicants",
    date: READ,
    url: "https://www.nrmp.org/match-calendars/main-residency-applicants/",
  },
  {
    id: "nrmpAlgorithm",
    cite: "NRMP.",
    title: "How does the matching algorithm work?",
    date: READ,
    url: "https://www.nrmp.org/help/item/how-does-the-matching-algorithm-work/",
  },
  {
    id: "nrmpAgreement",
    cite: "NRMP.",
    title: "Match Participation Agreement for applicants, 2027 Main Residency Match",
    date: "September 2026",
    url: "https://www.nrmp.org/wp-content/uploads/2026/09/2027-MPA-Main-Match-Applicant.pdf",
  },
  {
    id: "nrmpWeek",
    cite: "NRMP.",
    title: "2027 Match Week and SOAP calendar",
    date: "March 2026",
    url: "https://www.nrmp.org/wp-content/uploads/2026/03/2027-MRM-Week-and-SOAP-Calendar-FINAL.pdf",
  },
  {
    id: "amaDay",
    cite: "Murphy B. American Medical Association.",
    title: "Big party, or private affair? Considering how to spend Match Day",
    date: "March 11, 2024",
    url: "https://www.ama-assn.org/medical-students/preparing-residency/big-party-or-private-affair-considering-how-spend-match-day",
  },
  {
    id: "nrmpResults",
    cite: "NRMP.",
    title: "NRMP releases results of the 2026 Main Residency Match for more than 38,000 future residents",
    date: "March 20, 2026",
    url: "https://www.nrmp.org/about/news/2026/03/nrmp-releases-results-of-the-2026-main-residency-match-for-more-than-38000-future-residents/",
  },
  {
    id: "amaGuide",
    cite: "American Medical Association.",
    title: "AMA guide to Match Day and Match Week",
    date: "Updated March 20, 2026",
    url: "https://www.ama-assn.org/medical-students/preparing-residency/ama-guide-match-day-and-match-week",
  },
  {
    id: "amaPay",
    cite: "American Medical Association.",
    title: "Resident physician pay still rising, but growth trails inflation",
    date: "January 22, 2026",
    url: "https://www.ama-assn.org/medical-residents/residency-life/resident-physician-pay-still-rising-growth-trails-inflation",
  },
  {
    id: "nrmpEarly",
    cite: "NRMP.",
    title: "Early matches",
    date: READ,
    url: "https://www.nrmp.org/residency-applicants/get-ready-for-the-match/early-matches/",
  },
  {
    id: "aamcMilitary",
    cite: "AAMC.",
    title: "The Armed Forces Health Professions Scholarship Program for physicians",
    date: READ,
    url: "https://communities.aamc.org/resources1/resource-bundles/advisor-compass/armed-forces-hpsp",
  },
  {
    id: "opdaEyes",
    cite: "Organization of Program Director Associations (OPDA).",
    title: "Residency application guide 2026-2027: ophthalmology",
    date: "July 2026",
    url: "https://cmss.org/wp-content/uploads/2026/07/OPDA-Guide_2026-2027_Ophthalmology.pdf",
  },
  {
    id: "auaUrology",
    cite: "American Urological Association.",
    title: "Specialty match timelines",
    date: READ,
    url: "https://www.auanet.org/meetings-and-education/for-residents/urology-and-specialty-matches/specialty-match-timelines",
  },
  {
    id: "nrmpCouples",
    cite: "NRMP.",
    title: "Couples in the Match",
    date: READ,
    url: "https://www.nrmp.org/residency-applicants/get-ready-for-the-match/couples-in-the-match/",
  },
];
