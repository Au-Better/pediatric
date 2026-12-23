// Content of the vaccine side effects page for families (tool "vaccineSafety", shown on the Studio
// page whose "Interactive tool" is "Vaccine safety" and drawn by components/vaccines/
// VaccineSafety.astro). Every medical statement carries the ids of its sources (SOURCES at the
// end), which the page numbers and lists.
//
// To update the compensation numbers when HRSA posts a new monthly VICP report, change VICP_REPORT,
// VICP_TOTALS and, if HRSA changes its 2006 onward table, VICP_SINCE_2006. The per-million column
// and the totals line are worked out in the component from the raw counts here. Then set
// contentUpdated for vaccineSafety in data/tools.ts.
//
// The page opens with a bottom line (BOTTOM_LINE), one paragraph and the grids of 10,000 children
// (DOT_PANELS). Section 2's table puts each rare reaction beside the same kind of harm from the
// disease (RareReaction.withoutVaccine). Section 5 describes each disease (DISEASES) and recent US
// numbers (RECENT). Recheck the measles counts in RECENT and DISEASES against CDC's
// measles cases page whenever the page is updated; they change weekly.

import {
  ALBUQUERQUE,
  NEW_YORK,
  cityFewerThan,
  citySentence,
  type CityRate,
} from "./cities";

export interface Source {
  id: string;
  /** How it's cited, such as "McNeil MM, et al. J Allergy Clin Immunol." or "CDC". */
  cite: string;
  title: string;
  /** Publication date, or the date the page was last updated or reviewed. */
  date: string;
  pmid?: string;
  doi?: string;
  url: string;
}

/** A piece of a sentence: plain text, or text that links somewhere. */
export type Part = string | { text: string; href: string };

/** A paragraph or list item: an optional bold lead-in, the text, and its sources. */
export interface Para {
  lead?: string;
  text: Part[];
  src?: string[];
}

const p = (text: string | Part[], src?: string[], lead?: string): Para => ({
  lead,
  text: typeof text === "string" ? [text] : text,
  src,
});

// ---------------------------------------------------------------------------------------------
// Opening

// The page opens with this bottom line and one paragraph. The Studio page's intro is left empty,
// because it said the same thing as the old opening paragraph.
export const BOTTOM_LINE = p(
  [
    "Most vaccine reactions are mild, like a sore arm or a low fever, and go away within a few days. Each serious reaction in the ",
    { text: "table in part 2", href: "#vs-rare" },
    ` happens in fewer than 5 of every 10,000 children or doses: ${cityFewerThan(5, 10_000, NEW_YORK)} in a group the size of New York City, and ${cityFewerThan(5, 10_000, ALBUQUERQUE)} in one the size of Albuquerque. The diseases these vaccines prevent put far more children in the hospital, as the grids below show.`,
  ],
  [
    "cdcSideEffects",
    "cdcMeaslesComplications",
    "malek2006",
    "censusCities2025",
  ],
  "Bottom line:",
);

export const OPENING: Para[] = [
  p(
    "This page gives the numbers for each reaction from large studies and the federal government's own safety and compensation data, what each one looks like, and what to do at home. It also explains what two federal programs parents often hear about can and cannot tell you: the Vaccine Adverse Event Reporting System (VAERS) and the National Vaccine Injury Compensation Program (VICP). Last, it shows what each disease does without the vaccine, because a risk only means something next to the risk it replaces.",
  ),
];

export const DISCLAIMER =
  "This page is for general education and is not medical advice for your child. If you are worried about a reaction, call your child's doctor. If your child is having trouble breathing, has swelling of the face or throat, or has a seizure lasting more than 5 minutes, call 911.";

// ---------------------------------------------------------------------------------------------
// Section 1: common reactions

export const COMMON_INTRO = p(
  "CDC's side-effect list, taken from its Vaccine Information Statements, names a sore arm or leg and a low fever as the usual reactions. Most go away within a few days.",
  ["cdcSideEffects"],
);

export const COMMON_REACTIONS: { vaccine: string; reactions: string }[] = [
  {
    vaccine: "DTaP (diphtheria, tetanus, whooping cough)",
    reactions:
      "Soreness or swelling where the shot was given, fever, fussiness, tiredness, poor appetite, vomiting",
  },
  { vaccine: "Hepatitis B", reactions: "Soreness, fever, headache, tiredness" },
  {
    vaccine: "Hepatitis A",
    reactions: "Soreness or redness, fever, headache, tiredness, poor appetite",
  },
  {
    vaccine: "Hib",
    reactions: "Redness, warmth or swelling where the shot was given, fever",
  },
  {
    vaccine: "Pneumococcal (PCV)",
    reactions:
      "Redness, swelling or pain at the site, fever, poor appetite, fussiness, tiredness, headache, aches, chills",
  },
  {
    vaccine: "Polio (IPV)",
    reactions: "A sore spot with redness, swelling or pain",
  },
  {
    vaccine: "Rotavirus (by mouth)",
    reactions: "Irritability, mild short-lived diarrhea or vomiting",
  },
  {
    vaccine: "MMR",
    reactions: "Sore arm, redness, fever, mild rash, swollen glands",
  },
  {
    vaccine: "Chickenpox (varicella)",
    reactions: "Sore arm, redness or rash at the site, fever",
  },
  {
    vaccine: "Flu shot",
    reactions: "Soreness, redness, swelling, fever, muscle aches, headache",
  },
  {
    vaccine: "Tdap, HPV, meningococcal (preteens and teens)",
    reactions:
      "Pain, redness or swelling at the site; fever, headache, tiredness; fainting can happen in teens (see below)",
  },
];

export const HOME_CARE_INTRO = p("What CDC advises at home:", [
  "cdcBeforeAfter",
]);

/** The dose calculator link is added by the component, after the third step. */
export const HOME_CARE: string[] = [
  "Put a cool, damp cloth on a red, sore or swollen spot.",
  "Offer fluids more often than usual.",
  "Ask your child's doctor whether to give a non-aspirin pain or fever medicine.",
  "If anything worries you, call your child's doctor.",
];

export const COMMON_AFTER: Para[] = [
  p(
    "Teens can faint after a shot, so CDC advises that they be seated or lying down for the shot and watched for 15 minutes afterward. CDC notes that 80% of fainting episodes happen within those 15 minutes.",
    ["cdcAdverseReactions"],
    "Fainting in preteens and teens.",
  ),
  p(
    "Call 911 if your child has trouble breathing or swelling of the face or throat. Call your child's doctor right away if you see hives, extreme irritability, a fever above 104°F, or a rash all over the body. Also tell the doctor about large swelling at the shot site before the next dose.",
    ["cdcAdverseReactions", "aapSideEffects"],
    "When to call.",
  ),
];

// ---------------------------------------------------------------------------------------------
// Section 2: rare but serious reactions

export interface RareReaction {
  id: string;
  reaction: string;
  vaccine: string;
  rate: string;
  onset: string;
  src: string[];
  /** The table's last column: the same kind of harm from the disease the vaccine prevents. */
  withoutVaccine: {
    /** The disease, as named in the comparison table. */
    disease: string;
    text: string;
    src: string[];
    /** The rates in `text` scaled up to each city (data/cities.ts); left out for counts that aren't rates. */
    city?: CityRate[];
    /**
     * When one study measured the vaccine and the disease in the same people, its vaccine-side
     * number, shown under `rate` in the table.
     */
    sameStudy?: { text: string; src: string[]; city: CityRate[] };
  };
}

export const RARE_INTRO = p(
  "Serious reactions are rare, and the ones below are the best-measured. Most of these rates come from large health-record studies that compared vaccinated children with the same children at other times or with other children, which is how a real link is found. The heart-inflammation rate is the exception: it counts VAERS reports that CDC doctors confirmed, so the true rate may be higher, and the health-records study in the last column found more. The last column shows the same kind of harm from the disease the vaccine prevents.",
  ["oster2022", "block2022"],
);

export const RARE_REACTIONS: RareReaction[] = [
  {
    id: "anaphylaxis",
    reaction: "Severe allergic reaction (anaphylaxis)",
    vaccine: "Any vaccine",
    rate: "1.31 per million doses (all ages, 2009-2011)",
    onset: "Minutes to a few hours",
    src: ["mcneil2016"],
    withoutVaccine: {
      disease: "No disease",
      text: "Does not apply. This is a reaction to an ingredient of the vaccine, not a harm the diseases cause.",
      src: [],
    },
  },
  {
    id: "febrileSeizureMmr",
    reaction: "Seizure with fever (febrile seizure)",
    vaccine: "MMR",
    rate: "25 to 34 extra per 100,000 children (about 1 in 3,000 to 4,000)",
    onset: "8 to 14 days after",
    src: ["barlow2001"],
    withoutVaccine: {
      disease: "Measles",
      text: "About 1 in 5 unvaccinated people in the US who get measles is hospitalized. About 1 in 1,000 children who get it develop brain swelling (encephalitis), and nearly 1 to 3 of every 1,000 infected children die.",
      src: ["cdcMeaslesComplications"],
      city: [
        { rate: [1, 1], per: 5, what: "hospital stays" },
        { rate: [1, 1], per: 1_000, what: "cases of brain swelling" },
        { rate: [1, 3], per: 1_000, what: "deaths" },
      ],
    },
  },
  {
    id: "febrileSeizureMmrv",
    reaction: "Febrile seizure",
    vaccine:
      "MMRV (combined MMR + chickenpox) as the first dose at 12-23 months",
    rate: "1 extra per 2,300 doses compared with separate MMR and chickenpox shots",
    onset: "7 to 10 days after",
    src: ["klein2010"],
    withoutVaccine: {
      disease: "Chickenpox",
      text: "Before the vaccine, about 10,500 people a year were hospitalized with chickenpox in the US. Brain swelling (encephalitis) happens in about 1 in 50,000 unvaccinated children who get it.",
      src: ["pinkVaricella"],
      // The 10,500 hospital stays a year are a count, not a rate, so only brain swelling scales.
      city: [{ rate: [1, 1], per: 50_000, what: "cases of brain swelling" }],
    },
  },
  {
    id: "febrileSeizureFlu",
    reaction: "Febrile seizure",
    vaccine: "Flu shot given the same day as PCV and DTaP, ages 6-23 months (2006-2011 data)",
    rate: "Up to 30 extra per 100,000 children (the highest estimate, for all three on one day)",
    onset: "Day of or day after",
    src: ["duffy2016"],
    withoutVaccine: {
      disease: "Flu",
      text: "CDC estimates 7,000 to 26,000 US children under 5 are hospitalized with flu each year. In the 2024-25 season, CDC counted 290 children who died of flu. In its report on the first 280 of them, 40 had encephalopathy or encephalitis (brain dysfunction or swelling) reported.",
      src: ["pinkInfluenza", "cdcBurden2425", "reinhart2025"],
    },
  },
  {
    id: "intussusception",
    reaction: "Bowel blockage (intussusception)",
    vaccine: "Rotavirus",
    rate: "About 1 in 20,000 to 1 in 100,000 US infants",
    onset: "Within a week of dose 1 or 2",
    src: ["cdcRotavirusSafety", "cdcRotavirusVaccination"],
    withoutVaccine: {
      disease: "Rotavirus",
      text: "Before the vaccine, rotavirus caused 55,000 to 70,000 hospital stays and 20 to 60 deaths a year in US children under 5.",
      src: ["pinkRotavirus"],
    },
  },
  {
    id: "itp",
    reaction: "Low platelets (immune thrombocytopenia, ITP)",
    vaccine: "MMR",
    rate: "1 per 40,000 doses, ages 12-23 months",
    onset: "Within 6 weeks",
    src: ["france2008"],
    withoutVaccine: {
      disease: "Rubella (MMR also prevents it)",
      text: "Bleeding problems, most often from low platelets, happen in about 1 in 3,000 rubella cases.",
      src: ["pinkRubella"],
      city: [{ rate: [1, 1], per: 3_000, what: "with bleeding problems" }],
    },
  },
  {
    id: "myocarditis",
    reaction: "Heart inflammation (myocarditis)",
    vaccine: "mRNA COVID-19",
    rate: "Highest in boys after dose 2: 70.7 per million doses at 12-15, 105.9 per million at 16-17 (2021 data)",
    onset: "Median 2 days",
    src: ["oster2022"],
    withoutVaccine: {
      disease: "COVID-19",
      text: "In the same health records, boys 12-17 had myocarditis in 59.0 per 100,000 within 21 days of infection, and boys 5-11 in 17.6 per 100,000. Counting myocarditis, pericarditis or MIS within 42 days, boys 12-17 had 180.0 per 100,000 after infection.",
      src: ["block2022"],
      city: [
        {
          rate: [59.0, 59.0],
          per: 100_000,
          what: "with myocarditis at the rate for boys 12-17",
        },
        { rate: [17.6, 17.6], per: 100_000, what: "at the rate for boys 5-11" },
        {
          rate: [180.0, 180.0],
          per: 100_000,
          what: "with any of the three at the rate for boys 12-17",
        },
      ],
      sameStudy: {
        text: "Boys 12-17: 26.7 per 100,000 within 21 days of dose 2. Boys 5-11: none found after dose 2.",
        src: ["block2022"],
        city: [{ rate: [26.7, 26.7], per: 100_000 }],
      },
    },
  },
  {
    id: "gbs",
    reaction: "Guillain-Barré syndrome (nerve weakness)",
    vaccine: "Flu vaccine",
    rate: "When studies have found a higher risk, 1 to 2 extra cases per million doses",
    onset: "3 to 42 days (the federal injury table window)",
    src: ["cdcGbs", "injuryTable"],
    withoutVaccine: {
      disease: "Flu",
      text: "In the same study, 17.2 hospital admissions for GBS per million health care visits for flu illness.",
      src: ["kwong2013"],
      city: [{ rate: [17.2, 17.2], per: 1_000_000 }],
      sameStudy: {
        text: "1.03 hospital admissions for GBS per million flu vaccinations (Ontario, all ages, 1993-2011).",
        src: ["kwong2013"],
        city: [{ rate: [1.03, 1.03], per: 1_000_000 }],
      },
    },
  },
];

