// Content for the families' "My kid is sick. What do I do?" guide.
//
// Every medical statement here comes from a source in SOURCES below, named by its id in the
// line's `src` list. Before changing a threshold (a temperature, an age, a number of days),
// check it against that source. The guide is shown by components/sick/SickChildGuide.astro.

/** The age groups a parent picks from. Each changes which home-care lines and warnings show. */
export type AgeId = "u3m" | "m3to5" | "m6to11" | "y1to5" | "y6up";

/**
 * Other pages of the site this guide links to, found by their Studio page (by tool or by slug),
 * so links follow a page if it is moved. A link shows only once its page is published with real
 * content; until then its words show as plain text.
 */
export type LinkKey =
  | "doseCalculator"
  | "medicineCabinet"
  | "strepColdEar"
  | "bellyPain"
  | "fluSeason"
  | "careOptions"
  | "vaccinesByAge"
  | "terms";

export interface Line {
  text: string;
  /** Ages this line is about. Leave out when it applies to every age. */
  ages?: AgeId[];
  /** The tag shown before the line while no age is picked, when the ages' own names don't fit. */
  ageLabel?: string;
  /** Ids from SOURCES. */
  src?: string[];
  /** A link to another page of the site, put after the text. */
  link?: { to: LinkKey; text: string };
}

export interface Symptom {
  id: string;
  label: string;
  /** What it usually is, in a sentence or two. */
  about: Line[];
  home: Line[];
  /** Call the child's doctor today (or the after-hours line). */
  callToday: Line[];
  /** Go to the emergency room now (911 if the 911 box applies). */
  erNow: Line[];
}

export const AGES: { id: AgeId; label: string; short: string }[] = [
  { id: "u3m", label: "Younger than 3 months", short: "Under 3 months" },
  { id: "m3to5", label: "3 to 5 months", short: "3 to 5 months" },
  { id: "m6to11", label: "6 to 11 months", short: "6 to 11 months" },
  { id: "y1to5", label: "1 to 5 years", short: "1 to 5 years" },
  { id: "y6up", label: "6 years and older", short: "6 and older" },
];

const NOT_U3M: AgeId[] = ["m3to5", "m6to11", "y1to5", "y6up"];
const UNDER_6M: AgeId[] = ["u3m", "m3to5"];
const FROM_6M: AgeId[] = ["m6to11", "y1to5", "y6up"];
const FROM_1Y: AgeId[] = ["y1to5", "y6up"];

/** Call 911 for any of these. Shown first, above everything else. */
export const CALL_911: Line[] = [
  { text: "Won't wake up or respond to you." },
  {
    text: "Is struggling to breathe, or their lips or face look blue or gray.",
    src: ["chopDistress", "aapCroup"],
  },
  {
    text: "Has a seizure that won't stop, or trouble breathing after one. See \"Seizures\" below.",
    src: ["cdcSeizure", "aapFebrileSeizures"],
  },
  { text: "Is in danger right now." },
];

/** Shown under each age choice once it's picked: what changes at this age. */
export const AGE_NOTES: Record<AgeId, Line[]> = {
  u3m: [
    {
      text: "Is their temperature 100.4°F (38°C) or higher? Call the doctor now, day or night, or go to the emergency room if you can't reach anyone right away. Do this even if your baby seems fine.",
      src: ["aapWhenToCall", "aapFebrileInfant", "aapWhereToGo", "nice143"],
    },
    {
      text: "Take the temperature in the bottom (rectal). It's the most accurate way at this age. Don't use an ear thermometer before 6 months.",
      src: ["aapFeverBaby"],
    },
    {
      text: "Don't give fever medicine before you talk to the doctor.",
      link: { to: "doseCalculator", text: "Why the dose calculator starts at 6 months" },
    },
  ],
  m3to5: [
    {
      text: "Call the doctor for a temperature of 101°F (38.3°C) or higher.",
      src: ["aapFeverBaby"],
    },
    {
      text: "Ask the doctor before giving any fever or pain medicine at this age.",
      link: { to: "doseCalculator", text: "Why the dose calculator starts at 6 months" },
    },
  ],
  m6to11: [
    {
      text: "Acetaminophen (Tylenol) or ibuprofen (Motrin, Advil) can help your baby feel better. Dose by weight.",
      src: ["aapFever2011"],
      link: { to: "doseCalculator", text: "Find the dose" },
    },
    {
      text: "No honey before 1 year. It can cause infant botulism.",
      src: ["aapCoughCold"],
    },
  ],
  y1to5: [
    {
      text: "Acetaminophen or ibuprofen can help your child feel better. Dose by weight, not age.",
      src: ["aapFever2011"],
      link: { to: "doseCalculator", text: "Find the dose" },
    },
    {
      text: "Skip cough and cold medicines. They aren't recommended under 4, and from 4 to 6 only if the doctor says so.",
      src: ["aapCoughCold", "dart2009"],
    },
  ],
  y6up: [
    {
      text: "Acetaminophen or ibuprofen can help. Dose by weight until your child is big enough for the adult dose on the label.",
      src: ["aapFever2011"],
      link: { to: "doseCalculator", text: "Find the dose" },
    },
    {
      text: "Cough and cold medicines are allowed at this age, but there's little good evidence that they help. If you use one, check that it doesn't also contain acetaminophen you're already giving.",
      src: ["aapCoughCold", "smith2014"],
    },
    {
      text: "For teens: private (confidential) care is part of good health care, and the American Academy of Pediatrics supports it. Your teen can ask their doctor what stays between them.",
      src: ["chung2024"],
    },
  ],
};

/** For a fever with any of these, call the doctor right away, at any age. */
export const ALWAYS_CALL: Line[] = [
  {
    text: "Has sickle cell disease, cancer, or another immune problem, takes steroids or other medicines that weaken the immune system, or has a heart condition.",
    src: ["aapWhenToCall"],
  },
];

