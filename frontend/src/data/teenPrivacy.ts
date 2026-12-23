// Content for the "Teen privacy laws by state" tool (components/teenPrivacy). It shows, for each
// state and DC, whether a teen can get six kinds of care without a parent, the parent rules for
// abortion, and how much parents can see of a teen's records, then groups the states into four
// patterns.
//
// Every state entry was checked on December 16, 2026 against its chapter of the National Center
// for Youth Law's "Minor Consent and Confidentiality" compendium (2026 edition; each chapter gives
// the month its law is current to, in `asOf`), against Guttmacher's state summaries as of August
// 1, 2026 for birth control, STI care and abortion, and against the statutes and bills named for
// 2025 and 2026 changes. Birth control levels follow Guttmacher's categories, as the birth control
// tool does, except where a newer state law says otherwise (Connecticut, Louisiana, Illinois).
//
// WHEN A STATE'S LAW CHANGES: edit its entry, add a line to its `changes`, update CHECKED_ON and
// set contentUpdated for "teenPrivacy" in data/tools.ts.

export interface Source {
  id: string;
  /** Authors or organization, as in a reference list. */
  cite: string;
  title: string;
  /** Publication, last-reviewed or as-of date, as the source gives it. */
  date: string;
  pmid?: string;
  doi?: string;
  url: string;
}

/** The kinds of care a teen might get without a parent. */
export type CareId = "c" | "s" | "p" | "m" | "u";

/**
 * How a teen can get one kind of care.
 * any: any minor can consent alone. age: from the age given. some: only in certain situations,
 * such as being married, a parent, pregnant, judged mature, or under a general rule that isn't
 * specific to this care. parent: the law requires a parent's consent. none: no state law lets a
 * teen consent alone, so a parent's consent is generally needed. unclear: the law is unsettled.
 */
export type CareLevel = "any" | "age" | "some" | "parent" | "none" | "unclear";

export interface CareRule {
  l: CareLevel;
  /** For "age": the youngest age at which a teen can consent alone. */
  age?: number;
  /** One or two plain sentences, with the statute in brackets. */
  t: string;
  /** Sources beyond the state's compendium chapter. */
  s?: string[];
  /** A change already enacted that starts on a later day; the page shows it from that day on. */
  next?: { on: string; rule: Omit<CareRule, "next"> };
}

/** The parent rules for a teen's abortion. "paused": a law exists but courts have blocked it. */
export type AbortionKind = "none" | "notice" | "consent" | "both" | "paused";

export interface AbortionRule {
  k: AbortionKind;
  /** Abortion is banned in the state, so the parent rule rarely comes into play. */
  ban?: boolean;
  t: string;
  s?: string[];
}

/**
 * How much parents can see of a teen's records of care the teen got alone.
 * teen: state law keeps them from parents without the teen's OK (narrow safety exceptions aside).
 * provider: the provider decides, may tell parents, or the state has no rule (HIPAA then leaves it
 * to the provider's judgment). parent: state law gives parents access to most records.
 */
export type RecordsLevel = "teen" | "provider" | "parent";

export interface RecordsRule {
  l: RecordsLevel;
  t: string;
  s?: string[];
}

export interface StateEntry {
  code: string;
  name: string;
  /** The month the state's compendium chapter is current to. */
  asOf: string;
  c: CareRule;
  s: CareRule;
  p: CareRule;
  m: CareRule;
  u: CareRule;
  abortion: AbortionRule;
  records: RecordsRule;
  /** Anything else a reader needs, such as an age of adulthood other than 18. */
  note?: string;
  /** Laws or rulings since 2025 that changed the entry, newest last. */
  changes?: { when: string; what: string; s?: string[] }[];
}

/** A sentence with the sources it rests on. */
export interface Line {
  text: string;
  src?: string[];
}

/** The day every entry was last checked against its sources. */
export const CHECKED_ON = "December 16, 2026";

export const CARE: { id: CareId; label: string; short: string }[] = [
  { id: "c", label: "Birth control", short: "Birth control" },
  { id: "s", label: "STI and HIV testing and care", short: "STI care" },
  { id: "p", label: "Pregnancy care (not abortion)", short: "Pregnancy" },
  { id: "m", label: "Outpatient mental health care", short: "Mental health" },
  { id: "u", label: "Alcohol and drug use care", short: "Substance use" },
];

// Shared sentences, so states with no rule of their own read the same way.
const NO_RECORDS_RULE =
  "No special state rule. Under HIPAA, when a teen consents alone, the provider uses professional judgment about what a parent sees.";
const NO_ABORTION_RULE = "No parent rule. Teens can consent on their own.";

