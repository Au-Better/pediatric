// Facts and sources for the four public coverage pages: CHIP and Medicaid, each for families and
// for doctors and other clinicians (components/coverage/CoverageGuide.astro). Each statement on a
// page names the sources it rests on by id; a page numbers its sources in the order it first cites
// them. For pages with no publication date, the date is the day the page was read.
//
// The income limits change when a state changes its rules, and the dollar figures change every
// January with the poverty guidelines. When either changes, update STATES or FPL_2026 and the
// contentUpdated date of all four tools in data/tools.ts.
import type { Source } from "./sickChild";

const READ = "read December 2026";

export const SOURCES: Source[] = [
  // Income limits and poverty guidelines
  {
    id: "kffChild",
    cite: "KFF.",
    title: "Medicaid and CHIP income eligibility limits for children as a percent of the federal poverty level",
    date: `As of January 2026; ${READ}`,
    url: "https://www.kff.org/medicaid/state-indicator/medicaid-and-chip-income-eligibility-limits-for-children-as-a-percent-of-the-federal-poverty-level/",
  },
  {
    id: "kffPregnant",
    cite: "KFF.",
    title: "Medicaid and CHIP income eligibility limits for pregnant women as a percent of the federal poverty level",
    date: `As of January 2026; ${READ}`,
    url: "https://www.kff.org/medicaid/state-indicator/medicaid-and-chip-income-eligibility-limits-for-pregnant-women-as-a-percent-of-the-federal-poverty-level/",
  },
  {
    id: "mgovLevels",
    cite: "Centers for Medicare & Medicaid Services. Medicaid.gov.",
    title: "Medicaid, Children's Health Insurance Program, & Basic Health Program eligibility levels",
    date: `As of December 1, 2023; ${READ}`,
    url: "https://www.medicaid.gov/medicaid/national-medicaid-chip-program-information/medicaid-childrens-health-insurance-program-basic-health-program-eligibility-levels",
  },
  {
    id: "iowa2026",
    cite: "Iowa Department of Health and Human Services.",
    title: "Medicaid income guidelines",
    date: `Effective April 1, 2026; ${READ}`,
    url: "https://hhs.iowa.gov/medicaid/apply-medicaid/income-guidelines",
  },
  {
    id: "nd2026",
    cite: "North Dakota Health and Human Services.",
    title: "Medicaid eligibility policy manual, 510-03-85-40",
    date: `Effective April 1, 2026; ${READ}`,
    url: "https://www.nd.gov/dhs/policymanuals/51003/Content/510-03-85-40.htm",
  },
  {
    id: "fpl2026",
    cite: "US Department of Health and Human Services. Federal Register.",
    title: "Annual update of the HHS poverty guidelines",
    date: "January 15, 2026",
    url: "https://www.federalregister.gov/documents/2026/01/15/2026-00755/annual-update-of-the-hhs-poverty-guidelines",
  },
  // What CHIP is, and its money
  {
    id: "macpacChip",
    cite: "Medicaid and CHIP Payment and Access Commission (MACPAC).",
    title: "CHIP",
    date: `No date given; ${READ}`,
    url: "https://www.macpac.gov/topics/chip",
  },
  {
    id: "ccf2023",
    cite: "Park E, Dwyer A, Brooks T, Clark M, Alker J. Georgetown University Center for Children and Families.",
    title: "Consolidated Appropriations Act, 2023: Medicaid and CHIP provisions explained",
    date: "January 5, 2023",
    url: "https://ccf.georgetown.edu/2023/01/05/consolidated-appropriations-act-2023-medicaid-and-chip-provisions-explained/",
  },
  {
    id: "snapshot",
    cite: "Centers for Medicare & Medicaid Services.",
    title: "Medicaid and CHIP eligibility, operations and enrollment snapshot: August 2026",
    date: "Published November 30, 2026",
    url: "https://www.medicaid.gov/resources-for-states/downloads/eligib-oper-and-enrol-snap-aug2026.pdf",
  },
  // Benefits and costs
  {
    id: "chipBenefits",
    cite: "Centers for Medicare & Medicaid Services. Medicaid.gov.",
    title: "CHIP benefits",
    date: `No date given; ${READ}`,
    url: "https://medicaid.gov/chip/benefits",
  },
  {
    id: "chipCost",
    cite: "Centers for Medicare & Medicaid Services. Medicaid.gov.",
    title: "CHIP cost sharing",
    date: `No date given; ${READ}`,
    url: "https://www.medicaid.gov/chip/chip-cost-sharing/index.html",
  },
  {
    id: "cfr457520",
    cite: "Code of Federal Regulations. 42 CFR 457.520.",
    title: "Cost sharing for well-baby and well-child care services",
    date: `eCFR, ${READ}`,
    url: "https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-D/part-457/subpart-E/section-457.520",
  },
  {
    id: "cfr457535",
    cite: "Code of Federal Regulations. 42 CFR 457.535.",
    title: "Cost sharing protection to ensure enrollment of American Indians and Alaska Natives",
    date: `eCFR, ${READ}`,
    url: "https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-D/part-457/subpart-E/section-457.535",
  },
  {
    id: "cfr447",
    cite: "Code of Federal Regulations. 42 CFR 447.56.",
    title: "Limitations on premiums and cost sharing",
    date: `eCFR, ${READ}`,
    url: "https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-C/part-447/subpart-A/section-447.56",
  },
  {
    id: "cfr457310",
    cite: "Code of Federal Regulations. 42 CFR 457.310.",
    title: "Targeted low-income child",
    date: `eCFR, ${READ}`,
    url: "https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-D/part-457/subpart-C/section-457.310",
  },
  {
    id: "sho24005",
    cite: "Centers for Medicare & Medicaid Services. State Health Official Letter #24-005.",
    title: "Best practices for adhering to Early and Periodic Screening, Diagnostic, and Treatment (EPSDT) requirements",
    date: "September 26, 2024",
    url: "https://www.medicaid.gov/federal-policy-guidance/downloads/sho24005.pdf",
  },
  {
    id: "vfc",
    cite: "Centers for Disease Control and Prevention.",
    title: "Vaccines for Children (VFC) program eligibility",
    date: "Last reviewed August 27, 2026",
    url: "https://www.cdc.gov/vaccines-for-children/hcp/program-eligibility/",
  },
  {
    id: "vfcOps",
    cite: "Centers for Disease Control and Prevention.",
    title: "Vaccines for Children Program operations guide",
    date: "For July 1, 2026 to June 30, 2027",
    url: "https://cdc.gov/vaccines-for-children/media/pdfs/2026/07/vfc-ops-guide-508.pdf",
  },
  // Staying covered
  {
    id: "sho25001",
    cite: "Centers for Medicare & Medicaid Services. State Health Official Letter #25-001.",
    title: "Section 5112 requirement for all states to provide continuous eligibility to children in Medicaid and CHIP",
    date: "January 15, 2025",
    url: "https://www.medicaid.gov/federal-policy-guidance/downloads/sho25001.pdf",
  },
  {
    id: "kffWaivers",
    cite: "Diana A. KFF.",
    title: "State waivers for continuous Medicaid eligibility to end under CMS guidance",
    date: "July 18, 2025",
    url: "https://www.kff.org/quick-insights/state-waivers-for-continuous-medicaid-eligibility-to-end-under-cms-guidance/",
  },
  {
    id: "ccfWebinar",
    cite: "Georgetown University Center for Children and Families.",
    title: "Continuous Medicaid and CHIP eligibility for children (webinar slides)",
    date: "March 5, 2026",
    url: "https://ccf.georgetown.edu/wp-content/uploads/2026/03/Continuous-Medicaid-CHIP-Eligibility-for-Children_CCF-Webinar_3-5-2026.pdf",
  },
  {
    id: "ccf2025",
    cite: "Brooks T, Alker J. Georgetown University Center for Children and Families.",
    title: "New CHIP protections are in effect now despite congressional efforts to eliminate them",
    date: "July 24, 2025",
    url: "https://ccf.georgetown.edu/2025/07/24/new-chip-protections-are-in-effect-now-despite-congressional-efforts-to-eliminate-them/",
  },
  {
    id: "unwinding",
    cite: "KFF.",
    title: "As Medicaid unwinding concludes in most states, KFF finds 25 million lost Medicaid coverage but enrollment is 10 million higher than pre-pandemic levels",
    date: "September 18, 2024",
    url: "https://www.kff.org/medicaid/as-medicaid-unwinding-concludes-in-most-states-kff-finds-25-million-lost-medicaid-coverage-but-enrollment-is-10-million-higher-than-pre-pandemic-levels/",
  },
  // Applying
  {
    id: "healthcareGov",
    cite: "Centers for Medicare & Medicaid Services. HealthCare.gov.",
    title: "Children's Health Insurance Program (CHIP)",
    date: `No date given; ${READ}`,
    url: "https://www.healthcare.gov/medicaid-chip/childrens-health-insurance-program/",
  },
  {
    id: "ikn",
    cite: "Centers for Medicare & Medicaid Services. InsureKidsNow.gov.",
    title: "Insure Kids Now",
    date: `No date given; ${READ}`,
    url: "https://www.insurekidsnow.gov/",
  },
  {
    id: "healthyChildren",
    cite: "American Academy of Pediatrics. HealthyChildren.org.",
    title: "Medicaid and the Children's Health Insurance Program (CHIP): facts for families",
    date: "Last updated February 23, 2026",
    url: "https://www.healthychildren.org/English/family-life/health-management/health-insurance/Pages/medicaid-and-childrens-health-insurance-program-chip-facts-for-families.aspx",
  },
  {
    id: "cfr435117",
    cite: "Code of Federal Regulations. 42 CFR 435.117.",
    title: "Deemed newborn children",
    date: `Legal Information Institute, ${READ}`,
    url: "https://www.law.cornell.edu/cfr/text/42/435.117",
  },
  {
    id: "pe",
    cite: "Centers for Medicare & Medicaid Services. Medicaid.gov.",
    title: "Presumptive eligibility",
    date: `Last updated August 31, 2021; ${READ}`,
    url: "https://www.medicaid.gov/medicaid/enrollment-strategies/presumptive-eligibility/index.html",
  },
  {
    id: "hpe",
    cite: "Centers for Medicare & Medicaid Services.",
    title: "Medicaid and CHIP FAQs: implementing hospital presumptive eligibility programs",
    date: "January 2014",
    url: "https://medicaid.gov/federal-policy-guidance/downloads/FAQ-01-24-14-Hospital-PE.pdf",
  },
  // Clinicians: enrolling, billing, quality
  {
    id: "cfr455",
    cite: "Code of Federal Regulations. 42 CFR 455.410.",
    title: "Enrollment and screening of providers",
    date: `eCFR, ${READ}`,
    url: "https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-C/part-455/subpart-E/section-455.410",
  },
  {
    id: "cfr457990",
    cite: "Code of Federal Regulations. 42 CFR 457.990.",
    title: "Provider and supplier screening, oversight, and reporting requirements",
    date: `eCFR, ${READ}`,
    url: "https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-D/part-457/subpart-I/section-457.990",
  },
  {
    id: "cfr438",
    cite: "Code of Federal Regulations. 42 CFR 438.602.",
    title: "State responsibilities (managed care program integrity)",
    date: `eCFR, ${READ}`,
    url: "https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-C/part-438/subpart-H/section-438.602",
  },
  {
    id: "coreSet",
    cite: "Centers for Medicare & Medicaid Services. Medicaid.gov.",
    title: "Children's health care quality measures",
    date: `No date given; ${READ}`,
    url: "https://www.medicaid.gov/medicaid/quality-of-care/performance-measurement/adult-and-child-health-care-quality-measures/childrens-health-care-quality-measures",
  },
  // Pregnancy
  {
    id: "kffPostpartum",
    cite: "KFF.",
    title: "Medicaid postpartum coverage extension tracker",
    date: "July 15, 2026",
    url: "https://www.kff.org/medicaid/medicaid-postpartum-coverage-extension-tracker/",
  },
  {
    id: "ccfPostpartum",
    cite: "Mondestin T. Georgetown University Center for Children and Families.",
    title: "Wisconsin passes 12-month postpartum Medicaid extension, leaving Arkansas as the last state without it",
    date: "February 27, 2026",
    url: "https://ccf.georgetown.edu/2026/02/27/wisconsin-passes-12-month-postpartum-medicaid-extension-leaving-arkansas-as-the-last-state-without-it/",
  },
  {
    id: "wisconsin",
    cite: "Wisconsin Department of Health Services. ForwardHealth Update 2026-17.",
    title: "BadgerCare Plus postpartum coverage period extended to 12 months",
    date: "July 2026",
    url: "https://www.forwardhealth.wi.gov/kw/pdf/2026-17.pdf",
  },
  {
    id: "axios",
    cite: "Golden A. Axios Northwest Arkansas.",
    title: "Advocates push to extend postpartum Medicaid",
    date: "August 21, 2026",
    url: "https://www.axios.com/local/nw-arkansas/2026/08/21/advocates-push-extend-postpartum-medicaid",
  },
  // Adults and 2025 to 2028 changes
  {
    id: "expansion",
    cite: "KFF.",
    title: "Status of state Medicaid expansion decisions",
    date: "Last updated December 3, 2026",
    url: "https://www.kff.org/medicaid/status-of-state-medicaid-expansion-decisions/",
  },
  {
    id: "wftc",
    cite: "Centers for Medicare & Medicaid Services.",
    title: "Overview of Medicaid and CHIP provisions in the Working Families Tax Cut legislation (Public Law 119-21)",
    date: "November 18, 2025",
    url: "https://www.medicaid.gov/medicaid/downloads/wftc-legsltn-overview-slide.pdf",
  },
  {
    id: "sho26001",
    cite: "Centers for Medicare & Medicaid Services. State Health Official Letter #26-001.",
    title: "Implementation of section 71109, \"Alien Medicaid Eligibility,\" of the Working Families Tax Cut legislation (Public Law 119-21)",
    date: "April 8, 2026",
    url: "https://www.medicaid.gov/federal-policy-guidance/downloads/sho26001.pdf",
  },
  {
    id: "publicCharge",
    cite: "US Citizenship and Immigration Services, Department of Homeland Security. Federal Register.",
    title: "Public charge ground of inadmissibility (final rule)",
    date: "July 20, 2026; effective September 18, 2026",
    url: "https://www.govinfo.gov/content/pkg/FR-2026-07-20/html/2026-14539.htm",
  },
  // New Mexico
  {
    id: "nmTurquoise",
    cite: "New Mexico Health Care Authority.",
    title: "Turquoise Care",
    date: "Last updated November 18, 2026",
    url: "https://www.hsd.state.nm.us/Turquoise-Care/",
  },
  {
    id: "nmPamphlet",
    cite: "New Mexico Health Care Authority.",
    title: "New Mexico medical assistance programs: eligibility categories",
    date: "Updated July 2026",
    url: "https://www.hca.nm.gov/wp-content/uploads/Eligibility-Pamphlet-7.1.2026.pdf",
  },
  {
    id: "nmWaiver",
    cite: "New Mexico Health Care Authority.",
    title: "Medicaid 1115 waiver renewal",
    date: `Renewal approved July 25, 2024; ${READ}`,
    url: "https://www.hsd.state.nm.us/medicaid-1115-waiver-renewal/",
  },
  {
    id: "nmCms",
    cite: "Centers for Medicare & Medicaid Services.",
    title: "Letter to New Mexico on changes to the Turquoise Care section 1115 demonstration",
    date: "November 2, 2026",
    url: "https://www.medicaid.gov/medicaid/section-1115-demonstrations/downloads/nm-tc-1115-accept-ltr-10202026.pdf",
  },
  // American Academy of Pediatrics
  {
    id: "aap2023",
    cite: "Kusma JD, Raphael JL, Perrin JM, Hudak ML; AAP Committee on Child Health Financing. Pediatrics.",
    title: "Medicaid and the Children's Health Insurance Program: optimization to promote equity in child and young adult health",
    date: "November 2023",
    pmid: "37860840",
    doi: "10.1542/peds.2023-064088",
    url: "https://doi.org/10.1542/peds.2023-064088",
  },
  {
    id: "aap2026",
    cite: "Hudak ML, Perrin JM, Kusma JD, Raphael JL; AAP Committee on Child Health Financing. Pediatrics.",
    title: "Medicaid and the Children's Health Insurance Program: technical report",
    date: "March 2026",
    pmid: "41724195",
    doi: "10.1542/peds.2025-075749",
    url: "https://doi.org/10.1542/peds.2025-075749",
  },
  {
    id: "aap2022",
    cite: "Hudak ML; AAP Committee on Child Health Financing. Pediatrics.",
    title: "Scope of health care benefits for neonates, infants, children, adolescents, and young adults through age 26",
    date: "September 2022",
    pmid: "36032024",
    doi: "10.1542/peds.2022-058881",
    url: "https://doi.org/10.1542/peds.2022-058881",
  },
  {
    id: "aap2014",
    cite: "Racine AD, Long TF, Helm ME, et al; AAP Committee on Child Health Financing. Pediatrics.",
    title: "Children's Health Insurance Program (CHIP): accomplishments, challenges, and policy recommendations",
    date: "March 2014",
    pmid: "24470647",
    doi: "10.1542/peds.2013-4059",
    url: "https://doi.org/10.1542/peds.2013-4059",
  },
];

