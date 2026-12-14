// Content for the families' "RSV, flu, COVID-19 and pneumonia shots" page (tool
// "respiratoryVaccines"), shown in the site's main layout by
// components/respiratory/RespiratoryVaccines.astro and drawn by renderRespiratoryVaccines.ts.
//
// Every medical statement comes from a source in SOURCES below, named by its id in the line's
// `src` list. Before changing an age, a dose, a percentage or a side effect, check it against that
// source. Where the AAP and the CDC differ (COVID-19, and RSV protection in a second season), the
// page shows both and says which is which.
// WHEN YOU CHANGE THESE FACTS, SET contentUpdated FOR respiratoryVaccines IN data/tools.ts.

import { SOURCES as SICK_CHILD_SOURCES, type Source } from "./sickChild";

/** Other pages of the site this page links to, found by their Studio page. */
export type RvLinkKey =
  | "sickChild"
  | "doseCalculator"
  | "medicineCabinet"
  | "fluSeason"
  | "vaccinesByAge"
  | "vaccines";

export interface RvLine {
  /** Plain text. `**bold**` marks the words a parent should see first. */
  text: string;
  /** Ids from SOURCES. */
  src?: string[];
  /**
   * A link to another page of the site, put after the text. `hash` opens a spot on that page.
   * Left out until that page is live.
   */
  link?: { to: RvLinkKey; text: string; hash?: string };
}

/** A part of a vaccine card, under a small label. */
export interface RvPart {
  label: string;
  lines: RvLine[];
  /** "differ" draws the part as AAP and CDC side by side. */
  kind?: "differ";
  /** For kind "differ": the two columns. */
  aap?: RvLine[];
  cdc?: RvLine[];
}

export interface RvVaccine {
  id: string;
  /** The illness, as parents say it. */
  title: string;
  /** Generic name first, then brands. */
  names: string;
  /** One line under the title. */
  use: string;
  /** Short words in the card's corner, such as "Birth to 19 months". */
  stat: string;
  parts: RvPart[];
}

export const DISCLAIMER =
  "This page shares general information, not medical advice for your child. Your child's doctor knows your child's health and can help you decide. In an emergency, call 911.";

export const INTRO: RvLine[] = [
  {
    text: "Four kinds of shots help keep babies and children out of the hospital with the coughs and breathing illnesses that spread each fall and winter: **RSV protection, the flu vaccine, the COVID-19 vaccine and the pneumococcal vaccine**, which prevents a common cause of pneumonia.",
  },
  {
    text: "Here's who gets each one and when, what to expect afterward, and how to care for your child at home.",
  },
];

/** "Who gets what": one tab per age. */
export interface RvAge {
  id: string;
  label: string;
  lines: { vaccine: string; text: string; src: string[] }[];
}