export const SYMPTOMS: Symptom[] = [
  {
    id: "fever",
    label: "Fever",
    about: [
      {
        text: "Fever is the body fighting an infection, most often a virus. It isn't harmful by itself, and the number on the thermometer doesn't tell you how sick your child is. How your child acts tells you more.",
        src: ["aapFever2011"],
        link: { to: "fluSeason", text: "Flu this season: signs and care at home" },
      },
    ],
    home: [
      {
        text: "Treat for comfort, not to get to a normal number. Offer fluids often.",
        src: ["aapFever2011"],
      },
      {
        text: "If they perk up and play once the fever comes down, that's a good sign.",
        ages: NOT_U3M,
        src: ["aapWhenToCall"],
      },
      {
        text: "Acetaminophen (Tylenol) and ibuprofen (Motrin, Advil) both work. Dose by weight.",
        ages: FROM_6M,
        src: ["aapFever2011"],
        link: { to: "doseCalculator", text: "Children's dose calculator" },
      },
    ],
    callToday: [
      {
        text: "Your baby is under 3 months with a temperature of 100.4°F (38°C) or higher. Call the doctor now, day or night, or go to the emergency room if you can't reach anyone right away.",
        ages: ["u3m"],
        src: ["aapWhenToCall", "aapFebrileInfant", "aapWhereToGo"],
      },
      {
        text: "Temperature 101°F (38.3°C) or higher.",
        ages: ["m3to5"],
        src: ["aapFeverBaby"],
      },
      {
        text: "Temperature 103°F (39.4°C) or higher.",
        ages: ["m6to11"],
        src: ["aapFeverBaby"],
      },
      {
        text: "Fever has lasted more than 24 hours in a child under 2, or more than 3 days (72 hours) in a child 2 or older.",
        ages: NOT_U3M,
        src: ["aapWhenToCall"],
      },
      {
        text: "Fever of 5 days or more, even if your child seems better. Some illnesses, like Kawasaki disease, start this way.",
        ages: NOT_U3M,
        src: ["nice143", "jone2024", "mccrindle2017"],
      },
      {
        text: "Temperature goes above 104°F (40°C) again and again.",
        src: ["aapWhenToCall"],
      },
      {
        text: "Still acts sick once the fever comes down, or seems to be getting worse.",
        src: ["aapWhenToCall"],
      },
      {
        text: "Fever with severe ear pain, a bad sore throat, repeated vomiting or diarrhea, or a rash you can't explain.",
        src: ["aapWhenToCall"],
      },
    ],
    erNow: [
      {
        text: "Under 3 months with a temperature of 100.4°F (38°C) or higher, and you can't reach the doctor right away.",
        ages: ["u3m"],
        src: ["aapWhereToGo", "nice143"],
      },
      {
        text: "Very sleepy and hard to wake, doesn't stay awake, or doesn't respond to you like usual.",
        src: ["nice143"],
      },
      {
        text: "Stiff neck, or a severe headache.",
        src: ["nice143", "aapWhenToCall"],
      },
      {
        text: "A rash of small red or purple spots that don't fade when you press a clear glass on them.",
        src: ["nice143"],
      },
      {
        text: "The soft spot on a baby's head bulges out.",
        ages: ["u3m", "m3to5", "m6to11", "y1to5"],
        ageLabel: "Babies and toddlers",
        src: ["nice143"],
      },
      {
        text: "Skin that looks pale, blotchy, gray or blue, or a weak, high-pitched cry that won't stop.",
        src: ["nice143"],
      },
      {
        text: "Got hot in an overheated place, like a closed car. Call 911.",
        src: ["aapWhenToCall", "aapFeverBaby"],
      },
    ],
  },
  {
    id: "nose",
    label: "Stuffy or runny nose",
    about: [
      {
        text: "Almost always a cold, which is a virus. Colds last longer than most people expect: in 9 of 10 children, symptoms are gone by about 15 days.",
        src: ["thompson2013"],
      },
      {
        text: "Thick yellow or green mucus is common with a cold. Antibiotics don't help colds, even with colored mucus, and they can cause side effects.",
        src: ["kenealy2025"],
      },
    ],
    home: [
      {
        text: "Put 2 to 3 drops of salt water (saline) in each nostril, then suction or have your child blow. Do this whenever they can't breathe through their nose.",
        src: ["aapCoughCold"],
        link: { to: "medicineCabinet", text: "What's in my medicine cabinet" },
      },
      {
        text: "Clearing the nose before feeds and sleep can help a baby eat and rest.",
        ages: ["u3m", "m3to5", "m6to11"],
      },
      {
        text: "If the air at home is dry, a humidifier helps keep mucus from drying out.",
        src: ["aapCoughCold"],
      },
      {
        text: "Offer plenty to drink. Fluids thin the mucus.",
        src: ["aapCoughCold"],
      },
      {
        text: "Skip cough and cold medicines at this age.",
        ages: ["u3m", "m3to5", "m6to11", "y1to5"],
        src: ["aapCoughCold", "dart2009"],
      },
    ],
    callToday: [
      {
        text: "Runny nose or daytime cough lasting more than 10 days without getting better.",
        ages: FROM_1Y,
        src: ["wald2013"],
      },
      {
        text: "Getting better, then suddenly worse again, or a new fever after the first days.",
        ages: FROM_1Y,
        src: ["wald2013"],
      },
      {
        text: "Fever of 102.2°F (39°C) or higher with thick nasal mucus for 3 days in a row.",
        ages: FROM_1Y,
        src: ["wald2013"],
      },
      {
        text: "Can't feed well because of the stuffy nose, even after saline and suction.",
        ages: ["u3m", "m3to5", "m6to11"],
        src: ["nice143"],
      },
    ],
    erNow: [
      {
        text: "Breathing fast or hard, or the skin pulls in between the ribs with each breath. See \"Breathing fast, hard or noisy\".",
        src: ["chopDistress", "nice143"],
      },
    ],
  },
  {
    id: "cough",
    label: "Cough",
    about: [
      {
        text: "Most coughs come with colds and are the body clearing mucus. A cough can last 3 to 4 weeks: in 9 of 10 children it's gone by about 25 days.",
        src: ["thompson2013"],
      },
      {
        text: "A barky, seal-like cough, often at night, is usually croup.",
        src: ["aapCroup"],
      },
    ],
    home: [
      {
        text: "Honey, 2 to 5 mL (½ to 1 teaspoon) at bedtime, may ease a night cough and help your child sleep a little better. If you have no honey, you can try corn syrup, though it hasn't been tested the way honey has.",
        ages: FROM_1Y,
        src: ["aapCoughCold", "oduwole2018", "paul2007"],
      },
      {
        text: "No honey before 1 year. It can cause infant botulism.",
        ages: ["u3m", "m3to5", "m6to11"],
        src: ["aapCoughCold"],
      },
      {
        text: "For children 2 and older, a mentholated rub (like Vicks VapoRub) on the chest and neck can ease night cough. Keep it away from the nose and mouth.",
        ages: FROM_1Y,
        src: ["aapCoughCold", "paul2010"],
      },
      {
        text: "Croup: keep your child calm. Crying makes the cough and breathing worse.",
        src: ["aapCroup"],
      },
    ],
    callToday: [
      {
        text: "Coughing fits, a \"whoop\" when breathing in after coughing, or vomiting after coughing fits. These can be whooping cough.",
        src: ["cdcPertussis"],
        link: { to: "vaccinesByAge", text: "Vaccines by age" },
      },
      {
        text: "Cough with fever and fast breathing.",
        src: ["nice143"],
      },
      {
        text: "Daytime cough lasting more than 10 days without getting better.",
        ages: FROM_1Y,
        src: ["wald2013"],
      },
    ],
    erNow: [
      {
        text: "A baby who stops breathing for a moment, turns blue or struggles to breathe with coughing fits. Call 911.",
        ages: ["u3m", "m3to5", "m6to11"],
        src: ["cdcPertussis"],
      },
      {
        text: "Harsh, noisy breathing in (stridor) while resting, or a whistling sound that gets louder with each breath.",
        src: ["aapCroup"],
      },
      {
        text: "Drooling, or a lot of trouble swallowing their own spit.",
        src: ["aapCroup"],
      },
    ],
  },
  {
    id: "throat",
    label: "Sore throat",
    about: [
      {
        text: "Usually a virus that gets better on its own, in 2 to 7 days for most children.",
        src: ["thompson2013"],
        link: { to: "strepColdEar", text: "How to tell strep, a cold and an ear infection apart" },
      },
      {
        text: "Strep throat is more likely in school-age children. It's uncommon under 3, and doctors usually don't test for it at that age.",
        ages: ["y1to5", "y6up"],
        src: ["shulman2012"],
      },
    ],
    home: [
      {
        text: "Plenty to drink, and soft or cold foods if swallowing hurts.",
      },
      {
        text: "Acetaminophen or ibuprofen for pain.",
        ages: FROM_6M,
        src: ["aapFever2011"],
        link: { to: "doseCalculator", text: "Find the dose" },
      },
    ],
    callToday: [
      {
        text: "Sore throat and fever without a cough or runny nose. This is when a strep test makes the most sense.",
        ages: ["y1to5", "y6up"],
        src: ["shulman2012", "linder2026"],
      },
      {
        text: "Severe sore throat with a fever.",
        src: ["aapWhenToCall"],
      },
    ],
    erNow: [
      {
        text: "Drooling, can't swallow their own spit, or trouble breathing.",
        src: ["aapCroup"],
      },
      {
        text: "Stiff neck.",
        src: ["nice143", "aapWhenToCall"],
      },
    ],
  },
  {
    id: "ear",
    label: "Ear pain",
    about: [
      {
        text: "Often an ear infection or fluid behind the eardrum after a cold. Many get better on their own, and earache is gone by 7 to 8 days in 9 of 10 children.",
        src: ["thompson2013", "lieberthal2013"],
        link: { to: "strepColdEar", text: "How to tell strep, a cold and an ear infection apart" },
      },
    ],
    home: [
      {
        text: "Treat the pain. Acetaminophen or ibuprofen helps, whether or not antibiotics are needed.",
        ages: FROM_6M,
        src: ["lieberthal2013"],
        link: { to: "doseCalculator", text: "Find the dose" },
      },
      {
        text: "For a mild ear infection in a child 2 or older, or in one ear at 6 to 23 months, doctors may suggest waiting 2 to 3 days before antibiotics.",
        ages: ["m6to11", "y1to5", "y6up"],
        src: ["lieberthal2013"],
      },
    ],
    callToday: [
      {
        text: "Your baby is younger than 6 months. The AAP's ear infection guideline covers only children 6 months and older, so a younger baby needs a doctor's exam.",
        ages: UNDER_6M,
        src: ["lieberthal2013"],
      },
      {
        text: "Pain is severe, or has lasted 48 hours or more.",
        src: ["lieberthal2013", "aapWhenToCall"],
      },
      {
        text: "Temperature 102.2°F (39°C) or higher.",
        src: ["lieberthal2013"],
      },
      {
        text: "Fluid or pus draining from the ear.",
        src: ["lieberthal2013"],
      },
    ],
    erNow: [
      {
        text: "Stiff neck, or very sleepy and hard to wake.",
        src: ["nice143"],
      },
    ],
  },
  {
    id: "vomiting",
    label: "Vomiting",
    about: [
      {
        text: "Most often a stomach virus. Vomiting usually lasts 1 to 2 days and stops within 3 days. The main job is keeping your child from drying out.",
        src: ["nice84"],
        link: { to: "bellyPain", text: "Where belly pain comes from, and when to go in" },
      },
    ],
    home: [
      {
        text: "Give small sips: 1 teaspoon (5 mL) of an oral rehydration solution (like Pedialyte) every 5 minutes, with a spoon or syringe. Slowly give more as it stays down.",
        src: ["king2003"],
        link: { to: "medicineCabinet", text: "What's in my medicine cabinet" },
      },
      {
        text: "Keep breastfeeding or formula feeding.",
        ages: ["u3m", "m3to5", "m6to11"],
        src: ["king2003", "aapElectrolyte"],
      },
      {
        text: "Offer usual foods once they want to eat. There's no need to hold back food for more than 24 hours.",
        ages: FROM_6M,
        src: ["king2003", "aapElectrolyte"],
      },
      {
        text: "Skip soda and fruit juice while they're losing a lot of fluid.",
        src: ["nice84"],
      },
    ],
    callToday: [
      {
        text: "Signs of getting dry. Use the dehydration check below.",
        src: ["aapDehydration", "nice84"],
      },
      {
        text: "Refuses the rehydration drink, or keeps vomiting it up.",
        src: ["nice84"],
      },
      {
        text: "Vomiting lasts more than 3 days.",
        src: ["nice84"],
      },
      {
        text: "Repeated vomiting with a fever.",
        src: ["aapWhenToCall"],
      },
      {
        text: "Your child has diabetes. Treat vomiting as a sign of low insulin until proven otherwise: check ketones, call the diabetes team now, and don't stop insulin.",
        src: ["phelan2022"],
      },
    ],
    erNow: [
      {
        text: "Your child has diabetes and vomiting lasts more than 2 hours, ketones stay high, breathing is deep and fast, the breath smells fruity, or they seem confused or worn out.",
        src: ["phelan2022"],
      },
      {
        text: "In a boy, pain or swelling in the testicle or scrotum. It can start as belly pain and vomiting, and every hour counts.",
        src: ["aapTorsion"],
      },
      {
        text: "Vomit is green (bile) at any age, bright yellow in a baby, or has blood in it.",
        src: ["nice84", "filion2025"],
      },
      {
        text: "Belly pain that's severe or stays in one spot, or a swollen, hard belly.",
        src: ["nice84"],
      },
      {
        text: "Any sign of severe dehydration in the check below, or very sleepy and hard to wake.",
        src: ["nice84", "aapDehydration"],
      },
      {
        text: "Stiff neck, a bulging soft spot, or a rash that doesn't fade under a glass.",
        src: ["nice84"],
      },
    ],
  },
  {
    id: "diarrhea",
    label: "Diarrhea",
    about: [
      {
        text: "Usually a stomach virus. Diarrhea usually lasts 5 to 7 days and stops within 2 weeks.",
        src: ["nice84"],
      },
    ],
    home: [
      {
        text: "Keep up fluids. Oral rehydration solution replaces the salt and water lost with each watery stool.",
        src: ["king2003", "aapElectrolyte"],
        link: { to: "medicineCabinet", text: "What's in my medicine cabinet" },
      },
      {
        text: "For a child 6 months to 5 years who is only mildly sick and still drinking, half-strength apple juice (half juice, half water) and their usual drinks did as well as electrolyte drinks in a large trial at one Canadian children's emergency room, with fewer treatment failures (17% vs 25%).",
        ages: ["m6to11", "y1to5"],
        ageLabel: "6 months to 5 years",
        src: ["freedman2016"],
      },
      {
        text: "Keep breastfeeding or formula feeding.",
        ages: ["u3m", "m3to5", "m6to11"],
        src: ["king2003"],
      },
      {
        text: "Keep feeding their usual foods.",
        ages: FROM_6M,
        src: ["king2003", "aapElectrolyte"],
      },
      {
        text: "Don't give anti-diarrhea medicines (like Imodium) unless the doctor says to.",
        src: ["nice84"],
        link: { to: "medicineCabinet", text: "What's not in my medicine cabinet" },
      },
    ],
    callToday: [
      {
        text: "Signs of getting dry. Use the dehydration check below.",
        src: ["aapDehydration", "nice84"],
      },
      {
        text: "Blood or mucus in the stool.",
        src: ["nice84"],
      },
      {
        text: "Diarrhea lasts more than 7 days.",
        src: ["nice84"],
      },
      {
        text: "Repeated diarrhea with a fever.",
        src: ["aapWhenToCall"],
      },
    ],
    erNow: [
      {
        text: "Any sign of severe dehydration in the check below, or very sleepy and hard to wake.",
        src: ["nice84", "aapDehydration"],
      },
      {
        text: "Severe belly pain or a swollen belly.",
        src: ["nice84"],
      },
    ],
  },
  {
    id: "drinking",
    label: "Not drinking or peeing less",
    about: [
      {
        text: "Children dry out faster than adults, especially with vomiting, diarrhea or fever. The dehydration check below shows what to watch for and when to get help. Most of these signs were studied in children under 5.",
        src: ["aapDehydration", "king2003"],
      },
    ],
    home: [
      {
        text: "Small amounts often work better than big gulps: 1 teaspoon (5 mL) every 5 minutes, then more as it stays down.",
        src: ["king2003"],
      },
      {
        text: "A stuffy nose can make feeding hard. Clear it with saline and suction before feeds.",
        ages: ["u3m", "m3to5", "m6to11"],
        src: ["aapCoughCold"],
      },
      {
        text: "A sore throat can make drinking hurt. Pain medicine before drinks can help.",
        ages: FROM_6M,
        src: ["aapFever2011"],
        link: { to: "doseCalculator", text: "Find the dose" },
      },
    ],
    callToday: [
      {
        text: "Fewer than 6 wet diapers a day, or peeing much less than usual.",
        src: ["aapDehydration"],
      },
      {
        text: "Feeding poorly.",
        ages: ["u3m", "m3to5", "m6to11"],
        src: ["nice143"],
      },
    ],
    erNow: [
      {
        text: "Peeing only once or twice a day, or any other sign of severe dehydration in the check below.",
        src: ["aapDehydration"],
      },
    ],
  },
  {
    id: "breathing",
    label: "Breathing fast, hard or noisy",
    about: [
      {
        text: "Colds can turn into bronchiolitis in babies and toddlers under 2: cough, wheeze and fast breathing. It's caused by viruses like RSV, so antibiotics don't help, and inhalers and steroids usually don't either.",
        ages: ["u3m", "m3to5", "m6to11", "y1to5"],
        ageLabel: "Under 2 years",
        src: ["ralston2014"],
      },
      {
        text: "Children with asthma should follow their asthma action plan.",
        ages: FROM_1Y,
      },
    ],
    home: [
      {
        text: "Count breaths for a full minute while your child is calm or asleep. Write the number down so you can tell the doctor.",
      },
      {
        text: "Clear the nose with saline and suction. Babies breathe and feed better with a clear nose.",
        ages: ["u3m", "m3to5", "m6to11"],
        src: ["aapCoughCold", "ralston2014"],
      },
    ],
    callToday: [
      {
        text: "Nostrils flare out with each breath.",
        src: ["nice143", "chopDistress"],
      },
      {
        text: "More than 50 breaths a minute.",
        ages: ["m6to11"],
        src: ["nice143"],
      },
      {
        text: "More than 40 breaths a minute.",
        ages: ["y1to5"],
        src: ["nice143"],
      },
      {
        text: "Breathing fast at rest, or working hard to breathe.",
        ages: ["y6up"],
        src: ["chopDistress"],
      },
      {
        text: "A new wheeze (whistling when breathing out).",
        src: ["chopDistress"],
      },
    ],
    erNow: [
      {
        text: "More than 60 breaths a minute.",
        src: ["nice143"],
      },
      {
        text: "Skin pulls in between the ribs, below the breastbone or at the neck with each breath.",
        src: ["chopDistress", "nice143"],
      },
      {
        text: "Grunting with each breath out.",
        src: ["chopDistress", "nice143"],
      },
      {
        text: "Too out of breath to drink, speak or cry. Call 911.",
        src: ["aapCroup"],
      },
      {
        text: "Pauses in breathing, or blue or gray lips. Call 911.",
        src: ["ralston2014", "chopDistress"],
      },
    ],
  },
  {
    id: "rash",
    label: "Rash",
    about: [
      {
        text: "Many viruses cause a harmless rash. The glass test helps sort out the rare serious one: press a clear glass on the spots. If they fade, that's reassuring. If they don't fade and your child has a fever, go now.",
        src: ["nice143"],
      },
    ],
    home: [
      {
        text: "If your child might have measles (fever and rash, and not vaccinated or near someone with measles), call the doctor or hospital before you go in, so they can keep other patients safe.",
        src: ["cdcMeasles"],
        link: { to: "vaccinesByAge", text: "Vaccines by age" },
      },
    ],
    callToday: [
      {
        text: "Rash with a fever that you can't explain.",
        src: ["aapWhenToCall"],
      },
      {
        text: "Fever for 5 days or more, especially with a rash, red eyes, red cracked lips, or swollen hands and feet.",
        ages: NOT_U3M,
        src: ["jone2024", "mccrindle2017", "nice143"],
      },
    ],
    erNow: [
      {
        text: "Small red or purple spots or bruises that don't fade under a glass, with a fever.",
        src: ["nice143"],
      },
      {
        text: "Rash with a stiff neck, or very sleepy and hard to wake.",
        src: ["nice143"],
      },
    ],
  },
];

