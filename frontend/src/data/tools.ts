// What each interactive tool is, in one place, for the Interactive Tools page, each tool page's
// description in search results and link previews, /llms.txt, /llms-full.txt and the structured
// data that search engines and AI tools read.
//
// contentUpdated: the day the tool's facts or wording in the code last changed (its data and
// component files). A tool page's "Last updated" date is the later of this and the day its Studio
// page was last published. WHEN YOU CHANGE A TOOL'S FACTS OR WORDING, SET ITS DATE HERE TOO.

import { sources as careersSources } from "./careers/sources";
import { DOSING_SOURCES, SAFETY_RESEARCH } from "./dosing";
import { REVIEW_REFERENCES } from "./research/reviews";
import { SOURCES as FLU_SOURCES } from "./fluSeason";
import { SOURCES as BELLY_PAIN_SOURCES } from "./bellyPain";
import { SOURCES as CONSTIPATION_SOURCES } from "./constipation";
import { SOURCES as CARE_OPTIONS_SOURCES } from "./careOptions";
import { SOURCES as EBOLA_SOURCES } from "./ebola";
import { SOURCES as STREP_COLD_EAR_SOURCES } from "./strepColdEar";
import { SOURCES as MATCH_DAY_SOURCES } from "./matchDay";
import { SOURCES as HOW_DOCTORS_THINK_SOURCES } from "./howDoctorsThink";
import { DATA_SOURCES as COUNTER_DATA_SOURCES, SOURCES as COUNTER_SOURCES } from "./respiratoryCounter";
import { SOURCES as RESPIRATORY_VACCINE_SOURCES } from "./respiratoryVaccines";
import { SOURCES as SICK_CHILD_SOURCES } from "./sickChild";
import { SOURCES as CONTRACEPTION_SOURCES } from "./contraception";
import { SOURCES as TEEN_PRIVACY_SOURCES } from "./teenPrivacy";
import { SOURCES as VACCINE_SAFETY_SOURCES } from "./vaccineSafety";
import { citedSources, type CoverageTool } from "../components/coverage/renderCoverage";
import type { PageSummary } from "../utils/sanity";

export type ToolId = NonNullable<PageSummary["tool"]>;

/** A page or document a tool's facts come from, as the tool lists it. */
export interface ToolCitation {
  name: string;
  url: string;
  publisher?: string;
}

export interface ToolInfo {
  /** The tool's name when its Studio page has no title. */
  fallbackTitle: string;
  /** One or two plain sentences on what the tool does. */
  description: string;
  /** Who the tool is written for. */
  audience: "families" | "medicalProfessionals";
  /**
   * "app" for a tool that works things out from what the visitor enters; "guide" for a page of
   * reference information (it may have a small calculator). Search engines and AI tools are told
   * an app is a web application.
   */
  kind: "app" | "guide";
  /** The schema.org application category (https://schema.org/applicationCategory). */
  category: "HealthApplication" | "FinanceApplication" | "EducationalApplication";
  /**
   * Medical information (for families, or the research reviews for clinicians), marked as a
   * medical page for search engines and AI tools.
   */
  medical?: boolean;
  /** YYYY-MM-DD: the day the tool's facts or wording in the code last changed. See the note above. */
  contentUpdated: string;
  /** The sources the tool lists on its page, when that list is the same for every visitor. */
  citations?: () => ToolCitation[];
}

const coverageCitations = (tool: CoverageTool) => () =>
  citedSources(tool).map((s) => ({ name: s.title, url: s.url, publisher: s.cite }));