export const STATES: StateEntry[] = [
  {
    code: "AL",
    name: "Alabama",
    asOf: "April 2026",
    note: "Adulthood starts at 19 in Alabama. From 16, a minor can consent to most care (§ 22-8-4).",
    c: { l: "any", t: "Any minor can consent (§ 22-8-6)." },
    s: { l: "any", t: "Any minor can consent to STI care (§ 22-8-6). From 12, a teen can also consent to testing and care for HIV and the other infections the state lists as sexually transmitted (§ 22-11A-19). Providers may tell parents." },
    p: { l: "any", t: "Any minor can consent (§ 22-8-6)." },
    m: {
      l: "age",
      age: 16,
      t: "From 16 (§ 22-8-4). Younger teens can when the care is tied to an STI, pregnancy, or alcohol or drug use (§ 22-8-6). A parent can approve care for a 16- to 18-year-old who refuses it (§ 22-8-10).",
    },
    u: { l: "any", t: "Any minor can consent (§ 22-8-6)." },
    abortion: { k: "consent", ban: true, t: "A parent's consent is required, but abortion is banned in Alabama." },
    records: {
      l: "parent",
      t: "Providers generally can't deny a parent access to a child's records. Exceptions include a court order, an abuse report and an investigation of the parent (§ 22-8-12). Federal substance use rules (42 CFR Part 2) still apply.",
    },
  },
  {
    code: "AK",
    name: "Alaska",
    asOf: "July 2026",
    c: { l: "any", t: "Minors can consent (§ 25.20.025)." },
    s: { l: "any", t: "Minors can consent (§ 25.20.025)." },
    p: { l: "any", t: "Minors can consent (§ 25.20.025)." },
    m: {
      l: "age",
      age: 16,
      t: "From 16, for outpatient visits of up to 90 minutes. After five visits, the provider decides whether a parent's consent is needed (§ 25.20.028).",
    },
    u: { l: "none", t: "No Alaska law lets teens consent alone." },
    abortion: { k: "none", t: NO_ABORTION_RULE },
    records: { l: "provider", t: NO_RECORDS_RULE },
  },
  {
    code: "AZ",
    name: "Arizona",
    asOf: "May 2026",
    c: {
      l: "unclear",
      t: "No Arizona statute covers it. Guttmacher counts Arizona as allowing all minors, based on a 1977 Attorney General opinion about federally funded family planning programs.",
    },
    s: { l: "any", t: "Any minor can consent (§ 44-132.01)." },
    p: { l: "none", t: "No Arizona law lets teens consent alone." },
    m: { l: "parent", t: "A parent's consent is required unless another law or a court says otherwise (§ 36-2272)." },
    u: { l: "age", age: 12, t: "From 12 (§ 44-133.01)." },
    abortion: {
      k: "consent",
      t: "A parent's consent is required (§ 36-2152). How it applies since voters added abortion rights to the state constitution in 2024 (Proposition 139) is unclear.",
    },
    records: {
      l: "provider",
      t: "Parents can generally see records, but a provider can deny access to prevent harm, and the laws that let minors consent alone are exceptions (§ 12-2293, § 1-602).",
    },
  },
  {
    code: "AR",
    name: "Arkansas",
    asOf: "June 2026",
    c: { l: "any", t: "Minors can consent regardless of age (§ 20-16-304)." },
    s: { l: "any", t: "Any minor can consent (§ 20-16-508). Providers may tell parents, even if the teen objects." },
    p: { l: "any", t: "Any minor can consent (§ 20-9-602)." },
    m: { l: "unclear", t: "No Arkansas statute covers it." },
    u: {
      l: "some",
      t: "Only under Arkansas's general rule for minors mature enough to understand the care (§ 20-9-602).",
    },
    abortion: { k: "consent", ban: true, t: "A parent's consent is required, but abortion is banned in Arkansas." },
    records: {
      l: "provider",
      t: "A 2026 Attorney General opinion says parents can usually see records, except for care a teen can consent to alone (such as pregnancy or STI care) or when a provider finds in writing that access would harm the teen (Opinion 2025-131).",
    },
  },
  {
    code: "CA",
    name: "California",
    asOf: "September 2026",
    c: { l: "any", t: "Any minor can consent (Family Code § 6925)." },
    s: { l: "age", age: 12, t: "From 12, including HIV care (Family Code § 6926)." },
    p: { l: "any", t: "Any minor can consent (Family Code § 6925)." },
    m: {
      l: "age",
      age: 12,
      t: "From 12, if mature enough, not including psychiatric medicines (Family Code § 6924).",
    },
    u: { l: "age", age: 12, t: "From 12 (Family Code § 6929)." },
    abortion: { k: "none", t: NO_ABORTION_RULE },
    records: {
      l: "teen",
      t: "Parents can't see records of care a teen consented to alone (Health and Safety Code §§ 123110, 123115). Insurers must send notices about sensitive care where the teen asks (Civil Code § 56.107).",
    },
  },
  {
    code: "CO",
    name: "Colorado",
    asOf: "July 2026",
    c: { l: "any", t: "Any minor can consent (§ 13-22-105)." },
    s: { l: "any", t: "Any minor can consent (§ 25-4-409)." },
    p: { l: "any", t: "Any minor can consent (§ 13-22-103.5)." },
    m: { l: "age", age: 12, t: "From 12 (§ 12-245-203.5)." },
    u: { l: "any", t: "Any minor can consent (§ 13-22-102)." },
    abortion: {
      k: "notice",
      t: "A parent must be told 48 hours ahead (§ 13-22-704). A lawsuit challenging the law (Cohen v. Polis) is going forward.",
      s: ["coCohen"],
    },
    records: {
      l: "teen",
      t: "Information about a teen's STI care goes only to the teen; a provider may involve a parent only if the teen is 13 or younger (§ 25-4-409).",
    },
  },
  {
    code: "CT",
    name: "Connecticut",
    asOf: "May 2026",
    c: { l: "any", t: "Since 2025, any minor can consent (§ 19a-919).", s: ["ctPA2528"] },
    s: { l: "any", t: "Any minor can consent (§ 19a-216)." },
    p: { l: "any", t: "Since 2025, any minor can consent to prenatal care and delivery (§ 19a-919).", s: ["ctPA2528"] },
    m: {
      l: "some",
      t: "Only when a provider finds certain conditions are met, such as that asking a parent would harm the teen. Medicines aren't included (§ 19a-14c).",
    },
    u: { l: "any", t: "Any minor can consent (§ 17a-688)." },
    abortion: { k: "none", t: "No parent rule. Teens under 16 get counseling first (§ 19a-601)." },
    records: {
      l: "teen",
      t: "Providers can't tell parents about birth control or pregnancy care, including through bills, without the teen's OK (§ 19a-919). Insurers must send notices about sensitive care to the patient (§ 38a-477d).",
      s: ["ctPA2528"],
    },
    changes: [
      {
        when: "June 2025",
        what: "Public Act 25-28 let any minor consent to birth control, prenatal care and delivery, and kept that care private from parents, including on bills.",
        s: ["ctPA2528"],
      },
    ],
  },
  {
    code: "DE",
    name: "Delaware",
    asOf: "June 2026",
    c: { l: "age", age: 12, t: "From 12 (Title 13 § 710)." },
    s: { l: "age", age: 12, t: "From 12, including HIV testing (Title 13 § 710; Title 16 § 715)." },
    p: { l: "age", age: 12, t: "From 12 (Title 13 § 710)." },
    m: { l: "age", age: 14, t: "From 14, not including medicines (Title 16 § 5003)." },
    u: { l: "age", age: 14, t: "From 14 (Title 16 § 2210)." },
    abortion: {
      k: "notice",
      t: "For teens under 16, a parent or another listed adult, such as a grandparent or a mental health professional, must be told.",
    },
    records: {
      l: "provider",
      t: "Providers may choose whether to tell parents. Bills for STI care go only to the teen.",
    },
  },
  {
    code: "DC",
    name: "District of Columbia",
    asOf: "July 2026",
    c: { l: "any", t: "Any minor can consent (22-B DCMR 600.7)." },
    s: { l: "any", t: "Any minor can consent (22-B DCMR 600.7)." },
    p: { l: "any", t: "Any minor can consent (22-B DCMR 600.7)." },
    m: {
      l: "any",
      t: "Any minor can consent (22-B DCMR 600.7). A separate law also covers outpatient care for set periods (§ 7-1231.14).",
    },
    u: { l: "any", t: "Any minor can consent (22-B DCMR 600.7)." },
    abortion: { k: "none", t: NO_ABORTION_RULE },
    records: {
      l: "teen",
      t: "Providers can't share information about care a minor consented to with parents without the minor's OK (22-B DCMR 602.6).",
    },
  },
  {
    code: "FL",
    name: "Florida",
    asOf: "May 2026",
    c: {
      l: "some",
      t: "Only in certain situations: being married, a parent or pregnant, having a parent's consent, or when a doctor finds the teen would face health risks without it (§ 381.0051).",
    },
    s: { l: "any", t: "Any minor can consent, and the care, including billing, is confidential (§ 384.30)." },
    p: { l: "any", t: "Any unmarried pregnant minor can consent (§ 743.065)." },
    m: { l: "age", age: 13, t: "From 13, up to two outpatient visits a week, not including medicines (§ 394.4784)." },
    u: {
      l: "any",
      t: "Any minor can consent (§ 397.601), and only the teen can agree to share those records (§ 397.501).",
    },
    abortion: {
      k: "both",
      t: "A parent's consent and notice are required (§ 390.01114). A court case about the option of asking a judge instead is pending.",
    },
    records: {
      l: "provider",
      t: "Florida's parents' rights law gives parents access to records \"unless prohibited by law\" and requires a parent's written consent for care \"except as otherwise provided by law\" (§§ 1014.04, 1014.06). How it fits with the laws above is unsettled.",
    },
  },
  {
    code: "GA",
    name: "Georgia",
    asOf: "July 2026",
    c: { l: "any", t: "Any minor can consent (§ 31-9-2)." },
    s: { l: "any", t: "Any minor can consent (§ 31-17-7). Providers may tell parents." },
    p: { l: "any", t: "Any minor can consent (§ 31-9-2)." },
    m: { l: "none", t: "No Georgia law lets teens consent alone." },
    u: { l: "any", t: "Any minor can consent (§ 37-7-8). Providers may tell parents." },
    abortion: { k: "notice", t: "A parent must be told (§ 15-11-682)." },
    records: { l: "provider", t: "Providers may tell parents about STI and substance use care. Otherwise, there's no special state rule." },
  },
  {
    code: "HI",
    name: "Hawaii",
    asOf: "July 2026",
    c: { l: "age", age: 14, t: "From 14 (§ 577A-2)." },
    s: { l: "age", age: 14, t: "From 14, including HIV care (§ 577A-2)." },
    p: { l: "age", age: 14, t: "From 14 (§ 577A-2)." },
    m: { l: "age", age: 14, t: "From 14, if mature enough, not including medicines (§ 577-29)." },
    u: { l: "any", t: "Any minor can consent (§ 577-26)." },
    abortion: { k: "none", t: NO_ABORTION_RULE },
    records: {
      l: "provider",
      t: "Providers may choose whether to tell parents (§ 577A-3). For mental health care, they must have policies that keep it from parents, including through bills (§ 577-29).",
    },
  },
  {
    code: "ID",
    name: "Idaho",
    asOf: "May 2026",
    c: {
      l: "parent",
      t: "Guttmacher counts Idaho as requiring a parent's consent. An older law lets \"sufficiently intelligent and mature\" people get birth control (§ 18-603); how it fits with the 2024 parental rights law (§ 32-1015) is unresolved.",
    },
    s: {
      l: "parent",
      t: "Idaho repealed its STI consent law as of March 31, 2026, so a parent's consent is now generally needed. Older summaries still list Idaho as allowing STI care from 14.",
      s: ["idHB860", "hollandHart"],
    },
    p: {
      l: "any",
      t: "Since March 31, 2026, any minor can consent to pregnancy testing, prenatal care and care around birth, not abortion (§ 32-1015).",
      s: ["idHB860"],
    },
    m: { l: "parent", t: "A parent's consent is required (§ 32-1015), except for the 988 crisis line and emergencies.", s: ["idHB860"] },
    u: { l: "parent", t: "A parent's consent is generally required under the 2024 parental rights law (§ 32-1015)." },
    abortion: { k: "consent", ban: true, t: "A parent's consent is required, but abortion is banned in Idaho." },
    records: {
      l: "parent",
      t: "Parents can't be denied access to a child's records, except with a court order or when the parent is suspected of abuse or under investigation (§ 32-1015).",
      s: ["hollandHart"],
    },
    changes: [
      {
        when: "March 31, 2026",
        what: "HB 860 let minors consent to pregnancy care and crisis care on their own and repealed the STI consent law.",
        s: ["idHB860", "hollandHart"],
      },
    ],
  },
  {
    code: "IL",
    name: "Illinois",
    asOf: "July 2026",
    c: {
      l: "some",
      t: "Until January 1, 2027, only in certain situations, such as being married, a parent or pregnant, having a parent's consent, or being referred by a doctor or clergy member (325 ILCS 10/1). From January 1, 2027, any minor can consent.",
      next: { on: "2027-01-01", rule: { l: "any", t: "Since January 1, 2027, any minor can consent (325 ILCS 10/1)." } },
    },
    s: { l: "age", age: 12, t: "From 12 (410 ILCS 210/4)." },
    p: { l: "any", t: "Any pregnant minor can consent (410 ILCS 210/1)." },
    m: { l: "age", age: 12, t: "From 12, up to eight 90-minute sessions before a parent's consent is needed (405 ILCS 5/3-550)." },
    u: { l: "age", age: 12, t: "From 12 (410 ILCS 210/4)." },
    abortion: { k: "none", t: NO_ABORTION_RULE },
    records: {
      l: "provider",
      t: "Parents can see mental health records of 12- to 17-year-olds only if the teen doesn't object or the provider finds no compelling reason to refuse (740 ILCS 110/4). Illinois Medicaid has its own rule on notices about sensitive care (305 ILCS 5/5-30).",
    },
    changes: [{ when: "January 1, 2027", what: "Any minor can consent to birth control (325 ILCS 10/1, as amended in 2026)." }],
  },
  {
    code: "IN",
    name: "Indiana",
    asOf: "July 2026",
    c: { l: "some", t: "No Indiana statute covers it. Guttmacher counts Indiana as allowing it for some minors." },
    s: { l: "any", t: "Any minor can consent (§ 16-36-1-3)." },
    p: { l: "age", age: 16, t: "From 16, after a provider tries to reach a parent (§ 16-36-1-3.5)." },
    m: { l: "none", t: "No Indiana law lets teens consent alone." },
    u: { l: "any", t: "Any minor can consent at an approved program (§ 12-23-12-1)." },
    abortion: { k: "consent", ban: true, t: "A parent's consent is required, but abortion is banned in Indiana." },
    records: { l: "provider", t: "Parents can generally get a child's mental health records (§ 16-39-2-9). Otherwise, there's no special state rule." },
  },
  {
    code: "IA",
    name: "Iowa",
    asOf: "July 2026",
    c: { l: "any", t: "Any minor can consent (§ 141A.7)." },
    s: { l: "any", t: "Any minor can consent (§ 139A.35). A parent or guardian is told of a positive HIV test." },
    p: { l: "some", t: "Since July 1, 2026, only when a parent isn't reasonably available (§ 135.196)." },
    m: {
      l: "none",
      t: "No Iowa law lets teens consent alone. Since July 1, 2026, a parent's consent to treatment counts even if the teen objects (§ 601.1).",
    },
    u: {
      l: "any",
      t: "Any minor can consent, and parents aren't told without the teen's OK (§ 125.33). Since July 1, 2026, a parent can also consent to treatment over the teen's objection (§ 601.1).",
    },
    abortion: { k: "notice", t: "A parent must be told 48 hours ahead (§ 135L.3)." },
    records: {
      l: "provider",
      t: "Substance use care a teen sought alone stays private from parents without the teen's OK (§ 125.33). Otherwise, there's no special state rule, and under HIPAA the provider uses professional judgment about what a parent sees.",
    },
    changes: [
      {
        when: "July 1, 2026",
        what: "Teens can consent alone to pregnancy care only when a parent isn't available, and a parent's consent to mental health or substance use treatment counts over a teen's objection.",
      },
    ],
  },
  {
    code: "KS",
    name: "Kansas",
    asOf: "June 2026",
    c: { l: "some", t: "No statute. A 1987 Attorney General opinion supports it in some cases." },
    s: { l: "any", t: "Any minor can consent (§ 65-2892). Providers may tell parents." },
    p: { l: "some", t: "Only when no parent is available (§§ 38-123, 38-123b)." },
    m: { l: "some", t: "Only for minors judged mature, based on an Attorney General opinion." },
    u: { l: "any", t: "Any minor can consent (§ 65-2892a)." },
    abortion: { k: "consent", t: "Notarized consent from both parents is required (§ 65-6705)." },
    records: { l: "provider", t: NO_RECORDS_RULE },
  },
  {
    code: "KY",
    name: "Kentucky",
    asOf: "June 2026",
    c: { l: "any", t: "Any minor can consent (§ 214.185)." },
    s: { l: "any", t: "Any minor can consent, including HIV care (§ 214.185)." },
    p: { l: "any", t: "Any minor can consent (§ 214.185)." },
    m: { l: "age", age: 16, t: "From 16, for outpatient care (§ 214.185)." },
    u: { l: "any", t: "Any minor can consent (§ 214.185)." },
    abortion: {
      k: "consent",
      ban: true,
      t: "A parent's consent is required and the other parent must be told, but abortion is banned in Kentucky.",
    },
    records: {
      l: "provider",
      t: "Parents can see records unless HIPAA or another law prohibits it (§ 422.355), and providers may tell parents when it helps the teen's health (§ 214.185).",
    },
  },
  {
    code: "LA",
    name: "Louisiana",
    asOf: "July 2026",
    c: { l: "any", t: "Since August 1, 2026, a minor seeking birth control can consent (R.S. 40:1079.1).", s: ["laHB775"] },
    s: { l: "any", t: "A minor can consent (R.S. 40:1079.1). Providers may tell parents.", s: ["laHB775"] },
    p: { l: "any", t: "A pregnant minor can consent to pregnancy-related care (R.S. 40:1079.1).", s: ["laHB775"] },
    m: {
      l: "some",
      t: "Since August 1, 2026, a parent's consent is needed unless the teen fits a listed group, such as being pregnant, seeking substance use care or showing signs of abuse (R.S. 40:1079.1).",
      s: ["laHB775"],
    },
    u: { l: "any", t: "A minor can consent (R.S. 40:1079.1).", s: ["laHB775"] },
    abortion: { k: "consent", ban: true, t: "A parent's consent is required, but abortion is banned in Louisiana." },
    records: { l: "parent", t: "Louisiana's records law counts a parent as the patient for a minor's records (R.S. 40:1165.1)." },
    changes: [
      {
        when: "August 1, 2026",
        what: "Act 835 requires a parent's consent for most medical and mental health care, with the exceptions above.",
        s: ["laHB775"],
      },
    ],
  },
  {
    code: "ME",
    name: "Maine",
    asOf: "July 2026",
    c: { l: "any", t: "Any minor can consent (22 § 1908)." },
    s: { l: "any", t: "Any minor can consent (22 § 1908)." },
    p: { l: "any", t: "Any minor can consent (22 § 1908)." },
    m: { l: "any", t: "Any minor can consent (22 § 1502)." },
    u: { l: "any", t: "Any minor can consent (22 § 1502)." },
    abortion: {
      k: "consent",
      t: "A parent's consent is required, or one of several other options: an adult family member, a judge, or a clinician who finds the teen mature enough (22 § 1597-A).",
    },
    records: {
      l: "teen",
      t: "Records are confidential (22 § 1711-C). For mental health and substance use care, providers may tell parents only if the teen's life or health is in serious danger (22 § 1505).",
    },
  },
  {
    code: "MD",
    name: "Maryland",
    asOf: "July 2026",
    c: { l: "any", t: "Any minor can consent (Health-General § 20-102)." },
    s: { l: "any", t: "Any minor can consent, including HIV care (Health-General § 20-102)." },
    p: { l: "any", t: "Any minor can consent (Health-General § 20-102)." },
    m: { l: "age", age: 12, t: "From 12; medicines need a parent until 16 (Health-General § 20-104)." },
    u: { l: "any", t: "Any minor can consent (Health-General § 20-102)." },
    abortion: { k: "notice", t: "A parent must be told, unless the doctor decides notice could harm the teen or the teen is mature enough (§ 20-103)." },
    records: {
      l: "provider",
      t: "The teen is the person in interest for records of care they consented to (§ 4-301), but providers may choose to tell parents. Insurers must honor requests for confidential communications (Insurance § 15-141).",
    },
  },
  {
    code: "MA",
    name: "Massachusetts",
    asOf: "July 2026",
    c: { l: "any", t: "No statute. Courts recognize mature minors, and Guttmacher counts Massachusetts as allowing all minors." },
    s: { l: "any", t: "Any minor can consent (ch. 112 § 12F)." },
    p: { l: "any", t: "Any minor can consent (ch. 112 § 12F)." },
    m: { l: "age", age: 16, t: "From 16 (ch. 123 § 10)." },
    u: { l: "age", age: 12, t: "From 12 (ch. 112 § 12E)." },
    abortion: { k: "consent", t: "For teens under 16, a parent's consent or a judge's approval is required (ch. 112 § 12R)." },
    records: {
      l: "teen",
      t: "Information about care a teen consented to alone is confidential unless the teen's life or limb is in danger (ch. 112 § 12F). Insurers must send notices about sensitive care to the patient (ch. 176O § 27).",
    },
  },
  {
    code: "MI",
    name: "Michigan",
    asOf: "July 2026",
    c: { l: "any", t: "No statute. Guttmacher counts Michigan as allowing all minors, based on a federal court ruling." },
    s: { l: "any", t: "Any minor can consent (§ 333.5127)." },
    p: { l: "any", t: "Any minor can consent (§ 333.9132)." },
    m: { l: "age", age: 14, t: "From 14, up to 12 sessions or 4 months, not including medicines (§ 330.1707)." },
    u: { l: "any", t: "Any minor can consent (§ 330.1264)." },
    abortion: { k: "consent", t: "A parent's consent is required (§ 722.903)." },
    records: {
      l: "provider",
      t: "Minors control the records of care they consented to (§ 333.26263), but providers may tell parents about STI, pregnancy and substance use care. A 2026 bill to widen parent access passed the House only.",
    },
  },
  {
    code: "MN",
    name: "Minnesota",
    asOf: "July 2026",
    c: { l: "any", t: "Guttmacher counts Minnesota as allowing all minors." },
    s: { l: "any", t: "Any minor can consent (§ 144.343)." },
    p: { l: "any", t: "Any minor can consent (§ 144.343)." },
    m: { l: "age", age: 16, t: "From 16 (§ 144.3431)." },
    u: { l: "any", t: "Any minor can consent (§ 144.343)." },
    abortion: { k: "none", t: "No parent rule. A 2022 court ruling (Doe v. Minnesota) ended the old one." },
    records: {
      l: "teen",
      t: "The teen is the patient for care they consented to (§ 144.291). Providers may tell parents only if not telling would seriously endanger the teen's health (§ 144.346).",
    },
  },
  {
    code: "MS",
    name: "Mississippi",
    asOf: "July 2026",
    note: "Adulthood starts at 21 in Mississippi.",
    c: {
      l: "some",
      t: "Only in certain situations, such as being married or a parent, having a parent's consent, or being referred (§ 41-42-7).",
    },
    s: { l: "any", t: "Any minor can consent (§ 41-41-13)." },
    p: { l: "any", t: "Any minor can consent (§ 41-41-3)." },
    m: { l: "none", t: "No law lets teens consent alone, except for care tied to substance use from 15." },
    u: { l: "age", age: 15, t: "From 15 (§ 41-41-14). Providers may tell parents." },
    abortion: { k: "consent", ban: true, t: "Both parents' consent is required, but abortion is banned in Mississippi." },
    records: { l: "parent", t: "Parents can get a child's records on request (§ 41-9-69)." },
  },
  {
    code: "MO",
    name: "Missouri",
    asOf: "July 2026",
    c: {
      l: "some",
      t: "No birth control statute. Minors who are married, parents or pregnant can consent to care generally (§ 431.061).",
    },
    s: { l: "any", t: "Any minor can consent (§ 431.061)." },
    p: { l: "any", t: "A pregnant minor can consent (§ 431.061)." },
    m: { l: "none", t: "Only 16- and 17-year-olds who are homeless or escaping domestic violence can consent alone (§ 431.056)." },
    u: { l: "any", t: "Any minor can consent (§ 431.061)." },
    abortion: {
      k: "both",
      t: "Guttmacher lists consent and notice; the compendium cites a parent's consent (§ 188.028). Courts have blocked the state's ban since voters passed Amendment 3 in 2024. In November 2026, voters rejected a measure that would have repealed it and put a parent consent rule in the state constitution.",
      s: ["ballot2026"],
    },
    records: { l: "provider", t: "Providers may tell parents (§ 431.062)." },
    changes: [
      {
        when: "November 2026",
        what: "Voters rejected Amendment 3, which would have repealed the 2024 abortion rights amendment and required a parent's consent for a minor's abortion.",
        s: ["ballot2026"],
      },
    ],
  },
  {
    code: "MT",
    name: "Montana",
    asOf: "May 2026",
    c: { l: "some", t: "Only if the teen is pregnant (§ 41-1-402)." },
    s: { l: "any", t: "Any minor can consent (§ 41-1-402)." },
    p: { l: "any", t: "Any minor can consent (§ 41-1-402)." },
    m: {
      l: "age",
      age: 16,
      t: "From 16 (§ 53-21-112). How this fits with Montana's parental rights law (§ 40-6-702) is unclear.",
    },
    u: { l: "any", t: "Any minor can consent (§ 41-1-402)." },
    abortion: { k: "notice", t: "For teens under 16, a parent must be told. The state's consent law was struck down in 2024." },
    records: { l: "provider", t: "Providers must tell parents in certain listed cases (§ 41-1-403)." },
  },
  {
    code: "NE",
    name: "Nebraska",
    asOf: "July 2026",
    note: "Adulthood starts at 19 in Nebraska.",
    c: { l: "some", t: "No Nebraska statute covers it. Guttmacher counts Nebraska as allowing it for some minors." },
    s: { l: "any", t: "Any minor can consent, including HIV care (§ 71-504)." },
    p: { l: "none", t: "No Nebraska law lets teens consent alone." },
    m: { l: "none", t: "No Nebraska law lets teens consent alone." },
    u: { l: "none", t: "No Nebraska law lets teens consent alone." },
    abortion: { k: "consent", t: "A parent's notarized consent is required (§ 71-6902)." },
    records: { l: "provider", t: NO_RECORDS_RULE },
  },
  {
    code: "NV",
    name: "Nevada",
    asOf: "May 2026",
    c: { l: "any", t: "Any minor can consent (§ 129.060)." },
    s: { l: "any", t: "Any minor can consent (§ 129.060)." },
    p: {
      l: "some",
      t: "Only under a general rule for minors in certain situations, such as living apart from parents, being married or a parent, or being in danger without care (§ 129.030).",
    },
    m: { l: "some", t: "Only under the same general rule (§ 129.030)." },
    u: { l: "any", t: "Any minor can consent (§ 129.050)." },
    abortion: {
      k: "paused",
      t: "A parent notice law exists but can't be enforced. Nevada's Supreme Court paused it in May 2026, and the compendium reports a permanent court order in August 2026.",
      s: ["nvBloomberg"],
    },
    records: {
      l: "provider",
      t: "Health record systems can't share information about care a teen consented to with parents without the teen's OK (§ 439.590), and providers must try to get the teen's OK before telling a parent (§ 129.030). For substance use care, providers must try to tell parents (§ 129.050).",
    },
    changes: [
      { when: "May 2026", what: "Nevada's Supreme Court paused the abortion parent notice law.", s: ["nvBloomberg"] },
      {
        when: "November 2026",
        what: "Voters approved Question 6 a second time, adding a right to abortion to the state constitution once the state's supreme court certifies the vote.",
        s: ["ballot2026"],
      },
    ],
  },
  {
    code: "NH",
    name: "New Hampshire",
    asOf: "July 2026",
    c: { l: "some", t: "No New Hampshire statute covers it. Guttmacher counts New Hampshire as allowing it for some minors." },
    s: { l: "age", age: 14, t: "From 14 (§ 141-C:18)." },
    p: { l: "none", t: "No New Hampshire law lets teens consent alone." },
    m: { l: "none", t: "No New Hampshire law lets teens consent alone." },
    u: { l: "age", age: 12, t: "From 12 (§ 318-B:12-a)." },
    abortion: { k: "notice", t: "A parent must be told 48 hours ahead." },
    records: { l: "provider", t: "Providers may tell parents about a positive HIV test. Otherwise, there's no special state rule." },
  },
  {
    code: "NJ",
    name: "New Jersey",
    asOf: "August 2026",
    c: { l: "some", t: "No New Jersey statute covers it. Guttmacher counts New Jersey as allowing it for some minors." },
    s: { l: "any", t: "Any minor can consent; for HIV, from 13 (§ 9:17A-4)." },
    p: { l: "any", t: "An unmarried pregnant minor can consent (§ 9:17A-1)." },
    m: { l: "age", age: 16, t: "From 16, for short-term outpatient care, not including medicines." },
    u: { l: "any", t: "Any minor can consent (§ 9:17A-4)." },
    abortion: { k: "none", t: NO_ABORTION_RULE },
    records: { l: "provider", t: "Providers may tell parents, even if the teen objects (§ 9:17A-5)." },
  },
  {
    code: "NM",
    name: "New Mexico",
    asOf: "July 2026",
    note: "From 14, a minor who lives apart from parents or is a parent can consent to other health care too (§ 24-7A-6.2).",
    c: { l: "any", t: "Any minor can consent, and clinics can't add prerequisites such as a parent's consent (§ 24-8-5).", s: ["nmFamilyPlanning"] },
    s: {
      l: "any",
      t: "Any minor can consent (§ 24-1-9). Test results can go only to the teen or the teen's legal representative, guardian or legal custodian (§ 24-1-9.4).",
    },
    p: { l: "any", t: "Any minor can consent to pregnancy testing, prenatal, delivery and postpartum care (§§ 24-1-13, 24-1-13.1)." },
    m: {
      l: "age",
      age: 14,
      t: "From 14, including medicines; the clinician tells a parent about medicines (§ 32A-6A-15). Younger children can get an assessment and up to two weeks of talk therapy (§ 32A-6A-14).",
      s: ["nmChildrensCode"],
    },
    u: { l: "age", age: 14, t: "From 14 (§ 32A-6A-15).", s: ["nmChildrensCode"] },
    abortion: { k: "none", t: "No parent rule since 2021, when the state repealed its old abortion law." },
    records: {
      l: "teen",
      t: "Teens 14 and older decide who sees their mental health records, though a clinician can give a parent a summary when that wouldn't cause the teen substantial harm (§ 32A-6A-24). For other care a teen can consent to alone, HIPAA says a parent usually isn't the teen's personal representative.",
      s: ["nmDisclosure", "hipaa"],
    },
  },
  {
    code: "NY",
    name: "New York",
    asOf: "July 2026",
    c: {
      l: "any",
      t: "State law gives everyone a right to birth control (Public Health Law § 2599-aa), and a 1977 Supreme Court ruling (Carey v. Population Services) protects minors' access.",
    },
    s: { l: "any", t: "Any minor can consent, including HIV prevention and treatment medicines (Public Health Law § 2305)." },
    p: { l: "any", t: "Any pregnant minor can consent to prenatal care (Public Health Law § 2504)." },
    m: {
      l: "some",
      t: "Only when a practitioner finds that a parent isn't reasonably available or that involving one would harm the teen (Mental Hygiene Law § 33.21).",
    },
    u: {
      l: "some",
      t: "A parent is generally involved, unless a doctor finds that would be harmful, the parent refuses needed care or can't be reached (Mental Hygiene Law § 22.11).",
    },
    abortion: { k: "none", t: NO_ABORTION_RULE },
    records: {
      l: "teen",
      t: "Parents can't get records of care a teen consented to alone (Public Health Law § 18), and records of STI care can't go to parents without the teen's OK, including bills. Insurers must send notices elsewhere when disclosure could put someone in danger (Insurance Law § 2612).",
    },
  },
  {
    code: "NC",
    name: "North Carolina",
    asOf: "July 2026",
    c: { l: "any", t: "Any minor can consent (§ 90-21.5)." },
    s: { l: "any", t: "Any minor can consent, including HIV care (§ 90-21.5)." },
    p: { l: "any", t: "Any minor can consent, not including abortion (§ 90-21.5)." },
    m: { l: "any", t: "Any minor can consent to outpatient care (§ 90-21.5)." },
    u: {
      l: "any",
      t: "Any minor can consent to outpatient care (§ 90-21.5). A 2023 parents' rights law requires a parent's consent for most care but keeps these exceptions; how far it reaches is still debated (§ 90-21.10B).",
    },
    abortion: {
      k: "consent",
      t: "Consent is required from a parent, guardian, or a grandparent the teen has lived with for six months (§ 90-21.7).",
    },
    records: {
      l: "provider",
      t: "A doctor can't tell parents about this care without the teen's OK unless it's essential to the teen's life or health, but may share information if a parent asks (§ 90-21.4).",
    },
  },
  {
    code: "ND",
    name: "North Dakota",
    asOf: "September 2026",
    c: { l: "some", t: "No North Dakota statute covers it. Guttmacher counts North Dakota as allowing it for some minors." },
    s: { l: "age", age: 14, t: "From 14 (§ 14-10-17)." },
    p: {
      l: "some",
      t: "Pregnancy testing, first-trimester care and one later visit; more if a parent can't be reached (§ 14-10-19).",
    },
    m: { l: "none", t: "No North Dakota law lets teens consent alone." },
    u: { l: "age", age: 14, t: "From 14 (§ 14-10-17)." },
    abortion: { k: "consent", ban: true, t: "Both parents' consent is required, but abortion is banned in North Dakota." },
    records: { l: "provider", t: NO_RECORDS_RULE },
  },
  {
    code: "OH",
    name: "Ohio",
    asOf: "May 2026",
    c: { l: "none", t: "No Ohio law lets teens consent alone." },
    s: { l: "any", t: "Any minor can consent (§ 3709.241)." },
    p: { l: "none", t: "No Ohio law lets teens consent alone." },
    m: {
      l: "age",
      age: 14,
      t: "From 14, up to six sessions in 30 days, not including medicines. Parents aren't told without the teen's OK unless there's a compelling need (§ 5122.04).",
    },
    u: { l: "any", t: "Any minor can consent (§ 3719.012)." },
    abortion: { k: "consent", t: "A parent's consent is required (§ 2919.121)." },
    records: {
      l: "teen",
      t: "A parent isn't the personal representative for care a teen consented to alone (§ 3798.01). A law signed December 15, 2026 (HB 162, in effect March 16, 2027) has the state post an information sheet on parents' access to a child's records and has doctors give it to parents once a year. It doesn't change who can see what.",
      s: ["ohHB162"],
    },
    changes: [
      {
        when: "December 15, 2026",
        what: "HB 162 was signed. It takes effect March 16, 2027. The state then has 6 months to post an information sheet on parents' access to children's medical records, which doctors must give parents each year.",
        s: ["ohHB162"],
      },
    ],
  },
  {
    code: "OK",
    name: "Oklahoma",
    asOf: "August 2026",
    c: { l: "some", t: "Only in certain situations, such as being or having been pregnant (63 § 2602)." },
    s: { l: "any", t: "Any minor can consent (63 § 2602)." },
    p: { l: "any", t: "A minor who is or has been pregnant can consent (63 § 2602)." },
    m: { l: "parent", t: "A parent's consent is required (25 § 2005)." },
    u: { l: "any", t: "Any minor can consent (63 § 2602)." },
    abortion: { k: "both", ban: true, t: "A parent's consent and notice are required, but abortion is banned in Oklahoma." },
    records: { l: "parent", t: "Parents have a right to a child's medical records (25 § 2002)." },
  },
  {
    code: "OR",
    name: "Oregon",
    asOf: "July 2026",
    note: "From 15, a minor can consent to most medical care (§ 109.640).",
    c: { l: "any", t: "Any minor can consent (§ 109.640)." },
    s: { l: "any", t: "Any minor can consent (§ 109.640)." },
    p: { l: "any", t: "Any minor can consent (§ 109.640)." },
    m: { l: "age", age: 14, t: "From 14, outpatient care (§ 109.675)." },
    u: { l: "age", age: 14, t: "From 14, outpatient care, not methadone (§ 109.675)." },
    abortion: {
      k: "none",
      t: "No parent rule from 15. Under 15, a provider must find that involving a parent could lead to harm or isn't in the teen's best interest, with a second provider agreeing (§ 109.640).",
    },
    records: {
      l: "provider",
      t: "Providers may tell parents about care under § 109.640 (§ 109.650). For mental health and substance use care, providers involve parents before treatment ends, with exceptions (§ 109.675). Insurers must send communications directly to the patient on request (§ 743B.555).",
    },
  },
  {
    code: "PA",
    name: "Pennsylvania",
    asOf: "July 2026",
    c: {
      l: "any",
      t: "No statute. Guttmacher counts Pennsylvania as allowing all minors, and the compendium points to a 1997 federal court case about a Philadelphia school condom program (Parents United v. School District of Philadelphia).",
    },
    s: { l: "any", t: "Any minor can consent (35 P.S. § 10103)." },
    p: { l: "any", t: "Any minor can consent (35 P.S. § 10103)." },
    m: { l: "age", age: 14, t: "From 14, outpatient care; a parent can also consent (35 P.S. § 10101.1)." },
    u: { l: "any", t: "Any minor can consent (71 P.S. § 1690.112)." },
    abortion: { k: "consent", t: "One parent's consent is required (18 Pa.C.S. § 3206)." },
    records: {
      l: "provider",
      t: "Teens control their own mental health records when they consented (35 P.S. § 10101.2). For substance use care, providers may tell parents (71 P.S. § 1690.112).",
    },
  },
  {
    code: "RI",
    name: "Rhode Island",
    asOf: "July 2026",
    note: "From 16, a minor can consent to routine care (§ 23-4.6-1).",
    c: { l: "some", t: "No birth control statute; the general rule for 16 and older applies (§ 23-4.6-1)." },
    s: { l: "any", t: "Any minor can consent (§ 23-11-11)." },
    p: { l: "any", t: "A pregnant minor can consent (§ 23-4.6-1)." },
    m: { l: "unclear", t: "No specific law. The general rule for 16 and older may cover it." },
    u: { l: "some", t: "Only counseling, under certain conditions (§ 14-5-4)." },
    abortion: { k: "consent", t: "A parent's consent is required (§ 23-4.7-6)." },
    records: { l: "provider", t: NO_RECORDS_RULE },
  },
  {
    code: "SC",
    name: "South Carolina",
    asOf: "March 2026",
    note: "From 16, a minor can consent to any care except surgery (§ 63-5-340).",
    c: { l: "any", t: "Any minor, when a provider finds the care necessary (§ 63-5-350), and from 16 without that finding (§ 63-5-340)." },
    s: { l: "any", t: "Any minor, when a provider finds the care necessary (§ 63-5-350), and from 16 without that finding (§ 63-5-340)." },
    p: { l: "any", t: "Any minor, when a provider finds the care necessary (§ 63-5-350), and from 16 without that finding (§ 63-5-340)." },
    m: { l: "age", age: 16, t: "From 16 (§ 63-5-340). Younger teens can when a provider finds the care necessary (§ 63-5-350)." },
    u: { l: "age", age: 16, t: "From 16 (§ 63-5-340). Younger teens can when a provider finds the care necessary (§ 63-5-350). Methadone needs a parent." },
    abortion: { k: "consent", t: "For teens under 17, a parent's or grandparent's consent is required." },
    records: { l: "provider", t: "Providers may tell parents of a positive HIV test for teens under 16. Otherwise, there's no special state rule." },
  },
  {
    code: "SD",
    name: "South Dakota",
    asOf: "July 2026",
    c: { l: "some", t: "No South Dakota statute covers it. Guttmacher counts South Dakota as allowing it for some minors." },
    s: { l: "any", t: "Any minor can consent (§ 34-23-16)." },
    p: { l: "none", t: "No South Dakota law lets teens consent alone." },
    m: { l: "none", t: "No South Dakota law lets teens consent alone." },
    u: { l: "any", t: "Any minor can consent (§ 34-20A-50)." },
    abortion: { k: "notice", ban: true, t: "A parent must be told 48 hours ahead, but abortion is banned in South Dakota." },
    records: {
      l: "teen",
      t: "Parents have access to a child's electronic records and patient portal, except for care the teen could lawfully get without a parent (§ 36-2-16.8).",
    },
  },
  {
    code: "TN",
    name: "Tennessee",
    asOf: "June 2026",
    c: { l: "some", t: "Only under certain conditions (§ 68-34-107)." },
    s: { l: "any", t: "Any minor can consent (§ 68-10-104)." },
    p: { l: "any", t: "Any minor can consent to prenatal care; from 14, to care around birth (§ 63-6-223)." },
    m: {
      l: "unclear",
      t: "One law allows it from 16 (§ 33-8-202), but a 2024 law requires a parent's consent for treatment, medicines and counseling (§ 63-1-176). How they fit is unresolved.",
    },
    u: { l: "any", t: "Any minor can consent (§ 63-6-220)." },
    abortion: { k: "consent", ban: true, t: "A parent's consent is required, but abortion is banned in Tennessee." },
    records: {
      l: "parent",
      t: "Since May 5, 2026, parents can see records of care a teen consented to alone, including STI, birth control, prenatal and substance use care, unless a clinician who has to report abuse believes that seeing them is likely to put the teen in danger (§ 68-11-304).",
      s: ["tnTccy", "tnTma"],
    },
    changes: [
      {
        when: "May 5, 2026",
        what: "Public Chapter 883 gave parents access to records of care their teen consented to alone.",
        s: ["tnTccy", "tnTma"],
      },
    ],
  },
  {
    code: "TX",
    name: "Texas",
    asOf: "June 2026",
    c: {
      l: "parent",
      t: "A parent's consent is required (Family Code § 151.001). Since a 2024 federal appeals ruling, this applies at Title X clinics too.",
      s: ["titleX"],
    },
    s: { l: "any", t: "Any minor can consent (Family Code § 32.003). Providers may tell parents." },
    p: { l: "any", t: "An unmarried pregnant minor can consent, not including abortion (Family Code § 32.003)." },
    m: { l: "some", t: "Only for suicide prevention, addiction, or abuse (Family Code § 32.004)." },
    u: { l: "any", t: "Any minor can consent (Family Code § 32.003)." },
    abortion: { k: "both", ban: true, t: "A parent's consent and notice are required, but abortion is banned in Texas." },
    records: {
      l: "parent",
      t: "Since September 1, 2025, electronic record systems must give parents complete, immediate access unless a law or court order restricts it (Health and Safety Code § 183.006).",
      s: ["txSB1188"],
    },
    changes: [
      { when: "September 1, 2025", what: "SB 1188 required complete, immediate parent access to children's electronic records.", s: ["txSB1188"] },
    ],
  },
  {
    code: "UT",
    name: "Utah",
    asOf: "July 2026",
    c: { l: "none", t: "No Utah law lets teens consent alone." },
    s: { l: "any", t: "Any minor can consent (§ 26B-7-214)." },
    p: { l: "any", t: "A pregnant minor can consent (§ 78B-3-406)." },
    m: { l: "none", t: "No Utah law lets teens consent alone." },
    u: { l: "none", t: "No Utah law lets teens consent alone, except for tobacco." },
    abortion: { k: "both", t: "A parent's notice and consent are required. Courts have blocked the state's bans." },
    records: {
      l: "parent",
      t: "Since May 6, 2026, parents have a right to a child's medical records, including care the teen got alone. The exceptions are a court order, a teen who is emancipated or married, terminated parental rights, and sexual assault counseling records (§ 26B-2-244). The compendium reports that the law doesn't cover private physician offices.",
      s: ["utHB259"],
    },
    changes: [
      { when: "May 6, 2026", what: "HB 259 gave parents full access to children's electronic health records, with exceptions.", s: ["utHB259"] },
    ],
  },
  {
    code: "VT",
    name: "Vermont",
    asOf: "July 2026",
    c: {
      l: "none",
      t: "No statute. State law gives every person a right to choose birth control (18 § 9493), but whether it covers minors hasn't been settled.",
    },
    s: { l: "age", age: 12, t: "From 12 (18 § 4226)." },
    p: { l: "none", t: "No Vermont law lets teens consent alone." },
    m: { l: "any", t: "Any minor can consent to outpatient talk therapy, not medicines (18 § 8350)." },
    u: { l: "age", age: 12, t: "From 12 (18 § 4226)." },
    abortion: { k: "none", t: NO_ABORTION_RULE },
    records: { l: "provider", t: "Providers must tell parents if a teen needs to be hospitalized right away. Otherwise, there's no special state rule." },
  },
  {
    code: "VA",
    name: "Virginia",
    asOf: "June 2026",
    c: { l: "any", t: "Any minor can consent (§ 54.1-2969(E)).", s: ["vaCode"] },
    s: { l: "any", t: "Any minor can consent, including HIV care (§ 54.1-2969(E)).", s: ["vaCode"] },
    p: { l: "any", t: "Any minor can consent, not including abortion (§ 54.1-2969(E)).", s: ["vaCode"] },
    m: { l: "any", t: "Any minor can consent to outpatient care (§ 54.1-2969(E)).", s: ["vaCode"] },
    u: { l: "any", t: "Any minor can consent to outpatient care (§ 54.1-2969(E)).", s: ["vaCode"] },
    abortion: {
      k: "both",
      t: "A parent's consent is required, given in person or by a notarized statement after the doctor notifies the parent (§ 16.1-241). In November 2026, voters added reproductive freedom to the state constitution (Question 1). The amendment doesn't mention minors, and how it affects this law isn't settled.",
      s: ["ballot2026"],
    },
    records: {
      l: "provider",
      t: "A teen controls records of care they consented to (§ 32.1-127.1:03), but parents can get records unless a provider finds access would likely cause substantial harm (§ 54.1-2969(K)). Portals that show a minor's records must also give parents access, with exceptions (§ 54.1-2404.1).",
      s: ["vaCode"],
    },
    changes: [
      {
        when: "November 2026",
        what: "Voters approved Question 1, adding reproductive freedom to the state constitution.",
        s: ["ballot2026"],
      },
    ],
  },
  {
    code: "WA",
    name: "Washington",
    asOf: "June 2026",
    c: {
      l: "none",
      t: "No statute. State law gives every individual a right to choose birth control (§ 9.02.100), without saying how it applies to minors.",
    },
    s: { l: "age", age: 14, t: "From 14, including HIV care (§ 70.24.110)." },
    p: { l: "none", t: "No Washington statute covers it." },
    m: { l: "age", age: 13, t: "From 13 (§ 71.34.530)." },
    u: { l: "age", age: 13, t: "From 13 (§ 71.34.530)." },
    abortion: { k: "none", t: NO_ABORTION_RULE },
    records: {
      l: "teen",
      t: "Only the teen can allow sharing of records of care they consented to (§ 70.02.130). Insurers must send notices about sensitive care to the patient (WAC 284-04-510).",
    },
  },
  {
    code: "WV",
    name: "West Virginia",
    asOf: "July 2026",
    c: { l: "none", t: "No statute. West Virginia courts recognize mature minors (Belcher v. Charleston Area Medical Center)." },
    s: { l: "any", t: "Any minor can consent (§ 16-4-10)." },
    p: { l: "some", t: "Only for minors judged mature (Belcher)." },
    m: { l: "some", t: "Only for minors judged mature (Belcher)." },
    u: { l: "any", t: "Any minor can consent (§ 60A-5-504)." },
    abortion: { k: "notice", ban: true, t: "A parent must be told, but abortion is banned in West Virginia." },
    records: {
      l: "parent",
      t: "Since July 2025, providers can't deny parents access to a child's records or require the teen's permission, with narrow exceptions (§ 16-29-3).",
    },
    changes: [{ when: "July 2025", what: "A new law gave parents access to children's records without the teen's permission." }],
  },
  {
    code: "WI",
    name: "Wisconsin",
    asOf: "July 2026",
    c: { l: "none", t: "No Wisconsin law lets teens consent alone. The state's Medicaid family planning program doesn't contact parents." },
    s: { l: "any", t: "Any minor can consent (§ 252.11); HIV testing from 14 (§ 252.15)." },
    p: { l: "none", t: "No Wisconsin law lets teens consent alone." },
    m: { l: "some", t: "Only limited care in certain cases, for up to 30 days (§ 51.138)." },
    u: { l: "age", age: 12, t: "From 12 (§ 51.47)." },
    abortion: { k: "consent", t: "Consent from a parent or an adult family member is required (§ 48.375)." },
    records: { l: "provider", t: NO_RECORDS_RULE },
  },
  {
    code: "WY",
    name: "Wyoming",
    asOf: "July 2026",
    c: { l: "none", t: "No Wyoming law lets teens consent alone." },
    s: { l: "any", t: "Any minor can consent (§ 35-4-131)." },
    p: { l: "none", t: "No Wyoming law lets teens consent alone." },
    m: { l: "none", t: "No Wyoming law lets teens consent alone." },
    u: { l: "none", t: "No Wyoming law lets teens consent alone, except for tobacco from 12." },
    abortion: {
      k: "both",
      t: "A 2026 law requires a parent's notice and consent, but abortion law in Wyoming is in flux after a January 2026 state Supreme Court ruling and new lawsuits.",
      s: ["wyHB126"],
    },
    records: { l: "provider", t: NO_RECORDS_RULE },
    changes: [
      { when: "January 2026", what: "The Wyoming Supreme Court struck down the state's abortion bans." },
      { when: "March 2026", what: "HB 126 set new parent notice and consent rules for abortion, now in court.", s: ["wyHB126"] },
    ],
  },
];