export const AGES: RvAge[] = [
  {
    id: "pregnancy",
    label: "Pregnancy",
    lines: [
      {
        vaccine: "rsv",
        text: "One RSV vaccine at **32 to 36 weeks**, from September through January, protects the baby for about the first 6 months. The other choice is an RSV antibody shot for the baby after birth. Most babies don't need both.",
        src: ["cdcRsvPregnant", "cdcRsvParents"],
      },
      {
        vaccine: "flu",
        text: "A **flu shot** during pregnancy protects the baby after birth too, since babies can't have their own until 6 months.",
        src: ["aapHcFlu2627", "cdcHighRisk"],
      },
    ],
  },
  {
    id: "u6m",
    label: "Birth to 5 months",
    lines: [
      {
        vaccine: "rsv",
        text: "**An RSV antibody shot**, unless the mother had the RSV vaccine at least 14 days before birth. Babies born October to March get it in the hospital or in the first week. Babies born April to September get it just before RSV season, in October or November.",
        src: ["cdcRsvInfants"],
      },
      {
        vaccine: "pneumococcal",
        text: "**Pneumococcal vaccine** at 2 and 4 months.",
        src: ["cdcPcvHcp"],
      },
      {
        vaccine: "flu",
        text: "Too young for the flu vaccine. Babies this age rely on the people around them being vaccinated.",
        src: ["aapHcFlu2627"],
      },
      {
        vaccine: "covid",
        text: "Too young for the COVID-19 vaccine.",
        src: ["cdcCovidRoutine"],
      },
    ],
  },
  {
    id: "m6to23",
    label: "6 to 23 months",
    lines: [
      {
        vaccine: "flu",
        text: "**Flu vaccine every year.** The first time, a child needs 2 doses at least 4 weeks apart.",
        src: ["cdcVax2627"],
      },
      {
        vaccine: "rsv",
        text: "**An RSV antibody shot** for a baby under 8 months who hasn't had one this season. From 8 to 19 months, a second season only for some children with certain health conditions.",
        src: ["cdcRsvInfants", "aapRsvPolicy"],
      },
      {
        vaccine: "pneumococcal",
        text: "**Pneumococcal vaccine**: the 6-month dose, then the last one at 12 to 15 months.",
        src: ["cdcPcvHcp"],
      },
      {
        vaccine: "covid",
        text: "**COVID-19 vaccine**: the AAP recommends it for every child this age. The CDC recommends it for children with a weak immune system and leaves it to you and your doctor for everyone else.",
        src: ["aapCovidPolicy", "cdcCovidRoutine"],
      },
    ],
  },
  {
    id: "y2to4",
    label: "2 to 4 years",
    lines: [
      { vaccine: "flu", text: "**Flu vaccine every year**, as a shot or a nasal spray.", src: ["cdcVax2627"] },
      {
        vaccine: "pneumococcal",
        text: "**Pneumococcal vaccine** to catch up on any missed doses, and extra protection for children with certain health conditions.",
        src: ["cdcPcvHcp", "cdcPcvRisk"],
      },
      {
        vaccine: "covid",
        text: "**COVID-19 vaccine**: the AAP recommends it for children at higher risk, and says any child whose parent wants it can have it. The CDC recommends it for children with a weak immune system and leaves it to you and your doctor for everyone else.",
        src: ["aapCovidPolicy", "cdcCovidRoutine"],
      },
    ],
  },
  {
    id: "y5to18",
    label: "5 to 18 years",
    lines: [
      {
        vaccine: "flu",
        text: "**Flu vaccine every year.** Children 6 months to 8 years who haven't had at least 2 flu doses before July 1, 2026 need 2 doses this season.",
        src: ["cdcVax2627"],
      },
      {
        vaccine: "pneumococcal",
        text: "**Pneumococcal vaccine** only for children with certain health conditions, such as moderate or severe asthma, diabetes, sickle cell disease or a cochlear implant.",
        src: ["cdcPcvRisk"],
      },
      {
        vaccine: "covid",
        text: "**COVID-19 vaccine**: the same as for ages 2 to 4.",
        src: ["aapCovidPolicy", "cdcCovidRoutine"],
      },
    ],
  },
];