export const RARE_TABLE_NOTES: Para[] = [
  p(
    "A vaccine rate counts harm per dose or per vaccinated child. A disease rate counts harm per child who catches the disease. Where one study measured both sides in the same people, the middle column gives that study's vaccine number too, because that is the fairest comparison. The other rows pair a vaccine study with what CDC reports about the disease, so read them as rough comparisons.",
    undefined,
    "How to read the comparisons.",
  ),
  p(
    "The health-records heart study in the last column found more myocarditis after vaccination than the VAERS-based study in the middle column, because the two counted cases differently. Compare rates within one study, not across the two.",
    ["block2022", "oster2022"],
  ),
  p(
    "The Guillain-Barré study is from Ontario, Canada, and includes people of all ages, not only children.",
    ["kwong2013"],
  ),
  p(
    "In January 2026, FDA told flu vaccine makers to add a warning to their labels: a small increase in febrile seizures in the first day after a standard-dose flu shot in children 6 months to 4 years, about 1 extra per 22,600 doses of the trivalent shot. A past seizure, including a fever seizure, isn't a reason to skip the flu vaccine.",
    ["fdaFluSeizureLabel2026", "lloyd2025", "aapFlu2627"],
    "Flu shot by itself.",
  ),
];

export const RARE_AFTER = p(
  "CDC also lists, without a rate, rare reactions after DTaP: a seizure, nonstop crying for 3 hours or more, a fever over 105°F, and, mostly with the 4th or 5th dose, swelling of the whole arm or leg. Live vaccines (MMR, MMRV, chickenpox) can cause a serious infection in children with severely weakened immune systems, which is why those children should not get them.",
  ["cdcSideEffects"],
);

/** What each rare reaction looks like and what getting through it involves. */
export const WHAT_IT_LOOKS_LIKE: { title: string; paras: Para[] }[] = [
  {
    title: "Severe allergic reaction",
    paras: [
      p(
        "Signs are hives, swelling of the face or throat, wheezing or trouble breathing, and feeling faint. Hives are not always present. The treatment is an epinephrine shot in the thigh, a call to emergency services, and a trip to the emergency department. Because the reaction can come back as a child starts to recover, CDC advises several hours of monitoring in a medical facility even after symptoms go away.",
        ["cdcAdverseReactions"],
      ),
      p(
        "In the 33 confirmed cases in the McNeil study, 8 began within 30 minutes and 10 began 2 to 4 hours after the shot, so a reaction can start after you get home. If it does, call 911.",
        ["mcneil2016"],
      ),
    ],
  },
  {
    title: "Febrile seizure",
    paras: [
      p(
        "The child stiffens or jerks and does not respond, usually for a minute or two, during a fever. Place your child on the floor or a bed away from hard objects, turn their head to the side, and put nothing in their mouth. For a first seizure, call 911 or go to the emergency room. For any seizure that lasts more than 5 minutes, call 911. Otherwise, call the doctor. For context, 3 or 4 of every 100 young children have a febrile seizure at some point, most between 12 and 18 months of age.",
        ["aapFebrileSeizures", "cdcSeizure", "aapWhereToGo"],
      ),
      p(
        "Children whose febrile seizure followed a vaccine were not more likely to have later seizures or developmental problems than other children with febrile seizures.",
        ["barlow2001"],
      ),
    ],
  },
  {
    title: "Intussusception",
    paras: [
      p(
        "Part of the bowel slides into itself like a telescope. Watch for bouts of stomach pain with hard crying, legs pulled up to the chest, repeated vomiting, or blood in the stool, and call the doctor right away; if you cannot reach them, go to a hospital.",
        ["cdcRotavirusVaccination"],
      ),
      p(
        "At the hospital it is usually fixed by pushing air or fluid into the bowel through the bottom under imaging. In a review of 32,451 children, air enemas worked 82.7% of the time, caused a bowel tear in 0.39%, and the blockage came back in 6%.",
        ["sadigh2015"],
      ),
      p(
        "Some babies need surgery. CDC says almost all infants who get prompt treatment fully recover. Before the vaccine, about 1,900 US infants a year got intussusception for other reasons.",
        ["cdcRotavirusVaccination"],
      ),
      p(
        "CDC estimates 40 to 120 US infants a year may get intussusception related to the vaccine.",
        ["cdcRotavirusSafety"],
      ),
    ],
  },
  {
    title: "Low platelets (ITP)",
    paras: [
      p(
        "Watch for many or large bruises, small flat red spots on the skin or inside the mouth (petechiae), nosebleeds, or blood in the urine or stool. A blood count shows the low platelets. In up to 80% of children with ITP from any cause, the platelet count returns to normal within 3 to 12 months.",
        ["aapItp"],
      ),
      p(
        "In the France study, the illness lasted a median of 11 days in children whose ITP followed MMR, and CDC describes the low platelet count after MMR as temporary.",
        ["france2008", "cdcSideEffects"],
      ),
    ],
  },
  {
    title: "Myocarditis after mRNA COVID-19 vaccine",
    paras: [
      p(
        "Seek care for chest pain, shortness of breath or a racing or pounding heartbeat (palpitations), especially in the week after the shot. Younger children may show less specific signs, such as irritability, vomiting, poor feeding, fast breathing or unusual tiredness.",
        ["cdcCovidSafety"],
      ),
      p(
        "In the 2021 US data, 96% of young patients were hospitalized, and 87% had their symptoms resolve by discharge.",
        ["oster2022"],
      ),
      p(
        "At least 90 days later, doctors considered 81% recovered and 26% were still on a daily heart-related medicine.",
        ["kracalik2022"],
      ),
      p(
        "In CDC's review of VAERS reports after the 2024-2025 shots (all ages), 6 reports met the definition of myocarditis, and the reporting rate was below the usual background rate. VAERS misses many cases, so this is reassuring but not a measured rate.",
        ["romanson2026"],
      ),
    ],
  },
  {
    title: "Guillain-Barré syndrome",
    paras: [
      p(
        "Guillain-Barré syndrome damages the nerves, which causes muscle weakness and sometimes paralysis. Most people fully recover, but some have permanent nerve damage. CDC notes that a person is more likely to get Guillain-Barré syndrome after having the flu than after a flu shot.",
        ["cdcGbs"],
      ),
    ],
  },
];

// ---------------------------------------------------------------------------------------------
// Section 3: VAERS

export const VAERS_INTRO: Para[] = [
  p(
    "VAERS is a national early-warning system run by CDC and FDA since 1990. Anyone can file a report, and a report does not mean the vaccine caused the problem.",
    ["vaersAbout", "cdcVaers"],
  ),
  p(
    "It spots patterns. When reports of one problem pile up after one vaccine, CDC and FDA call it a signal and test it in larger studies that compare vaccinated and unvaccinated people. The rates in part 2 come mostly from those larger studies.",
    ["cdcVaers"],
    "What VAERS is good for.",
  ),
];

export const VAERS_LIMITS_INTRO = p(
  "What VAERS cannot do, in the government's own words:",
  ["vaersAbout", "vaersFaq", "vaersGuide", "cdcVaers"],
);

export const VAERS_LIMITS: Para[] = [
  p('It "cannot determine if the vaccine caused the reported adverse event."'),
  p('Its data "cannot be used to determine rates of adverse events."'),
  p("Reports often lack details and sometimes contain errors."),
  p(
    "Serious events are more likely to be reported than mild ones, and reports rise after media attention.",
  ),
  p(
    'It gets reports for "only a small fraction of actual adverse events." One CDC study found VAERS captured 13% to 76% of anaphylaxis cases and 12% to 64% of Guillain-Barré cases, depending on the vaccine.',
    ["miller2020"],
  ),
  p(
    "Babies are at the age of highest risk for high fevers, seizures and sudden infant death, so some will have these shortly after a shot by coincidence.",
  ),
];

export const VAERS_SO = p(
  "So a raw VAERS count can be too high (coincidences) and too low (missed reports) at the same time. That is why this page shows what CDC found when its doctors reviewed the reports, not raw counts.",
);

export interface VaersReview {
  vaccine: string;
  years: string;
  reports: string;
  serious: string;
  conclusion: string;
  src: string[];
}

