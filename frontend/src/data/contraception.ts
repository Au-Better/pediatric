// Content for the "Compare birth control" tool.
//
// Every medical statement here comes from a source in SOURCES below, named by its id in the
// line's `src` list. The pregnancy numbers all come from one table (CDC's methods page, which
// quotes Contraceptive Technology, 22nd edition, 2023) so that methods are compared on the same
// footing. Before changing a number, check it against that table, and update contentUpdated for
// "contraception" in data/tools.ts. The tool is shown by components/contraception/.

export interface Source {
  id: string;
  /** Authors or organization, as in a reference list. */
  cite: string;
  title: string;
  /** Publication or last-reviewed date, as the source gives it. */
  date: string;
  pmid?: string;
  doi?: string;
  url: string;
}

/** A sentence with the sources it rests on. */
export interface Line {
  text: string;
  src?: string[];
}

/** Pregnancies per 100 people in their first year of use. `low` marks a range (low to value). */
export interface Rate {
  value: number;
  low?: number;
}

export type GroupId = "longActing" | "shortActing" | "eachTime" | "permanent";

/** What a person can ask for in "What matters to you?". */
export type WishId =
  | "setAndForget"
  | "noHormones"
  | "sti"
  | "noPrescription"
  | "fewerPeriods"
  | "stopAnytime";

export interface Method {
  id: string;
  name: string;
  /** Brand names, shown after the generic name. */
  brands?: string;
  group: GroupId;
  /** A few words for the tile. */
  tagline: string;
  typical: Rate;
  perfect: Rate | null;
  /** Shown under the numbers when one number hides a real difference. */
  rateNote?: Line;
  hormones: "none" | "progestin" | "estrogen and progestin";
  wishes: WishId[];
  /** What you do, and how often. */
  howOften: string;
  howToGet: Line;
  howItWorks: Line;
  periods: Line;
  /** Other common effects. */
  common: Line[];
  /** Rare but serious, or important to know. */
  serious: Line[];
  /** Talk with a clinician before choosing it if any of these apply. */
  checkFirst: Line[];
  /** After stopping. */
  afterStopping: Line;
  goodToKnow: Line[];
}

export const GROUPS: { id: GroupId; title: string; about: string }[] = [
  { id: "longActing", title: "Long-acting", about: "Placed once, works for years" },
  { id: "shortActing", title: "Hormonal, short-acting", about: "A shot, pill, patch or ring" },
  { id: "eachTime", title: "Each time you have sex", about: "Barriers and other methods" },
  { id: "permanent", title: "Permanent", about: "For adults sure they want no (more) children" },
];

export const WISHES: { id: WishId; label: string; about: string }[] = [
  { id: "setAndForget", label: "Nothing to do for months", about: "Works 3 months or longer without you doing anything" },
  { id: "noHormones", label: "No hormones", about: "Has no estrogen or progestin" },
  { id: "sti", label: "Helps protect against STIs", about: "Lowers the chance of HIV and other infections" },
  { id: "noPrescription", label: "No prescription", about: "Can be bought in a store or online" },
  { id: "fewerPeriods", label: "Fewer or lighter periods", about: "Often makes periods lighter, or can be used to skip them" },
  { id: "stopAnytime", label: "Stop on my own", about: "You can stop without a clinic visit, and it stops working soon after" },
];

// Short-hands used below.
const CDC = ["cdcMethods"];
const CDC_CT = ["cdcMethods", "ct22"];
const CHC_CHECK: Line[] = [
  {
    text: "You've ever had a blood clot in a leg or lung, or have a condition that makes clots more likely.",
    src: ["usmec"],
  },
  { text: "You get migraines with aura (seeing flashing lights or zigzags before the headache).", src: ["usmec"] },
  { text: "You have high blood pressure. A clinician checks blood pressure before starting this.", src: ["usmec", "usspr"] },
  { text: "You're 35 or older and smoke.", src: ["usmec"] },
  {
    text: "You gave birth recently. CDC advises no estrogen in the first 3 weeks, and generally not until 6 weeks if you have other clot risks. If you're breastfeeding, the wait is at least 30 days.",
    src: ["usmec"],
  },
  {
    text: "You take rifampin or rifabutin (used for TB and some other infections) or certain seizure medicines (phenytoin, carbamazepine, barbiturates, primidone, topiramate or oxcarbazepine). They likely make estrogen methods work less well, and St. John's wort might too. If you take lamotrigine alone for seizures, estrogen can lower its level.",
    src: ["usmec"],
  },
  { text: "You have or have had breast cancer.", src: ["usmec"] },
];
const CHC_SERIOUS: Line[] = [
  {
    text: "Blood clots are the main serious risk of methods with estrogen. They're rare: about 3 to 9 users in 10,000 get one in a year, compared with 1 to 5 in 10,000 people not using hormones, and the risk is higher still during pregnancy and just after birth.",
    src: ["yazLabel", "acogVte"],
  },
  {
    text: "Get care right away for leg pain that won't go away, sudden trouble breathing, severe chest pain, a sudden severe headache unlike your usual ones, weakness or numbness in an arm or leg, or sudden loss of vision.",
    src: ["yazLabel"],
  },
];
const HORMONE_MOOD: Line = {
  text: "A large Danish study of about 1 million women found that people using hormonal birth control, especially teens, were somewhat more likely to start an antidepressant. Studies like these can't show that the method caused it. If your mood changes, tell your clinician; switching methods is always an option.",
  src: ["skovlund2016"],
};
const BREAST: Line = {
  text: "Current or recent hormonal birth control was linked to a small rise in breast cancer risk in a study of 1.8 million Danish women: about 1 extra case for every 7,700 women using hormones for a year, averaged over ages 15 to 49.",
  src: ["morch2017"],
};
const QUICK_RETURN: Line = {
  text: "You can get pregnant soon after stopping. In a review of studies, about 83 in 100 people who stopped to get pregnant did so within a year, with no difference between hormonal methods and IUDs.",
  src: ["girum2018"],
};
const LARC_TEENS: Line = {
  text: "Safe for teens and for people who have never been pregnant. Problems with IUDs and implants are rare and differ little between teens and adults.",
  src: ["usmec", "acogLarcTeens"],
};
const CONDOM_TOO: Line = {
  text: "It doesn't protect against STIs, so use a condom too if that's a risk.",
  src: CDC.concat("acogLarcTeens"),
};