/** Rules that apply in every state. */
export const FEDERAL: { title: string; lines: Line[] }[] = [
  {
    title: "Health records (HIPAA)",
    lines: [
      {
        text: "Parents are usually their child's personal representative and can see the child's records. When state law or a court lets a teen consent alone, or a parent agrees the care can be confidential, the parent usually isn't the representative for that care. Where state law is silent, a licensed provider uses professional judgment.",
        src: ["hipaa", "ocr2025"],
      },
      {
        text: "A 2024 federal rule that added protections for reproductive health records was struck down by a federal court in June 2025.",
        src: ["purl"],
      },
    ],
  },
  {
    title: "Title X family planning clinics",
    lines: [
      {
        text: "Clinics funded by Title X offer confidential family planning to teens without a parent's consent or notice (42 CFR 59.10). Since a 2024 appeals ruling, federal officials don't enforce this in Texas, Louisiana and Mississippi where it conflicts with state law.",
        src: ["titleX"],
      },
    ],
  },
  {
    title: "Substance use programs (42 CFR Part 2)",
    lines: [
      {
        text: "At federally assisted substance use programs, when state law lets a teen consent alone, only the teen can agree to share their records, including with parents.",
        src: ["part2"],
      },
    ],
  },
  {
    title: "Patient portals and information blocking",
    lines: [
      {
        text: "Federal rules (the 21st Century Cures Act) require providers to share electronic health information on request, but allow exceptions to protect privacy and prevent harm. That is why many systems limit what a parent's portal shows for teens.",
        src: ["infoBlocking", "infoBlockingRule", "sahm2026"],
      },
    ],
  },
  {
    title: "School health records (FERPA)",
    lines: [
      {
        text: "Most records kept by a school nurse fall under FERPA, the student privacy law, not HIPAA. Parents generally have rights to those records until the student turns 18.",
        src: ["ferpa"],
      },
    ],
  },
  {
    title: "Insurance notices",
    lines: [
      {
        text: "Insurers often mail an explanation of benefits to the policyholder, usually a parent, listing the care received. Some states require insurers to honor a teen's request to send these elsewhere; the state entries above name those rules where they exist.",
        src: ["sahm2025"],
      },
    ],
  },
];