/**
 * Emergencies that aren't an illness, shown under the 911 box as items that open. Each is a
 * line or two: what to do right now, and when to call 911 or go in.
 */
export const OTHER_EMERGENCIES: { id: string; title: string; lines: Line[] }[] = [
  {
    id: "seizure",
    title: "Seizures",
    lines: [
      {
        text: "If this is your child's first seizure, call 911 or go to the emergency room.",
        src: ["cdcSeizure", "aapWhereToGo"],
      },
      {
        text: "Call 911 if a seizure lasts longer than 5 minutes. The CDC and the American Academy of Pediatrics both say this.",
        src: ["cdcSeizure", "aapFebrileSeizures"],
      },
      {
        text: "Call 911 if your child has trouble breathing during or after a seizure.",
        src: ["cdcSeizure", "aapFeverBaby"],
      },
      {
        text: "Fever can cause a seizure in children 6 months to 5 years old. Most last less than a minute and cause no lasting harm.",
        ages: ["m6to11", "y1to5"],
        ageLabel: "6 months to 5 years",
        src: ["aapFeverBaby", "aapFebrileSeizures"],
      },
      {
        text: "Even if a seizure stops on its own, tell your child's doctor promptly.",
        src: ["aapFeverBaby", "aapFebrileSeizures"],
      },
    ],
  },
  {
    id: "choking",
    title: "Choking",
    lines: [
      {
        text: "If your child can't cough, cry, talk or breathe, have someone call 911 while you act.",
      },
      {
        text: "Baby under 1: give 5 back blows with the heel of your hand, then 5 chest thrusts. Repeat until the object comes out. Don't do belly (abdominal) thrusts on a baby.",
        src: ["aha2025"],
      },
      {
        text: "Child 1 and older: give 5 back blows, then 5 abdominal thrusts (the Heimlich). Repeat until the object comes out.",
        src: ["aha2025"],
      },
      {
        text: "If your child stops responding, call 911 and start CPR. An infant and child CPR class is worth taking before you ever need it.",
        src: ["aha2025"],
      },
    ],
  },
  {
    id: "allergy",
    title: "Serious allergic reaction",
    lines: [
      {
        text: "Signs come on fast: trouble breathing or swallowing, wheezing, a tight throat or hoarse voice, swollen lips or tongue, hives with vomiting, or fainting. Babies may get fussy, drool suddenly or turn sleepy.",
        src: ["aapAnaphylaxis"],
      },
      {
        text: "If your child has an epinephrine auto-injector (like an EpiPen), use it right away in the outer thigh, then call 911. Note the time you gave it.",
        src: ["aapAnaphylaxis", "sicherer2017"],
      },
      {
        text: "Keep your child lying down, on their side if they vomit or struggle to breathe. Give a second dose if they aren't better in 5 minutes or get worse.",
        src: ["aapAnaphylaxis"],
      },
    ],
  },
  {
    id: "head",
    title: "Head injury",
    lines: [
      {
        text: "Call 911 if your child was knocked out, has a seizure, is hard to wake, is confused or slurring words, walks unsteadily, has a weak arm or leg, or may have hurt their neck (keep the neck still).",
        src: ["aapHeadInjury", "schmittHead"],
      },
      {
        text: "Go to the emergency room now for vomiting 2 or more times, a headache that's bad or getting worse, crying that won't stop, clear fluid or blood from the nose or ears, pupils of different sizes, neck pain, or an injury at high speed, like a car crash.",
        src: ["aapHeadInjury", "schmittHead"],
      },
      {
        text: "For anything more than a light bump, call the doctor.",
        src: ["aapHeadInjury"],
      },
    ],
  },
  {
    id: "battery",
    title: "Swallowed a button battery or magnets",
    lines: [
      {
        text: "Go to the emergency room now, even if your child seems fine. A battery stuck in the throat can be life-threatening. Don't make your child vomit.",
        src: ["ncpcBattery"],
      },
      {
        text: "On the way, if your child is 1 or older, can swallow, and swallowed it within the last 12 hours, give 2 teaspoons (10 mL) of honey every 10 minutes, up to 6 times. Honey doesn't replace getting to the emergency room.",
        src: ["ncpcBattery", "anfang2019"],
      },
      {
        text: "Magnets: get care right away. Two or more can pull together through the intestines and tear them.",
        src: ["aapMagnets"],
      },
      {
        text: "Poison Help can guide you on the way: 1-800-222-1222.",
        src: ["poisonHelp"],
      },
    ],
  },
  {
    id: "burn",
    title: "Burns",
    lines: [
      {
        text: "Soak the burn in cool water right away. Take off clothing over the burn unless it's stuck to the skin. Cover it with clean gauze or a clean, dry cloth.",
        src: ["aapBurns"],
      },
      {
        text: "Don't use ice, butter, grease or powder, and don't rub the burn.",
        src: ["aapBurns"],
      },
      {
        text: "Get care right away for any electrical burn, a burn on the face, hands, feet, genitals or a joint, a burn that goes all the way around an arm or leg, or a burn that covers a large area.",
        src: ["aapBurns"],
      },
      {
        text: "Chemical burn: rinse it off with lots of water, then call Poison Help at 1-800-222-1222.",
        src: ["aapBurns", "poisonHelp"],
      },
    ],
  },
  {
    id: "co",
    title: "Carbon monoxide",
    lines: [
      {
        text: "If your carbon monoxide alarm goes off, get everyone out of the house now, then call 911.",
        src: ["aapCO"],
      },
      {
        text: "It can feel like the flu: headache, dizziness, weakness, an upset stomach, vomiting or confusion. People who are asleep can be poisoned before they notice anything, and babies are at higher risk.",
        src: ["cdcCO"],
      },
    ],
  },
  {
    id: "testicle",
    title: "Sudden testicle pain",
    lines: [
      {
        text: "Go to the emergency room now. A twisted testicle can be saved in more than 9 of 10 boys treated within 6 hours, but fewer than 1 in 10 after 24 hours.",
        src: ["aapTorsion"],
      },
      {
        text: "It may come with swelling or redness of the scrotum, belly pain, or vomiting. Don't wait to see if it goes away.",
        src: ["aapTorsion"],
      },
    ],
  },
  {
    id: "safety",
    title: "Worried someone is hurting your child",
    lines: [
      {
        text: "If your child is in danger right now, call 911.",
        src: ["childhelp"],
      },
      {
        text: "In New Mexico, report abuse or neglect to CYFD at 1-855-333-SAFE (7233), or #SAFE from a cell phone. You can also text Reach NM at 505-591-9444, 24 hours a day.",
        src: ["cyfdReport"],
      },
      {
        text: "Anywhere in the US, the Childhelp hotline talks it through with you 24 hours a day: call or text 1-800-422-4453. It isn't a way to file a report.",
        src: ["childhelp"],
      },
    ],
  },
];