export const METHODS: Method[] = [
  {
    id: "implant",
    name: "Implant",
    brands: "Nexplanon",
    group: "longActing",
    tagline: "A small rod in the arm",
    typical: { value: 0.1 },
    perfect: { value: 0.1 },
    hormones: "progestin",
    wishes: ["setAndForget"],
    howOften: "Once, and it works for up to 5 years",
    howToGet: { text: "A clinician places it under the skin of your upper arm in a short visit, and removes it when you want.", src: CDC },
    howItWorks: { text: "Releases a progestin (etonogestrel) that stops the ovaries from releasing eggs.", src: CDC },
    periods: {
      text: "Hard to predict. Spotting or light, irregular bleeding is common, and some people stop having periods. These changes aren't harmful and may or may not settle with time.",
      src: ["usspr"],
    },
    common: [
      { text: "Headache was the most common other effect in studies; weight gain, acne and breast pain also occurred.", src: ["nexplanon5yr"] },
      {
        text: "Mood changes too: in the label's 3-year studies, about 6 in 100 users reported depression. If your mood changes, tell your clinician; the implant can be taken out at any time. If you've ever had depression, say so before you get it.",
        src: ["nexplanonLabel"],
      },
    ],
    serious: [
      {
        text: "Rarely, an implant placed too deep is hard to find or remove, or can injure a nerve or blood vessel. Only trained clinicians place and remove it.",
        src: ["nexplanon5yr"],
      },
    ],
    checkFirst: [
      { text: "You have or have had breast cancer.", src: ["usmec"] },
      {
        text: "You take rifampin or rifabutin (used for TB and some other infections) or certain seizure medicines (phenytoin, carbamazepine, barbiturates, primidone, topiramate or oxcarbazepine). They may make the implant work less well, though CDC still rates it as generally fine to use.",
        src: ["usmec"],
      },
    ],
    afterStopping: QUICK_RETURN,
    goodToKnow: [
      {
        text: "FDA approved it for up to 5 years in January 2026; CDC's page, last updated in 2024, still says 3.",
        src: ["nexplanon5yr", "cdcMethods"],
      },
      LARC_TEENS,
      CONDOM_TOO,
    ],
  },
  {
    id: "lngIud",
    name: "Hormonal IUD",
    brands: "Mirena, Liletta, Kyleena, Skyla",
    group: "longActing",
    tagline: "A small T in the uterus",
    typical: { value: 0.4, low: 0.1 },
    perfect: { value: 0.3 },
    rateNote: { text: "CDC gives 0.1 to 0.4 in 100. By brand, Contraceptive Technology lists 0.1 (Liletta) to 0.7 (Mirena), averaging 0.4.", src: CDC_CT },
    hormones: "progestin",
    wishes: ["setAndForget", "fewerPeriods"],
    howOften: "Once, and it works for 3 to 8 years, depending on the brand",
    howToGet: {
      text: "A clinician places it in a short office visit and removes it when you want. Ask about pain relief; numbing medicine may help.",
      src: ["cdcMethods", "usspr"],
    },
    howItWorks: { text: "Releases a small amount of progestin (levonorgestrel) inside the uterus.", src: CDC },
    periods: {
      text: "Spotting is common for the first 3 to 6 months. After that, bleeding usually gets lighter; about half of users have very light periods or none by 2 years.",
      src: ["usspr"],
    },
    common: [{ text: "Cramping and spotting in the first months.", src: ["usspr"] }, HORMONE_MOOD],
    serious: [
      {
        text: "Problems are rare. An IUD can slip out, and rarely it can push into the wall of the uterus or an infection can follow placement.",
        src: ["acogLarcTeens", "usmec"],
      },
      BREAST,
    ],
    checkFirst: [
      { text: "You have a pelvic infection or untreated chlamydia or gonorrhea right now; it's treated first.", src: ["usmec"] },
      { text: "You have or have had breast cancer.", src: ["usmec"] },
    ],
    afterStopping: QUICK_RETURN,
    goodToKnow: [LARC_TEENS, CONDOM_TOO],
  },
  {
    id: "copperIud",
    name: "Copper IUD",
    brands: "Paragard",
    group: "longActing",
    tagline: "A hormone-free T in the uterus",
    typical: { value: 0.8 },
    perfect: { value: 0.6 },
    hormones: "none",
    wishes: ["setAndForget", "noHormones"],
    howOften: "Once, and it works for up to 10 years",
    howToGet: {
      text: "A clinician places it in a short office visit and removes it when you want. Ask about pain relief; numbing medicine may help.",
      src: ["cdcMethods", "usspr"],
    },
    howItWorks: { text: "Copper makes the uterus unfriendly to sperm. It has no hormones.", src: CDC },
    periods: {
      text: "Periods stay, and are often heavier or longer, with spotting, in the first 3 to 6 months. This usually gets better with time.",
      src: ["usspr"],
    },
    common: [{ text: "Heavier, crampier periods, especially at first.", src: ["usspr"] }],
    serious: [
      {
        text: "Problems are rare. An IUD can slip out, and rarely it can push into the wall of the uterus or an infection can follow placement.",
        src: ["acogLarcTeens", "usmec"],
      },
    ],
    checkFirst: [
      { text: "You have a pelvic infection or untreated chlamydia or gonorrhea right now; it's treated first.", src: ["usmec"] },
      { text: "Your periods are already very heavy or painful.", src: ["usspr", "usmec"] },
    ],
    afterStopping: QUICK_RETURN,
    goodToKnow: [
      { text: "Placed within 5 days of sex, it also works as highly effective emergency contraception. See below.", src: ["usspr"] },
      LARC_TEENS,
      CONDOM_TOO,
    ],
  },
  {
    id: "shot",
    name: "Shot",
    brands: "Depo-Provera, Depo-SubQ Provera 104",
    group: "shortActing",
    tagline: "An injection every 3 months",
    typical: { value: 4 },
    perfect: { value: 0.2 },
    hormones: "progestin",
    wishes: ["setAndForget", "fewerPeriods"],
    howOften: "Every 3 months (up to 2 weeks late is still covered)",
    howToGet: {
      text: "At a clinic every 3 months, or with a prescription you can give yourself at home under the skin. No pelvic exam is needed.",
      src: ["usspr", "cdcMethods"],
    },
    howItWorks: { text: "A progestin (medroxyprogesterone) that stops the ovaries from releasing eggs.", src: CDC },
    periods: {
      text: "Irregular spotting is common at first. Many people stop having periods, which isn't harmful.",
      src: ["usspr"],
    },
    common: [
      {
        text: "Weight gain: in the label's studies, users gained about 5 pounds on average in the first year and more with longer use.",
        src: ["depoLabel"],
      },
    ],
    serious: [
      {
        text: "Bone density drops while using it and goes back up after stopping, but in the label's study of teens who used it more than 2 years, hip bone density still hadn't fully recovered 5 years later. The label advises against using it for longer than 2 years unless other options aren't adequate. CDC's 2024 guidance rates it for teens as a method whose benefits generally outweigh the risks.",
        src: ["depoLabel", "usmec"],
      },
      {
        text: "The label, revised in December 2025, warns about meningioma, a usually noncancerous brain tumor. A large French study linked it to using the shot for a year or more; the overall risk is small. The shot is stopped if one is found.",
        src: ["depoLabel", "roland2024"],
      },
    ],
    checkFirst: [
      { text: "You have or have had breast cancer.", src: ["usmec"] },
      { text: "You have a condition that weakens bones.", src: ["usmec"] },
    ],
    afterStopping: {
      text: "Getting pregnant takes longer. In the label's study, among people who got pregnant after stopping, half did so within 10 months of the last shot (range 4 to 31 months), and 93 in 100 of them did so within 18 months.",
      src: ["depoLabel"],
    },
    goodToKnow: [HORMONE_MOOD, CONDOM_TOO],
  },
  {
    id: "combinedPill",
    name: "Combined pill",
    brands: "many brands",
    group: "shortActing",
    tagline: "A pill a day, with estrogen",
    typical: { value: 7 },
    perfect: { value: 0.3 },
    hormones: "estrogen and progestin",
    wishes: ["fewerPeriods", "stopAnytime"],
    howOften: "One pill every day",
    howToGet: {
      text: "Prescription from a clinic, by video visit, or in many states straight from a pharmacist (which methods and ages are covered varies by state). You can usually get up to a year's supply. No pelvic exam needed.",
      src: ["aafp2025", "kffPharmacist", "aapNews2025", "usspr"],
    },
    howItWorks: { text: "Estrogen and progestin stop the ovaries from releasing eggs.", src: CDC },
    periods: {
      text: "Regular bleeding during the hormone-free week. You can also take it continuously to skip periods; spotting is common for the first 3 to 6 months of that.",
      src: ["usspr"],
    },
    common: [HORMONE_MOOD],
    serious: CHC_SERIOUS.concat(BREAST),
    checkFirst: CHC_CHECK,
    afterStopping: QUICK_RETURN,
    goodToKnow: [
      {
        text: "Missed pills are the main reason it fails. In 1995 US survey data its failure rate varied widely between groups, and in one large study, users of the pill, patch or ring under 21 had almost twice the pregnancy rate of older users.",
        src: ["fu1999", "ct22", "winner2012"],
      },
      CONDOM_TOO,
    ],
  },
  {
    id: "popPill",
    name: "Progestin-only pill",
    brands: "Opill (no prescription), Slynd, others",
    group: "shortActing",
    tagline: "A pill a day, no estrogen",
    typical: { value: 7 },
    perfect: { value: 0.3 },
    rateNote: {
      text: "Contraceptive Technology gives one number for both kinds of pills.",
      src: ["ct22"],
    },
    hormones: "progestin",
    wishes: ["noPrescription", "stopAnytime"],
    howOften: "One pill every day, at the same time",
    howToGet: {
      text: "Opill is sold without a prescription in stores and online. Other brands need a prescription.",
      src: ["fdaOpill"],
    },
    howItWorks: {
      text: "A progestin only, no estrogen. Opill-type pills stop egg release in about half of cycles and also thicken cervical mucus; drospirenone pills (Slynd) mainly stop egg release.",
      src: ["cdcMethods", "usspr"],
    },
    periods: { text: "Bleeding can become irregular, with spotting between periods.", src: ["usspr"] },
    common: [HORMONE_MOOD],
    serious: [BREAST],
    checkFirst: [
      { text: "You have or have had breast cancer.", src: ["fdaOpill", "usmec"] },
      { text: "You already use another hormonal method.", src: ["fdaOpill"] },
      {
        text: "You take rifampin or rifabutin (used for TB and some other infections) or certain seizure medicines (phenytoin, carbamazepine, barbiturates, primidone, topiramate or oxcarbazepine). They likely make the pill work less well, and St. John's wort might too.",
        src: ["usmec"],
      },
    ],
    afterStopping: QUICK_RETURN,
    goodToKnow: [
      {
        text: "Timing matters more than with the combined pill. With Opill and other norgestrel or norethindrone pills, a pill more than 3 hours late counts as missed: take one as soon as you can, and use condoms or skip sex until you've taken pills on time for 2 days in a row. If you had sex in that time, ask about emergency contraception; CDC advises a kind other than ella (ulipristal) here. Slynd gives more leeway: one late pill needs no backup.",
        src: ["cdcPop"],
      },
      { text: "It's often an option for people who shouldn't take estrogen.", src: ["usmec"] },
      CONDOM_TOO,
    ],
  },
  {
    id: "patch",
    name: "Patch",
    brands: "Xulane, Twirla",
    group: "shortActing",
    tagline: "A sticker, changed weekly",
    typical: { value: 7 },
    perfect: { value: 0.3 },
    hormones: "estrogen and progestin",
    wishes: ["fewerPeriods", "stopAnytime"],
    howOften: "A new patch each week for 3 weeks, then a week off",
    howToGet: {
      text: "Prescription from a clinic or by video visit. In some states a pharmacist can prescribe it too; which methods are covered, and from what age, varies by state.",
      src: ["aafp2025", "kffPharmacist", "aapNews2025"],
    },
    howItWorks: { text: "Estrogen and progestin through the skin stop the ovaries from releasing eggs.", src: CDC },
    periods: { text: "Regular bleeding during the patch-free week.", src: ["usspr"] },
    common: [HORMONE_MOOD],
    serious: CHC_SERIOUS.concat(
      {
        text: "The Xulane patch puts about 60% more estrogen into the body than a pill with 35 micrograms of estrogen, which may raise the risk of blood clots.",
        src: ["xulaneLabel"],
      },
      BREAST,
    ),
    checkFirst: CHC_CHECK.concat({
      text: "Your weight is higher. The Xulane and Twirla labels both say the patch isn't for people with a BMI of 30 or more. Twirla may work less well from a BMI of 25, and Xulane at 198 pounds or more.",
      src: ["xulaneLabel", "twirlaLabel"],
    }),
    afterStopping: QUICK_RETURN,
    goodToKnow: [CONDOM_TOO],
  },
  {
    id: "ring",
    name: "Ring",
    brands: "NuvaRing, EluRyng, Annovera",
    group: "shortActing",
    tagline: "A soft ring worn inside",
    typical: { value: 7 },
    perfect: { value: 0.3 },
    hormones: "estrogen and progestin",
    wishes: ["fewerPeriods", "stopAnytime"],
    howOften: "In for 3 weeks, out for 1 week",
    howToGet: {
      text: "Prescription from a clinic or by video visit. In some states a pharmacist can prescribe it too; which methods are covered, and from what age, varies by state.",
      src: ["aafp2025", "kffPharmacist", "aapNews2025"],
    },
    howItWorks: { text: "Estrogen and progestin released in the vagina stop the ovaries from releasing eggs.", src: CDC },
    periods: {
      text: "Regular bleeding during the ring-free week, or it can be used continuously to skip periods.",
      src: ["usspr"],
    },
    common: [HORMONE_MOOD],
    serious: CHC_SERIOUS.concat(BREAST),
    checkFirst: CHC_CHECK,
    afterStopping: QUICK_RETURN,
    goodToKnow: [CONDOM_TOO],
  },
  {
    id: "condom",
    name: "Condom",
    brands: "external or \"male\" condom",
    group: "eachTime",
    tagline: "The one that also blocks STIs",
    typical: { value: 13 },
    perfect: { value: 2 },
    hormones: "none",
    wishes: ["noHormones", "sti", "noPrescription", "stopAnytime"],
    howOften: "Every time, from start to finish",
    howToGet: { text: "Sold in stores and online, and often free at clinics.", src: CDC },
    howItWorks: { text: "Keeps sperm from entering the body.", src: CDC },
    periods: { text: "No change.", src: CDC },
    common: [],
    serious: [],
    checkFirst: [],
    afterStopping: { text: "Works only when used, so there's nothing to wear off.", src: CDC },
    goodToKnow: [
      {
        text: "Latex condoms help prevent HIV and other STIs. \"Natural\" or lambskin condoms may not.",
        src: ["cdcMethods", "cdcSti2021"],
      },
      {
        text: "Pairing a condom with a more effective method (\"dual protection\") covers both pregnancy and STIs. AAP and ACOG recommend it for teens.",
        src: ["aapBarrier2020", "acogLarcTeens"],
      },
    ],
  },
  {
    id: "internalCondom",
    name: "Internal condom",
    brands: "FC2, \"female\" condom",
    group: "eachTime",
    tagline: "Worn inside, can go in ahead",
    typical: { value: 21 },
    perfect: { value: 5 },
    hormones: "none",
    wishes: ["noHormones", "sti", "noPrescription", "stopAnytime"],
    howOften: "Every time; can be put in up to 8 hours before sex",
    howToGet: { text: "Sold without a prescription.", src: CDC },
    howItWorks: { text: "A soft pouch inside the vagina keeps sperm out.", src: CDC },
    periods: { text: "No change.", src: CDC },
    common: [],
    serious: [],
    checkFirst: [],
    afterStopping: { text: "Works only when used.", src: CDC },
    goodToKnow: [{ text: "May give some protection against STIs.", src: ["cdcMethods"] }],
  },
  {
    id: "diaphragm",
    name: "Diaphragm",
    brands: "Caya",
    group: "eachTime",
    tagline: "A cup over the cervix",
    typical: { value: 17 },
    perfect: { value: 16 },
    hormones: "none",
    wishes: ["noHormones", "stopAnytime"],
    howOften: "Every time, with spermicide",
    howToGet: { text: "Prescription.", src: CDC },
    howItWorks: { text: "A shallow cup with spermicide covers the cervix.", src: CDC },
    periods: { text: "No change.", src: CDC },
    common: [],
    serious: [],
    checkFirst: [],
    afterStopping: { text: "Works only when used.", src: CDC },
    goodToKnow: [{ text: "No STI protection.", src: CDC }],
  },
  {
    id: "sponge",
    name: "Sponge",
    brands: "Today",
    group: "eachTime",
    tagline: "A spermicide sponge",
    typical: { value: 17 },
    perfect: { value: 12 },
    rateNote: {
      text: "It works less well after someone has given birth: about 27 in 100 in real life, compared with 14 in 100 for those who haven't.",
      src: ["ct22"],
    },
    hormones: "none",
    wishes: ["noHormones", "noPrescription", "stopAnytime"],
    howOften: "Every time; leave it in at least 6 hours after sex (it works up to 24 hours)",
    howToGet: { text: "Sold without a prescription.", src: ["clevelandSponge"] },
    howItWorks: { text: "A foam sponge with spermicide covers the cervix.", src: CDC },
    periods: { text: "No change.", src: CDC },
    common: [],
    serious: [],
    checkFirst: [],
    afterStopping: { text: "Works only when used.", src: CDC },
    goodToKnow: [{ text: "No STI protection.", src: CDC }],
  },
  {
    id: "cap",
    name: "Cervical cap",
    brands: "FemCap",
    group: "eachTime",
    tagline: "A small cap over the cervix",
    typical: { value: 22 },
    perfect: { value: 22 },
    hormones: "none",
    wishes: ["noHormones", "stopAnytime"],
    howOften: "Every time, with spermicide",
    howToGet: { text: "Prescription.", src: CDC },
    howItWorks: { text: "A thimble-shaped cup with spermicide covers the cervix.", src: CDC },
    periods: { text: "No change.", src: CDC },
    common: [],
    serious: [],
    checkFirst: [],
    afterStopping: { text: "Works only when used.", src: CDC },
    goodToKnow: [{ text: "No STI protection.", src: CDC }],
  },
  {
    id: "spermicide",
    name: "Spermicide or gel",
    brands: "foams and films; Phexxi gel",
    group: "eachTime",
    tagline: "Put in before sex",
    typical: { value: 21 },
    perfect: { value: 16 },
    rateNote: { text: "Phexxi, a prescription gel, has the same real-life number (21 in 100).", src: ["ct22"] },
    hormones: "none",
    wishes: ["noHormones", "noPrescription", "stopAnytime"],
    howOften: "Every time, no more than 1 hour before sex, left in 6 to 8 hours after",
    howToGet: { text: "Spermicides are sold without a prescription. Phexxi needs one.", src: ["cdcMethods", "ct22"] },
    howItWorks: { text: "Kills or blocks sperm.", src: CDC },
    periods: { text: "No change.", src: CDC },
    common: [],
    serious: [],
    checkFirst: [],
    afterStopping: { text: "Works only when used.", src: CDC },
    goodToKnow: [{ text: "No STI protection.", src: CDC }],
  },
  {
    id: "withdrawal",
    name: "Pulling out",
    brands: "withdrawal",
    group: "eachTime",
    tagline: "Pulling out before ejaculation",
    typical: { value: 20 },
    perfect: { value: 4 },
    hormones: "none",
    wishes: ["noHormones", "noPrescription", "stopAnytime"],
    howOften: "Every time",
    howToGet: { text: "Nothing to buy.", src: ["ct22"] },
    howItWorks: { text: "The penis is pulled out of the vagina before ejaculation.", src: ["ct22"] },
    periods: { text: "No change.", src: ["ct22"] },
    common: [],
    serious: [],
    checkFirst: [],
    afterStopping: { text: "Works only when used.", src: ["ct22"] },
    goodToKnow: [{ text: "Much better than nothing, but about 1 in 5 people who use it get pregnant in a year in real life. No STI protection.", src: ["ct22"] }],
  },
  {
    id: "fam",
    name: "Fertility awareness",
    brands: "tracking methods and apps",
    group: "eachTime",
    tagline: "Tracking fertile days",
    typical: { value: 23, low: 2 },
    perfect: { value: 5, low: 0.4 },
    rateNote: {
      text: "The range is wide because it covers many different methods and apps, and the studies behind them are weaker than for other methods.",
      src: ["cdcMethods", "ct22"],
    },
    hormones: "none",
    wishes: ["noHormones", "noPrescription", "stopAnytime"],
    howOften: "Daily tracking, plus no sex or a barrier on fertile days",
    howToGet: { text: "Learn a method from a trained teacher or an app.", src: CDC },
    howItWorks: {
      text: "You track temperature, cervical mucus or cycle days to find fertile days, then avoid sex or use a barrier on those days.",
      src: CDC,
    },
    periods: { text: "No change.", src: CDC },
    common: [],
    serious: [],
    checkFirst: [],
    afterStopping: { text: "Works only when used.", src: CDC },
    goodToKnow: [{ text: "No STI protection.", src: CDC }],
  },
  {
    id: "tubal",
    name: "Tubal surgery",
    brands: "tubes tied or removed",
    group: "permanent",
    tagline: "Surgery, for good",
    typical: { value: 0.5 },
    perfect: { value: 0.5 },
    hormones: "none",
    wishes: ["setAndForget", "noHormones"],
    howOften: "Once, permanent",
    howToGet: { text: "Surgery by a doctor.", src: CDC },
    howItWorks: { text: "The fallopian tubes are closed or removed, so eggs and sperm can't meet.", src: CDC },
    periods: { text: "No change.", src: CDC },
    common: [],
    serious: [],
    checkFirst: [],
    afterStopping: { text: "Meant to be permanent.", src: CDC },
    goodToKnow: [{ text: "For adults sure they want no (more) children. No STI protection.", src: CDC }],
  },
  {
    id: "vasectomy",
    name: "Vasectomy",
    group: "permanent",
    tagline: "A short procedure for the partner",
    typical: { value: 0.15 },
    perfect: { value: 0.1 },
    hormones: "none",
    wishes: ["setAndForget", "noHormones"],
    howOften: "Once, permanent",
    howToGet: { text: "A short office procedure for the person who makes sperm.", src: CDC },
    howItWorks: { text: "The tubes that carry sperm are closed.", src: CDC },
    periods: { text: "Doesn't involve the partner's periods.", src: CDC },
    common: [],
    serious: [],
    checkFirst: [],
    afterStopping: { text: "Meant to be permanent.", src: CDC },
    goodToKnow: [
      { text: "Use a backup method until a test shows no sperm, about 12 weeks after.", src: CDC },
      { text: "No STI protection.", src: CDC },
    ],
  },
];