export const VAERS_REVIEWS: VaersReview[] = [
  {
    vaccine: "PCV20 (pneumococcal), ages 0-17",
    years: "June 2023 to Jan. 2025",
    reports: "1,040",
    serious: "10.3% (includes 26 death reports)",
    conclusion: "Most reports nonserious; no new or unexpected problems",
    src: ["moro2026"],
  },
  {
    vaccine: "Flu shot, ages 6 months to 17 years",
    years: "July 2018 to June 2023",
    reports: "7,815",
    serious: "4.2%",
    conclusion: "No unexpected problems",
    src: ["anyalechi2026"],
  },
  {
    vaccine: "Chickenpox (varicella), all ages",
    years: "2006 to 2020",
    reports: "40,684 (30.6 per 100,000 doses)",
    serious: "4.1%",
    conclusion: "No new or unexpected problems",
    src: ["moro2022"],
  },
  {
    vaccine: "MMRV, all ages",
    years: "2006 to 2020",
    reports: "13,325 (37.6 per 100,000 doses)",
    serious: "3.3%",
    conclusion: "No new or unexpected problems",
    src: ["moro2022"],
  },
  {
    vaccine: "HPV (Gardasil 9)",
    years: "Dec. 2014 to Dec. 2017",
    reports: "7,244 (259 per million doses)",
    serious: "2.6% (7 per million doses)",
    conclusion: "No new or unexpected concerns; fainting is a known reaction",
    src: ["shimabukuro2019"],
  },
  {
    vaccine: "DTaP",
    years: "1991 to 2016",
    reports: "50,157",
    serious: "11.2%",
    conclusion: "No new or unexpected problems",
    src: ["moro2018"],
  },
  {
    vaccine: "Hepatitis B (shot by itself), all ages",
    years: "2005 to 2015",
    reports: "4,444",
    serious: "6.8%",
    conclusion: "No new or unexpected safety concerns",
    src: ["haber2018"],
  },
];

export const VAERS_AFTER: Para[] = [
  p(
    '"Serious" in VAERS means the report described death, a life-threatening illness, a hospital stay or longer stay, lasting disability, or a birth defect. It is a label for the report, not proof the vaccine caused it. Most reports in each review involved other vaccines given the same day too (for example, 93.3% of the PCV20 reports).',
    ["cdcVaers", "vaersFaq", "moro2026"],
  ),
  p(
    [
      "Anyone can file, including parents. Go to ",
      { text: "vaers.hhs.gov", href: "https://vaers.hhs.gov" },
      " or call 1-800-822-7967. Doctors are required by law to report certain events, and vaccine makers must report every event they hear about. Filing a VAERS report is separate from asking for compensation, which is the next section.",
    ],
    ["vaersFaq"],
    "How to file a report.",
  ),
];

// ---------------------------------------------------------------------------------------------
// Section 4: VICP

/** The HRSA monthly report the VICP numbers come from. */
export const VICP_REPORT = {
  asOf: "Dec. 1, 2026",
  sourceId: "hrsaVicpReport",
};

/** Program totals since Oct. 1, 1988, from VICP_REPORT. */
export const VICP_TOTALS = {
  filed: 30_613,
  adjudicated: 27_103,
  compensated: 13_638,
  dismissed: 13_465,
  awards: 5_057_932_388.34,
  attorneyFees: 452_184_915.19,
  outlays: 5_733_628_734.31,
};

export interface VicpVaccineRow {
  /** The name shown on the page. */
  vaccine: string;
  /** The row's name in HRSA's table. */
  hrsaName: string;
  /**
   * Whether the row gets its own line on the page. The rest (older vaccines, adult tetanus
   * shots, combinations given to few children and claims with no vaccine named) are added up
   * into one "Other" line.
   */
  shown: boolean;
  /** Doses distributed in the US, 2006-2024 (manufacturers' estimates). */
  doses: number;
  concession: number;
  court: number;
  settlement: number;
  /** Compensated claims filed 2006-2024 (concession + court decision + settlement). */
  compensated: number;
  dismissed: number;
}

/** Claims filed 2006 through 2024, all ages, every row of HRSA's table by vaccine, from VICP_REPORT. */
export const VICP_SINCE_2006: VicpVaccineRow[] = [
  {
    vaccine: "Rotavirus",
    hrsaName: "Rotavirus",
    shown: true,
    doses: 167_131_097,
    concession: 37,
    court: 4,
    settlement: 27,
    compensated: 68,
    dismissed: 27,
  },
  {
    vaccine: "Hepatitis B",
    hrsaName: "Hepatitis B",
    shown: true,
    doses: 270_766_553,
    concession: 25,
    court: 13,
    settlement: 104,
    compensated: 142,
    dismissed: 127,
  },
  {
    vaccine: "DTaP",
    hrsaName: "DTaP",
    shown: true,
    doses: 129_682_700,
    concession: 37,
    court: 25,
    settlement: 133,
    compensated: 195,
    dismissed: 158,
  },
  {
    vaccine: "DTaP-Hep B-IPV (combined)",
    hrsaName: "DTaP-Hep B-IPV",
    shown: true,
    doses: 102_101_782,
    concession: 10,
    court: 8,
    settlement: 38,
    compensated: 56,
    dismissed: 77,
  },
  {
    vaccine: "DTaP-IPV (combined)",
    hrsaName: "DTaP-IPV",
    shown: true,
    doses: 47_563_529,
    concession: 1,
    court: 0,
    settlement: 7,
    compensated: 8,
    dismissed: 5,
  },
  {
    vaccine: "DTaP-IPV-Hib (combined)",
    hrsaName: "DTaP-IPV-HIB",
    shown: true,
    doses: 96_295_911,
    concession: 5,
    court: 4,
    settlement: 11,
    compensated: 20,
    dismissed: 47,
  },
  {
    vaccine: "Hib",
    hrsaName: "HIB",
    shown: true,
    doses: 172_182_073,
    concession: 4,
    court: 1,
    settlement: 13,
    compensated: 18,
    dismissed: 14,
  },
  {
    vaccine: "Polio (IPV)",
    hrsaName: "IPV",
    shown: true,
    doses: 91_622_882,
    concession: 0,
    court: 2,
    settlement: 5,
    compensated: 7,
    dismissed: 6,
  },
  {
    vaccine: "Pneumococcal conjugate",
    hrsaName: "Pneumococcal Conjugate",
    shown: true,
    doses: 371_374_550,
    concession: 91,
    court: 18,
    settlement: 122,
    compensated: 231,
    dismissed: 122,
  },
  {
    vaccine: "MMR",
    hrsaName: "MMR",
    shown: true,
    doses: 146_684_769,
    concession: 38,
    court: 16,
    settlement: 118,
    compensated: 172,
    dismissed: 184,
  },
  {
    vaccine: "MMRV",
    hrsaName: "MMR-Varicella",
    shown: true,
    doses: 50_474_023,
    concession: 14,
    court: 1,
    settlement: 16,
    compensated: 31,
    dismissed: 29,
  },
  {
    vaccine: "Chickenpox (varicella)",
    hrsaName: "Varicella",
    shown: true,
    doses: 155_446_100,
    concession: 16,
    court: 7,
    settlement: 41,
    compensated: 64,
    dismissed: 33,
  },
  {
    vaccine: "Hepatitis A",
    hrsaName: "Hepatitis A",
    shown: true,
    doses: 250_400_774,
    concession: 20,
    court: 6,
    settlement: 63,
    compensated: 89,
    dismissed: 54,
  },
  {
    vaccine: "Flu",
    hrsaName: "Influenza",
    shown: true,
    doses: 2_714_400_000,
    concession: 3276,
    court: 390,
    settlement: 4853,
    compensated: 8519,
    dismissed: 1457,
  },
  {
    vaccine: "Tdap",
    hrsaName: "Tdap",
    shown: true,
    doses: 406_747_693,
    concession: 400,
    court: 36,
    settlement: 646,
    compensated: 1082,
    dismissed: 236,
  },
  {
    vaccine: "HPV",
    hrsaName: "HPV",
    shown: true,
    doses: 177_457_602,
    concession: 70,
    court: 17,
    settlement: 145,
    compensated: 232,
    dismissed: 672,
  },
  {
    vaccine: "Meningococcal",
    hrsaName: "Meningococcal",
    shown: true,
    doses: 177_573_215,
    concession: 32,
    court: 6,
    settlement: 61,
    compensated: 99,
    dismissed: 38,
  },
  {
    vaccine: "DT",
    hrsaName: "DT",
    shown: false,
    doses: 794_777,
    concession: 1,
    court: 0,
    settlement: 5,
    compensated: 6,
    dismissed: 4,
  },
  {
    vaccine: "DTaP-HIB",
    hrsaName: "DTaP-HIB",
    shown: false,
    doses: 1_135_474,
    concession: 0,
    court: 2,
    settlement: 2,
    compensated: 4,
    dismissed: 2,
  },
  {
    vaccine: "DtaP-IPV-HIB-Hep B",
    hrsaName: "DtaP-IPV-HIB-Hep B",
    shown: false,
    doses: 7_038_594,
    concession: 0,
    court: 0,
    settlement: 0,
    compensated: 0,
    dismissed: 2,
  },
  {
    vaccine: "DTP",
    hrsaName: "DTP",
    shown: false,
    doses: 0,
    concession: 1,
    court: 1,
    settlement: 3,
    compensated: 5,
    dismissed: 5,
  },
  {
    vaccine: "DTP-HIB",
    hrsaName: "DTP-HIB",
    shown: false,
    doses: 0,
    concession: 1,
    court: 0,
    settlement: 2,
    compensated: 3,
    dismissed: 1,
  },
  {
    vaccine: "Hep A-Hep B",
    hrsaName: "Hep A-Hep B",
    shown: false,
    doses: 21_957_724,
    concession: 6,
    court: 1,
    settlement: 23,
    compensated: 30,
    dismissed: 12,
  },
  {
    vaccine: "Hep B-HIB",
    hrsaName: "Hep B-HIB",
    shown: false,
    doses: 4_787_457,
    concession: 1,
    court: 1,
    settlement: 2,
    compensated: 4,
    dismissed: 1,
  },
  {
    vaccine: "Measles",
    hrsaName: "Measles",
    shown: false,
    doses: 135_660,
    concession: 1,
    court: 0,
    settlement: 2,
    compensated: 3,
    dismissed: 0,
  },
  {
    vaccine: "MR",
    hrsaName: "MR",
    shown: false,
    doses: 0,
    concession: 0,
    court: 0,
    settlement: 0,
    compensated: 0,
    dismissed: 0,
  },
  {
    vaccine: "Mumps",
    hrsaName: "Mumps",
    shown: false,
    doses: 110_749,
    concession: 0,
    court: 0,
    settlement: 0,
    compensated: 0,
    dismissed: 0,
  },
  {
    vaccine: "OPV",
    hrsaName: "OPV",
    shown: false,
    doses: 0,
    concession: 1,
    court: 0,
    settlement: 0,
    compensated: 1,
    dismissed: 5,
  },
  {
    vaccine: "Pertussis",
    hrsaName: "Pertussis",
    shown: false,
    doses: 0,
    concession: 0,
    court: 0,
    settlement: 0,
    compensated: 0,
    dismissed: 0,
  },
  {
    vaccine: "Rubella",
    hrsaName: "Rubella",
    shown: false,
    doses: 422_548,
    concession: 0,
    court: 1,
    settlement: 1,
    compensated: 2,
    dismissed: 0,
  },
  {
    vaccine: "Td",
    hrsaName: "Td",
    shown: false,
    doses: 83_871_193,
    concession: 31,
    court: 7,
    settlement: 81,
    compensated: 119,
    dismissed: 32,
  },
  {
    vaccine: "Tetanus",
    hrsaName: "Tetanus",
    shown: false,
    doses: 3_836_052,
    concession: 49,
    court: 5,
    settlement: 91,
    compensated: 145,
    dismissed: 29,
  },
  {
    vaccine: "Unqualified Vaccine",
    hrsaName: "Unqualified Vaccine",
    shown: false,
    doses: 0,
    concession: 0,
    court: 0,
    settlement: 3,
    compensated: 3,
    dismissed: 66,
  },
  {
    vaccine: "Unspecified",
    hrsaName: "Unspecified",
    shown: false,
    doses: 0,
    concession: 2,
    court: 1,
    settlement: 5,
    compensated: 8,
    dismissed: 599,
  },
];

