// Content for the families' "How to stay healthy this flu season" page (tool "fluSeason"), shown in
// the site's main layout by components/flu/FluSeason.astro.
//
// Every medical statement comes from a source in SOURCES below, named by its id in the line's
// `src` list. Before changing an age, a number of doses, a day count or a temperature, check it
// against that source. The "This season so far" box is dated: update SEASON_NOW from CDC's
// weekly FluView report, or take it down, as the season goes on.
// WHEN YOU CHANGE THESE FACTS, SET contentUpdated FOR fluSeason IN data/tools.ts.

import { SOURCES as SICK_CHILD_SOURCES, type Source } from "./sickChild";

/** Other pages of the site this page links to, found by their Studio page. */
export type FluLinkKey =
  | "sickChild"
  | "doseCalculator"
  | "medicineCabinet"
  | "respiratoryVaccines";

export interface FluLine {
  /** Plain text. `**bold**` marks the words a parent should see first. */
  text: string;
  /** Ids from SOURCES. */
  src?: string[];
  /** A link to another page of the site, put after the text. Left out until that page is live. */
  link?: { to: FluLinkKey; text: string };
}

export const DISCLAIMER =
  "This page shares general information, not medical advice for your child. If you're worried, call your child's doctor. In an emergency, call 911.";

/** Call 911 for any of these. Matches the 911 box on the "My kid is sick" page. */
export const CALL_911: FluLine[] = [
  { text: "Won't wake up or respond to you." },
  { text: "Is struggling to breathe, or their lips or face look blue or gray.", src: ["cdcSymptoms", "chopDistress"] },
  { text: "Has a seizure that won't stop, or trouble breathing after one.", src: ["cdcSeizure"] },
];

/** The dated snapshot of the season. */
export const SEASON_NOW = {
  asOf: "the week ending December 5, 2026",
  lines: [
    {
      text: "Flu is spreading across the country. Almost all of the type A flu the CDC has tested is the H1N1 strain.",
      src: ["cdcFluView"],
    },
    {
      text: "This year's vaccine is a good match for most of the flu viruses the CDC has tested so far.",
      src: ["cdcFluView"],
    },
    { text: "15 children in the US have died of flu so far this season.", src: ["cdcFluView"] },
    {
      text: "**It isn't too late to vaccinate.** A vaccine given in December or later still protects your child while flu is spreading.",
      src: ["cdcMyths"],
    },
  ] satisfies FluLine[],
};

/** Flu compared with a cold. */
export const FLU_VS_COLD = {
  flu: [
    { text: "Starts **suddenly**.", src: ["cdcSymptoms"] },
    { text: "Fever or chills, body aches, headache and tiredness.", src: ["cdcSymptoms"] },
    { text: "Cough and sore throat, and sometimes a runny nose.", src: ["cdcSymptoms"] },
    { text: "Some children also vomit or have diarrhea.", src: ["cdcSymptoms"] },
  ] satisfies FluLine[],
  cold: [
    { text: "Starts **slowly**.", src: ["cdcSymptoms"] },
    { text: "Mostly a runny or stuffy nose and sneezing.", src: ["cdcSymptoms"] },
    { text: "Fever is rare, and aches are mild.", src: ["cdcSymptoms"] },
  ] satisfies FluLine[],
  after: [
    {
      text: "Flu fever usually lasts 3 to 4 days. Most children recover in a few days to 2 weeks.",
      src: ["cdcSymptoms"],
    },
    {
      text: "Flu spreads most easily in the first 3 days of illness, and young children can spread it for longer.",
      src: ["cdcIfSick"],
    },
  ] satisfies FluLine[],
};