/** "No method", for scale. */
export const NO_METHOD: Rate = { value: 85 };

export const EMERGENCY: {
  intro: Line;
  options: { name: string; when: string; get: string; lines: Line[] }[];
  notes: Line[];
} = {
  intro: {
    text: "If a condom broke, pills were missed, or you had sex without birth control, emergency contraception can still prevent pregnancy. Sooner is better.",
    src: ["usspr", "aapEC2019"],
  },
  options: [
    {
      name: "Copper IUD",
      when: "Within 5 days",
      get: "A clinic visit",
      lines: [
        { text: "Highly effective, and it can stay in as birth control for years.", src: ["usspr", "cdcMethods"] },
        {
          text: "A 2021 trial found a hormonal IUD worked about as well. CDC's 2024 guidance doesn't list it yet.",
          src: ["turok2021", "usspr"],
        },
      ],
    },
    {
      name: "Ulipristal pill",
      when: "Within 5 days",
      get: "Prescription (ella)",
      lines: [
        { text: "Works better than the levonorgestrel pill on days 3 to 5, and as well in the first 3 days.", src: ["usspr", "glasier2010"] },
        {
          text: "Wait 5 days after taking it before starting or restarting a hormonal method, then use a backup for 7 days.",
          src: ["usspr"],
        },
      ],
    },
    {
      name: "Levonorgestrel pill",
      when: "As soon as possible, within 5 days",
      get: "No prescription, no age limit (Plan B One-Step and generics)",
      lines: [
        { text: "Sold on the shelf to anyone, of any age.", src: ["fdaPlanB"] },
        {
          text: "The box says to take it within 3 days (72 hours). CDC says it can still be taken up to 5 days after sex, though it works best the sooner it's taken.",
          src: ["fdaPlanB", "usspr"],
        },
        { text: "May work less well for people with obesity; ulipristal or an IUD may be better then.", src: ["usspr"] },
      ],
    },
  ],
  notes: [
    {
      text: "Emergency pills work by delaying ovulation. They don't affect an existing pregnancy.",
      src: ["fdaPlanB"],
    },
    {
      text: "Take a pregnancy test if your period doesn't come within 3 weeks.",
      src: ["usspr"],
    },
    {
      text: "Keeping a pill at home ahead of time is safe and lets you take it sooner. AAP encourages it for teens. CDC notes that giving out pills ahead of time hasn't been shown to lower pregnancy rates across a whole population.",
      src: ["usspr", "aapEC2019"],
    },
  ],
};