/** Why confidentiality matters, from professional societies. */
export const WHY: Line[] = [
  {
    text: "Adolescent health groups say confidential care makes teens more willing to seek care and to answer honestly, and recommend encouraging teens to involve their parents whenever it's safe.",
    src: ["sahm2025", "aap2019"],
  },
  {
    text: "Pediatric groups ask health systems to set up patient portals so parents and teens each see what they should, without exposing care the law keeps confidential.",
    src: ["aap2019", "sahm2026"],
  },
];

/** What the page leaves out, and how it was built. */
export const LIMITS: Line[] = [
  {
    text: `Each state was checked on ${CHECKED_ON} against its chapter of the National Center for Youth Law's 2026 compendium (each chapter's own date is shown), Guttmacher's state summaries as of August 1, 2026, and the newer laws and rulings named in the entries.`,
    src: ["ncyl", "gutContraception", "gutSti", "gutAbortion"],
  },
  {
    text: "Birth control levels follow Guttmacher's categories, as on this site's birth control page, except where a 2025 or 2026 state law is newer (Connecticut, Louisiana and Illinois).",
    src: ["gutContraception"],
  },
  {
    text: "Each state's pattern comes from a simple count. Each of the five kinds of care scores 1 if a teen can get it alone at any age or from 14 or younger, 0.5 if from 15 or older or only in some situations, and 0 otherwise. A score of 4 or more counts as most care. Parent access to records then splits the groups.",
  },
  {
    text: "This page leaves out emergency care (every state allows it without a parent), emancipated and married minors, vaccines, inpatient mental health care, gender-affirming care, foster care, and the details of asking a judge instead of a parent. Most states let married, emancipated and parenting teens consent to all care.",
  },
  {
    text: "This page covers the parent rules for a teen's abortion, not each state's limits on abortion itself, which change often.",
  },
  {
    text: "Laws and court rulings change often, and how a law applies can depend on the facts. This is general information, not legal advice. A clinic or a lawyer in the state can say what applies.",
  },
];