export const VACCINES: RvVaccine[] = [
  {
    id: "rsv",
    title: "RSV",
    names: "Antibody shots for babies: nirsevimab (Beyfortus) or clesrovimab (Enflonsia). Vaccine in pregnancy: RSV prefusion F vaccine (Abrysvo).",
    use: "Protects babies from RSV, a common reason babies end up in the hospital.",
    stat: "Pregnancy to 19 months",
    parts: [
      {
        label: "What it prevents",
        lines: [
          {
            text: "RSV is a cold virus that can settle deep in a baby's small airways and lungs. Before these shots, it put up to **80,000 young children in the US in the hospital** and caused 200 to 300 deaths each year.",
            src: ["aapRsvTech"],
          },
          {
            text: "Most babies in the hospital with RSV were born on time and healthy: 79% were born at term and 94% had no high-risk condition. That's why every baby is offered protection.",
            src: ["aapRsvTech"],
          },
        ],
      },
      {
        label: "Two ways to protect your baby",
        lines: [
          {
            text: "**A vaccine in pregnancy**, at 32 to 36 weeks, from September through January. The mother makes antibodies that pass to the baby and protect for about the first 6 months.",
            src: ["cdcRsvPregnant", "cdcRsvParents"],
          },
          {
            text: "**An antibody shot for the baby.** It isn't a vaccine. It gives your baby ready-made antibodies that start working right away and last at least 5 months, through one RSV season.",
            src: ["cdcRsvParents"],
          },
          {
            text: "Your baby needs the antibody shot if the mother didn't get the vaccine, isn't sure, or the baby was born less than 14 days after it.",
            src: ["cdcRsvInfants"],
          },
          {
            text: "The vaccine is given once. In a later pregnancy, the new baby gets the antibody shot instead.",
            src: ["cdcRsvPregnant"],
          },
        ],
      },
      {
        label: "When",
        lines: [
          {
            text: "**Born October to March:** the antibody shot in the hospital or in the first week of life.",
            src: ["cdcRsvInfants"],
          },
          {
            text: "**Born April to September:** just before RSV season starts, usually in October or November.",
            src: ["cdcRsvInfants"],
          },
          { text: "Babies under 8 months who missed it can still get it during the season.", src: ["cdcRsvInfants"] },
        ],
      },
      {
        label: "A second season, at 8 to 19 months",
        kind: "differ",
        lines: [
          {
            text: "Only nirsevimab is used for a second season. The AAP and the CDC list different children:",
            src: ["cdcRsvInfants", "aapRsvPolicy"],
          },
        ],
        aap: [
          {
            text: "Born before 32 weeks; lung disease from being born early, or another newborn condition that needed steroids, water pills or oxygen in the 6 months before the season; a serious heart condition; a lung or muscle condition that affects breathing; Down syndrome or another chromosome difference; a very weak immune system; cystic fibrosis with severe lung disease or poor growth; American Indian or Alaska Native children.",
            src: ["aapRsvPolicy"],
          },
        ],
        cdc: [
          {
            text: "Lung disease from being born early that needed treatment in the 6 months before the season; a very weak immune system; cystic fibrosis with severe lung disease or poor growth; American Indian or Alaska Native children.",
            src: ["cdcRsvInfants"],
          },
        ],
      },
      {
        label: "How well it works",
        lines: [
          {
            text: "In real-world studies, nirsevimab lowered a baby's chance of a hospital stay for RSV by **about 80%**, and of intensive care by about 75% to 80%. Clesrovimab lowered hospital stays by 84% in its main study.",
            src: ["aapRsvTech", "lee2025", "sumsuzzman2025"],
          },
          {
            text: "The vaccine in pregnancy lowered severe RSV illness in babies by 82% in the first 3 months and 69% in the first 6 months.",
            src: ["kampmann2023"],
          },
        ],
      },
      {
        label: "Side effects",
        lines: [
          {
            text: "**Antibody shot:** side effects are few and mild. With nirsevimab, about 1 baby in 100 gets a rash in the 2 weeks after, about the same as with a placebo shot, and about 3 in 1,000 have a reaction where the shot went in.",
            src: ["beyfortusLabel"],
          },
          {
            text: "With clesrovimab, redness where the shot went in, swelling and rash each happened in 2 to 5 babies in 100, close to the rates after a placebo shot.",
            src: ["enflonsiaLabel"],
          },
          {
            text: "**Rare:** serious allergic reactions have been reported after nirsevimab.",
            src: ["beyfortusLabel", "cdcRsvSafety"],
          },
          {
            text: "**Vaccine in pregnancy:** a sore arm, headache, muscle aches and nausea are the most common.",
            src: ["cdcRsvSafety"],
          },
          {
            text: "In the studies, slightly more babies were born early after the vaccine. The difference may have been chance, but to be safe it's only given at 32 to 36 weeks. Early data at those weeks show no rise in early or small babies. A possible link to high blood pressure in pregnancy, including pre-eclampsia, is still being studied.",
            src: ["cdcRsvSafety"],
          },
        ],
      },
      {
        label: "Good to know",
        lines: [
          {
            text: "The antibody shot can be given at the same visit as your baby's other vaccines.",
            src: ["beyfortusLabel", "enflonsiaLabel"],
          },
          {
            text: "A baby who has heart surgery on a heart-lung machine may need an extra dose afterward. Ask the heart team.",
            src: ["enflonsiaLabel"],
          },
        ],
      },
    ],
  },
  {
    id: "flu",
    title: "Flu",
    names: "Influenza vaccine, as a shot or a nasal spray (FluMist).",
    use: "Protects everyone 6 months and older, every year.",
    stat: "Every year from 6 months",
    parts: [
      {
        label: "What it prevents",
        lines: [
          {
            text: "Flu can make healthy children very sick. In a CDC study of children who died of flu from 2016 to 2025, **more than 4 in 5 weren't fully vaccinated**, and the vaccine lowered a child's risk of dying from flu by about 80%.",
            src: ["leonard2026"],
          },
        ],
      },
      {
        label: "Who and when",
        lines: [
          {
            text: "**Everyone 6 months and older, every year**, as early in the season as you can. The AAP and the CDC agree.",
            src: ["aapFluPolicy", "cdcVax2627"],
          },
          {
            text: "Children 6 months to 8 years who haven't had 2 doses before July 1, 2026 need **2 doses, at least 4 weeks apart**.",
            src: ["cdcVax2627"],
          },
          {
            text: "The nasal spray is for ages 2 to 49, but some children should have the shot instead.",
            src: ["cdcVax2627"],
            link: { to: "fluSeason", text: "Shot or spray: who should have which" },
          },
        ],
      },
      {
        label: "Side effects",
        lines: [
          {
            text: "**After the shot:** a sore, red or swollen arm, and sometimes a low fever, headache or aches for a day or two.",
            src: ["cdcMyths"],
          },
          { text: "**After the spray:** a runny nose is common.", src: ["fdaFluMist"] },
          {
            text: "The vaccine can't give your child flu.",
            src: ["cdcMyths"],
          },
          {
            text: "**Rare:** children 6 months to 4 years have a small extra chance of a fever seizure the day after the shot, about 1 for every 22,600 doses. The AAP weighed this and still recommends the vaccine.",
            src: ["contempPeds2026"],
          },
        ],
      },
      {
        label: "Good to know",
        lines: [
          {
            text: "Children with an egg allergy, even a severe one, can have any flu vaccine for their age.",
            src: ["cdcVax2627"],
          },
        ],
      },
    ],
  },
  {
    id: "covid",
    title: "COVID-19",
    names: "mRNA COVID-19 vaccine: Moderna (Spikevax) from 6 months, Pfizer (Comirnaty) from 5 years. Other choices from 12 years.",
    use: "Lowers the chance of a hospital stay with COVID-19.",
    stat: "From 6 months",
    parts: [
      {
        label: "What it prevents",
        lines: [
          {
            text: "Babies under 6 months, who are too young for the vaccine themselves, were hospitalized with COVID-19 at a higher rate than adults 65 to 74: **251 vs 210 per 100,000**. Babies 6 to 11 months: 130 per 100,000.",
            src: ["aapCovidTech"],
          },
          {
            text: "Most children 6 to 23 months who were in the hospital with COVID-19 had no other health condition (58%).",
            src: ["aapCovidTech"],
          },
        ],
      },
      {
        label: "Who should get it",
        kind: "differ",
        lines: [
          {
            text: "The AAP and the CDC give different advice. Talk it over with your child's doctor.",
            src: ["aapCovidPolicy", "cdcCovidRoutine"],
          },
        ],
        aap: [
          { text: "Every child 6 to 23 months.", src: ["aapCovidPolicy"] },
          {
            text: "Ages 2 to 18: children at higher risk, such as with a long-term health condition, and any child whose parent wants it.",
            src: ["aapCovidPolicy"],
          },
        ],
        cdc: [
          { text: "Recommended for children 6 months to 17 years with a moderately or severely weak immune system.", src: ["cdcCovidRoutine"] },
          {
            text: "For all other children, you decide together with your doctor.",
            src: ["cdcCovidRoutine"],
          },
        ],
      },
      {
        label: "How many doses",
        lines: [
          {
            text: "**6 to 23 months, never vaccinated:** 2 doses of Moderna, 4 to 8 weeks apart.",
            src: ["cdcCovidRoutine"],
          },
          {
            text: "**6 to 23 months, already vaccinated:** 1 or 2 more doses, depending on which vaccine they had before.",
            src: ["cdcCovidRoutine"],
          },
          {
            text: "**2 years and older:** 1 dose. If they've had one before, at least 8 weeks after the last one.",
            src: ["cdcCovidRoutine"],
          },
          {
            text: "Children with a weak immune system may need more. Ask their doctor.",
            src: ["aapCovidPolicy", "cdcCovidRoutine"],
          },
        ],
      },
      {
        label: "Side effects",
        lines: [
          {
            text: "**Common:** a sore arm, fever, tiredness, headache, chills, muscle or joint aches, or diarrhea. Children under 3 may be fussy, sleepy or eat less. These usually start in 1 to 3 days and last 1 to 3 days.",
            src: ["cdcCovidSafety"],
          },
          {
            text: "**Rare: heart inflammation (myocarditis).** It shows up most in teen boys and young men, within a week of a second dose. The FDA estimates about 8 cases per million doses from 6 months to 64 years, and about 27 per million in males 12 to 24.",
            src: ["fdaMyocarditis", "cdcCovidSafety"],
          },
          {
            text: "In a large health-records study of people 16 to 25, myocarditis was 10 times more common after COVID-19 illness (0.05%) than after the vaccine (0.005%).",
            src: ["cdcCovidRoutine"],
          },
        ],
      },
      {
        label: "Good to know",
        lines: [
          {
            text: "The FDA approved these vaccines for children with a health condition that puts them at higher risk. For other children, giving it is \"off-label,\" which doctors may do. Check with your insurance if cost is a concern.",
            src: ["cdcCovidRoutine"],
          },
        ],
      },
    ],
  },
  {
    id: "pneumococcal",
    title: "Pneumococcal",
    names: "Pneumococcal conjugate vaccine: PCV15 (Vaxneuvance) or PCV20 (Prevnar 20).",
    use: "Protects against a germ that's a common cause of pneumonia, ear infections and meningitis.",
    stat: "2 to 15 months",
    parts: [
      {
        label: "What it prevents",
        lines: [
          {
            text: "Pneumococcus is a germ that causes pneumonia, ear and sinus infections, meningitis (infection around the brain) and infections of the blood.",
            src: ["pcvVis"],
          },
          {
            text: "After an improved version replaced the first one in 2010, serious pneumococcal infections in US children under 5 fell by another 64%. In its first 3 years, it prevented more than **30,000 serious infections and 3,000 deaths** across all ages, because vaccinated children spread the germ less.",
            src: ["moore2015"],
          },
        ],
      },
      {
        label: "Who and when",
        lines: [
          {
            text: "**Every baby: 4 doses, at 2, 4, 6 and 12 to 15 months.** Children under 5 who missed doses can catch up.",
            src: ["cdcPcvHcp"],
          },
          {
            text: "**Ages 2 to 18 with certain health conditions** need extra protection: for example, moderate or severe asthma, diabetes, long-term heart, lung, kidney or liver disease, sickle cell disease or no working spleen, a weak immune system, HIV, a cochlear implant, or a leak of the fluid around the brain.",
            src: ["cdcPcvRisk"],
          },
        ],
      },
      {
        label: "Side effects",
        lines: [
          {
            text: "**Common:** redness, swelling, pain or tenderness where the shot went in; fever; eating less; fussiness; tiredness. Some children also get a headache, muscle or joint aches, or chills.",
            src: ["pcvVis"],
          },
          {
            text: "**Rare:** young children have a small extra chance of a fever seizure when this vaccine is given on the same day as a flu shot. Your doctor can talk with you about the timing.",
            src: ["pcvVis"],
          },
        ],
      },
      {
        label: "Good to know",
        lines: [
          {
            text: "Tell the doctor if your child ever had a serious allergic reaction to this vaccine or to any vaccine with diphtheria toxoid, such as DTaP.",
            src: ["pcvVis"],
          },
        ],
      },
    ],
  },
];