/** For teens, and for parents. */
export const TALKING: { title: string; lines: Line[] }[] = [
  {
    title: "Seeing a clinician",
    lines: [
      {
        text: "You can usually start most methods on any day, if you're reasonably sure you're not pregnant. You may need a backup method for the first 2 to 7 days.",
        src: ["usspr", "aafp2025"],
      },
      {
        text: "No pelvic exam is needed to start the pill, patch, ring, shot or implant. Only an IUD needs one, at placement.",
        src: ["usspr"],
      },
      {
        text: "Pediatricians are asked to make time one-on-one with teens to talk about sexual health, even when a parent is supportive. ACOG and AAFP favor counseling that starts from the teen's own goals rather than a ranking of methods.",
        src: ["aapNews2025", "aapPolicy2025", "acogCs1", "aafpCounsel2024"],
      },
    ],
  },
  {
    title: "Privacy for teens",
    lines: [
      {
        text: "Whether a teen can get birth control without a parent depends on the state. As of August 2026, 23 states and DC explicitly allow it, 16 allow it in some situations, and 2 require a parent's consent. Ask the clinic what applies where you live, or look up your state in [[teenPrivacy|Teen privacy laws by state]].",
        src: ["guttmacherMinors"],
      },
      {
        text: "Teens who can't talk with a clinician in confidence are less likely to use birth control and more likely to have an unplanned pregnancy, the lead author of AAP's 2025 guidance says, citing research.",
        src: ["aapNews2025"],
      },
    ],
  },
  {
    title: "For parents",
    lines: [
      {
        text: "AAP asks pediatricians to share decisions with teens: the clinician brings what they know about each method, and the teen brings their own needs and preferences. Pushing a teen toward one method, even a very effective one, can feel coercive and isn't recommended.",
        src: ["aapNews2025", "aapPolicy2025", "aafpCounsel2024"],
      },
    ],
  },
];