/** The dehydration check: three columns from "probably fine" to "go now". */
export const DEHYDRATION: { level: "ok" | "today" | "er"; title: string; lines: Line[] }[] = [
  {
    level: "ok",
    title: "Probably fine: keep fluids going",
    lines: [
      { text: "Peeing close to usual (6 or more wet diapers a day for a baby).", src: ["aapDehydration"] },
      { text: "Wet mouth and tears when crying.", src: ["aapDehydration", "friedman2004"] },
      { text: "Plays and acts like themselves between bouts.", src: ["aapDehydration"] },
    ],
  },
  {
    level: "today",
    title: "Getting dry: call the doctor today",
    lines: [
      { text: "Fewer than 6 wet diapers a day, or peeing less than usual.", src: ["aapDehydration"] },
      { text: "Dry, sticky mouth.", src: ["aapDehydration", "gorelick1997"] },
      { text: "Fewer tears when crying.", src: ["aapDehydration", "friedman2004"] },
      { text: "Plays less than usual.", src: ["aapDehydration"] },
      {
        text: "Soft spot on the head looks sunken.",
        ages: ["u3m", "m3to5", "m6to11", "y1to5"],
        ageLabel: "Babies and toddlers",
        src: ["aapDehydration"],
      },
      {
        text: "Fingernail test: press a fingernail until it turns white, then let go. The pink should come back within 2 seconds. Slower than that, especially with other signs here, means your child needs to be seen today. It's a rough guide that doctors use alongside other signs, not a test on its own.",
        src: ["gorelick1997", "steiner2004"],
      },
    ],
  },
  {
    level: "er",
    title: "Severely dry: go to the emergency room now",
    lines: [
      { text: "Very sleepy, hard to wake, or very fussy and can't be calmed.", src: ["aapDehydration", "nice84"] },
      { text: "Sunken eyes, or no tears at all.", src: ["aapDehydration", "nice84", "friedman2004"] },
      { text: "Peeing only once or twice a day.", src: ["aapDehydration"] },
      { text: "Cool, pale or blotchy hands and feet.", src: ["aapDehydration", "nice143"] },
      {
        text: "Skin stays tented when gently pinched (on the belly), or looks wrinkled.",
        src: ["aapDehydration", "nice84", "steiner2004"],
      },
      { text: "Fast breathing.", src: ["nice84", "steiner2004"] },
    ],
  },
];