/**
 * 2026 HHS poverty guidelines (Federal Register, January 15, 2026): the yearly amount for one
 * person, and what each added person adds. States move to new guidelines at different times of
 * year, often in the spring.
 */
export const FPL_2026 = {
  us: { first: 15_960, each: 5_680 },
  AK: { first: 19_950, each: 7_100 },
  HI: { first: 18_360, each: 6_530 },
} as const;

export function povertyLine(state: string, size: number): number {
  const g = state === "AK" ? FPL_2026.AK : state === "HI" ? FPL_2026.HI : FPL_2026.us;
  return g.first + g.each * (Math.max(1, Math.round(size)) - 1);
}

export interface StateLimits {
  code: string;
  name: string;
  /**
   * Top income for Medicaid, including CHIP run as part of Medicaid, as a percent of the poverty
   * line, by age: under 1, 1 to 5, 6 to 18. KFF's figures, which include the 5-point income
   * disregard every state applies.
   */
  medicaid: [number, number, number];
  /** Top income for a separate CHIP program, if the state has one (same disregard). */
  chip?: number;
  /** The separate CHIP program starts at age 1 (babies under 1 are covered by Medicaid). */
  chipFromAge1?: true;
  /** A short note for clinicians' table. */
  note?: string;
}

const same = (n: number): [number, number, number] => [n, n, n];