/** Several at one visit. */
export const TOGETHER: RvLine[] = [
  {
    text: "Your child can get several of these at the same visit, in different spots. CDC guidance allows it, and it means fewer trips and fewer days without protection.",
    src: ["cdcVax2627", "cdcCovidImpl", "beyfortusLabel"],
  },
  {
    text: "The one thing to know: a fever seizure is slightly more likely when the pneumococcal and flu shots are given on the same day to a young child. Most fever seizures are short and cause no lasting harm.",
    src: ["pcvVis", "aapFeverBaby"],
    link: { to: "sickChild", text: "What to do during a seizure", hash: "sk-em-seizure" },
  },
];

/** Before the shot. */
export const BEFORE: RvLine[] = [
  {
    text: "**A cold or mild fever isn't a reason to wait.** Neither is taking an antibiotic. If your child is moderately or very sick, the shot can wait until they're better.",
    src: ["cdcContra"],
  },
  {
    text: "Tell the nurse or doctor if your child ever had a serious allergic reaction after a vaccine.",
    src: ["cdcContra"],
  },
  {
    text: "**Don't give fever medicine beforehand** to prevent a fever. In one trial in the Czech Republic, babies given acetaminophen at the time of their shots made fewer antibodies to the vaccines. It isn't clear whether that made the vaccines protect less, but there's no reason to take the chance.",
    src: ["prymula2009"],
  },
  {
    text: "Holding your child on your lap, cuddling and breastfeeding during the shot all help.",
    src: ["cdcAfterShots"],
  },
];