/** The ladder of where to get care, from most to least urgent. */
export const WHERE_TO_GO: { title: string; text: string }[] = [
  {
    title: "Call 911",
    text: "For anything in the red box at the top of this page.",
  },
  {
    title: "Emergency room now",
    text: "For anything under \"Go to the emergency room now\" above. If a children's emergency room is close, it's the best place for a baby or a very sick child.",
  },
  {
    title: "Call the doctor now, day or night",
    text: "Most pediatric offices have a nurse who answers after hours. The number is usually on the office's phone message.",
  },
  {
    title: "Call the doctor today",
    text: "For anything under \"Call the doctor today\". They can tell you whether your child needs to be seen and where. Not every urgent care sees babies, so call ahead.",
  },
  {
    title: "Care at home",
    text: "Most colds and stomach bugs get better at home. Keep watching, and look at this page again if something changes.",
  },
];

export interface Source {
  id: string;
  /** How it's cited, such as "Thompson M, et al. BMJ." */
  cite: string;
  title: string;
  /** Publication date, or the date the page was last updated or reviewed. */
  date: string;
  pmid?: string;
  doi?: string;
  url: string;
}

export const SOURCES: Source[] = [
  {
    id: "aapFebrileInfant",
    cite: "Pantell RH, et al. American Academy of Pediatrics clinical practice guideline. Pediatrics.",
    title: "Evaluation and management of well-appearing febrile infants 8 to 60 days old",
    date: "August 2021 (correction published 2021)",
    pmid: "34281996",
    doi: "10.1542/peds.2021-052228",
    url: "https://doi.org/10.1542/peds.2021-052228",
  },
  {
    id: "aapFever2011",
    cite: "Sullivan JE, Farrar HC. American Academy of Pediatrics clinical report. Pediatrics.",
    title: "Fever and antipyretic use in children",
    date: "March 2011",
    pmid: "21357332",
    doi: "10.1542/peds.2010-3852",
    url: "https://doi.org/10.1542/peds.2010-3852",
  },
  {
    id: "thompson2013",
    cite: "Thompson M, et al. BMJ.",
    title: "Duration of symptoms of respiratory tract infections in children: systematic review",
    date: "December 11, 2013 (correction published 2014)",
    pmid: "24335668",
    doi: "10.1136/bmj.f7027",
    url: "https://doi.org/10.1136/bmj.f7027",
  },
  {
    id: "kenealy2025",
    cite: "Kenealy T, Arroll B. Cochrane Database of Systematic Reviews.",
    title: "Antibiotics for the common cold and acute purulent rhinitis",
    date: "November 24, 2025 (evidence searched to 2013)",
    pmid: "41277585",
    doi: "10.1002/14651858.CD000247.pub4",
    url: "https://doi.org/10.1002/14651858.CD000247.pub4",
  },
  {
    id: "oduwole2018",
    cite: "Oduwole O, et al. Cochrane Database of Systematic Reviews.",
    title: "Honey for acute cough in children",
    date: "April 10, 2018",
    pmid: "29633783",
    doi: "10.1002/14651858.CD007094.pub5",
    url: "https://doi.org/10.1002/14651858.CD007094.pub5",
  },
  {
    id: "paul2007",
    cite: "Paul IM, et al. Archives of Pediatrics & Adolescent Medicine.",
    title:
      "Effect of honey, dextromethorphan, and no treatment on nocturnal cough and sleep quality for coughing children and their parents",
    date: "December 2007",
    pmid: "18056558",
    doi: "10.1001/archpedi.161.12.1140",
    url: "https://doi.org/10.1001/archpedi.161.12.1140",
  },
  {
    id: "paul2010",
    cite: "Paul IM, et al. Pediatrics.",
    title: "Vapor rub, petrolatum, and no treatment for children with nocturnal cough and cold symptoms",
    date: "December 2010",
    pmid: "21059712",
    doi: "10.1542/peds.2010-1601",
    url: "https://doi.org/10.1542/peds.2010-1601",
  },
  {
    id: "smith2014",
    cite: "Smith SM, et al. Cochrane Database of Systematic Reviews.",
    title: "Over-the-counter (OTC) medications for acute cough in children and adults in community settings",
    date: "November 24, 2014",
    pmid: "25420096",
    doi: "10.1002/14651858.CD001831.pub5",
    url: "https://doi.org/10.1002/14651858.CD001831.pub5",
  },
  {
    id: "dart2009",
    cite: "Dart RC, et al. Annals of Emergency Medicine.",
    title: "Pediatric fatalities associated with over the counter (nonprescription) cough and cold medications",
    date: "April 2009",
    pmid: "19101060",
    doi: "10.1016/j.annemergmed.2008.09.015",
    url: "https://doi.org/10.1016/j.annemergmed.2008.09.015",
  },
  {
    id: "wald2013",
    cite: "Wald ER, et al. American Academy of Pediatrics clinical practice guideline. Pediatrics.",
    title: "Diagnosis and management of acute bacterial sinusitis in children aged 1 to 18 years",
    date: "July 2013",
    pmid: "23796742",
    doi: "10.1542/peds.2013-1071",
    url: "https://doi.org/10.1542/peds.2013-1071",
  },
  {
    id: "lieberthal2013",
    cite: "Lieberthal AS, et al. American Academy of Pediatrics clinical practice guideline. Pediatrics.",
    title: "The diagnosis and management of acute otitis media",
    date: "March 2013 (correction published 2014)",
    pmid: "23439909",
    doi: "10.1542/peds.2012-3488",
    url: "https://doi.org/10.1542/peds.2012-3488",
  },
  {
    id: "shulman2012",
    cite: "Shulman ST, et al. Infectious Diseases Society of America guideline. Clinical Infectious Diseases.",
    title: "Diagnosis and management of group A streptococcal pharyngitis: 2012 update",
    date: "November 15, 2012 (correction published 2014)",
    pmid: "22965026",
    doi: "10.1093/cid/cis629",
    url: "https://doi.org/10.1093/cid/cis629",
  },
  {
    id: "linder2026",
    cite: "Linder JA, et al. Infectious Diseases Society of America guideline. Clinical Infectious Diseases.",
    title: "2025 guideline update on group A streptococcal pharyngitis: risk assessment using clinical scoring systems in children and adults",
    date: "August 24, 2026",
    pmid: "41343363",
    doi: "10.1093/cid/ciaf668",
    url: "https://doi.org/10.1093/cid/ciaf668",
  },
  {
    id: "ralston2014",
    cite: "Ralston SL, et al. American Academy of Pediatrics clinical practice guideline. Pediatrics.",
    title: "The diagnosis, management, and prevention of bronchiolitis",
    date: "November 2014 (correction published 2015)",
    pmid: "25349312",
    doi: "10.1542/peds.2014-2742",
    url: "https://doi.org/10.1542/peds.2014-2742",
  },
  {
    id: "jone2024",
    cite: "Jone PN, et al. American Heart Association scientific statement. Circulation.",
    title: "Update on diagnosis and management of Kawasaki disease",
    date: "December 3, 2024; online November 13, 2024 (corrections published 2025)",
    pmid: "39534969",
    doi: "10.1161/CIR.0000000000001295",
    url: "https://doi.org/10.1161/CIR.0000000000001295",
  },
  {
    id: "mccrindle2017",
    cite: "McCrindle BW, et al. American Heart Association scientific statement. Circulation.",
    title: "Diagnosis, treatment, and long-term management of Kawasaki disease",
    date: "April 25, 2017 (correction published 2019)",
    pmid: "28356445",
    doi: "10.1161/CIR.0000000000000484",
    url: "https://doi.org/10.1161/CIR.0000000000000484",
  },
  {
    id: "gorelick1997",
    cite: "Gorelick MH, et al. Pediatrics.",
    title: "Validity and reliability of clinical signs in the diagnosis of dehydration in children",
    date: "May 1997",
    pmid: "9113963",
    doi: "10.1542/peds.99.5.e6",
    url: "https://doi.org/10.1542/peds.99.5.e6",
  },
  {
    id: "steiner2004",
    cite: "Steiner MJ, et al. JAMA.",
    title: "Is this child dehydrated?",
    date: "June 9, 2004",
    pmid: "15187057",
    doi: "10.1001/jama.291.22.2746",
    url: "https://doi.org/10.1001/jama.291.22.2746",
  },
  {
    id: "friedman2004",
    cite: "Friedman JN, et al. Journal of Pediatrics.",
    title: "Development of a clinical dehydration scale for use in children between 1 and 36 months of age",
    date: "August 2004",
    pmid: "15289767",
    doi: "10.1016/j.jpeds.2004.05.035",
    url: "https://doi.org/10.1016/j.jpeds.2004.05.035",
  },
  {
    id: "king2003",
    cite: "King CK, et al. CDC. MMWR Recommendations and Reports.",
    title: "Managing acute gastroenteritis among children: oral rehydration, maintenance, and nutritional therapy",
    date: "November 21, 2003",
    pmid: "14627948",
    url: "https://www.cdc.gov/mmwr/preview/mmwrhtml/rr5216a1.htm",
  },
  {
    id: "freedman2016",
    cite: "Freedman SB, et al. JAMA.",
    title:
      "Effect of dilute apple juice and preferred fluids vs electrolyte maintenance solution on treatment failure among children with mild gastroenteritis",
    date: "May 10, 2016",
    pmid: "27131100",
    doi: "10.1001/jama.2016.5352",
    url: "https://doi.org/10.1001/jama.2016.5352",
  },
  {
    id: "nice143",
    cite: "National Institute for Health and Care Excellence (NICE) guideline NG143.",
    title: "Fever in under 5s: assessment and initial management",
    date: "Published November 7, 2019; updated November 26, 2021",
    url: "https://www.nice.org.uk/guidance/ng143",
  },
  {
    id: "nice84",
    cite: "National Institute for Health and Care Excellence (NICE) guideline CG84.",
    title: "Diarrhoea and vomiting caused by gastroenteritis in under 5s: diagnosis and management",
    date: "Published April 22, 2009",
    url: "https://www.nice.org.uk/guidance/cg84",
  },
  {
    id: "filion2025",
    cite: "Filion L, Beaunoyer M, Miron MC, et al. Paediatr Child Health.",
    title: "Infant malrotation with midgut volvulus: a retrospective review of clinical presentation and delays in care at a Canadian tertiary paediatric centre",
    date: "September 2025 (online August 9, 2025)",
    pmid: "41049711",
    doi: "10.1093/pch/pxaf042",
    url: "https://doi.org/10.1093/pch/pxaf042",
  },
  {
    id: "aapWhenToCall",
    cite: "American Academy of Pediatrics, HealthyChildren.org.",
    title: "When to call the pediatrician (fever)",
    date: "Last updated December 2, 2022",
    url: "https://www.healthychildren.org/English/health-issues/conditions/fever/Pages/When-to-Call-the-Pediatrician.aspx",
  },
  {
    id: "aapFeverBaby",
    cite: "American Academy of Pediatrics, HealthyChildren.org.",
    title: "Fever and your baby",
    date: "Last updated September 23, 2025",
    url: "https://www.healthychildren.org/English/health-issues/conditions/fever/Pages/Fever-And-Your-Baby.aspx",
  },
  {
    id: "aapFebrileSeizures",
    cite: "American Academy of Pediatrics, HealthyChildren.org.",
    title: "Febrile seizures in children",
    date: "Last updated December 5, 2025",
    url: "https://www.healthychildren.org/English/health-issues/conditions/fever/Pages/Febrile-Seizures.aspx",
  },
  {
    id: "aapCoughCold",
    cite: "American Academy of Pediatrics, HealthyChildren.org.",
    title: "Coughs and colds: medicines or home remedies?",
    date: "Last updated December 2, 2022",
    url: "https://www.healthychildren.org/English/health-issues/conditions/chest-lungs/Pages/Coughs-and-Colds-Medicines-or-Home-Remedies.aspx",
  },
  {
    id: "aapCroup",
    cite: "American Academy of Pediatrics, HealthyChildren.org.",
    title: "Croup in young children",
    date: "Last updated May 10, 2024",
    url: "https://www.healthychildren.org/English/health-issues/conditions/chest-lungs/Pages/Croup-Treatment.aspx",
  },
  {
    id: "aapDehydration",
    cite: "American Academy of Pediatrics, HealthyChildren.org.",
    title: "Signs of dehydration in infants and children",
    date: "Last updated September 24, 2019",
    url: "https://www.healthychildren.org/English/health-issues/injuries-emergencies/Pages/dehydration.aspx",
  },
  {
    id: "aapElectrolyte",
    cite: "American Academy of Pediatrics, HealthyChildren.org.",
    title: "Treating dehydration with electrolyte solution",
    date: "Last updated February 6, 2023",
    url: "https://www.healthychildren.org/English/health-issues/conditions/abdominal/Pages/Treating-Dehydration-with-Electrolyte-Solution.aspx",
  },
  {
    id: "aapWhereToGo",
    cite: "American Academy of Pediatrics Section on Urgent Care Medicine. HealthyChildren.org.",
    title: "Urgent care, ER or pediatrician? A parent guide",
    date: "Last updated May 14, 2026",
    url: "https://www.healthychildren.org/English/family-life/health-management/Pages/Urgent-Care-ER-or-Pediatrician-A-Parent-Guide.aspx",
  },
  {
    id: "cdcSeizure",
    cite: "Centers for Disease Control and Prevention.",
    title: "First aid for seizures",
    date: "Last reviewed February 8, 2024; updated May 15, 2024",
    url: "https://www.cdc.gov/epilepsy/first-aid-for-seizures/index.html",
  },
  {
    id: "cdcPertussis",
    cite: "Centers for Disease Control and Prevention.",
    title: "Whooping cough (pertussis): signs and symptoms",
    date: "Last updated December 2, 2025",
    url: "https://www.cdc.gov/pertussis/signs-symptoms/index.html",
  },
  {
    id: "cdcMeasles",
    cite: "Centers for Disease Control and Prevention.",
    title: "Measles: what to do if you get sick or exposed",
    date: "Last updated December 9, 2026",
    url: "https://www.cdc.gov/measles/if-sick-exposed/index.html",
  },
  {
    id: "chopDistress",
    cite: "Children's Hospital of Philadelphia.",
    title: "Signs of respiratory distress in children",
    date: "No date given on the page (read December 2026)",
    url: "https://www.chop.edu/conditions-diseases/signs-respiratory-distress-children",
  },
  {
    id: "aha2025",
    cite: "Joyner BL, et al. American Heart Association and American Academy of Pediatrics guideline. Circulation.",
    title: "Part 6: Pediatric basic life support: 2025 guidelines for cardiopulmonary resuscitation and emergency cardiovascular care",
    date: "October 21, 2025",
    pmid: "41122891",
    doi: "10.1161/CIR.0000000000001370",
    url: "https://doi.org/10.1161/CIR.0000000000001370",
  },
  {
    id: "sicherer2017",
    cite: "Sicherer SH, Simons FER. American Academy of Pediatrics clinical report. Pediatrics.",
    title: "Epinephrine for first-aid management of anaphylaxis",
    date: "March 2017",
    pmid: "28193791",
    doi: "10.1542/peds.2016-4006",
    url: "https://doi.org/10.1542/peds.2016-4006",
  },
  {
    id: "anfang2019",
    cite: "Anfang RR, et al. Laryngoscope.",
    title: "pH-neutralizing esophageal irrigations as a novel mitigation strategy for button battery injury",
    date: "January 2019",
    pmid: "29889306",
    doi: "10.1002/lary.27312",
    url: "https://doi.org/10.1002/lary.27312",
  },
  {
    id: "phelan2022",
    cite: "Phelan H, et al. International Society for Pediatric and Adolescent Diabetes (ISPAD) guideline. Pediatric Diabetes.",
    title: "Sick day management in children and adolescents with diabetes",
    date: "November 2022",
    pmid: "36093857",
    doi: "10.1111/pedi.13415",
    url: "https://doi.org/10.1111/pedi.13415",
  },
  {
    id: "chung2024",
    cite: "Chung RJ, et al. American Academy of Pediatrics policy statement. Pediatrics.",
    title: "Confidentiality in the care of adolescents",
    date: "May 2024",
    pmid: "38646690",
    doi: "10.1542/peds.2024-066326",
    url: "https://doi.org/10.1542/peds.2024-066326",
  },
  {
    id: "aapAnaphylaxis",
    cite: "American Academy of Pediatrics, HealthyChildren.org.",
    title: "Anaphylaxis",
    date: "Last updated October 8, 2026",
    url: "https://www.healthychildren.org/English/health-issues/injuries-emergencies/pages/Anaphylaxis.aspx",
  },
  {
    id: "aapHeadInjury",
    cite: "American Academy of Pediatrics, HealthyChildren.org.",
    title: "Head injury in children: how to know if it's minor or serious",
    date: "Last updated December 10, 2024",
    url: "https://www.healthychildren.org/English/health-issues/injuries-emergencies/Pages/head-injury.aspx",
  },
  {
    id: "schmittHead",
    cite: "Schmitt BD. HealthyChildren.org symptom checker.",
    title: "Head injury",
    date: "No review date given on the page (read December 2026)",
    url: "https://www.healthychildren.org/English/tips-tools/symptom-checker/Pages/symptomviewer.aspx?symptom=Head+Injury",
  },
  {
    id: "ncpcBattery",
    cite: "National Capital Poison Center.",
    title: "Button battery ingestion triage and treatment guideline",
    date: "Revised June 2018",
    url: "https://www.poison.org/battery/guideline",
  },
  {
    id: "aapMagnets",
    cite: "American Academy of Pediatrics, HealthyChildren.org.",
    title: "Dangers of magnetic toys and fake piercings",
    date: "Last updated July 26, 2023",
    url: "https://www.healthychildren.org/English/safety-prevention/at-home/pages/Dangers-of-Magnetic-Toys-and-Fake-Piercings.aspx",
  },
  {
    id: "aapBurns",
    cite: "American Academy of Pediatrics, HealthyChildren.org.",
    title: "Treating and preventing burns",
    date: "Last updated July 26, 2023",
    url: "https://www.healthychildren.org/English/health-issues/injuries-emergencies/pages/Treating-and-Preventing-Burns.aspx",
  },
  {
    id: "aapCO",
    cite: "American Academy of Pediatrics, HealthyChildren.org.",
    title: "How to prevent carbon monoxide poisoning",
    date: "Last updated December 5, 2022",
    url: "https://www.healthychildren.org/English/safety-prevention/all-around/pages/How-to-Prevent-Carbon-Monoxide-Poisoning.aspx",
  },
  {
    id: "cdcCO",
    cite: "Centers for Disease Control and Prevention.",
    title: "Carbon monoxide poisoning basics",
    date: "Last updated October 26, 2026",
    url: "https://www.cdc.gov/carbon-monoxide/about/index.html",
  },
  {
    id: "aapTorsion",
    cite: "American Academy of Pediatrics, HealthyChildren.org.",
    title: "Testicular torsion",
    date: "Last updated November 17, 2025",
    url: "https://www.healthychildren.org/English/health-issues/conditions/genitourinary-tract/Pages/testicular-torsion.aspx",
  },
  {
    id: "cyfdReport",
    cite: "New Mexico Children, Youth and Families Department.",
    title: "Report abuse and neglect",
    date: "Page last modified June 3, 2024 (read December 2026)",
    url: "https://www.cyfd.nm.gov/report-abuse-and-neglect/",
  },
  {
    id: "childhelp",
    cite: "Childhelp National Child Abuse Hotline.",
    title: "How it works",
    date: "No date given on the page (read December 2026)",
    url: "https://www.childhelphotline.org/how-it-works/",
  },
  {
    id: "lifeline988",
    cite: "988 Suicide & Crisis Lifeline.",
    title: "988 Lifeline home page",
    date: "No date given on the page (read December 2026)",
    url: "https://988lifeline.org/",
  },
  {
    id: "poisonHelp",
    cite: "Health Resources and Services Administration (HRSA).",
    title: "The Poison Help line",
    date: "Page last modified January 8, 2025 (read December 2026)",
    url: "https://poisonhelp.hrsa.gov/the-poison-help-line/index.html",
  },
];