/** Who gets sickest from flu. */
export const HIGH_RISK: { intro: FluLine; groups: FluLine[]; note: FluLine } = {
  intro: {
    text: "Any child can get very sick from flu. These children are at the highest risk:",
    src: ["cdcChildren", "cdcHighRisk"],
  },
  groups: [
    {
      text: "**Children under 5**, and most of all those under 2. Babies under 6 months are the most likely to be hospitalized or die, and they're too young for the vaccine.",
      src: ["cdcChildren", "cdcHighRisk"],
    },
    { text: "Children with **asthma** or another lung disease, like cystic fibrosis.", src: ["cdcHighRisk"] },
    { text: "Children with **heart disease**, including heart conditions they were born with.", src: ["cdcHighRisk"] },
    {
      text: "Children with **neurologic or developmental conditions**, or a disability that makes it hard to cough, swallow or clear their airway.",
      src: ["cdcHighRisk"],
    },
    {
      text: "Children with **diabetes** or another hormone or metabolic condition, **sickle cell disease** or another blood disorder, or **kidney or liver disease**.",
      src: ["cdcHighRisk"],
    },
    {
      text: "Children with a **weak immune system** from an illness like cancer or HIV, or from medicines like chemotherapy or long-term steroids.",
      src: ["cdcHighRisk"],
    },
    {
      text: "Children with **obesity**. The AAP counts a body mass index (BMI) at or above the 95th percentile for age and sex. Ask the doctor whether your child's weight counts.",
      src: ["aapHcChronicFlu", "cdcHighRisk"],
    },
    { text: "Children and teens who take **aspirin every day** for a medical condition.", src: ["cdcHighRisk"] },
    { text: "Teens who are **pregnant**, and for 2 weeks after.", src: ["cdcHighRisk"] },
    {
      text: "Children and adults who are American Indian or Alaska Native, Black, or Hispanic or Latino are hospitalized for flu more often.",
      src: ["cdcHighRisk"],
    },
  ],
  note: {
    text: "This list doesn't cover everything. If your child has a health condition, ask their doctor whether it raises their risk.",
    src: ["cdcHighRisk"],
  },
};