/** Caring for your child at home after the shot. */
export const AFTER: RvLine[] = [
  {
    text: "**Most reactions are mild and gone in 1 to 3 days:** a sore spot, a low fever, fussiness or sleepiness.",
    src: ["cdcAfterShots", "cdcCovidSafety"],
  },
  { text: "Put a cool, damp cloth on a sore, red or swollen spot.", src: ["cdcAfterShots"] },
  {
    text: "Offer extra fluids. Eating a bit less for a day is normal.",
    src: ["cdcAfterShots"],
  },
  {
    text: "**For fever or pain from 6 months**, acetaminophen or ibuprofen can help your child feel better. Dose by weight. The goal is comfort, not a normal temperature.",
    src: ["cdcAfterShots", "aapFever2011"],
    link: { to: "doseCalculator", text: "Find the dose" },
  },
  {
    text: "**Under 6 months**, ask the doctor before giving any fever or pain medicine.",
    link: { to: "doseCalculator", text: "Why the dose calculator starts at 6 months" },
  },
];

/** Call the doctor. */
export const CALL_DOCTOR: RvLine[] = [
  {
    text: "**A baby under 3 months with a temperature of 100.4°F (38°C) or higher**, even after a shot. Call now, day or night.",
    src: ["aapWhenToCall"],
  },
  { text: "A baby 3 to 5 months with a temperature of 101°F (38.3°C) or higher.", src: ["aapFeverBaby"] },
  {
    text: "**In the week after a COVID-19 vaccine:** chest pain, trouble catching their breath, or a racing or pounding heartbeat. In babies and toddlers, watch for unusual fussiness, vomiting, poor feeding, fast breathing or unusual sleepiness. Get your child seen.",
    src: ["cdcCovidSafety"],
  },
  { text: "Anything that worries you.", src: ["cdcAfterShots"] },
];