/** What the numbers can and can't tell you. */
export const LIMITS: Line[] = [
  {
    text: "\"Real life\" is how people really use a method, missed pills and all (doctors call it typical use). \"Used exactly right\" means every time, the right way (perfect use). For methods you place once, the two barely differ; for pills, condoms and pulling out, the gap is large.",
    src: ["ct22"],
  },
  {
    text: "US real-life numbers for the pill, shot, condom and pulling out come from a national survey from 2006 to 2010, adjusted because many pregnancies ending in abortion go unreported. That adjustment may overshoot.",
    src: ["ct22", "sundaram2017"],
  },
  {
    text: "Rates differ a lot between groups. In US survey data from 1995, the pill's failure rate ranged from about 3 to 48 in 100 across groups, and younger users get pregnant more often with methods they have to remember.",
    src: ["fu1999", "ct22", "winner2012"],
  },
  {
    text: "Numbers from clinical trials come from volunteers who are watched closely, so they may look better than real life. Studies of fertility awareness and spermicides have more design problems than most.",
    src: ["ct22"],
  },
  {
    text: "Many side-effect findings, like mood and cancer, come from observational studies. They show links, not proof of cause, and the absolute risks are small.",
    src: ["skovlund2016", "morch2017", "roland2024"],
  },
  {
    text: "Sources round differently, so you may see other numbers elsewhere. This page uses one table for all methods so they can be fairly compared.",
    src: ["cdcMethods", "ct22"],
  },
];