/** The flu vaccine. */
export const VACCINE = {
  who: [
    {
      text: "**Every year, for everyone 6 months and older.** Both the American Academy of Pediatrics (AAP) and the CDC recommend it for the 2026–27 season.",
      src: ["aapFlu2627", "aapHcFlu2627", "cdcVax2627"],
    },
    {
      text: "Any flu vaccine that fits your child's age and health will do. There's no need to wait for a particular brand.",
      src: ["aapFlu2627", "cdcVax2627"],
    },
    {
      text: "If your child has had a severe allergic reaction to a flu vaccine or one of its ingredients, or Guillain-Barré syndrome within 6 weeks of one, talk to the doctor before any flu vaccine. An egg allergy is fine.",
      src: ["aapFlu2627", "cdcVax2627"],
    },
    {
      text: "Flu isn't the only shot for this time of year. RSV protection for babies, the COVID-19 vaccine and the pneumococcal vaccine are together on one page.",
      link: { to: "respiratoryVaccines", text: "RSV, flu, COVID-19 and pneumonia shots" },
    },
    {
      text: "Insurance is expected to cover it, and the Vaccines for Children program covers children who qualify.",
      src: ["aapHcFlu2627"],
    },
  ] satisfies FluLine[],
  babies: [
    {
      text: "Babies under 6 months are too young for the vaccine, so they rely on the people around them being vaccinated. A flu shot during pregnancy protects the baby after birth too, and it's safe while breastfeeding.",
      src: ["aapHcFlu2627", "cdcVax2627"],
    },
  ] satisfies FluLine[],
  /** The two-dose rule, shown as a small decision. */
  doses: {
    question: "Is your child 6 months to 8 years old?",
    no: { text: "9 or older: **1 dose** every year.", src: ["cdcVax2627"] } satisfies FluLine,
    yesQuestion: "Has your child had 2 or more flu vaccines in total, before July 1, 2026?",
    yesYes: { text: "**1 dose** this season.", src: ["cdcVax2627"] } satisfies FluLine,
    yesNo: {
      text: "**2 doses**, at least 4 weeks apart. Start the first one as soon as you can.",
      src: ["cdcVax2627", "aapFlu2627"],
    } satisfies FluLine,
    notes: [
      {
        text: "The 2 earlier vaccines can be from different seasons. If you're not sure how many your child has had, ask their doctor. If no one can find a record, your child needs 2 doses this season.",
        src: ["cdcVax2627", "aapFlu2627"],
      },
      {
        text: "If your child turns 9 between the two doses, they still need the second one.",
        src: ["cdcVax2627"],
      },
    ] satisfies FluLine[],
  },
  timing: [
    {
      text: "Getting it by the end of October is best, but **it's still worth getting now**. Flu often peaks from December to February and can last into May.",
      src: ["aapHcFlu2627", "cdcSeason", "cdcMyths"],
    },
    { text: "Protection builds over about 2 weeks after the vaccine.", src: ["cdcMyths"] },
  ] satisfies FluLine[],
  /** Shot or nasal spray. */
  shot: {
    text: "**The shot** is for everyone 6 months and older.",
    src: ["cdcVax2627"],
  } satisfies FluLine,
  spray: {
    text: "**The nasal spray (FluMist)** is for ages 2 to 49. The AAP doesn't prefer one over the other, so most children can have either.",
    src: ["cdcVax2627", "aapFlu2627"],
  } satisfies FluLine,
  sprayNot: {
    intro: "Choose the shot instead if your child:",
    lines: [
      { text: "Is under 2.", src: ["cdcVax2627"] },
      { text: "Is pregnant.", src: ["aapFlu2627", "cdcVax2627"] },
      { text: "Is allergic to gelatin.", src: ["aapFlu2627"] },
      {
        text: "Is 2 to 4 and has asthma, or has wheezed in the past 12 months.",
        src: ["cdcVax2627"],
      },
      {
        text: "Has a weak immune system from any cause, including medicines, or has no working spleen (as with sickle cell disease).",
        src: ["cdcVax2627"],
      },
      { text: "Takes aspirin or another salicylate medicine.", src: ["cdcVax2627"] },
      {
        text: "Lives with or cares for someone whose immune system is so weak they need a protected hospital room.",
        src: ["cdcVax2627"],
      },
      { text: "Has a cochlear implant, or a leak of the fluid around the brain.", src: ["cdcVax2627"] },
      {
        text: "Has taken flu medicine (an antiviral) recently. Tell the doctor or pharmacist, because it can stop the spray from working.",
        src: ["cdcVax2627"],
      },
    ] satisfies FluLine[],
    after: {
      text: "Children 5 and older with asthma, or children with another long-term condition such as heart, lung, kidney, liver, blood, nerve or metabolic disease, may be able to have the spray. Ask their doctor first.",
      src: ["aapFlu2627", "cdcVax2627"],
    } satisfies FluLine,
  },
  home: {
    text: "Since 2024, the FDA has allowed parents to give FluMist at home to children 2 to 17, with a prescription filled through an online pharmacy, where that service is available. It doesn't reach every state yet, so ask your child's doctor whether it's an option for your family.",
    src: ["fdaFluMist"],
  } satisfies FluLine,
};