/** KFF, Medicaid and CHIP income limits for children, as of January 2026. */
export const STATES: StateLimits[] = [
  { code: "AL", name: "Alabama", medicaid: same(146), chip: 317 },
  { code: "AK", name: "Alaska", medicaid: same(208) },
  { code: "AZ", name: "Arizona", medicaid: [152, 146, 138], chip: 230 },
  { code: "AR", name: "Arkansas", medicaid: same(147), chip: 216 },
  {
    code: "CA",
    name: "California",
    medicaid: same(266),
    note: "Also two small separate CHIP programs: for babies born in the state's program for pregnant people, and for children in three counties.",
  },
  { code: "CO", name: "Colorado", medicaid: same(147), chip: 265 },
  { code: "CT", name: "Connecticut", medicaid: same(201), chip: 323, note: "CHIP is a separate program only." },
  { code: "DE", name: "Delaware", medicaid: [217, 147, 138], chip: 217, chipFromAge1: true },
  { code: "DC", name: "District of Columbia", medicaid: same(324) },
  { code: "FL", name: "Florida", medicaid: [211, 145, 138], chip: 215, chipFromAge1: true },
  { code: "GA", name: "Georgia", medicaid: [210, 154, 138], chip: 252 },
  { code: "HI", name: "Hawaii", medicaid: same(313) },
  { code: "ID", name: "Idaho", medicaid: [147, 147, 138], chip: 190 },
  { code: "IL", name: "Illinois", medicaid: same(318) },
  { code: "IN", name: "Indiana", medicaid: [213, 163, 163], chip: 255 },
  {
    code: "IA",
    name: "Iowa",
    medicaid: [305, 172, 172],
    chip: 307,
    chipFromAge1: true,
  },
  { code: "KS", name: "Kansas", medicaid: [171, 154, 138], chip: 255 },
  { code: "KY", name: "Kentucky", medicaid: same(218) },
  { code: "LA", name: "Louisiana", medicaid: same(217), chip: 255 },
  { code: "ME", name: "Maine", medicaid: same(305) },
  { code: "MD", name: "Maryland", medicaid: same(322) },
  { code: "MA", name: "Massachusetts", medicaid: [205, 155, 155], chip: 305 },
  { code: "MI", name: "Michigan", medicaid: same(217) },
  { code: "MN", name: "Minnesota", medicaid: [288, 280, 280] },
  { code: "MS", name: "Mississippi", medicaid: [199, 148, 138], chip: 214 },
  { code: "MO", name: "Missouri", medicaid: [201, 155, 155], chip: 305 },
  { code: "MT", name: "Montana", medicaid: same(148), chip: 266 },
  { code: "NE", name: "Nebraska", medicaid: same(218) },
  { code: "NV", name: "Nevada", medicaid: [165, 165, 138], chip: 205 },
  { code: "NH", name: "New Hampshire", medicaid: same(323) },
  { code: "NJ", name: "New Jersey", medicaid: [199, 147, 147], chip: 355 },
  {
    code: "NM",
    name: "New Mexico",
    medicaid: [305, 305, 245],
    note: "CHIP is part of Medicaid (Turquoise Care).",
  },
  { code: "NY", name: "New York", medicaid: [223, 154, 154], chip: 405 },
  { code: "NC", name: "North Carolina", medicaid: same(216) },
  {
    code: "ND",
    name: "North Dakota",
    medicaid: same(205),
    note: "CHIP is part of Medicaid.",
  },
  { code: "OH", name: "Ohio", medicaid: same(211) },
  { code: "OK", name: "Oklahoma", medicaid: same(210) },
  { code: "OR", name: "Oregon", medicaid: same(305) },
  { code: "PA", name: "Pennsylvania", medicaid: [220, 162, 138], chip: 319 },
  { code: "RI", name: "Rhode Island", medicaid: same(266) },
  { code: "SC", name: "South Carolina", medicaid: same(213) },
  { code: "SD", name: "South Dakota", medicaid: same(187), chip: 209 },
  { code: "TN", name: "Tennessee", medicaid: same(216), chip: 255 },
  { code: "TX", name: "Texas", medicaid: [203, 149, 138], chip: 206 },
  { code: "UT", name: "Utah", medicaid: [144, 144, 138], chip: 205 },
  { code: "VT", name: "Vermont", medicaid: same(317) },
  { code: "VA", name: "Virginia", medicaid: same(148), chip: 205 },
  { code: "WA", name: "Washington", medicaid: same(215), chip: 317, note: "CHIP is a separate program only." },
  { code: "WV", name: "West Virginia", medicaid: [163, 146, 138], chip: 305 },
  { code: "WI", name: "Wisconsin", medicaid: [306, 191, 156], chip: 306, chipFromAge1: true },
  { code: "WY", name: "Wyoming", medicaid: same(205) },
];

/** The highest limit a state has for a child of any age, Medicaid or CHIP. */
export const topLimit = (s: StateLimits) => Math.max(...s.medicaid, s.chip ?? 0);