export const SOURCES: Source[] = [
  {
    id: "cdcMethods",
    cite: "Centers for Disease Control and Prevention.",
    title: "Contraception and Birth Control Methods",
    date: "Last reviewed August 6, 2024",
    url: "https://www.cdc.gov/contraception/about/index.html",
  },
  {
    id: "ct22",
    cite: "Bradley SEK, Polis CB, Micks EA, Steiner MJ. In: Contraceptive Technology, 22nd ed. Jones & Bartlett Learning.",
    title: "Effectiveness, safety, and comparative side effects (Table 5-2)",
    date: "2023",
    url: "https://samples.jblearning.com/9781284255034/9781284255058_CH05_Kowal_Secured.pdf",
  },
  {
    id: "usmec",
    cite: "Nguyen AT, Curtis KM, Tepper NK, et al. MMWR Recomm Rep 2024;73(RR-4):1-126.",
    title: "U.S. Medical Eligibility Criteria for Contraceptive Use, 2024",
    date: "August 8, 2024",
    pmid: "39106314",
    doi: "10.15585/mmwr.rr7304a1",
    url: "https://doi.org/10.15585/mmwr.rr7304a1",
  },
  {
    id: "usspr",
    cite: "Curtis KM, Nguyen AT, Tepper NK, et al. MMWR Recomm Rep 2024;73(RR-3):1-77.",
    title: "U.S. Selected Practice Recommendations for Contraceptive Use, 2024",
    date: "August 8, 2024",
    pmid: "39106301",
    doi: "10.15585/mmwr.rr7303a1",
    url: "https://doi.org/10.15585/mmwr.rr7303a1",
  },
  {
    id: "aapPolicy2025",
    cite: "Ott MA, Hoopes AJ, Sucato GS, Leroy-Melamed M; AAP Committee on Adolescence. Pediatrics 2025;156(1).",
    title: "Contraception for Adolescents: Policy Statement",
    date: "July 1, 2025",
    pmid: "40518137",
    doi: "10.1542/peds.2025-072217",
    url: "https://doi.org/10.1542/peds.2025-072217",
  },
  {
    id: "aapReport2025",
    cite: "Ott MA, Sucato GS, Leroy-Melamed M, Hoopes AJ; AAP Committee on Adolescence. Pediatrics 2025;156(1).",
    title: "Contraceptive Counseling and Methods for Adolescents: Clinical Report",
    date: "July 1, 2025",
    pmid: "40518138",
    doi: "10.1542/peds.2025-072218",
    url: "https://doi.org/10.1542/peds.2025-072218",
  },
  {
    id: "aapEC2019",
    cite: "Upadhya KK; AAP Committee on Adolescence. Pediatrics 2019;144(6):e20193149.",
    title: "Emergency Contraception",
    date: "December 2019",
    pmid: "31740497",
    doi: "10.1542/peds.2019-3149",
    url: "https://doi.org/10.1542/peds.2019-3149",
  },
  {
    id: "aapBarrier2020",
    cite: "Grubb LK; AAP Committee on Adolescence. Pediatrics 2020;146(2):e2020007245.",
    title: "Barrier Protection Use by Adolescents During Sexual Activity",
    date: "August 2020",
    pmid: "32690805",
    doi: "10.1542/peds.2020-007245",
    url: "https://doi.org/10.1542/peds.2020-007245",
  },
  {
    id: "acogLarcTeens",
    cite: "ACOG Committee Opinion No. 735. Obstet Gynecol 2018;131(5):e130-e139 (reaffirmed 2021).",
    title: "Adolescents and Long-Acting Reversible Contraception: Implants and Intrauterine Devices",
    date: "May 2018",
    pmid: "29683910",
    doi: "10.1097/AOG.0000000000002632",
    url: "https://doi.org/10.1097/AOG.0000000000002632",
  },
  {
    id: "acogVte",
    cite: "ACOG Committee Opinion No. 540. Obstet Gynecol 2012;120(5):1239-42.",
    title: "Risk of venous thromboembolism among users of drospirenone-containing oral contraceptive pills",
    date: "November 2012",
    pmid: "23090561",
    doi: "10.1097/aog.0b013e318277c93b",
    url: "https://doi.org/10.1097/aog.0b013e318277c93b",
  },
  {
    id: "aafp2025",
    cite: "Klein DA, Forlini CE, Kremsreiter P. Am Fam Physician 2025;112(2):176-186.",
    title: "Provision of Quality Contraceptive Services: Updates From National Guidelines",
    date: "August 2025",
    pmid: "40834374",
    url: "https://pubmed.ncbi.nlm.nih.gov/40834374/",
  },
  {
    id: "turok2021",
    cite: "Turok DK, Gero A, Simmons RG, et al. N Engl J Med 2021;384(4):335-344.",
    title: "Levonorgestrel vs. Copper Intrauterine Devices for Emergency Contraception",
    date: "January 28, 2021",
    pmid: "33503342",
    doi: "10.1056/NEJMoa2022141",
    url: "https://doi.org/10.1056/NEJMoa2022141",
  },
  {
    id: "glasier2010",
    cite: "Glasier AF, Cameron ST, Fine PM, et al. Lancet 2010;375(9714):555-62. Correction notice in Lancet 2014;384(9953):1504.",
    title: "Ulipristal acetate versus levonorgestrel for emergency contraception: a randomised non-inferiority trial and meta-analysis",
    date: "February 13, 2010",
    pmid: "20116841",
    doi: "10.1016/S0140-6736(10)60101-8",
    url: "https://doi.org/10.1016/S0140-6736(10)60101-8",
  },
  {
    id: "sundaram2017",
    cite: "Sundaram A, Vaughan B, Kost K, et al. Perspect Sex Reprod Health 2017;49(1):7-16.",
    title: "Contraceptive Failure in the United States: Estimates from the 2006-2010 National Survey of Family Growth",
    date: "March 2017",
    pmid: "28245088",
    doi: "10.1363/psrh.12017",
    url: "https://doi.org/10.1363/psrh.12017",
  },
  {
    id: "winner2012",
    cite: "Winner B, Peipert JF, Zhao Q, et al. N Engl J Med 2012;366(21):1998-2007.",
    title: "Effectiveness of Long-Acting Reversible Contraception",
    date: "May 24, 2012",
    pmid: "22621627",
    doi: "10.1056/NEJMoa1110855",
    url: "https://doi.org/10.1056/NEJMoa1110855",
  },
  {
    id: "skovlund2016",
    cite: "Skovlund CW, Mørch LS, Kessing LV, Lidegaard Ø. JAMA Psychiatry 2016;73(11):1154-1162. Correction (Table 1 SD values) in JAMA Psychiatry 2017;74(7):764, PMID 28593268.",
    title: "Association of Hormonal Contraception With Depression",
    date: "November 1, 2016",
    pmid: "27680324",
    doi: "10.1001/jamapsychiatry.2016.2387",
    url: "https://doi.org/10.1001/jamapsychiatry.2016.2387",
  },
  {
    id: "morch2017",
    cite: "Mørch LS, Skovlund CW, Hannaford PC, et al. N Engl J Med 2017;377(23):2228-2239.",
    title: "Contemporary Hormonal Contraception and the Risk of Breast Cancer",
    date: "December 7, 2017",
    pmid: "29211679",
    doi: "10.1056/NEJMoa1700732",
    url: "https://doi.org/10.1056/NEJMoa1700732",
  },
  {
    id: "roland2024",
    cite: "Roland N, Neumann A, Hoisnard L, et al. BMJ 2024;384:e078078. Correction (an author's name spelling and an ORCID only) in BMJ 2024;384:q776, PMID 38548284.",
    title: "Use of progestogens and the risk of intracranial meningioma: national case-control study",
    date: "March 27, 2024",
    pmid: "38537944",
    doi: "10.1136/bmj-2023-078078",
    url: "https://doi.org/10.1136/bmj-2023-078078",
  },
  {
    id: "girum2018",
    cite: "Girum T, Wasie A. Contracept Reprod Med 2018;3:9. Correction (abstract wording) in Contracept Reprod Med 2023;8:29, PMID 37085940.",
    title: "Return of fertility after discontinuation of contraception: a systematic review and meta-analysis",
    date: "July 23, 2018",
    pmid: "30062044",
    doi: "10.1186/s40834-018-0064-y",
    url: "https://doi.org/10.1186/s40834-018-0064-y",
  },
  {
    id: "cdcSti2021",
    cite: "Workowski KA, Bachmann LH, Chan PA, et al. MMWR Recomm Rep 2021;70(4):1-187. Erratum (dosing and reference fixes; condom advice unchanged) in MMWR 2023;72(4):107-108, PMID 36701253.",
    title: "Sexually Transmitted Infections Treatment Guidelines, 2021",
    date: "July 23, 2021",
    pmid: "34292926",
    doi: "10.15585/mmwr.rr7004a1",
    url: "https://doi.org/10.15585/mmwr.rr7004a1",
  },
  {
    id: "fdaPlanB",
    cite: "U.S. Food and Drug Administration.",
    title: "Plan B One-Step (1.5 mg levonorgestrel) Information",
    date: "Content current as of December 23, 2022",
    url: "https://www.fda.gov/drugs/postmarket-drug-safety-information-patients-and-providers/plan-b-one-step-15-mg-levonorgestrel-information",
  },
  {
    id: "fdaOpill",
    cite: "U.S. Food and Drug Administration.",
    title: "FDA Approves First Nonprescription Daily Oral Contraceptive",
    date: "July 13, 2023",
    url: "https://www.fda.gov/news-events/press-announcements/fda-approves-first-nonprescription-daily-oral-contraceptive",
  },
  {
    id: "nexplanon5yr",
    cite: "Organon.",
    title: "FDA approval extending duration of use of Nexplanon to up to 5 years (with prescribing information highlights)",
    date: "January 16, 2026",
    url: "https://www.organon.com/news/organon-announces-us-food-and-drug-administration-approval-of-supplemental-new-drug-application-extending-duration-of-use-of-nexplanon-etonogestrel-implant-68-mg-radiopaque/",
  },
  {
    id: "depoLabel",
    cite: "Pfizer.",
    title: "Depo-Provera CI prescribing information: warnings and precautions",
    date: "Revised December 2025",
    url: "https://www.pfizermedical.com/depo-provera/warnings",
  },
  {
    id: "yazLabel",
    cite: "U.S. Food and Drug Administration.",
    title: "Yaz (drospirenone and ethinyl estradiol) prescribing information",
    date: "Revised May 2023",
    url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2023/021676s020lbl.pdf",
  },
  {
    id: "twirlaLabel",
    cite: "U.S. Food and Drug Administration.",
    title: "Twirla (levonorgestrel and ethinyl estradiol) transdermal system prescribing information",
    date: "Revised June 2026",
    url: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/204017s009lbl.pdf",
  },
  {
    id: "xulaneLabel",
    cite: "Mylan Pharmaceuticals Inc. (DailyMed).",
    title: "Xulane (norelgestromin and ethinyl estradiol transdermal system) prescribing information",
    date: "Revised March 2022",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f7848550-086a-43d8-8ae5-047f4b9e4382",
  },
  {
    id: "nexplanonLabel",
    cite: "Organon LLC (DailyMed).",
    title: "Nexplanon (etonogestrel implant) prescribing information",
    date: "Revised May 2026",
    url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=487f8a62-e142-457c-97cc-2e398fde7594",
  },
  {
    id: "aapNews2025",
    cite: "American Academy of Pediatrics.",
    title: "American Academy of Pediatrics updates guidance on contraception (news release on the 2025 policy statement and clinical report)",
    date: "June 16, 2025",
    url: "https://www.aap.org/en/news-room/news-releases/aap/2025/american-academy-of-pediatrics-updates-guidance-on-contraception/",
  },
  {
    id: "kffPharmacist",
    cite: "KFF.",
    title: "Pharmacist Prescribing of Hormonal Contraception (state table: 36 states and DC; age limits in some)",
    date: "As of February 2026",
    url: "https://www.kff.org/womens-health-policy/state-indicator/pharmacist-prescribing-of-hormonal-contraception/",
  },
  {
    id: "clevelandSponge",
    cite: "Cleveland Clinic.",
    title: "Birth Control Sponge",
    date: "Last updated October 20, 2026",
    url: "https://my.clevelandclinic.org/health/articles/24324-birth-control-sponge",
  },
  {
    id: "fu1999",
    cite: "Fu H, Darroch JE, Haas T, Ranjit N. Fam Plann Perspect 1999;31(2):56-63.",
    title: "Contraceptive failure rates: new estimates from the 1995 National Survey of Family Growth",
    date: "March-April 1999",
    pmid: "10224543",
    url: "https://pubmed.ncbi.nlm.nih.gov/10224543/",
  },
  {
    id: "acogCs1",
    cite: "ACOG Committee Statement No. 1. Obstet Gynecol 2022;139(2):350-353.",
    title: "Patient-Centered Contraceptive Counseling",
    date: "February 2022",
    pmid: "35061341",
    doi: "10.1097/AOG.0000000000004659",
    url: "https://doi.org/10.1097/AOG.0000000000004659",
  },
  {
    id: "aafpCounsel2024",
    cite: "Klein DA, Williamson RL, Yocom EA. Am Fam Physician 2024;110(4):428-431B.",
    title: "Patient-Centered Contraceptive Counseling: A Reproductive Justice-Informed Shift to Shared Decision-Making",
    date: "October 2024",
    pmid: "39418551",
    url: "https://pubmed.ncbi.nlm.nih.gov/39418551/",
  },
  {
    id: "cdcPop",
    cite: "Centers for Disease Control and Prevention. U.S. Selected Practice Recommendations, 2024.",
    title: "Progestin-Only Pills (recommended actions after late or missed pills)",
    date: "Last updated November 19, 2024",
    url: "https://www.cdc.gov/contraception/hcp/usspr/progestin-only-pills.html",
  },
  {
    id: "guttmacherMinors",
    cite: "Guttmacher Institute.",
    title: "Minors' Access to Contraceptive Services",
    date: "As of August 1, 2026",
    url: "https://www.guttmacher.org/state-policy/explore/minors-access-contraceptive-services",
  },
];