/** Common worries about the vaccine, as questions a parent asks. */
export const WORRIES: { q: string; a: FluLine[] }[] = [
  {
    q: "Can the vaccine give my child flu?",
    a: [
      {
        text: "No. The shot has no live virus, and the spray's weakened virus can't cause flu illness.",
        src: ["cdcMyths"],
      },
    ],
  },
  {
    q: "What side effects are normal?",
    a: [
      {
        text: "After the shot: a sore, red or swollen arm, and sometimes a low fever, headache or aches that last a day or two.",
        src: ["cdcMyths"],
      },
      {
        text: "After the spray: a runny nose is common. Some children get a fever, sore throat, cough, headache, aches or wheezing, and fever is most common in children 2 to 6.",
        src: ["cdcMyths", "fdaFluMist"],
      },
    ],
  },
  {
    q: "My child has an egg allergy. Is it safe?",
    a: [
      {
        text: "Yes. Children with an egg allergy, even a severe one, can have any flu vaccine for their age with no extra steps.",
        src: ["cdcVax2627"],
      },
    ],
  },
  {
    q: "Can the shot cause a fever seizure?",
    a: [
      {
        text: "Rarely. Children 6 months to 4 years have a small extra risk in the first day after a standard-dose shot: about 1 extra fever seizure for every 22,600 doses of this season's type of vaccine. The AAP weighed this and still recommends the vaccine. The chance is a little higher when the flu shot and the pneumococcal shot are given on the same day; your doctor can talk with you about the timing.",
        src: ["flucelvaxLabel", "aapFlu2627", "pcvVis"],
      },
      {
        text: "A past seizure, including a fever seizure, isn't a reason to skip the flu vaccine.",
        src: ["aapFlu2627"],
      },
    ],
  },
  {
    q: "My child got the vaccine last year and still got flu. Why bother?",
    a: [
      {
        text: "Flu viruses change and protection fades, so a new vaccine is needed each year. A vaccinated child can still catch flu, but it's usually milder.",
        src: ["cdcMyths"],
      },
      {
        text: "In a CDC study of children who died of flu from 2016 to 2025, more than 4 in 5 weren't fully vaccinated, and the vaccine lowered a child's risk of dying from flu by an estimated 80%. That estimate comes from comparing the children who died with vaccination rates across the country, not from a trial.",
        src: ["leonard2026"],
      },
    ],
  },
  {
    q: "Isn't it better to just get flu and build immunity?",
    a: [
      {
        text: "No. The vaccine protects without the risks of the illness. Flu can lead to pneumonia, ear and sinus infections and dehydration, and sometimes to swelling of the brain or heart.",
        src: ["cdcMyths", "cdcChildren", "cdcSymptoms"],
      },
    ],
  },
];

/** Other ways to keep flu out of the house. */
export const PREVENT: FluLine[] = [
  { text: "Wash hands often, and teach your kids to cover their coughs.", src: ["cdcChildren"] },
  { text: "Keep anyone who's sick apart from the rest of the family as much as you can, especially from anyone at high risk.", src: ["cdcCaring"] },
  { text: "Clean surfaces people touch often, and let in fresh air when you can.", src: ["cdcCaring"] },
  {
    text: "Holding a sick child? Rest their chin on your shoulder so they don't cough in your face.",
    src: ["cdcCaring"],
  },
];

/** Caring for a child with flu at home. */
export const HOME_CARE: FluLine[] = [
  {
    text: "**Rest and fluids.** Offer drinks often. If your child is vomiting or has diarrhea, an oral rehydration solution replaces the water and salts they lose.",
    src: ["aapFever2011", "aapDehydration"],
    link: { to: "medicineCabinet", text: "What I keep at home" },
  },
  {
    text: "**For fever and aches,** give acetaminophen, or ibuprofen from 6 months, dosed by weight. The goal is comfort, not a normal temperature. Ask the doctor before giving any fever medicine to a baby under 6 months.",
    src: ["aapFever2011", "aapFeverBaby"],
    link: { to: "doseCalculator", text: "Find the dose" },
  },
  {
    text: "**Never give aspirin** to a child or teen with flu, including medicines with salicylate like regular Pepto-Bismol. It can cause Reye's syndrome, a rare but very serious illness.",
    src: ["cdcIfSick"],
  },
  {
    text: "**Skip cough and cold medicines.** They aren't recommended for children under 4, and for ages 4 to 6 only if the doctor says so.",
    src: ["aapCoughCold"],
  },
  {
    text: "**For cough from age 1,** ½ to 1 teaspoon (2 to 5 mL) of honey can ease coughing and help sleep. Never give honey before age 1.",
    src: ["oduwole2018", "aapCoughCold"],
  },
];

