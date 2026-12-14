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
// Phase 2 (what happens without the vaccine) will fill RareReaction.withoutVaccine. Each comparison
// should use the same unit and years as the reaction it sits beside, with its own sources.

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

export const OPENING: Para[] = [
  p(
    'As a pediatrician in training, the question I hear most from parents is some version of "what could go wrong?" It is a fair question, and it deserves a straight answer with real numbers. Below I cover the reactions that are common, the ones that are rare but serious, what caring for a child through each one actually looks like, and two federal programs parents often hear about: the Vaccine Adverse Event Reporting System (VAERS) and the National Vaccine Injury Compensation Program (VICP). I explain what each one can and cannot tell you, because both are easy to misread.',
  ),
];

export const DISCLAIMER =
  "This page is for general education and is not medical advice for your child. If you are worried about a reaction, call your child's doctor. If your child is having trouble breathing, has swelling of the face or throat, or has a seizure lasting more than 5 minutes, call 911.";

// ---------------------------------------------------------------------------------------------
// Section 1: common reactions

export const COMMON_INTRO = p(
  "Most reactions are mild and go away within a few days. CDC's side-effect list, taken from its Vaccine Information Statements, names a sore arm or leg and a low fever as the usual ones.",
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

export const HOME_CARE_INTRO = p("What I tell parents to do at home:", [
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
    "Call your child's doctor right away if you see hives, trouble breathing, extreme irritability, a fever above 104°F, or a rash all over the body. Also tell the doctor about large swelling at the shot site before the next dose.",
    ["aapSideEffects"],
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
  /** Phase 2: the same kind of outcome from the disease the vaccine prevents. Not filled yet. */
  withoutVaccine?: { text: string; src: string[] };
}

export const RARE_INTRO = p(
  "Serious reactions are rare, and the ones below are the best-measured. These rates come from large studies that compared vaccinated children with the same children at other times or with unvaccinated children, which is how a real link is found. They are not VAERS counts.",
);

export const RARE_REACTIONS: RareReaction[] = [
  {
    id: "anaphylaxis",
    reaction: "Severe allergic reaction (anaphylaxis)",
    vaccine: "Any vaccine",
    rate: "1.31 per million doses (all ages, 2009-2011)",
    onset: "Minutes to a few hours",
    src: ["mcneil2016"],
  },
  {
    id: "febrileSeizureMmr",
    reaction: "Seizure with fever (febrile seizure)",
    vaccine: "MMR",
    rate: "25 to 34 extra per 100,000 children (about 1 in 3,000 to 4,000)",
    onset: "8 to 14 days after",
    src: ["barlow2001"],
  },
  {
    id: "febrileSeizureMmrv",
    reaction: "Febrile seizure",
    vaccine:
      "MMRV (combined MMR + chickenpox) as the first dose at 12-23 months",
    rate: "1 extra per 2,300 doses compared with separate MMR and chickenpox shots",
    onset: "7 to 10 days after",
    src: ["klein2010"],
  },
  {
    id: "febrileSeizureFlu",
    reaction: "Febrile seizure",
    vaccine: "Flu shot given the same day as PCV or DTaP, ages 6-23 months",
    rate: "Up to 30 extra per 100,000 children",
    onset: "Day of or day after",
    src: ["duffy2016"],
  },
  {
    id: "intussusception",
    reaction: "Bowel blockage (intussusception)",
    vaccine: "Rotavirus",
    rate: "About 1 in 20,000 to 1 in 100,000 US infants",
    onset: "Within a week of dose 1 or 2",
    src: ["cdcRotavirusSafety"],
  },
  {
    id: "itp",
    reaction: "Low platelets (immune thrombocytopenia, ITP)",
    vaccine: "MMR",
    rate: "1 per 40,000 doses, ages 12-23 months",
    onset: "Within 6 weeks",
    src: ["france2008"],
  },
  {
    id: "myocarditis",
    reaction: "Heart inflammation (myocarditis)",
    vaccine: "mRNA COVID-19",
    rate: "Highest in boys after dose 2: 70.7 per million doses at 12-15, 105.9 per million at 16-17 (2021 data)",
    onset: "Median 2 days",
    src: ["oster2022"],
  },
  {
    id: "gbs",
    reaction: "Guillain-Barré syndrome (nerve weakness)",
    vaccine: "Flu vaccine",
    rate: "When studies have found a higher risk, 1 to 2 extra cases per million doses",
    onset: "3 to 42 days (the federal injury table window)",
    src: ["cdcGbs", "injuryTable"],
  },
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
        "The child stiffens or jerks and does not respond, usually for a minute or two, during a fever. Place your child on the floor or a bed away from hard objects, turn their head to the side, and put nothing in their mouth. Call the doctor, and call 911 if the seizure lasts more than 5 minutes. For context, 3 or 4 of every 100 young children have a febrile seizure at some point, most between 12 and 18 months of age.",
        ["aapFebrileSeizures"],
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
        "In CDC's review of the 2024-2025 shots, reports of myocarditis were below the rate expected without vaccination.",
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
    "It spots patterns. When reports of one problem pile up after one vaccine, CDC and FDA call it a signal and test it in larger studies that compare vaccinated and unvaccinated people. The rates in section 2 come from those larger studies.",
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
  "So a raw VAERS count can be too high (coincidences) and too low (missed reports) at the same time. That is why I show what CDC found when its doctors reviewed the reports, not raw counts.",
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
    ["vaersGuide", "moro2026"],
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
  asOf: "Nov. 1, 2026",
  sourceId: "hrsaVicpReport",
};

/** Program totals since Oct. 1, 1988, from VICP_REPORT. */
export const VICP_TOTALS = {
  filed: 30_424,
  adjudicated: 26_982,
  compensated: 13_557,
  dismissed: 13_425,
  awards: 5_045_810_644.84,
  attorneyFees: 448_166_552.4,
  outlays: 5_715_678_388.1,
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
    dismissed: 125,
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
    concession: 88,
    court: 18,
    settlement: 121,
    compensated: 227,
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
    dismissed: 183,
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
    concession: 15,
    court: 7,
    settlement: 41,
    compensated: 63,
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
    concession: 3258,
    court: 382,
    settlement: 4839,
    compensated: 8479,
    dismissed: 1439,
  },
  {
    vaccine: "Tdap",
    hrsaName: "Tdap",
    shown: true,
    doses: 406_747_693,
    concession: 394,
    court: 36,
    settlement: 645,
    compensated: 1075,
    dismissed: 230,
  },
  {
    vaccine: "HPV",
    hrsaName: "HPV",
    shown: true,
    doses: 177_457_602,
    concession: 69,
    court: 17,
    settlement: 145,
    compensated: 231,
    dismissed: 671,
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
    dismissed: 37,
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
    dismissed: 31,
  },
  {
    vaccine: "Tetanus",
    hrsaName: "Tetanus",
    shown: false,
    doses: 3_836_052,
    concession: 48,
    court: 4,
    settlement: 91,
    compensated: 143,
    dismissed: 28,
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
    dismissed: 65,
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
  concession: 4140,
  court: 564,
  settlement: 6607,
  compensated: 11_311,
  dismissed: 4012,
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
    "The per-million column is my own math from HRSA's numbers. HRSA's report rounds the overall figure to \"approximately 1 individual compensated\" per million doses; its own totals work out to about 2.",
    ["hrsaVicpReport"],
  ),
];

export const VICP_COVERED = p(
  "Vaccines CDC recommends for routine use in children or pregnant women: diphtheria, tetanus, whooping cough, Hib, hepatitis A and B, HPV, seasonal flu, measles, mumps, rubella, meningococcal, pneumococcal conjugate, polio, rotavirus and chickenpox. COVID-19 vaccine claims go to a different program, the Countermeasures Injury Compensation Program (CICP). HRSA's list does not mention RSV products.",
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
    ["hrsaHowToFile"],
    "Review and decision.",
  ),
];

export const FILING_AFTER = p(
  "Most families use a lawyer. The court generally pays reasonable attorneys' fees and costs if the claim was filed in good faith with a reasonable basis, even when the claim is dismissed. VICP's phone number is 1-800-338-2382. A VAERS report and a VICP claim are separate; filing one does not file the other.",
  ["hrsaVicp", "hrsaHowToFile"],
);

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
    date: "November 2022",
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
    cite: "Anyalechi GE, et al. Vaccine.",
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
      "National Vaccine Injury Compensation Program Data Report (data Oct. 1, 1988 to Nov. 1, 2026)",
    date: "Updated November 1, 2026",
    url: "https://www.hrsa.gov/sites/default/files/hrsa/vicp/vicp-stats-11-01-26.pdf",
  },
  {
    id: "hrsaCovered",
    cite: "HRSA",
    title: "Covered Vaccines",
    date: "Reviewed November 2026",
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
];