/**
 * HRSA's own totals for the 2006-2024 table. The component checks that the rows add up to these,
 * so a typo in a row stops the build.
 */
export const VICP_SINCE_2006_TOTALS = {
  doses: 5_651_995_481,
  concession: 4170,
  court: 573,
  settlement: 6623,
  compensated: 11_366,
  dismissed: 4044,
};

export const VICP_NOT_PROOF = p(
  'Compensation is not proof the vaccine caused the injury. HRSA says being compensated "does not necessarily mean that the vaccine caused the alleged injury." About 60% of compensation comes from negotiated settlements in which HHS has not concluded the vaccine caused the injury.',
  ["hrsaVicpReport"],
);

export const VICP_TABLE_NOTES: Para[] = [
  p(
    "These counts include adults, and HRSA does not split them by age. Flu and Tdap are given to millions of adults each year, and the injury table covers shoulder injuries from a shot given into the shoulder (SIRVA) and fainting for most vaccines, so their numbers are not all about children. Doses distributed are manufacturers' estimates, not doses actually given.",
    ["hrsaVicpReport", "injuryTable"],
  ),
  p(
    "The per-million column is worked out on this page from HRSA's numbers. HRSA's report rounds the overall figure to \"approximately 1 individual compensated\" per million doses; its own totals work out to about 2.",
    ["hrsaVicpReport"],
  ),
];

export const VICP_COVERED = p(
  "HRSA's list of covered vaccines (vaccines CDC has recommended for routine use in children or pregnant women that also carry a federal excise tax): diphtheria, tetanus, whooping cough, Hib, hepatitis A and B, HPV, seasonal flu, measles, mumps, rubella, meningococcal, pneumococcal conjugate, polio, rotavirus and chickenpox. COVID-19 vaccine claims go to a different program, the Countermeasures Injury Compensation Program (CICP). HRSA's list does not mention RSV products.",
  ["hrsaCovered"],
  "Which vaccines are covered.",
);

export const INJURY_TABLE_INTRO = p(
  "A federal table lists injuries and time windows for each vaccine. Examples for childhood vaccines:",
  ["injuryTable"],
  "The injury table.",
);

export const INJURY_TABLE: {
  injury: string;
  vaccine: string;
  window: string;
}[] = [
  {
    injury: "Anaphylaxis",
    vaccine:
      "DTaP, MMR, polio, hepatitis B, chickenpox, flu, meningococcal, HPV",
    window: "4 hours",
  },
  {
    injury: "Fainting (vasovagal syncope)",
    vaccine: "Most vaccines",
    window: "1 hour",
  },
  {
    injury: "Shoulder injury (SIRVA)",
    vaccine: "Most injected vaccines",
    window: "48 hours",
  },
  {
    injury: "Encephalopathy or encephalitis",
    vaccine: "Whooping cough-containing (DTaP)",
    window: "72 hours",
  },
  {
    injury: "Encephalopathy or encephalitis",
    vaccine: "MMR, MMRV",
    window: "5 to 15 days",
  },
  {
    injury: "Low platelets (thrombocytopenic purpura)",
    vaccine: "Measles-containing",
    window: "7 to 30 days",
  },
  {
    injury: "Chronic arthritis",
    vaccine: "Rubella-containing",
    window: "7 to 42 days",
  },
  { injury: "Intussusception", vaccine: "Rotavirus", window: "1 to 21 days" },
  { injury: "Guillain-Barré syndrome", vaccine: "Flu", window: "3 to 42 days" },
];

export const INJURY_TABLE_AFTER = p(
  "If an injury is on the table and began in its window, the family does not have to prove the vaccine caused it. Injuries not on the table can still be claimed, but then causation has to be shown.",
  ["hrsaVicpReport", "cdcAdverseReactions"],
);

export const FILING_STEPS: Para[] = [
  p(
    "The injury must have lasted more than 6 months after the vaccine, or led to a hospital stay and surgery, or caused death. A parent or legal guardian files for a child.",
    ["hrsaEligible"],
    "Check eligibility.",
  ),
  p(
    "For an injury, within 3 years of the first symptom. For a death, within 2 years of the death and within 4 years of the first symptom.",
    ["usc300aa16"],
    "Watch the deadline.",
  ),
  p(
    "File it with the Clerk of the U.S. Court of Federal Claims, 717 Madison Place NW, Washington, DC 20439, with medical records and the court's filing fee. If you cannot afford the fee, the court's number is 202-357-6400.",
    ["hrsaHowToFile"],
    "File the petition.",
  ),
  p(
    [
      "Online at ",
      { text: "vicpsubmit.hrsa.gov", href: "https://vicpsubmit.hrsa.gov" },
      " or by mail.",
    ],
    ["hrsaHowToFile"],
    "Send a copy to HHS.",
  ),
  p(
    "HHS doctors review the medical records and make a recommendation, the Department of Justice files a legal report, and a court-appointed special master decides whether to compensate and how much, often after a hearing.",
    ["hrsaVicp"],
    "Review and decision.",
  ),
];

export const FILING_AFTER = p(
  "Families can hire a lawyer. Even if the claim is dismissed, the court may order HHS to pay reasonable attorneys' fees and costs when the claim was filed in good faith and was reasonable. VICP's phone number is 1-800-338-2382. A VAERS report and a VICP claim are separate; filing one does not file the other.",
  ["hrsaVicp", "hrsaHowToFile"],
);

// ---------------------------------------------------------------------------------------------
// Section 5: what the diseases do without the vaccine

export const WITHOUT_INTRO: Para[] = [
  p(
    "The diseases these vaccines prevent cause the same kinds of harm as the rare reactions in part 2, such as seizures, low platelets, heart inflammation and nerve damage, and they cause them far more often. They also put children in the hospital and sometimes kill them. Before vaccines, most children did catch these diseases: the US had an estimated 3 to 4 million measles cases a year before 1963 and about 4 million chickenpox cases a year before the chickenpox vaccine.",
    ["pinkMeasles", "pinkVaricella"],
  ),
];

/**
 * The dot graphic near the top of the page, before the sections. Each grid stands for 10,000 children, one square each.
 * Counts are per 10,000 children, worked out here from each source's own rate (shown beside it).
 * The component draws dark squares for the low end, then light squares up to the high end, each
 * rounded to a whole child. A count under 1 draws no square; its line says so.
 */
export interface DotMark {
  /** Children out of 10,000: one number, or the low and high ends of the source's range. */
  per10k: [number, number];
  /** Bold lead-in, such as "About 3". */
  lead: string;
  /** The first words of text, said in short: the caption on the scrolling grid, after lead. */
  short: string;
  text: string;
  src: string[];
  /** The source's own rates, scaled up to each city (data/cities.ts) under the line. */
  city: CityRate[];
}

export interface DotGrid {
  /** Who the 10,000 children are. */
  who: string;
  /** "harm" for a vaccine reaction, "hospital" for a hospital stay from the disease. */
  kind: "harm" | "hospital";
  marks: DotMark[];
}

export interface DotPanel {
  id: string;
  title: string;
  /** The vaccine's grids first, then the disease's, in the order they scroll past. */
  grids: DotGrid[];
}

export const DOTS_INTRO = p([
  "Each square stands for one child, and each grid holds 10,000 children. For measles, rotavirus and COVID-19, the grids show how many vaccinated children have a rare reaction, then what the disease does to the same number of children. The ",
  { text: "table in part 2", href: "#vs-rare" },
  " gives every rare reaction next to the same kind of harm from the disease.",
]);