/** Flu medicine (antivirals). */
export const ANTIVIRALS: FluLine[] = [
  {
    text: "Prescription flu medicine (an antiviral) can help a child get better about a day sooner and lowers the chance of some serious problems from flu, such as ear infections. Most of the evidence that it prevents hospital stays and deaths comes from studies that watched patients rather than from trials.",
    src: ["cdcAntivirals", "malosh2018"],
  },
  {
    text: "**Call the doctor as soon as flu symptoms start** if your child is under 5, has a condition on the high-risk list, or seems very sick, and still call if it has been more than 2 days. The AAP recommends flu medicine for these children, started as soon as possible.",
    src: ["aapFlu2627", "cdcAntivirals"],
  },
  {
    text: "For other children, the doctor may offer it if they can start it within 2 days of the first symptoms.",
    src: ["aapFlu2627", "cdcAntiviralsHcp"],
  },
  {
    text: "It works best started early, but it's still worth starting later for a child at high risk or in the hospital. For a child in the hospital, the hospital team decides. The doctor doesn't need to wait for a flu test result.",
    src: ["cdcAntivirals", "cdcAntiviralsHcp", "aapFlu2627"],
  },
  {
    text: "**Oseltamivir (Tamiflu)** comes as a liquid or capsule, is usually taken for 5 days, and is recommended from birth. Nausea and vomiting are the most common side effects.",
    src: ["cdcAntivirals"],
  },
  {
    text: "**Baloxavir (Xofluza)** is a single dose for children 5 and older who aren't in the hospital. The FDA approved a generic version for this season, but pharmacies may not have it yet.",
    src: ["cdcAntivirals", "aapFlu2627", "aapHcFlu2627"],
  },
  {
    text: "If someone at home is at high risk or is a baby under 6 months, the doctor may treat your other children who get sick too. If a high-risk child was around someone with flu and isn't well protected by a flu vaccine this season, the doctor may give medicine to prevent it. It has to start within 2 days, and it isn't usually given to babies under 3 months.",
    src: ["aapFlu2627"],
  },
];

/** Going back to school or child care. */
export const BACK_TO_SCHOOL: FluLine[] = [
  {
    text: "Your child can go back once both of these have been true for at least 24 hours: **their symptoms are getting better overall, and they've had no fever without using fever medicine.**",
    src: ["cdcPrecautions", "cdcSchool"],
  },
  {
    text: "For the next 5 days, keep up hand washing and covering coughs, and keep some distance from anyone at high risk.",
    src: ["cdcPrecautions"],
  },
  {
    text: "If the fever comes back or they get worse, keep them home again. Your school or child care may also have its own rules.",
    src: ["cdcPrecautions", "cdcSchool"],
  },
];