/** Call 911. */
export const CALL_911: RvLine[] = [
  {
    text: "**Signs of a serious allergic reaction:** trouble breathing or swallowing, swollen lips or tongue, hives with vomiting, or fainting. This is rare, about 1 in a million doses, and usually starts within minutes to hours.",
    src: ["mcneil2016", "aapAnaphylaxis"],
    link: { to: "sickChild", text: "What to do for an allergic reaction", hash: "sk-em-allergy" },
  },
  {
    text: "**A seizure that lasts more than 5 minutes**, or trouble breathing during or after a seizure. Any first seizure needs to be seen promptly.",
    src: ["cdcSeizure", "aapFeverBaby"],
    link: { to: "sickChild", text: "What to do during a seizure", hash: "sk-em-seizure" },
  },
];

/** Fainting and reporting. */
export const ALSO: RvLine[] = [
  {
    text: "Older children and teens sometimes faint after a shot. Tell the nurse if they feel dizzy, their vision changes or their ears ring.",
    src: ["pcvVis"],
  },
  {
    text: "You or your doctor can report any problem after a vaccine to the Vaccine Adverse Event Reporting System (VAERS) at vaers.hhs.gov.",
    src: ["pcvVis"],
  },
];

/** "Keep reading": other pages for parents. A link shows only once its page is live. */
export const KEEP_READING: { to: RvLinkKey; text: string; about: string; hash?: string }[] = [
  {
    to: "sickChild",
    text: "My kid is sick. What do I do?",
    about: "Fever, cough and breathing trouble, by age, and when to get help.",
  },
  {
    to: "fluSeason",
    text: "How to stay healthy this flu season",
    about: "Flu signs, treatment and when your child can go back to school.",
  },
  {
    to: "vaccinesByAge",
    text: "Vaccines by age",
    about: "Every vaccine, visit by visit.",
  },
  {
    to: "medicineCabinet",
    text: "What's in my medicine cabinet",
    about: "What to keep at home for fever and pain.",
  },
];