export const DOT_PANELS: DotPanel[] = [
  {
    id: "measles",
    title: "Measles and the MMR shot",
    grids: [
      {
        who: "10,000 children given MMR",
        kind: "harm",
        marks: [
          {
            // 25 to 34 per 100,000 children = 2.5 to 3.4 per 10,000.
            per10k: [2.5, 3.4],
            lead: "About 3",
            short: "have a seizure with fever from the shot",
            text: "have a seizure with fever (febrile seizure) caused by the shot: 25 to 34 per 100,000 children. They are the squares circled at the top left.",
            src: ["barlow2001"],
            city: [{ rate: [25, 34], per: 100_000 }],
          },
          {
            // 1 per 40,000 doses = 0.25 per 10,000.
            per10k: [0.25, 0.25],
            lead: "Fewer than 1",
            short: "gets low platelets (ITP) from the shot",
            text: "gets low platelets (ITP) from the shot: 1 per 40,000 doses at 12 to 23 months, so most grids of 10,000 would have none.",
            src: ["france2008"],
            city: [{ rate: [1, 1], per: 40_000 }],
          },
        ],
      },
      {
        who: "10,000 unvaccinated people in the US who catch measles",
        kind: "hospital",
        marks: [
          {
            // About 1 in 5 = 2,000 per 10,000.
            per10k: [2000, 2000],
            lead: "About 2,000",
            short: "are hospitalized",
            text: "are hospitalized (about 1 in 5).",
            src: ["cdcMeaslesComplications"],
            city: [{ rate: [1, 1], per: 5 }],
          },
        ],
      },
      {
        who: "10,000 children under 5 with measles, at the US rate in 2024",
        kind: "hospital",
        marks: [
          {
            // 62 of 120 = 51.7%, which CDC gives as 52% = 5,200 per 10,000.
            per10k: [5200, 5200],
            lead: "About 5,200",
            short: "would be hospitalized",
            text: "would be hospitalized. In 2024, 62 of the 120 children under 5 with measles in the US were (52%).",
            src: ["cdcMeaslesCases"],
            city: [{ rate: [62, 62], per: 120 }],
          },
        ],
      },
      {
        who: "10,000 children who catch measles",
        kind: "harm",
        marks: [
          {
            // Nearly 1 to 3 of every 1,000 = 10 to 30 per 10,000. Only deaths are drawn, since a child
            // with encephalitis may also be one who dies.
            per10k: [10, 30],
            lead: "About 10 to 30",
            short: "die",
            text: "die (nearly 1 to 3 of every 1,000). Only deaths are drawn. About 10 get brain swelling (encephalitis), and some of them may be among the children who die.",
            src: ["cdcMeaslesComplications"],
            city: [
              { rate: [1, 3], per: 1_000, what: "deaths" },
              { rate: [1, 1], per: 1_000, what: "cases of brain swelling" },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "rotavirus",
    title: "Rotavirus and the rotavirus vaccine",
    grids: [
      {
        who: "10,000 babies given rotavirus vaccine",
        kind: "harm",
        marks: [
          {
            // 1 per 20,000 to 100,000 vaccinated infants = 0.1 to 0.5 per 10,000.
            per10k: [0.1, 0.5],
            lead: "Fewer than 1",
            short: "gets a bowel blockage from the vaccine",
            text: "gets a bowel blockage (intussusception) caused by the vaccine: 1 per 20,000 to 100,000 vaccinated babies, so most grids of 10,000 would have none.",
            src: ["pinkRotavirus"],
            city: [{ rate: [1, 5], per: 100_000 }],
          },
        ],
      },
      {
        who: "10,000 US children before the vaccine, followed to age 5",
        kind: "hospital",
        marks: [
          {
            // 1 in 85 to 1 in 67 children by age 5 = 117.6 to 149.3 per 10,000.
            per10k: [117.6, 149.3],
            lead: "About 118 to 149",
            short: "were hospitalized by age 5",
            text: "were hospitalized with rotavirus by age 5 (1 in 85 to 1 in 67), from 1997 and 2000 hospital records. The lighter squares show the range.",
            src: ["malek2006"],
            city: [{ rate: [1 / 85, 1 / 67], per: 1 }],
          },
        ],
      },
    ],
  },
  {
    id: "covid",
    title: "Heart inflammation: the COVID-19 shot and COVID-19",
    grids: [
      {
        who: "10,000 boys 12 to 17 after dose 2 of an mRNA COVID-19 vaccine",
        kind: "harm",
        marks: [
          {
            // 26.7 per 100,000 = 2.67 per 10,000.
            per10k: [2.67, 2.67],
            lead: "About 3",
            short: "had heart inflammation within 21 days",
            text: "had heart inflammation (myocarditis) within 21 days: 26.7 per 100,000. In boys 5 to 11, the same records found none after dose 2.",
            src: ["block2022"],
            city: [{ rate: [26.7, 26.7], per: 100_000 }],
          },
        ],
      },
      {
        who: "10,000 boys 12 to 17 after COVID-19 infection, in the same health records",
        kind: "harm",
        marks: [
          {
            // 59.0 per 100,000 = 5.9 per 10,000.
            per10k: [5.9, 5.9],
            lead: "About 6",
            short: "had heart inflammation within 21 days",
            text: "had myocarditis within 21 days: 59.0 per 100,000. Counting myocarditis, inflammation of the lining around the heart (pericarditis) or multisystem inflammatory syndrome (MIS) within 42 days, it was 180.0 per 100,000, about 18 in 10,000.",
            src: ["block2022"],
            city: [
              { rate: [59.0, 59.0], per: 100_000, what: "with myocarditis" },
              {
                rate: [180.0, 180.0],
                per: 100_000,
                what: "with any of the three",
              },
            ],
          },
        ],
      },
    ],
  },
];

/**
 * What the city lines mean. Shown under the grids and under the table, since either may be read
 * first.
 */
export const CITY_NOTE = p(
  `Under each number, the same rate is scaled up to a group as big as the whole population of New York City (${NEW_YORK.population.toLocaleString("en-US")} people) and of Albuquerque (${ALBUQUERQUE.population.toLocaleString("en-US")}), from the Census Bureau's estimates for July 1, 2025. They show what a rate means at the size of a city. They are not counts of children in either city, and a rate per dose is counted as one dose per person.`,
  ["censusCities2025"],
  "The city numbers.",
);

export const DOTS_NOTES: Para[] = [
  p(
    "The grids count different groups. The measles disease grids count people who caught measles. The rotavirus disease grid counts all children, because before the vaccine 95% of children caught rotavirus by age 5. The MMR and rotavirus numbers are extra cases caused by the vaccine, above what happens anyway in children that age. The COVID-19 numbers count every case found within 21 days, in the same health records for the shot and the infection.",
    ["pinkRotavirus", "barlow2001", "france2008", "block2022"],
    "Read them as rough comparisons.",
  ),
  p(
    "The vaccine grids count reactions, and a reaction does not always mean a hospital stay. The disease grids count different harms, as each one says: hospital stays, deaths or heart inflammation. Children who had a seizure with fever after MMR were no more likely than other children with febrile seizures to have later seizures or developmental problems.",
    ["barlow2001"],
  ),
  p(
    "CDC's 1 in 5 measles figure covers unvaccinated people of all ages. The grid for children under 5 uses 2024, the only year with a figure for children on CDC's measles data page, and it rests on 120 children.",
    ["cdcMeaslesComplications", "cdcMeaslesCases"],
  ),
  p(
    "The disease grids do not show a child's chance of catching the disease today. That depends on how many people around the child are vaccinated.",
  ),
];

// ---------------------------------------------------------------------------------------------
// Charts. Every number below is one already stated, with the same sources, elsewhere on the page;
// each comment shows how it was worked out from the source's own figure.

/** One reaction on the "how rare" chart, per million doses or children, on a log scale. */
export interface ScaleRow {
  /** RareReaction id, so the row stays tied to the table. */
  id: string;
  label: string;
  sub: string;
  /** Low and high ends per million; the same number twice for a single figure. */
  perMillion: [number, number];
  /** What the chart prints beside the dot. */
  shown: string;
  /** True when the source gives only an upper limit ("up to"). */
  upTo?: boolean;
  /** The source's own rate for the city line, when it is more exact than perMillion. */
  city?: CityRate;
  src: string[];
}

/** The rate a "how rare" row (and the same reaction's table row) scales up to each city. */
export const scaleCity = (r: ScaleRow): CityRate =>
  r.city ?? { rate: r.perMillion, per: 1_000_000, upTo: r.upTo };

export const SCALE_INTRO = p(
  "Each dot is one rare reaction, placed by how often it happens. Each step to the right is 10 times more common, and the right edge is 1 in 1,000.",
);

export const SCALE_ROWS: ScaleRow[] = [
  // 1.31 per million doses.
  {
    id: "anaphylaxis",
    label: "Severe allergic reaction",
    sub: "Any vaccine, per million doses",
    perMillion: [1.31, 1.31],
    shown: "1.3 per million",
    src: ["mcneil2016"],
  },
  // 1 to 2 extra cases per million doses, when studies found a higher risk.
  {
    id: "gbs",
    label: "Guillain-Barré syndrome",
    sub: "Flu vaccine, extra cases per million doses when a higher risk was found",
    perMillion: [1, 2],
    shown: "1 to 2 per million",
    src: ["cdcGbs"],
  },
  // 1 in 100,000 to 1 in 20,000 infants = 10 to 50 per million.
  {
    id: "intussusception",
    label: "Bowel blockage (intussusception)",
    sub: "Rotavirus vaccine, per million babies",
    perMillion: [10, 50],
    shown: "10 to 50 per million",
    src: ["cdcRotavirusSafety"],
  },
  // 1 per 40,000 doses = 25 per million.
  {
    id: "itp",
    label: "Low platelets (ITP)",
    sub: "MMR at 12 to 23 months, per million doses",
    perMillion: [25, 25],
    shown: "25 per million",
    src: ["france2008"],
  },
  // 70.7 (ages 12-15) to 105.9 (ages 16-17) per million second doses, boys.
  {
    id: "myocarditis",
    label: "Heart inflammation (myocarditis)",
    sub: "mRNA COVID-19, boys 12 to 17 after dose 2, per million doses",
    perMillion: [70.7, 105.9],
    shown: "71 to 106 per million",
    src: ["oster2022"],
  },
  // 25 to 34 per 100,000 children = 250 to 340 per million.
  {
    id: "febrileSeizureMmr",
    label: "Seizure with fever",
    sub: "MMR, per million children",
    perMillion: [250, 340],
    shown: "250 to 340 per million",
    src: ["barlow2001"],
  },
  // Up to 30 per 100,000 children = up to 300 per million.
  {
    id: "febrileSeizureFlu",
    label: "Seizure with fever",
    sub: "Flu shot the same day as PCV and DTaP, ages 6 to 23 months, per million children",
    perMillion: [300, 300],
    shown: "up to 300 per million",
    upTo: true,
    src: ["duffy2016"],
  },
  // 1 per 2,300 doses = 435 per million (434.8).
  {
    id: "febrileSeizureMmrv",
    label: "Seizure with fever",
    sub: "MMRV as the first dose, compared with separate shots, per million doses",
    perMillion: [435, 435],
    shown: "435 per million",
    city: { rate: [1, 1], per: 2_300 },
    src: ["klein2010"],
  },
];

/** For scale, at the right edge of the chart: measles hospital stays, which fall far past it. */
export const SCALE_MEASLES = p(
  `For comparison, about 1 in 5 unvaccinated people in the US who catch measles is hospitalized. That is 200,000 per million, about 200 times past the right edge of this chart. It counts people who caught measles, not doses, so it is a rough comparison. ${citySentence([{ rate: [1, 1], per: 5 }])}`,
  ["cdcMeaslesComplications", "censusCities2025"],
);

/** One pair of bars from a study that measured the vaccine and the disease in the same people. */
export interface PairChart {
  id: string;
  title: string;
  /** Who and where, and what the two numbers count. */
  sub: string;
  unit: string;
  /** What the values are out of, for the city lines: 100,000 or 1,000,000. */
  per: number;
  bars: { label: string; value: number; shown: string }[];
  src: string[];
}

export const PAIRS_INTRO = p(
  "Two of the reactions were measured in the same study as the disease, in the same people. These are the fairest comparisons on the page.",
);

export const PAIRS: PairChart[] = [
  {
    id: "myocarditis",
    title: "Heart inflammation (myocarditis) in boys 12 to 17",
    sub: "Same US health records, within 21 days of each",
    unit: "per 100,000 boys",
    per: 100_000,
    bars: [
      {
        label: "After dose 2 of an mRNA COVID-19 vaccine",
        value: 26.7,
        shown: "26.7",
      },
      { label: "After COVID-19 infection", value: 59.0, shown: "59.0" },
    ],
    src: ["block2022"],
  },
  {
    id: "gbs",
    title: "Guillain-Barré syndrome hospital admissions",
    sub: "Ontario, Canada, all ages, 1993-2011. The flu number counts health care visits for flu.",
    unit: "per million",
    per: 1_000_000,
    bars: [
      { label: "After a flu vaccination", value: 1.03, shown: "1.03" },
      {
        label: "After a health care visit for flu",
        value: 17.2,
        shown: "17.2",
      },
    ],
    src: ["kwong2013"],
  },
];

/** One bar of the "what the vaccines changed" chart. */
export interface DeclineRow {
  disease: string;
  /** What fell, in plain words. */
  measure: string;
  /** Percent drop; a "more than" figure is drawn at its lower end. */
  percent: number;
  shown: string;
  src: string[];
}

export const DECLINES_INTRO = p(
  'How much each disease fell in the US after its vaccine. Each bar measures something a little different, as its label says. A "more than" figure is drawn at its lower end.',
);

/** The same figures as the "US since" column of DISEASES. */
export const DECLINES: DeclineRow[] = [
  {
    disease: "Hib",
    measure: "cases",
    percent: 99,
    shown: "more than 99%",
    src: ["pinkHib"],
  },
  {
    disease: "Mumps",
    measure: "cases a year",
    percent: 99,
    shown: "more than 99%",
    src: ["pinkMumps"],
  },
  {
    disease: "Measles",
    measure: "cases",
    percent: 95,
    shown: "more than 95%",
    src: ["pinkMeasles"],
  },
  {
    disease: "Chickenpox",
    measure: "hospital stays",
    percent: 93,
    shown: "93%",
    src: ["pinkVaricella"],
  },
  {
    disease: "Pneumococcus",
    measure: "serious disease from the PCV13 strains, children",
    percent: 90,
    shown: "90%",
    src: ["pinkPneumococcal"],
  },
  // 9.6 per 100,000 in 1982 to 1.0 in 2018 = 89.6%.
  {
    disease: "Hepatitis B",
    measure: "new cases per 100,000 people, 1982 to 2018",
    percent: 90,
    shown: "about 90%",
    src: ["pinkHepB"],
  },
  {
    disease: "HPV",
    measure: "infection with types 6, 11, 16 and 18, females 14 to 19",
    percent: 86,
    shown: "86%",
    src: ["pinkHpv"],
  },
];

export const DECLINES_AFTER = p(
  "Three more have all but disappeared: the last US polio case caught from wild virus was in 1979, the US had 14 diphtheria cases from 1996 to 2018, and rubella stopped spreading in the US in 2004.",
  ["pinkPolio", "pinkDiphtheria", "cdcSurvRubella"],
);

/** US measles cases by year, from CDC's measles cases page. */
export const MEASLES_YEARS: { year: string; cases: number; note?: string }[] = [
  { year: "2024", cases: 285 },
  { year: "2025", cases: 2289 },
  { year: "2026", cases: 9210, note: "as of December 17" },
];
export const MEASLES_YEARS_SRC = ["cdcMeaslesCases"];

export const VICP_CHART_INTRO = p(
  "Compensated claims per million doses distributed, by vaccine, for claims filed from 2006 through 2024. These are all ages, and a compensated claim is not proof that the vaccine caused the injury (see above).",
);

/** One cell of the disease table: its text and the sources for it. */
export interface Cell {
  text: string;
  src?: string[];
}

export interface DiseaseRow {
  disease: string;
  /** What the disease can do to a child who catches it. */
  does: Cell;
  /** US numbers from before the vaccine. */
  before: Cell;
  /** US numbers since the vaccine. */
  since: Cell;
}

export const DISEASES_INTRO = p(
  "Each row comes from that disease's chapter of CDC's reference book on vaccine-preventable diseases (the Pink Book) unless another source is cited.",
);

export const DISEASES: DiseaseRow[] = [
  {
    disease: "Measles",
    does: {
      text: "Pneumonia in up to 1 in 20 children, ear infections in about 1 in 10, brain swelling (encephalitis) in about 1 in 1,000, and death in nearly 1 to 3 of every 1,000 infected children. Of people who had measles in the US in 1989-1991, 7 to 11 in 100,000 were estimated to be at risk of SSPE, a fatal brain disease that appears years later.",
      src: ["cdcMeaslesComplications"],
    },
    before: {
      text: "About 500,000 reported cases and 500 reported deaths a year before 1963, out of an estimated 3 to 4 million cases a year. CDC estimates 48,000 people were hospitalized each year.",
      src: ["pinkMeasles", "cdcMeaslesCases"],
    },
    since: {
      text: "Cases fell more than 95%. 2,289 cases in 2025, and 9,210 in 2026 as of December 17.",
      src: ["pinkMeasles", "cdcMeaslesCases"],
    },
  },
  {
    disease: "Whooping cough (pertussis)",
    does: {
      text: "Pneumonia in 13.2% of reported cases and 18.6% of babies under 6 months (2000-2017). Babies under 2 months accounted for 84% of the 307 pertussis deaths reported in those years.",
      src: ["pinkPertussis"],
    },
    before: {
      text: "More than 200,000 reported cases a year before the vaccine arrived in the 1940s.",
      src: ["pinkPertussis"],
    },
    since: {
      text: "From 2000 to 2017, an average of 1,122 hospital stays and 15 deaths a year in babies under 1.",
      src: ["pinkPertussis"],
    },
  },
  {
    disease: "Rotavirus",
    does: {
      text: "Watery diarrhea that can become severe, with fever, vomiting and dehydration. The first infection after 3 months of age is usually the worst.",
      src: ["pinkRotavirus"],
    },
    before: {
      text: "Each year in children under 5: 410,000 doctor visits, more than 200,000 emergency visits, 55,000 to 70,000 hospital stays, and 20 to 60 deaths.",
      src: ["pinkRotavirus"],
    },
    since: {
      text: "About 45,000 hospital stays a year prevented (2007-2011).",
      src: ["pinkRotavirus"],
    },
  },
  {
    disease: "Chickenpox (varicella)",
    does: {
      text: "Skin infections, pneumonia and, rarely, low platelets. Brain swelling (encephalitis) in about 1 in 50,000 unvaccinated children, and death in about 1 in 100,000 children ages 1 to 14 who get it.",
      src: ["pinkVaricella"],
    },
    before: {
      text: "About 4 million cases and 10,500 hospital stays a year.",
      src: ["pinkVaricella"],
    },
    since: {
      text: "Hospital stays down 93% and deaths down 94%.",
      src: ["pinkVaricella"],
    },
  },
  {
    disease: "Hib",
    does: {
      text: "Meningitis in 50% to 65% of cases before the vaccine. 3% to 6% of people who get it die, and 15% to 30% of survivors have hearing loss or other nerve damage.",
      src: ["pinkHib"],
    },
    before: {
      text: "About 20,000 cases a year, mostly in children under 5.",
      src: ["pinkHib"],
    },
    since: {
      text: "Down more than 99%.",
      src: ["pinkHib"],
    },
  },
  {
    disease: "Pneumococcus",
    does: {
      text: "Blood infection, pneumonia and ear infections. It is the leading cause of bacterial meningitis in children under 5.",
      src: ["pinkPneumococcal"],
    },
    before: {
      text: "About 17,000 serious (invasive) cases a year in children under 5, including about 700 with meningitis, and about 200 deaths.",
      src: ["pinkPneumococcal"],
    },
    since: {
      text: "Serious disease from the strains in PCV13 down 90% in children.",
      src: ["pinkPneumococcal"],
    },
  },
  {
    disease: "Hepatitis B",
    does: {
      text: "Up to 90% of babies infected at birth, and 30% to 50% of children infected at ages 1 to 5, stay infected for life. About 25% of people infected for life as children die early of cirrhosis or liver cancer.",
      src: ["pinkHepB"],
    },
    before: {
      text: "9.6 new cases per 100,000 people in 1982 (all ages).",
      src: ["pinkHepB"],
    },
    since: {
      text: "1.0 per 100,000 in 2018, a drop of about 90%. People 19 and younger now have the lowest rate, 0.02 per 100,000.",
      src: ["pinkHepB"],
    },
  },
  {
    disease: "Polio",
    does: {
      text: "About 70% of infected children have no symptoms, and fewer than 1% are paralyzed. Of those paralyzed, 2% to 5% of children and 15% to 30% of teens and adults die.",
      src: ["pinkPolio"],
    },
    before: {
      text: "More than 21,000 cases of paralysis in 1952.",
      src: ["pinkPolio"],
    },
    since: {
      text: "The last polio case caught from wild virus in the US was in 1979.",
      src: ["pinkPolio"],
    },
  },
  {
    disease: "Diphtheria",
    does: {
      text: "A membrane in the throat that can block breathing. 5% to 10% of people who get it die.",
      src: ["pinkDiphtheria"],
    },
    before: {
      text: "100,000 to 200,000 cases and 13,000 to 15,000 deaths a year in the 1920s.",
      src: ["pinkDiphtheria"],
    },
    since: {
      text: "14 cases from 1996 to 2018.",
      src: ["pinkDiphtheria"],
    },
  },
  {
    disease: "Tetanus",
    does: {
      text: "Lockjaw and muscle spasms across the body, including spasms that interfere with breathing. About 11% of recent US cases died.",
      src: ["pinkTetanus"],
    },
    before: {
      text: "500 to 600 reported cases a year in the late 1940s, when the vaccine became routine for children.",
      src: ["pinkTetanus"],
    },
    since: {
      text: "About 29 cases a year (2009-2018). Of 233 cases from 2001 to 2008, only 7 (3%) had a complete tetanus series.",
      src: ["pinkTetanus"],
    },
  },
  {
    disease: "Mumps",
    does: {
      text: "Swollen testicles in about 30% of unvaccinated males after puberty, and hearing loss in up to 4% of unvaccinated people.",
      src: ["pinkMumps"],
    },
    before: {
      text: "About 152,000 reported cases in 1968.",
      src: ["pinkMumps"],
    },
    since: {
      text: "More than 99% fewer cases a year.",
      src: ["pinkMumps"],
    },
  },
  {
    disease: "Rubella",
    does: {
      text: "Usually mild in children, with bleeding problems in about 1 in 3,000 cases. Infection early in pregnancy can cause deafness, eye problems such as cataracts, and heart defects in the baby (congenital rubella syndrome).",
      src: ["pinkRubella"],
    },
    before: {
      text: "The 1964-1965 epidemic: an estimated 12.5 million cases, 20,000 babies born with congenital rubella syndrome, and 2,100 newborn deaths.",
      src: ["cdcSurvRubella"],
    },
    since: {
      text: "Rubella stopped spreading in the US in 2004. A median of 6 cases a year were reported from 2005 to 2022.",
      src: ["cdcSurvRubella"],
    },
  },
  {
    disease: "Meningococcus",
    does: {
      text: "10% to 15% of people who get it die, even with antibiotics. Up to 20% of survivors have permanent harm such as hearing loss, nerve damage or loss of a limb.",
      src: ["pinkMeningococcal"],
    },
    before: {
      text: "CDC's reference gives no count from before the vaccines.",
    },
    since: {
      text: "Cases fell for about 20 years after a peak in the late 1990s (329 in 2018), but have risen sharply since 2021: 463 cases in 2025 (preliminary), with much of the rise from serogroup Y.",
      src: ["pinkMeningococcal", "cdcMeningococcalSurv"],
    },
  },
  {
    disease: "HPV",
    does: {
      text: "Cancers of the cervix, throat, anus, vagina, vulva and penis, years after infection. On average, 43,999 HPV-linked cancers are reported in the US each year (24,886 in females, 19,113 in males), counting all HPV types.",
      src: ["pinkHpv"],
    },
    before: {
      text: "CDC's reference gives no count of infections from before the vaccine.",
    },
    since: {
      text: "Within about 10 years of the vaccine, infection with HPV types 6, 11, 16 and 18 fell 86% in females 14-19 and 71% in females 20-24.",
      src: ["pinkHpv"],
    },
  },
];

export const DISEASES_AFTER = p(
  "The before-the-vaccine numbers come from different decades and count different things: reported cases, estimated cases or hospital stays. They show the scale of each disease, not a precise comparison with today.",
);

export const RECENT_INTRO = p(
  "These are recent US numbers. They show what happens now, with modern hospitals, when children are not protected.",
);

export const RECENT: Para[] = [
  p(
    "CDC counted 9,210 cases and 44 new outbreaks in 2026 as of December 17, up from 2,289 cases in 2025. CDC lists 22 measles-associated deaths in 2026 as of its December 18 update, counted under the national case definition. In 2024, 40% of the 285 people with measles were hospitalized (52% of children under 5), and 89% were unvaccinated or had unknown vaccination status.",
    ["cdcMeaslesCases"],
    "Measles.",
  ),
  p(
    "CDC counted 290 children who died of flu in the 2024-25 season as of February 14, 2026, the most in one season since reporting began in 2004, outside the 2009-10 pandemic. In CDC's report on the first 280 of them, the median age was 7, 44% had no underlying medical condition, and 89% of the 208 eligible children with known vaccination status were not fully vaccinated. As of CDC's December 18, 2026 report, 206 children had died in the 2025-26 season, and 25 so far in the 2026-27 season.",
    ["cdcBurden2425", "reinhart2025", "fluview2026w49"],
    "Flu.",
  ),
  p(
    "In surveillance sites in 7 US states from 2016 to 2024, 4% of people with pertussis were hospitalized, but 62% of babies under 2 months were. Of those hospitalized babies, 39% needed intensive care and 88% had no underlying medical condition. Seven hospitalized patients died: 3 babies under 1 year and 4 adults over 60. Among children 2 months to 17 years, not being up to date on pertussis vaccines was linked to 2.4 times the risk of hospitalization.",
    ["rosenblum2026"],
    "Whooping cough.",
  ),
  p(
    "From July 2025 to June 2026, babies under 6 months had a COVID-19 hospital rate of 173.3 per 100,000, second only to adults 75 and older. Babies under 12 months had an RSV hospital rate of 790.2 per 100,000. Provisional counts found 31 COVID-19 and 34 RSV deaths in children.",
    ["winn2026"],
    "COVID-19 and RSV in babies.",
  ),
];

// ---------------------------------------------------------------------------------------------
// Sources, numbered in this order on the page

export const SOURCES: Source[] = [
  {
    id: "cdcSideEffects",
    cite: "CDC",
    title: "Possible Side Effects from Vaccines",
    date: "July 31, 2024",
    url: "https://www.cdc.gov/vaccines/basics/possible-side-effects.html",
  },
  {
    id: "cdcBeforeAfter",
    cite: "CDC",
    title: "Before, During, and After Shots",
    date: "August 9, 2024",
    url: "https://www.cdc.gov/vaccines-children/before-during-after-shots/index.html",
  },
  {
    id: "cdcAdverseReactions",
    cite: "CDC, General Best Practice Guidelines for Immunization",
    title: "Preventing and Managing Adverse Reactions",
    date: "July 25, 2024",
    url: "https://www.cdc.gov/vaccines/hcp/imz-best-practices/preventing-managing-adverse-reactions.html",
  },
  {
    id: "aapSideEffects",
    cite: "American Academy of Pediatrics, HealthyChildren.org",
    title: "What Vaccine Side Effects Should Concern Me?",
    date: "Undated; adapted from a 2006 AAP book",
    url: "https://www.healthychildren.org/English/safety-prevention/immunizations/Pages/Vaccine-Side-Effects.aspx",
  },
  {
    id: "mcneil2016",
    cite: "McNeil MM, et al. J Allergy Clin Immunol.",
    title: "Risk of anaphylaxis after vaccination in children and adults",
    date: "March 2016",
    pmid: "26452420",
    doi: "10.1016/j.jaci.2015.07.048",
    url: "https://doi.org/10.1016/j.jaci.2015.07.048",
  },
  {
    id: "barlow2001",
    cite: "Barlow WE, et al. N Engl J Med.",
    title:
      "The risk of seizures after receipt of whole-cell pertussis or measles, mumps, and rubella vaccine",
    date: "August 30, 2001",
    pmid: "11547719",
    doi: "10.1056/NEJMoa003077",
    url: "https://doi.org/10.1056/NEJMoa003077",
  },
  {
    id: "klein2010",
    cite: "Klein NP, et al. Pediatrics.",
    title:
      "Measles-mumps-rubella-varicella combination vaccine and the risk of febrile seizures",
    date: "July 2010",
    pmid: "20587679",
    doi: "10.1542/peds.2010-0665",
    url: "https://doi.org/10.1542/peds.2010-0665",
  },
  {
    id: "duffy2016",
    cite: "Duffy J, et al. Pediatrics.",
    title: "Febrile Seizure Risk After Vaccination in Children 6 to 23 Months",
    date: "July 2016",
    pmid: "27273711",
    doi: "10.1542/peds.2016-0320",
    url: "https://doi.org/10.1542/peds.2016-0320",
  },
  {
    id: "fdaFluSeizureLabel2026",
    cite: "US Food and Drug Administration (CBER)",
    title:
      "Safety labeling change notification for Fluzone (letter to Sanofi Pasteur; FDA sent similar letters to other flu vaccine makers)",
    date: "January 9, 2026",
    url: "https://www.fda.gov/media/190543/download",
  },
  {
    id: "lloyd2025",
    cite: "Lloyd PC, et al. Vaccine.",
    title:
      "Safety monitoring of health outcomes following influenza vaccination during the 2023-2024 season among U.S. Commercially-insured individuals aged 6 months through 64 years: Self-controlled case series analyses",
    date: "September 17, 2025",
    pmid: "40845790",
    doi: "10.1016/j.vaccine.2025.127614",
    url: "https://doi.org/10.1016/j.vaccine.2025.127614",
  },
  {
    id: "aapFlu2627",
    cite: "AAP Committee on Infectious Diseases. Pediatrics. 2026;158(5):e2026078778.",
    title:
      "Recommendations for prevention and control of influenza in children, 2026–2027: policy statement",
    date: "November 2026 (online August 10, 2026)",
    pmid: "42572140",
    doi: "10.1542/peds.2026-078778",
    url: "https://doi.org/10.1542/peds.2026-078778",
  },
  {
    id: "cdcRotavirusSafety",
    cite: "CDC",
    title: "Rotavirus Vaccine Safety",
    date: "December 20, 2024",
    url: "https://www.cdc.gov/vaccine-safety/vaccines/rotavirus.html",
  },
  {
    id: "france2008",
    cite: "France EK, et al. Pediatrics.",
    title:
      "Risk of immune thrombocytopenic purpura after measles-mumps-rubella immunization in children",
    date: "March 2008",
    pmid: "18310189",
    doi: "10.1542/peds.2007-1578",
    url: "https://doi.org/10.1542/peds.2007-1578",
  },
  {
    id: "oster2022",
    cite: "Oster ME, et al. JAMA.",
    title:
      "Myocarditis Cases Reported After mRNA-Based COVID-19 Vaccination in the US From December 2020 to August 2021",
    date: "January 25, 2022",
    pmid: "35076665",
    doi: "10.1001/jama.2021.24110",
    url: "https://doi.org/10.1001/jama.2021.24110",
  },
  {
    id: "cdcGbs",
    cite: "CDC",
    title: "Guillain-Barré Syndrome (GBS) and Vaccines",
    date: "December 20, 2024",
    url: "https://www.cdc.gov/vaccine-safety/about/guillain-barre.html",
  },
  {
    id: "injuryTable",
    cite: "Code of Federal Regulations, 42 CFR 100.3 (eCFR)",
    title: "Vaccine Injury Table",
    date: "Current as of October 22, 2026",
    url: "https://www.ecfr.gov/current/title-42/chapter-I/subchapter-J/part-100/section-100.3",
  },
  {
    id: "aapFebrileSeizures",
    cite: "American Academy of Pediatrics, HealthyChildren.org",
    title: "Febrile Seizures",
    date: "Updated December 5, 2025",
    url: "https://www.healthychildren.org/English/health-issues/conditions/fever/Pages/Febrile-Seizures.aspx",
  },
  {
    id: "cdcSeizure",
    cite: "CDC",
    title: "First Aid for Seizures",
    date: "Last reviewed February 8, 2024; updated May 15, 2024",
    url: "https://www.cdc.gov/epilepsy/first-aid-for-seizures/index.html",
  },
  {
    id: "aapWhereToGo",
    cite: "American Academy of Pediatrics, HealthyChildren.org",
    title: "Urgent Care, ER or Pediatrician? A Parent Guide",
    date: "Updated May 14, 2026",
    url: "https://www.healthychildren.org/English/family-life/health-management/Pages/Urgent-Care-ER-or-Pediatrician-A-Parent-Guide.aspx",
  },
  {
    id: "cdcRotavirusVaccination",
    cite: "CDC",
    title: "Rotavirus Vaccination",
    date: "July 19, 2024",
    url: "https://www.cdc.gov/rotavirus/vaccines/index.html",
  },
  {
    id: "sadigh2015",
    cite: "Sadigh G, et al. AJR Am J Roentgenol.",
    title:
      "Meta-analysis of Air Versus Liquid Enema for Intussusception Reduction in Children",
    date: "November 2015",
    pmid: "26496576",
    doi: "10.2214/AJR.14.14060",
    url: "https://doi.org/10.2214/AJR.14.14060",
  },
  {
    id: "aapItp",
    cite: "American Academy of Pediatrics, HealthyChildren.org",
    title:
      "Immune Thrombocytopenia (ITP) in Children: FAQs About This Bleeding Disorder",
    date: "Updated December 8, 2025",
    url: "https://www.healthychildren.org/English/health-issues/conditions/chronic/Pages/immune-thrombocytopenia-itp-in-children-what-to-know-about-this-bleeding-disorder.aspx",
  },
  {
    id: "cdcCovidSafety",
    cite: "CDC",
    title: "Safety Considerations for COVID-19 Vaccines",
    date: "September 23, 2026",
    url: "https://www.cdc.gov/covid/hcp/vaccine-considerations/safety-considerations.html",
  },
  {
    id: "kracalik2022",
    cite: "Kracalik I, et al. Lancet Child Adolesc Health.",
    title:
      "Outcomes at least 90 days since onset of myocarditis after mRNA COVID-19 vaccination in adolescents and young adults in the USA: a follow-up surveillance study",
    date: "November 2022; corrections December 2022 and January 2023 (figure labels only)",
    pmid: "36152650",
    doi: "10.1016/S2352-4642(22)00244-9",
    url: "https://doi.org/10.1016/S2352-4642(22)00244-9",
  },
  {
    id: "romanson2026",
    cite: "Romanson B, et al. Drug Saf.",
    title:
      "Safety Monitoring of COVID-19 Vaccines in the Vaccine Adverse Event Reporting System (VAERS): United States, August 22, 2024-July 4, 2025",
    date: "December 2026",
    pmid: "42828645",
    doi: "10.1007/s40264-026-01709-y",
    url: "https://doi.org/10.1007/s40264-026-01709-y",
  },
  {
    id: "vaersAbout",
    cite: "VAERS (CDC and FDA)",
    title: "About VAERS",
    date: "Undated; read November 20, 2026",
    url: "https://vaers.hhs.gov/about.html",
  },
  {
    id: "cdcVaers",
    cite: "CDC",
    title: "About the Vaccine Adverse Event Reporting System (VAERS)",
    date: "April 17, 2026",
    url: "https://www.cdc.gov/vaccine-safety-systems/vaers/index.html",
  },
  {
    id: "vaersFaq",
    cite: "VAERS (CDC and FDA)",
    title: "Frequently Asked Questions",
    date: "Undated; read November 20, 2026",
    url: "https://vaers.hhs.gov/faq.html",
  },
  {
    id: "vaersGuide",
    cite: "VAERS (CDC and FDA)",
    title: "Guide to Interpreting VAERS Data",
    date: "Undated; read November 20, 2026",
    url: "https://vaers.hhs.gov/data/dataguide.html",
  },
  {
    id: "miller2020",
    cite: "Miller ER, et al. Vaccine.",
    title:
      "The reporting sensitivity of the Vaccine Adverse Event Reporting System (VAERS) for anaphylaxis and for Guillain-Barré syndrome",
    date: "November 3, 2020",
    pmid: "33039207",
    doi: "10.1016/j.vaccine.2020.09.072",
    url: "https://doi.org/10.1016/j.vaccine.2020.09.072",
  },
  {
    id: "moro2026",
    cite: "Moro PL, et al. J Pediatr.",
    title:
      "Safety of 20-Valent Pneumococcal Conjugate Vaccine (PCV20) in Children in the Vaccine Adverse Event Reporting System",
    date: "October 2026",
    pmid: "42386124",
    doi: "10.1016/j.jpeds.2026.115213",
    url: "https://doi.org/10.1016/j.jpeds.2026.115213",
  },
  {
    id: "anyalechi2026",
    cite: "Anyalechi EG, et al. Vaccine.",
    title:
      "Safety of seasonal inactivated influenza vaccines in children 6 months-17 years of age in the Vaccine Adverse Events Reporting System (VAERS) 2018-2023: before, during, and after the COVID-19 pandemic public health emergency",
    date: "May 10, 2026",
    pmid: "41990612",
    doi: "10.1016/j.vaccine.2026.128569",
    url: "https://doi.org/10.1016/j.vaccine.2026.128569",
  },
  {
    id: "moro2022",
    cite: "Moro PL, et al. J Infect Dis.",
    title:
      "Safety Surveillance of Varicella Vaccines in the Vaccine Adverse Event Reporting System, United States, 2006-2020",
    date: "October 21, 2022",
    pmid: "36265846",
    doi: "10.1093/infdis/jiac306",
    url: "https://doi.org/10.1093/infdis/jiac306",
  },
  {
    id: "shimabukuro2019",
    cite: "Shimabukuro TT, et al. Pediatrics.",
    title: "Safety of the 9-Valent Human Papillomavirus Vaccine",
    date: "December 2019",
    pmid: "31740500",
    doi: "10.1542/peds.2019-1791",
    url: "https://doi.org/10.1542/peds.2019-1791",
  },
  {
    id: "moro2018",
    cite: "Moro PL, et al. Pediatrics.",
    title:
      "Safety Surveillance of Diphtheria and Tetanus Toxoids and Acellular Pertussis (DTaP) Vaccines",
    date: "July 2018",
    pmid: "29866795",
    doi: "10.1542/peds.2017-4171",
    url: "https://doi.org/10.1542/peds.2017-4171",
  },
  {
    id: "haber2018",
    cite: "Haber P, et al. Vaccine.",
    title:
      "Safety of currently licensed hepatitis B surface antigen vaccines in the United States, Vaccine Adverse Event Reporting System (VAERS), 2005-2015",
    date: "January 25, 2018",
    pmid: "29241647",
    doi: "10.1016/j.vaccine.2017.11.079",
    url: "https://doi.org/10.1016/j.vaccine.2017.11.079",
  },
  {
    id: "hrsaVicpReport",
    cite: "HRSA",
    title:
      "National Vaccine Injury Compensation Program Data Report (data Oct. 1, 1988 to Dec. 1, 2026)",
    date: "Updated December 1, 2026",
    url: "https://www.hrsa.gov/sites/default/files/hrsa/vicp/vicp-stats-12-01-26.pdf",
  },
  {
    id: "hrsaCovered",
    cite: "HRSA",
    title: "Covered Vaccines",
    date: "Reviewed December 2026",
    url: "https://www.hrsa.gov/vaccine-compensation/covered-vaccines",
  },
  {
    id: "hrsaEligible",
    cite: "HRSA",
    title: "Eligibility",
    date: "Reviewed October 2026",
    url: "https://www.hrsa.gov/vaccine-compensation/eligible",
  },
  {
    id: "usc300aa16",
    cite: "United States Code, 42 U.S.C. 300aa-16 (Legal Information Institute)",
    title: "Limitations of actions",
    date: "Read November 20, 2026",
    url: "https://www.law.cornell.edu/uscode/text/42/300aa-16",
  },
  {
    id: "hrsaHowToFile",
    cite: "HRSA",
    title: "How to File a Petition",
    date: "Reviewed November 2026",
    url: "https://www.hrsa.gov/vaccine-compensation/how-to-file",
  },
  {
    id: "hrsaVicp",
    cite: "HRSA",
    title: "National Vaccine Injury Compensation Program",
    date: "Read November 20, 2026",
    url: "https://www.hrsa.gov/vaccine-compensation",
  },
  {
    id: "pinkMeasles",
    cite: "CDC, Pink Book",
    title: "Chapter 13: Measles",
    date: "April 24, 2024",
    url: "https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-13-measles.html",
  },
  {
    id: "pinkVaricella",
    cite: "CDC, Pink Book",
    title: "Chapter 22: Varicella",
    date: "May 9, 2024",
    url: "https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-22-varicella.html",
  },
  {
    id: "cdcMeaslesComplications",
    cite: "CDC",
    title: "Measles Symptoms and Complications",
    date: "Updated August 5, 2026",
    url: "https://www.cdc.gov/measles/signs-symptoms/index.html",
  },
  {
    id: "pinkInfluenza",
    cite: "CDC, Pink Book",
    title: "Chapter 12: Influenza",
    date: "April 1, 2024",
    url: "https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-12-influenza.html",
  },
  {
    id: "reinhart2025",
    cite: "Reinhart K, et al. MMWR Morb Mortal Wkly Rep.",
    title:
      "Influenza-associated pediatric deaths, United States, 2024-25 influenza season",
    date: "September 25, 2025",
    pmid: "40996933",
    doi: "10.15585/mmwr.mm7436a2",
    url: "https://doi.org/10.15585/mmwr.mm7436a2",
  },
  {
    id: "cdcBurden2425",
    cite: "CDC",
    title:
      "2024-2025 influenza season summary: severity, disease burden, and burden prevented",
    date: "Updated March 12, 2026",
    url: "https://www.cdc.gov/flu-burden/php/data-vis-vac/2024-2025-prevented.html",
  },
  {
    id: "malek2006",
    cite: "Malek MA, et al. Pediatrics.",
    title:
      "Diarrhea- and rotavirus-associated hospitalizations among children less than 5 years of age: United States, 1997 and 2000",
    date: "June 2006",
    pmid: "16740827",
    doi: "10.1542/peds.2005-2351",
    url: "https://doi.org/10.1542/peds.2005-2351",
  },
  {
    id: "pinkRotavirus",
    cite: "CDC, Pink Book",
    title: "Chapter 19: Rotavirus",
    date: "April 25, 2024",
    url: "https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-19-rotavirus.html",
  },
  {
    id: "pinkRubella",
    cite: "CDC, Pink Book",
    title: "Chapter 20: Rubella",
    date: "April 25, 2024",
    url: "https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-20-rubella.html",
  },
  {
    id: "block2022",
    cite: "Block JP, et al. MMWR Morb Mortal Wkly Rep.",
    title:
      "Cardiac complications after SARS-CoV-2 infection and mRNA COVID-19 vaccination, PCORnet, United States, January 2021-January 2022",
    date: "April 8, 2022",
    pmid: "35389977",
    doi: "10.15585/mmwr.mm7114e1",
    url: "https://doi.org/10.15585/mmwr.mm7114e1",
  },
  {
    id: "kwong2013",
    cite: "Kwong JC, et al. Lancet Infect Dis.",
    title:
      "Risk of Guillain-Barré syndrome after seasonal influenza vaccination and influenza health-care encounters: a self-controlled study",
    date: "September 2013",
    pmid: "23810252",
    doi: "10.1016/S1473-3099(13)70104-X",
    url: "https://doi.org/10.1016/S1473-3099(13)70104-X",
  },
  {
    id: "cdcMeaslesCases",
    cite: "CDC",
    title: "Measles Cases and Outbreaks",
    date: "Updated December 18, 2026",
    url: "https://www.cdc.gov/measles/data-research/index.html",
  },
  {
    id: "pinkPertussis",
    cite: "CDC, Pink Book",
    title: "Chapter 16: Pertussis",
    date: "April 12, 2024",
    url: "https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-16-pertussis.html",
  },
  {
    id: "pinkHib",
    cite: "CDC, Pink Book",
    title: "Chapter 8: Haemophilus influenzae",
    date: "May 21, 2024",
    url: "https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-8-haemophilus-influenzae.html",
  },
  {
    id: "pinkPneumococcal",
    cite: "CDC, Pink Book",
    title: "Chapter 17: Pneumococcal Disease",
    date: "May 1, 2024",
    url: "https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-17-pneumococcal-disease.html",
  },
  {
    id: "pinkHepB",
    cite: "CDC, Pink Book",
    title: "Chapter 10: Hepatitis B",
    date: "May 9, 2024",
    url: "https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-10-hepatitis-b.html",
  },
  {
    id: "pinkPolio",
    cite: "CDC, Pink Book",
    title: "Chapter 18: Poliomyelitis",
    date: "May 1, 2024",
    url: "https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-18-poliomyelitis.html",
  },
  {
    id: "pinkDiphtheria",
    cite: "CDC, Pink Book",
    title: "Chapter 7: Diphtheria",
    date: "April 23, 2024",
    url: "https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-7-diphtheria.html",
  },
  {
    id: "pinkTetanus",
    cite: "CDC, Pink Book",
    title: "Chapter 21: Tetanus",
    date: "April 25, 2024",
    url: "https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-21-tetanus.html",
  },
  {
    id: "pinkMumps",
    cite: "CDC, Pink Book",
    title: "Chapter 15: Mumps",
    date: "May 1, 2024",
    url: "https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-15-mumps.html",
  },
  {
    id: "cdcSurvRubella",
    cite: "CDC, Manual for the Surveillance of Vaccine-Preventable Diseases",
    title: "Chapter 14: Rubella",
    date: "January 28, 2025",
    url: "https://www.cdc.gov/surv-manual/php/table-of-contents/chapter-14-rubella.html",
  },
  {
    id: "pinkMeningococcal",
    cite: "CDC, Pink Book",
    title: "Chapter 14: Meningococcal Disease",
    date: "April 25, 2024",
    url: "https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-14-meningococcal-disease.html",
  },
  {
    id: "cdcMeningococcalSurv",
    cite: "CDC",
    title: "Meningococcal Disease Surveillance and Trends",
    date: "Updated October 27, 2026",
    url: "https://www.cdc.gov/meningococcal/php/surveillance/index.html",
  },
  {
    id: "pinkHpv",
    cite: "CDC, Pink Book",
    title: "Chapter 11: Human Papillomavirus",
    date: "April 23, 2024",
    url: "https://www.cdc.gov/pinkbook/hcp/table-of-contents/chapter-11-human-papillomavirus.html",
  },
  {
    id: "fluview2026w49",
    cite: "CDC, FluView",
    title:
      "Weekly US Influenza Surveillance Report: Key Updates for Week 49, ending December 12, 2026",
    date: "December 18, 2026",
    url: "https://www.cdc.gov/fluview/surveillance/2026-week-49.html",
  },
  {
    id: "rosenblum2026",
    cite: "Rosenblum HG, et al. MMWR Morb Mortal Wkly Rep.",
    title: "Severe pertussis, United States, 2016-2024",
    date: "December 10, 2026",
    pmid: "43165479",
    doi: "10.15585/mmwr.mm7548a3",
    url: "https://doi.org/10.15585/mmwr.mm7548a3",
  },
  {
    id: "winn2026",
    cite: "Winn AK, et al. MMWR Morb Mortal Wkly Rep.",
    title: "Respiratory virus activity, United States, July 2025-June 2026",
    date: "November 19, 2026",
    pmid: "43056279",
    doi: "10.15585/mmwr.mm7545a2",
    url: "https://doi.org/10.15585/mmwr.mm7545a2",
  },
  {
    id: "censusCities2025",
    cite: "US Census Bureau",
    title:
      "City and Town Population Totals: 2020-2025 (Vintage 2025 estimates for July 1, 2025)",
    date: "May 14, 2026",
    url: "https://www.census.gov/data/datasets/time-series/demo/popest/2020s-total-cities-and-towns.html",
  },
];