/** When to get help, from most to least urgent. Matches the ladder on the "My kid is sick" page. */
export const GET_HELP: { level: "now" | "today"; title: string; lines: FluLine[] }[] = [
  {
    level: "now",
    title: "Get seen right away",
    lines: [
      { text: "Breathing fast, working hard to breathe, or ribs pulling in with each breath.", src: ["cdcSymptoms"] },
      { text: "Chest pain.", src: ["cdcSymptoms"] },
      { text: "Muscle pain so bad your child won't walk.", src: ["cdcSymptoms"] },
      {
        text: "Signs of dehydration: no pee in 8 hours, a dry mouth, or no tears when crying.",
        src: ["cdcSymptoms"],
        link: { to: "sickChild", text: "Dehydration check" },
      },
      { text: "Not alert, or not interacting with you while awake.", src: ["cdcSymptoms"] },
      {
        text: "A seizure. For a first seizure, call 911 or go to the emergency room.",
        src: ["cdcSymptoms", "cdcSeizure", "aapWhereToGo"],
      },
      { text: "Fever above 104°F (40°C) that doesn't come down with fever medicine.", src: ["cdcSymptoms"] },
      {
        text: "**Fever or cough that gets better, then comes back or gets worse.** This can mean pneumonia or another infection on top of flu.",
        src: ["cdcSymptoms"],
      },
      { text: "A long-term condition getting worse, like an asthma flare.", src: ["cdcSymptoms"] },
      {
        text: "A baby under 3 months with a temperature of 100.4°F (38°C) or higher. Call the doctor now, day or night, or go to the emergency room if you can't reach anyone right away.",
        src: ["cdcSymptoms", "aapWhenToCall", "aapWhereToGo"],
      },
    ],
  },
  {
    level: "today",
    title: "Call the doctor today",
    lines: [
      {
        text: "Flu symptoms in a child under 5 or any child on the high-risk list, so the doctor can decide about flu medicine.",
        src: ["aapFlu2627", "cdcAntivirals"],
      },
      {
        text: "Fever for more than 24 hours in a child under 2, or more than 3 days in a child 2 or older.",
        src: ["aapWhenToCall"],
      },
      { text: "Still acting sick after the fever comes down, or seeming to get worse.", src: ["aapWhenToCall"] },
    ],
  },
];