const OWN_SOURCES: Source[] = [
  {
    id: "lee2025",
    cite: "Lee B, et al. Thorax. 2025;80(11):838-848.",
    title: "Real-world effectiveness and safety of nirsevimab, RSV maternal vaccine and RSV vaccines for older adults: a living systematic review and meta-analysis",
    date: "October 15, 2025",
    pmid: "40930981",
    doi: "10.1136/thorax-2025-223376",
    url: "https://doi.org/10.1136/thorax-2025-223376",
  },
  {
    id: "sumsuzzman2025",
    cite: "Sumsuzzman DM, et al. Lancet Child & Adolescent Health. 2025;9(6):393-403.",
    title: "Real-world effectiveness of nirsevimab against respiratory syncytial virus disease in infants: a systematic review and meta-analysis",
    date: "June 2025 (online May 1, 2025)",
    pmid: "40319903",
    doi: "10.1016/S2352-4642(25)00093-8",
    url: "https://doi.org/10.1016/S2352-4642(25)00093-8",
  },
  {
    id: "aapRsvPolicy",
    cite: "AAP Committee on Infectious Diseases. Pediatrics. 2026;158(5).",
    title: "Recommendations for the prevention of respiratory syncytial virus disease in infants and children: policy statement",
    date: "November 2026 (online September 2, 2026)",
    pmid: "42683691",
    doi: "10.1542/peds.2026-079047",
    url: "https://doi.org/10.1542/peds.2026-079047",
  },
  {
    id: "aapRsvTech",
    cite: "AAP Committee on Infectious Diseases. Pediatrics. 2026;158(5).",
    title: "Recommendations for the prevention of respiratory syncytial virus disease in infants and children: technical report",
    date: "November 2026 (online September 2, 2026)",
    pmid: "42683685",
    doi: "10.1542/peds.2026-079049",
    url: "https://doi.org/10.1542/peds.2026-079049",
  },
  {
    id: "aapCovidPolicy",
    cite: "AAP Committee on Infectious Diseases. Pediatrics. 2026;158(5).",
    title: "Recommendations for COVID-19 vaccines in infants, children, and adolescents, 2026–2027: policy statement",
    date: "November 2026 (online September 2, 2026)",
    pmid: "42683684",
    doi: "10.1542/peds.2026-079045",
    url: "https://doi.org/10.1542/peds.2026-079045",
  },
  {
    id: "aapCovidTech",
    cite: "AAP Committee on Infectious Diseases. Pediatrics. 2026;158(5).",
    title: "Recommendations for COVID-19 vaccines in infants, children, and adolescents, 2026–2027: technical report",
    date: "November 2026 (online September 2, 2026)",
    pmid: "42683687",
    doi: "10.1542/peds.2026-079046",
    url: "https://doi.org/10.1542/peds.2026-079046",
  },
  {
    id: "aapFluPolicy",
    cite: "AAP Committee on Infectious Diseases. Pediatrics. 2026;158(5).",
    title: "Recommendations for prevention and control of influenza in children, 2026–2027: policy statement",
    date: "November 2026",
    pmid: "42572140",
    doi: "10.1542/peds.2026-078778",
    url: "https://doi.org/10.1542/peds.2026-078778",
  },
  {
    id: "aapHcFlu2627",
    cite: "American Academy of Pediatrics. HealthyChildren.org.",
    title: "AAP flu prevention and treatment recommendations for 2026–27",
    date: "August 10, 2026",
    url: "https://www.healthychildren.org/English/news/Pages/aap-(influenza)-flu-prevention-recommendations-for-2026-27.aspx",
  },
  {
    id: "contempPeds2026",
    cite: "Contemporary Pediatrics (summary of the AAP policy statement).",
    title: "AAP updates 2026-2027 pediatric influenza vaccine and antiviral recommendations",
    date: "August 20, 2026, updated September 8, 2026",
    url: "https://www.contemporarypediatrics.com/view/aap-updates-2026-2027-pediatric-influenza-vaccine-antiviral-recommendations",
  },
  {
    id: "leonard2026",
    cite: "Leonard JS, et al. Pediatrics. 2026;158(2).",
    title: "Influenza vaccine effectiveness against pediatric death in the United States: 2016–2025",
    date: "August 2026",
    pmid: "42402353",
    doi: "10.1542/peds.2026-076453",
    url: "https://doi.org/10.1542/peds.2026-076453",
  },
  {
    id: "cdcVax2627",
    cite: "Centers for Disease Control and Prevention.",
    title: "Interim clinical considerations for the use of seasonal influenza vaccines in the United States, 2026–2027",
    date: "September 1, 2026",
    url: "https://www.cdc.gov/flu/hcp/vax-summary/seasonal-influenza-vaccines.html",
  },
  {
    id: "cdcMyths",
    cite: "Centers for Disease Control and Prevention.",
    title: "Misconceptions about seasonal flu and flu vaccines",
    date: "Last reviewed September 6, 2024",
    url: "https://www.cdc.gov/flu/prevention/misconceptions.html",
  },
  {
    id: "cdcHighRisk",
    cite: "Centers for Disease Control and Prevention.",
    title: "People at increased risk for flu complications",
    date: "Last reviewed September 11, 2024",
    url: "https://www.cdc.gov/flu/highrisk/index.htm",
  },
  {
    id: "fdaFluMist",
    cite: "US Food and Drug Administration.",
    title: "FDA approves nasal spray influenza vaccine for self- or caregiver-administration",
    date: "September 20, 2024",
    url: "https://www.fda.gov/news-events/press-announcements/fda-approves-nasal-spray-influenza-vaccine-self-or-caregiver-administration",
  },
  {
    id: "cdcRsvInfants",
    cite: "Centers for Disease Control and Prevention.",
    title: "Clinical considerations for RSV immunization of infants and young children",
    date: "Last updated August 18, 2025",
    url: "https://www.cdc.gov/rsv/hcp/vaccine-clinical-guidance/infants-young-children.html",
  },
  {
    id: "cdcRsvParents",
    cite: "Centers for Disease Control and Prevention.",
    title: "Protecting infants from RSV",
    date: "Last updated August 18, 2025",
    url: "https://www.cdc.gov/rsv/vaccines/protect-infants.html",
  },
  {
    id: "cdcRsvPregnant",
    cite: "Centers for Disease Control and Prevention.",
    title: "Clinical considerations for RSV vaccination during pregnancy",
    date: "Last updated August 30, 2024",
    url: "https://www.cdc.gov/rsv/hcp/vaccine-clinical-guidance/pregnant-people.html",
  },
  {
    id: "cdcRsvSafety",
    cite: "Centers for Disease Control and Prevention.",
    title: "RSV vaccine and immunization safety",
    date: "Last updated July 11, 2025",
    url: "https://www.cdc.gov/vaccine-safety/vaccines/rsv.html",
  },
  {
    id: "kampmann2023",
    cite: "Kampmann B, et al. N Engl J Med. 2023;388(16):1451-1464.",
    title: "Bivalent prefusion F vaccine in pregnancy to prevent RSV illness in infants",
    date: "April 20, 2023 (online April 5, 2023)",
    pmid: "37018474",
    doi: "10.1056/NEJMoa2216480",
    url: "https://doi.org/10.1056/NEJMoa2216480",
  },
  {
    id: "beyfortusLabel",
    cite: "US Food and Drug Administration. Prescribing information.",
    title: "Beyfortus (nirsevimab-alip) injection",
    date: "Revised February 2024",
    url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2024/761328s007lbl.pdf",
  },
  {
    id: "enflonsiaLabel",
    cite: "Merck Sharp & Dohme. Prescribing information.",
    title: "Enflonsia (clesrovimab-cfor) injection",
    date: "Revised October 2026",
    url: "https://www.merck.com/product/usa/pi_circulars/e/enflonsia/enflonsia_pi.pdf",
  },
  {
    id: "cdcCovidRoutine",
    cite: "Centers for Disease Control and Prevention.",
    title: "Clinical considerations for routine COVID-19 vaccination",
    date: "Last updated September 23, 2026",
    url: "https://www.cdc.gov/covid/hcp/vaccine-considerations/routine-guidance.html",
  },
  {
    id: "cdcCovidSafety",
    cite: "Centers for Disease Control and Prevention.",
    title: "COVID-19 vaccine safety considerations",
    date: "Last updated September 23, 2026",
    url: "https://www.cdc.gov/covid/hcp/vaccine-considerations/safety-considerations.html",
  },
  {
    id: "cdcCovidImpl",
    cite: "Centers for Disease Control and Prevention.",
    title: "COVID-19 vaccine implementation considerations",
    date: "Last updated September 23, 2026",
    url: "https://www.cdc.gov/covid/hcp/vaccine-considerations/implementation.html",
  },
  {
    id: "fdaMyocarditis",
    cite: "US Food and Drug Administration.",
    title: "FDA approves required updated warning in labeling of mRNA COVID-19 vaccines regarding myocarditis and pericarditis",
    date: "June 25, 2025",
    url: "https://www.fda.gov/vaccines-blood-biologics/safety-availability-biologics/fda-approves-required-updated-warning-labeling-mrna-covid-19-vaccines-regarding-myocarditis-and",
  },
  {
    id: "cdcPcvHcp",
    cite: "Centers for Disease Control and Prevention.",
    title: "Pneumococcal vaccine recommendations",
    date: "Last updated February 25, 2026",
    url: "https://www.cdc.gov/pneumococcal/hcp/vaccine-recommendations/index.html",
  },
  {
    id: "cdcPcvRisk",
    cite: "Centers for Disease Control and Prevention.",
    title: "Risk indications for pneumococcal vaccination",
    date: "Last updated May 8, 2026",
    url: "https://www.cdc.gov/pneumococcal/hcp/vaccine-recommendations/risk-indications.html",
  },
  {
    id: "pcvVis",
    cite: "Centers for Disease Control and Prevention. Vaccine Information Statement.",
    title: "Pneumococcal conjugate vaccine (PCV): what you need to know",
    date: "May 29, 2025",
    url: "https://www.cdc.gov/vaccines/hcp/current-vis/pneumococcal-conjugate.html",
  },
  {
    id: "moore2015",
    cite: "Moore MR, et al. Lancet Infect Dis. 2015;15(3):301-309.",
    title: "Effect of use of 13-valent pneumococcal conjugate vaccine in children on invasive pneumococcal disease in children and adults in the USA",
    date: "March 2015 (online February 3, 2015)",
    pmid: "25656600",
    doi: "10.1016/S1473-3099(14)71081-3",
    url: "https://doi.org/10.1016/S1473-3099(14)71081-3",
  },
  {
    id: "mcneil2016",
    cite: "McNeil MM, et al. J Allergy Clin Immunol. 2016;137(3):868-878.",
    title: "Risk of anaphylaxis after vaccination in children and adults",
    date: "March 2016 (online October 6, 2015)",
    pmid: "26452420",
    doi: "10.1016/j.jaci.2015.07.048",
    url: "https://doi.org/10.1016/j.jaci.2015.07.048",
  },
  {
    id: "prymula2009",
    cite: "Prymula R, et al. Lancet. 2009;374(9698):1339-1350.",
    title: "Effect of prophylactic paracetamol administration at time of vaccination on febrile reactions and antibody responses in children",
    date: "October 17, 2009",
    pmid: "19837254",
    doi: "10.1016/S0140-6736(09)61208-3",
    url: "https://doi.org/10.1016/S0140-6736(09)61208-3",
  },
  {
    id: "cdcAfterShots",
    cite: "Centers for Disease Control and Prevention.",
    title: "What to do before, during, and after your child's shots",
    date: "Last updated August 9, 2024",
    url: "https://www.cdc.gov/vaccines-children/before-during-after-shots/index.html",
  },
  {
    id: "cdcContra",
    cite: "Centers for Disease Control and Prevention.",
    title: "Contraindications and precautions (General best practice guidelines for immunization)",
    date: "Last updated July 25, 2024",
    url: "https://www.cdc.gov/vaccines/hcp/imz-best-practices/contraindications-precautions.html",
  },
];

/** Sources shared with the "My kid is sick" page, by id. */
const SHARED_SOURCE_IDS = ["aapWhenToCall", "aapFeverBaby", "aapFever2011", "aapAnaphylaxis", "cdcSeizure"];

export const SOURCES: Source[] = [
  ...OWN_SOURCES,
  ...SHARED_SOURCE_IDS.map((id) => {
    const s = SICK_CHILD_SOURCES.find((x) => x.id === id);
    if (!s) throw new Error(`Source "${id}" is missing from data/sickChild.ts`);
    return s;
  }),
];

export type { Source };