export const SOURCES: Source[] = [
  {
    id: "ncyl",
    cite: "National Center for Youth Law.",
    title: "Minor Consent and Confidentiality: A Compendium of State and Federal Laws",
    date: "2026 edition; state chapters current as of March to September 2026",
    url: "https://teenhealthlaw.squarespace.com/s/NCYL_Compendium_2026_Full_FINAL.pdf",
  },
  {
    id: "gutContraception",
    cite: "Guttmacher Institute.",
    title: "Minors' Access to Contraceptive Services",
    date: "As of August 1, 2026",
    url: "https://www.guttmacher.org/state-policy/explore/minors-access-contraceptive-services",
  },
  {
    id: "gutSti",
    cite: "Guttmacher Institute.",
    title: "Minors' Access to STI Services",
    date: "As of August 1, 2026",
    url: "https://www.guttmacher.org/state-policy/explore/minors-access-sti-services",
  },
  {
    id: "gutAbortion",
    cite: "Guttmacher Institute.",
    title: "Parental Involvement in Minors' Abortions",
    date: "As of August 1, 2026",
    url: "https://www.guttmacher.org/state-policy/explore/minors-access-abortion-care",
  },
  {
    id: "ballot2026",
    cite: "Guttmacher Institute.",
    title: "Abortion Rights Win in Three Out of Four States in 2026",
    date: "November 2026",
    url: "https://www.guttmacher.org/fact-sheet/abortion-rights-win-three-out-four-states-2026",
  },
  {
    id: "hipaa",
    cite: "Code of Federal Regulations.",
    title: "45 CFR 164.502(g): Personal representatives",
    date: "Current as of December 2026",
    url: "https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.502",
  },
  {
    id: "ocr2025",
    cite: "US Department of Health and Human Services, Office for Civil Rights.",
    title: "Letter on the HIPAA Privacy Rule and parental access to minor children's medical records",
    date: "December 3, 2025",
    url: "https://www.hhs.gov/sites/default/files/ocr-letter-hipaa-privacy-rule-and-parental-access-to-minor-childrens-medical-records.pdf",
  },
  {
    id: "purl",
    cite: "UNC School of Government.",
    title: "Final update: the 2024 HIPAA final rule (Purl v. HHS)",
    date: "September 12, 2025",
    url: "https://canons.sog.unc.edu/blog/2025/09/12/final-update-2024-hipaa-final-rule/",
  },
  {
    id: "titleX",
    cite: "US Office of Population Affairs.",
    title: "Program Policy Notice 2024-01: Confidential services to adolescents under the Title X program",
    date: "March 22, 2024",
    url: "https://opa.hhs.gov/grant-programs/title-x-service-grants/about-title-x-service-grants/program-policy-notices/opa-program-policy-notice-2024-01-clarification-regarding-confidential-services-to-adolescents-under-the-title-x-program",
  },
  {
    id: "part2",
    cite: "Code of Federal Regulations.",
    title: "42 CFR 2.14: Minor patients",
    date: "Current as of December 2026",
    url: "https://www.ecfr.gov/current/title-42/chapter-I/subchapter-A/part-2/subpart-B/section-2.14",
  },
  {
    id: "infoBlocking",
    cite: "Assistant Secretary for Technology Policy (HealthIT.gov).",
    title: "Information Blocking",
    date: "Accessed December 2026",
    url: "https://www.healthit.gov/topic/information-blocking",
  },
  {
    id: "infoBlockingRule",
    cite: "Code of Federal Regulations.",
    title: "45 CFR Part 171, Subpart B: Exceptions, including 171.201 (preventing harm) and 171.202 (privacy)",
    date: "Up to date as of October 22, 2026",
    url: "https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-D/part-171/subpart-B",
  },
  {
    id: "ferpa",
    cite: "US Departments of Education and Health and Human Services.",
    title: "Joint Guidance on the Application of FERPA and HIPAA to Student Health Records",
    date: "December 2019",
    url: "https://studentprivacy.ed.gov/resources/joint-guidance-application-ferpa-and-hipaa-student-health-records",
  },
  {
    id: "sahm2025",
    cite: "Society for Adolescent Health and Medicine. J Adolesc Health.",
    title: "Confidential Health Care for Adolescent Minors and Young Adults (position paper)",
    date: "October 2025;77(4):791-796",
    pmid: "40973393",
    doi: "10.1016/j.jadohealth.2025.06.006",
    url: "https://doi.org/10.1016/j.jadohealth.2025.06.006",
  },
  {
    id: "sahm2026",
    cite: "Carlson JL; Society for Adolescent Health and Medicine. J Adolesc Health.",
    title: "Management of Adolescent and Young Adult Sensitive Health Information Within the Electronic Health Record: A Position Paper of the Society for Adolescent Health and Medicine",
    date: "April 2026;78(4):679-684 (online February 6, 2026)",
    pmid: "41649436",
    doi: "10.1016/j.jadohealth.2026.01.005",
    url: "https://doi.org/10.1016/j.jadohealth.2026.01.005",
  },
  {
    id: "aap2019",
    cite: "Webber EC, Brick D, Scibilia JP, Dehnel P; AAP Council on Clinical Information Technology, Committee on Medical Liability and Risk Management, Section on Telehealth Care. Pediatrics.",
    title: "Electronic Communication of the Health Record and Information With Pediatric Patients and Their Guardians (policy statement)",
    date: "July 2019;144(1):e20191359",
    pmid: "31209162",
    doi: "10.1542/peds.2019-1359",
    url: "https://doi.org/10.1542/peds.2019-1359",
  },
  {
    id: "jama2026",
    cite: "Brown HL, Underhill K, Gradus JL, Nelson KM. JAMA Health Forum.",
    title: "History of Minor Consent Laws for Mental Health Treatment in the US",
    date: "April 3, 2026;7(4):e260927",
    pmid: "42030053",
    doi: "10.1001/jamahealthforum.2026.0927",
    url: "https://doi.org/10.1001/jamahealthforum.2026.0927",
  },
  {
    id: "idHB860",
    cite: "Idaho Legislature.",
    title: "House Bill 860 (2026), as enacted",
    date: "2026",
    url: "https://legislature.idaho.gov/wp-content/uploads/sessioninfo/2026/legislation/H0860E1.pdf",
  },
  {
    id: "hollandHart",
    cite: "Holland & Hart.",
    title: "Changes to Idaho's minor consent law",
    date: "April 3, 2026",
    url: "https://www.hollandhart.com/changes-to-idahos-minor-consent-law",
  },
  {
    id: "utHB259",
    cite: "Utah Legislature.",
    title: "H.B. 259 (2026), enrolled",
    date: "2026",
    url: "https://le.utah.gov/Session/2026/bills/enrolled/HB0259.pdf",
  },
  {
    id: "txSB1188",
    cite: "Texas Legislature.",
    title: "S.B. 1188 (89th Legislature), enrolled",
    date: "2025",
    url: "https://capitol.texas.gov/tlodocs/89R/billtext/html/SB01188F.htm",
  },
  {
    id: "ohHB162",
    cite: "Ohio General Assembly.",
    title: "Substitute House Bill 162 (136th General Assembly), as enrolled, with status",
    date: "Signed December 15, 2026; effective March 16, 2027",
    url: "https://www.legislature.ohio.gov/legislation/136/hb162",
  },
  {
    id: "ctPA2528",
    cite: "Connecticut General Assembly.",
    title: "Public Act 25-28",
    date: "June 2025",
    url: "https://prdext2.cga.ct.gov/2025/act/pa/pdf/2025PA-00028-R00HB-07213-PA.pdf",
  },
  {
    id: "wyHB126",
    cite: "Wyoming Legislature.",
    title: "HB 126 (2026), enrolled",
    date: "2026",
    url: "https://wyoleg.gov/2026/Enroll/HB0126.pdf",
  },
  {
    id: "nvBloomberg",
    cite: "Bloomberg Law.",
    title: "Nevada top court blocks abortion parental notification law",
    date: "May 2026",
    url: "https://news.bloomberglaw.com/us-law-week/nevada-top-court-blocks-abortion-parental-notification-law",
  },
  {
    id: "coCohen",
    cite: "Lawyering Project.",
    title: "Cohen v. Polis",
    date: "Accessed December 2026",
    url: "https://lawyeringproject.org/our-work/cohen-v-polis/",
  },
  {
    id: "vaCode",
    cite: "Code of Virginia.",
    title: "§ 54.1-2969: Authority to consent to surgical and medical treatment of certain minors",
    date: "Current as of December 2026",
    url: "https://law.lis.virginia.gov/vacode/title54.1/chapter29/section54.1-2969/",
  },
  {
    id: "laHB775",
    cite: "Louisiana Legislature.",
    title: "HB 775 (2026 Regular Session), Act 835",
    date: "2026",
    url: "https://legis.la.gov/Legis/BillInfo.aspx?i=250662",
  },
  {
    id: "tnTccy",
    cite: "Tennessee Commission on Children and Youth.",
    title: "2026 Tracked and Passed Legislation (HB 853/SB 259, Public Chapter 883, effective May 5, 2026)",
    date: "Report date July 8, 2026",
    url: "https://www.tn.gov/content/dam/tn/tccy/documents/legislative/2026-session/2026PassedLegisalation.pdf",
  },
  {
    id: "tnTma",
    cite: "Tennessee Medical Association.",
    title: "Final PC 883 (SB 259) parent access to minor children records summary",
    date: "No publication date; law effective May 5, 2026",
    url: "https://tennesseemedicalassociation.growthzoneapp.com/ap/CloudFile/Download/rklvJ5zp",
  },
  {
    id: "nmFamilyPlanning",
    cite: "New Mexico Statutes (Justia).",
    title: "§ 24-8-5: Prohibition against unauthorized requirements",
    date: "Accessed December 2026",
    url: "https://law.justia.com/codes/new-mexico/chapter-24/article-8/section-24-8-5",
  },
  {
    id: "nmChildrensCode",
    cite: "New Mexico Statutes (Justia).",
    title: "§ 32A-6A-15: Consent for mental health and developmental disabilities services for children 14 and older",
    date: "2019 code, accessed December 2026",
    url: "https://law.justia.com/codes/new-mexico/2019/chapter-32a/article-6a/section-32a-6a-15/",
  },
  {
    id: "nmDisclosure",
    cite: "New Mexico Statutes (Justia).",
    title: "§ 32A-6A-24: Disclosure of information",
    date: "2025 code, last amended 2024, accessed December 2026",
    url: "https://law.justia.com/codes/new-mexico/chapter-32a/article-6a/section-32a-6a-24/",
  },
];