/** Sources used only on this page. */
const FLU_SOURCES: Source[] = [
  {
    id: "malosh2018",
    cite: "Malosh RE, et al. Clinical Infectious Diseases. 2018;66(10):1492-1500.",
    title: "Efficacy and safety of oseltamivir in children: systematic review and individual patient data meta-analysis of randomized controlled trials",
    date: "May 2, 2018",
    pmid: "29186364",
    doi: "10.1093/cid/cix1040",
    url: "https://doi.org/10.1093/cid/cix1040",
  },
  {
    id: "pcvVis",
    cite: "Centers for Disease Control and Prevention. Vaccine Information Statement.",
    title: "Pneumococcal conjugate vaccine (PCV): what you need to know",
    date: "May 29, 2025",
    url: "https://www.cdc.gov/vaccines/hcp/current-vis/pneumococcal-conjugate.html",
  },
  {
    id: "aapFlu2627",
    cite: "Committee on Infectious Diseases. American Academy of Pediatrics policy statement. Pediatrics. 2026;158(5):e2026078778.",
    title: "Recommendations for prevention and control of influenza in children, 2026–2027: policy statement",
    date: "November 2026 (online August 10, 2026)",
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
    id: "aapHcChronicFlu",
    cite: "American Academy of Pediatrics. HealthyChildren.org.",
    title: "Flu: how to protect children & teens with chronic health conditions",
    date: "Last updated January 23, 2026",
    url: "https://www.healthychildren.org/English/health-issues/conditions/chronic/Pages/flu-a-guide-for-parents-of-children-or-adolescents-with-chronic-health-conditions.aspx",
  },
  {
    id: "flucelvaxLabel",
    cite: "Seqirus Inc. Prescribing information.",
    title: "Flucelvax (influenza vaccine) injectable suspension, 2026–2027 formula",
    date: "Revised July 2026",
    url: "https://labeling.seqirus.com/PI/US/FLUCELVAX/EN/FLUCELVAX-Prescribing-Information.pdf",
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
    id: "cdcFluView",
    cite: "Centers for Disease Control and Prevention. FluView.",
    title: "Weekly US influenza surveillance report: week 48, ending December 5, 2026",
    date: "December 11, 2026",
    url: "https://www.cdc.gov/fluview/surveillance/2026-week-48.html",
  },
  {
    id: "cdcChildren",
    cite: "Centers for Disease Control and Prevention.",
    title: "Flu and children",
    date: "Last updated June 16, 2026",
    url: "https://www.cdc.gov/flu/highrisk/children.html",
  },
  {
    id: "cdcHighRisk",
    cite: "Centers for Disease Control and Prevention.",
    title: "People at increased risk for flu complications",
    date: "Last reviewed September 11, 2024",
    url: "https://www.cdc.gov/flu/highrisk/index.htm",
  },
  {
    id: "cdcSymptoms",
    cite: "Centers for Disease Control and Prevention.",
    title: "Signs and symptoms of flu",
    date: "Last reviewed August 26, 2024",
    url: "https://www.cdc.gov/flu/signs-symptoms/index.html",
  },
  {
    id: "cdcIfSick",
    cite: "Centers for Disease Control and Prevention.",
    title: "Flu: what to do if you get sick",
    date: "Last reviewed August 30, 2024",
    url: "https://www.cdc.gov/flu/takingcare/index.html",
  },
  {
    id: "cdcCaring",
    cite: "Centers for Disease Control and Prevention.",
    title: "Caring for someone sick",
    date: "Last reviewed March 22, 2024",
    url: "https://www.cdc.gov/flu/takingcare/caring-for-someone.html",
  },
  {
    id: "cdcAntivirals",
    cite: "Centers for Disease Control and Prevention.",
    title: "Treating flu with antiviral drugs",
    date: "Last updated June 26, 2026",
    url: "https://www.cdc.gov/flu/treatment/antiviral-drugs.html",
  },
  {
    id: "cdcAntiviralsHcp",
    cite: "Centers for Disease Control and Prevention.",
    title: "Influenza antiviral medications: summary for clinicians",
    date: "Last updated December 18, 2026",
    url: "https://www.cdc.gov/flu/hcp/antivirals/summary-clinicians.html",
  },
  {
    id: "cdcMyths",
    cite: "Centers for Disease Control and Prevention.",
    title: "Misconceptions about seasonal flu and flu vaccines",
    date: "Last reviewed September 6, 2024",
    url: "https://www.cdc.gov/flu/prevention/misconceptions.html",
  },
  {
    id: "cdcSeason",
    cite: "Centers for Disease Control and Prevention.",
    title: "Flu season",
    date: "Last reviewed September 26, 2025",
    url: "https://www.cdc.gov/flu/about/season.html",
  },
  {
    id: "cdcPrecautions",
    cite: "Centers for Disease Control and Prevention.",
    title: "Preventing spread of respiratory viruses when you're sick",
    date: "August 18, 2025",
    url: "https://www.cdc.gov/respiratory-viruses/prevention/precautions-when-sick.html",
  },
  {
    id: "cdcSchool",
    cite: "Centers for Disease Control and Prevention.",
    title: "When students or staff are sick",
    date: "Last reviewed August 19, 2024",
    url: "https://www.cdc.gov/children-and-school-preparedness/infection-prevention/when-sick.html",
  },
  {
    id: "fdaFluMist",
    cite: "US Food and Drug Administration.",
    title: "FDA approves nasal spray influenza vaccine for self- or caregiver-administration",
    date: "September 20, 2024",
    url: "https://www.fda.gov/news-events/press-announcements/fda-approves-nasal-spray-influenza-vaccine-self-or-caregiver-administration",
  },
];

/** Sources shared with the "My kid is sick" page, by id. */
const SHARED_SOURCE_IDS = [
  "aapFever2011",
  "aapFeverBaby",
  "aapWhenToCall",
  "aapCoughCold",
  "aapDehydration",
  "oduwole2018",
  "aapWhereToGo",
  "cdcSeizure",
  "chopDistress",
];

export const SOURCES: Source[] = [
  ...FLU_SOURCES,
  ...SHARED_SOURCE_IDS.map((id) => {
    const s = SICK_CHILD_SOURCES.find((x) => x.id === id);
    if (!s) throw new Error(`fluSeason: source ${id} is missing from sickChild.ts`);
    return s;
  }),
];