export const TOOLS: Record<ToolId, ToolInfo> = {
  careersRoadmap: {
    kind: "app",
    fallbackTitle: "Careers in medicine",
    description:
      "Pick a career in medicine and see each step from high school onward: the degrees, the exams, the training and how long it usually takes.",
    audience: "families",
    category: "EducationalApplication",
    contentUpdated: "2026-12-22",
    citations: () =>
      Object.values(careersSources).map((s) => ({
        name: s.title,
        url: s.url,
        publisher: s.publisher,
      })),
  },
  doseCalculator: {
    kind: "app",
    fallbackTitle: "Children's dose calculator",
    description:
      "Answer a few questions to find a dose of liquid acetaminophen (Tylenol) or ibuprofen (Motrin, Advil) for your child by weight.",
    audience: "families",
    category: "HealthApplication",
    medical: true,
    contentUpdated: "2026-12-22",
    citations: () =>
      [...DOSING_SOURCES, ...SAFETY_RESEARCH].map((s) => ({ name: s.title, url: s.url })),
  },
  paycheckBreakdown: {
    kind: "app",
    fallbackTitle: "Where a doctor's paycheck goes",
    description:
      "See a resident's or attending's monthly pay, what comes out for taxes, retirement and insurance, and what's left to spend.",
    audience: "medicalProfessionals",
    category: "FinanceApplication",
    contentUpdated: "2026-12-22",
  },
  billTracker: {
    kind: "app",
    fallbackTitle: "Bills and loans tracker",
    description:
      "Keep track of loans, credit cards, rent or a mortgage: what's due next and how long each debt will take to pay off. Saved only in your browser.",
    audience: "medicalProfessionals",
    category: "FinanceApplication",
    contentUpdated: "2026-12-22",
  },
  creditCardGuide: {
    kind: "app",
    fallbackTitle: "Credit cards for doctors",
    description:
      "Compare popular cards' fees, rewards and credits, and see what each would really cost you.",
    audience: "medicalProfessionals",
    category: "FinanceApplication",
    contentUpdated: "2026-12-22",
  },
  bankAccountsGuide: {
    kind: "guide",
    fallbackTitle: "Checking, savings, HYSAs and CDs",
    description:
      "Checking, savings, high-yield savings accounts and CDs side by side: how their interest is taxed, how deposit insurance works, and what interest is worth after tax.",
    audience: "medicalProfessionals",
    category: "FinanceApplication",
    contentUpdated: "2026-12-14",
  },
  retirementGuide: {
    kind: "guide",
    fallbackTitle: "Retirement accounts",
    description:
      "The retirement accounts doctors usually have (403(b) or 401(k), 457(b), traditional and Roth IRAs, the backdoor Roth IRA and HSAs), choosing Roth or traditional, and this year's and next year's contribution limits.",
    audience: "medicalProfessionals",
    category: "FinanceApplication",
    contentUpdated: "2026-12-22",
  },
  researchReviews: {
    kind: "guide",
    fallbackTitle: "Research",
    description:
      "Five referenced reviews of Pediatrics research from October to December 2026 for clinicians: UTI and antibiotic stewardship, RSV, flu and COVID-19 immunization, child injury and mortality, teen mental health and nicotine, and the newborn, each with its bottom line, the evidence and open questions.",
    audience: "medicalProfessionals",
    category: "EducationalApplication",
    medical: true,
    contentUpdated: "2026-12-22",
    citations: () =>
      REVIEW_REFERENCES.map((r) => ({
        name: r.title,
        url: `https://doi.org/${r.doi}`,
        publisher: r.journal,
      })),
  },
  sickChild: {
    kind: "guide",
    fallbackTitle: "My kid is sick. What do I do?",
    description:
      "For a sick child: the signs that need 911 or the emergency room come first. Then pick your child's age and symptoms (fever, cold, cough, sore throat, ear pain, vomiting, diarrhea, breathing or rash) to see what to do at home, when to call the doctor and how to check for dehydration.",
    audience: "families",
    category: "HealthApplication",
    medical: true,
    contentUpdated: "2026-12-22",
    citations: () =>
      SICK_CHILD_SOURCES.map((s) => ({ name: s.title, url: s.url, publisher: s.cite })),
  },
  medicineCabinet: {
    kind: "guide",
    fallbackTitle: "What's in my medicine cabinet",
    description:
      "The short list of medicines and supplies a pediatric resident keeps at home for kids, why the plain store-brand version is enough, side effects to look out for, medicines not to mix them with, prices at Costco, Walmart and Amazon, and five common products left out on purpose.",
    audience: "families",
    category: "HealthApplication",
    medical: true,
    contentUpdated: "2026-12-22",
  },
  fluSeason: {
    kind: "guide",
    fallbackTitle: "How to stay healthy this flu season",
    description:
      "A parent's guide to the 2026–27 flu season: flu or a cold, which children get sickest, the flu vaccine (who, how many doses, shot or nasal spray, common worries), care at home, prescription flu medicine, going back to school, and when to call the doctor or 911.",
    audience: "families",
    category: "HealthApplication",
    medical: true,
    contentUpdated: "2026-12-22",
    citations: () => FLU_SOURCES.map((s) => ({ name: s.title, url: s.url, publisher: s.cite })),
  },
  respiratoryVaccines: {
    kind: "guide",
    fallbackTitle: "RSV, flu, COVID-19 and pneumonia shots",
    description:
      "Who gets RSV protection, the flu vaccine, the COVID-19 vaccine and the pneumococcal vaccine, and when; what each prevents and how well it works; common and rare side effects; and how to care for a child at home after the shot, with sources.",
    audience: "families",
    category: "HealthApplication",
    medical: true,
    contentUpdated: "2026-12-22",
    citations: () =>
      RESPIRATORY_VACCINE_SOURCES.map((s) => ({ name: s.title, url: s.url, publisher: s.cite })),
  },
  contraception: {
    kind: "app",
    fallbackTitle: "Compare birth control",
    description:
      "Compare 18 birth control methods side by side: how many people get pregnant in a year with real-life and perfect use, what you do and how often, hormones, STI protection, periods, side effects, rare risks and how to get each one, plus emergency contraception and teen privacy, with sources.",
    audience: "families",
    category: "HealthApplication",
    medical: true,
    contentUpdated: "2026-12-22",
    citations: () =>
      CONTRACEPTION_SOURCES.map((s) => ({ name: s.title, url: s.url, publisher: s.cite })),
  },
  teenPrivacy: {
    kind: "app",
    fallbackTitle: "Teen privacy laws by state",
    description:
      "A map of every US state and DC showing which care a teen can get without a parent (birth control, STI care, pregnancy care, mental health and substance use care), the parent rules for abortion, and how much parents can see of a teen's records, grouped into four patterns, with the federal rules that apply everywhere and sources.",
    audience: "families",
    category: "HealthApplication",
    medical: true,
    contentUpdated: "2026-12-22",
    citations: () =>
      TEEN_PRIVACY_SOURCES.map((s) => ({ name: s.title, url: s.url, publisher: s.cite })),
  },
  vaccineSafety: {
    kind: "guide",
    fallbackTitle: "Vaccine side effects: what the data show",
    description:
      "Vaccine side effects for parents: the common mild reactions and what to do at home, the rare serious ones with how often they happen and what care looks like, what VAERS reports can and cannot show, the federal Vaccine Injury Compensation Program's numbers and how to file a claim, and what the diseases themselves do without the vaccine, including grids of 10,000 children comparing rare reactions to the MMR and rotavirus vaccines with hospital stays from measles and rotavirus.",
    audience: "families",
    category: "HealthApplication",
    medical: true,
    contentUpdated: "2026-12-22",
    citations: () =>
      VACCINE_SAFETY_SOURCES.map((s) => ({ name: s.title, url: s.url, publisher: s.cite })),
  },
  bellyPain: {
    kind: "guide",
    fallbackTitle: "Where does it hurt?",
    description:
      "Common causes of belly pain in children, from infections outside the belly to appendicitis, constipation, urinary infections, hernias and twisted testicles or ovaries, shown on a drawing of the body that follows along as you scroll, with the signs that mean go to the emergency department now and sources.",
    audience: "families",
    category: "HealthApplication",
    medical: true,
    contentUpdated: "2026-12-22",
    citations: () =>
      BELLY_PAIN_SOURCES.map((s) => ({ name: s.title, url: s.url, publisher: s.cite })),
  },
  constipation: {
    kind: "guide",
    fallbackTitle: "Constipation in children",
    description:
      "How constipation starts in children (the holding cycle), what it can lead to (a stretched rectum, overflow soiling, wetting and urinary infections, pain and tears), the rarer causes and warning signs, and how treatment is fitted to each child, shown on a drawing of the large bowel that follows along as you scroll, with sources.",
    audience: "families",
    category: "HealthApplication",
    medical: true,
    contentUpdated: "2026-12-22",
    citations: () =>
      CONSTIPATION_SOURCES.map((s) => ({ name: s.title, url: s.url, publisher: s.cite })),
  },
  careOptions: {
    kind: "guide",
    fallbackTitle: "Where to take your child",
    description:
      "How a medical home (your child's own doctor's office) compares with retail clinics, urgent care, video visits and the emergency room: what each does well, what to watch for, how to choose a doctor, when to call 911, and why to share records, shown with stick-figure drawings that follow along as you scroll, with sources.",
    audience: "families",
    category: "HealthApplication",
    medical: true,
    contentUpdated: "2026-12-22",
    citations: () =>
      CARE_OPTIONS_SOURCES.map((s) => ({ name: s.title, url: s.url, publisher: s.cite })),
  },
  ebola: {
    kind: "guide",
    fallbackTitle: "Ebola",
    description:
      "Ebola for families in the US, in plain words: the 2026 outbreak in the Democratic Republic of the Congo, the real (very low) risk to American families, how Ebola spreads and doesn't, the signs, the likeliest worst case here, travel to high-risk and low-risk places, what it means for babies, young children and teens, breastfeeding, treatment and vaccine studies, and what to do if a child gets sick after travel, shown with stick-figure drawings that follow along as you scroll, with sources.",
    audience: "families",
    category: "HealthApplication",
    medical: true,
    // The outbreak numbers are from CDC as of the day in data/ebola.ts (OUTBREAK.asOf).
    contentUpdated: "2026-12-22",
    citations: () =>
      EBOLA_SOURCES.map((s) => ({ name: s.title, url: s.url, publisher: s.cite })),
  },
  strepColdEar: {
    kind: "guide",
    fallbackTitle: "Strep throat, cold or ear infection?",
    description:
      "How to tell a cold, strep throat and an ear infection apart by where each one lives in a child's head and neck, why strep throat is uncommon and almost never needs antibiotics under age 2, why babies and toddlers get so many ear infections, signs that can't wait, and when antibiotics do and don't help, shown with a drawing that follows along as you scroll, with sources.",
    audience: "families",
    category: "HealthApplication",
    medical: true,
    contentUpdated: "2026-12-22",
    citations: () =>
      STREP_COLD_EAR_SOURCES.map((s) => ({ name: s.title, url: s.url, publisher: s.cite })),
  },
  matchDay: {
    kind: "guide",
    fallbackTitle: "What is Match Day?",
    description:
      "A picture guide to Match Day for parents of medical students: where it fits on the road to becoming a doctor, how students and hospitals are paired, the 2027 dates (matched or not on Monday, March 15; where on Friday, March 19, at noon Eastern), how many students match, what happens if yours doesn't, and what to say, with sources.",
    audience: "families",
    category: "EducationalApplication",
    // The dates are for the 2027 Match and need updating every spring: see data/matchDay.ts.
    contentUpdated: "2026-12-21",
    citations: () =>
      MATCH_DAY_SOURCES.map((s) => ({ name: s.title, url: s.url, publisher: s.cite })),
  },
  howDoctorsThink: {
    kind: "guide",
    fallbackTitle: "How doctors think",
    description:
      "How doctors reach a diagnosis, explained with driving: fast pattern recognition on familiar roads, slowing down when something doesn't fit, checking for red flags, why some illnesses show themselves only over time, how often diagnoses are missed, how parents help as navigators, and why follow-up and return instructions matter, shown with a cartoon car that follows along as you scroll, with sources.",
    audience: "families",
    category: "HealthApplication",
    medical: true,
    contentUpdated: "2026-12-22",
    citations: () =>
      HOW_DOCTORS_THINK_SOURCES.map((s) => ({ name: s.title, url: s.url, publisher: s.cite })),
  },
  respiratoryCounter: {
    kind: "guide",
    fallbackTitle: "Flu, RSV and COVID-19 this season",
    description:
      "How many children have been admitted to US hospitals with flu, RSV and COVID-19 this season, which ages are hit hardest, children's flu deaths, and the vaccines and shots that protect them, from the CDC's public data, updated every week.",
    audience: "families",
    category: "HealthApplication",
    medical: true,
    // The numbers change every week on their own; this date is for the page's wording and code.
    contentUpdated: "2026-12-22",
    citations: () => [
      ...Object.values(COUNTER_DATA_SOURCES).map((s) => ({ name: s.title, url: s.url, publisher: s.cite })),
      ...COUNTER_SOURCES.map((s) => ({ name: s.title, url: s.url, publisher: s.cite })),
    ],
  },
  medicaidFamilies: {
    kind: "guide",
    fallbackTitle: "Medicaid for families",
    description:
      "What Medicaid covers for children (including EPSDT checkups and treatment), who qualifies in each state, a quick \"Could your child qualify?\" estimate, how to apply and keep coverage, pregnancy and newborn coverage, and the 2027 changes for adults, with sources.",
    audience: "families",
    category: "HealthApplication",
    medical: true,
    contentUpdated: "2026-12-22",
    citations: coverageCitations("medicaidFamilies"),
  },
  chipFamilies: {
    kind: "guide",
    fallbackTitle: "CHIP for families",
    description:
      "What the Children's Health Insurance Program (CHIP) is, who qualifies in each state, a quick \"Could your child qualify?\" estimate, what it covers and costs, how to apply and keep coverage, and pregnancy coverage, with sources.",
    audience: "families",
    category: "HealthApplication",
    medical: true,
    contentUpdated: "2026-12-22",
    citations: coverageCitations("chipFamilies"),
  },
  medicaidProviders: {
    kind: "guide",
    fallbackTitle: "Medicaid for clinicians",
    description:
      "Children's Medicaid for clinicians: EPSDT requirements, 12-month continuous eligibility, cost sharing and VFC, pregnancy and postpartum coverage, provider enrollment and presumptive eligibility, immigrant coverage, the 2024 to 2029 federal changes, and every state's income limits, with sources.",
    audience: "medicalProfessionals",
    category: "HealthApplication",
    medical: true,
    contentUpdated: "2026-12-22",
    citations: coverageCitations("medicaidProviders"),
  },
  chipProviders: {
    kind: "guide",
    fallbackTitle: "CHIP for clinicians",
    description:
      "CHIP for clinicians: Medicaid expansion and separate CHIP designs, when EPSDT applies, benefits, VFC and cost sharing, continuous eligibility, enrollment, the 2024 to 2029 federal changes, and every state's income limits, with sources.",
    audience: "medicalProfessionals",
    category: "HealthApplication",
    medical: true,
    contentUpdated: "2026-12-22",
    citations: coverageCitations("chipProviders"),
  },
};
