// Builds the HTML for the four public coverage pages (CHIP and Medicaid, for families and for
// clinicians) from data/publicCoverage.ts. Kept apart from the Astro component so a preview can be
// built from the same code.
//
// Text uses three small marks: **bold**; [[id,id]] for the sources a statement rests on (numbered
// on each page in the order the page first cites them); {{tool|words}} for a link to the partner
// page in the same half of the site (families or clinicians), left as plain words while that page
// isn't live; and <<https://…|words>> for an outside link.

import { SOURCES, STATES, FPL_2026, povertyLine, topLimit, type StateLimits } from "../../data/publicCoverage";
import { lineIcon } from "../icons";

export type CoverageTool = "chipFamilies" | "chipProviders" | "medicaidFamilies" | "medicaidProviders";

export interface RenderOptions {
  tool: CoverageTool;
  /** Where each of the four pages lives, or null while it isn't live. */
  links: Record<CoverageTool, string | null>;
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const money = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

// Simple line drawings, one per section, in the site's one icon style (components/icons.ts).
const ICON: Record<string, string> = {
  info: `<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5"/><circle cx="12" cy="7.6" r=".6" fill="currentColor"/>`,
  check: `<rect x="4" y="3.5" width="16" height="17" rx="3"/><path d="M8.5 12l2.5 2.5 4.5-5"/>`,
  people: `<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9.5" r="2.3"/><path d="M2.5 20c.6-3.6 2.8-5.5 5.5-5.5s4.9 1.9 5.5 5.5"/><path d="M14.5 15.2c.8-.5 1.6-.7 2.5-.7 2.3 0 3.9 1.6 4.4 4.5"/>`,
  shield: `<path d="M12 3l7 3v5c0 4.6-3 8.3-7 10-4-1.7-7-5.4-7-10V6z"/><path d="M9 12l2 2 4-4"/>`,
  coin: `<circle cx="12" cy="12" r="9"/><path d="M14.8 9.2c-.5-1-1.6-1.6-2.8-1.6-1.6 0-2.8.9-2.8 2.2 0 3 5.6 1.6 5.6 4.5 0 1.3-1.2 2.2-2.8 2.2-1.3 0-2.4-.6-2.9-1.7"/><path d="M12 5.8v1.8M12 16.4v1.8"/>`,
  pen: `<path d="M4 20l1-4.5L15.5 5a2.1 2.1 0 0 1 3 3L8 18.5z"/><path d="M13.5 7l3 3"/>`,
  calendar: `<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>`,
  heart: `<path d="M12 20s-7.5-4.4-7.5-10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10z"/>`,
  globe: `<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>`,
  phone: `<path d="M6.5 3.5h3l1.5 4.5-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4.5 1.5v3a2 2 0 0 1-2 2C11 19.5 4.5 13 4.5 5.5a2 2 0 0 1 2-2z"/>`,
  map: `<path d="M9 4.5l-5 2v13l5-2 6 2 5-2v-13l-5 2z"/><path d="M9 4.5v13M15 6.5v13"/>`,
  layers: `<path d="M12 3.5l8.5 4.5-8.5 4.5L3.5 8z"/><path d="M3.5 12.5l8.5 4.5 8.5-4.5"/>`,
  steth: `<path d="M6 3.5v5a4 4 0 0 0 8 0v-5"/><path d="M10 12.5v2a4.5 4.5 0 0 0 9 0v-2"/><circle cx="19" cy="10.5" r="2"/>`,
  clipboard: `<rect x="5" y="4.5" width="14" height="16" rx="2.5"/><path d="M9 4.5V3.5h6v1M8.5 10h7M8.5 13.5h7M8.5 17h4"/>`,
  table: `<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M3.5 9.5h17M3.5 14.5h17M9.5 9.5v10"/>`,
  book: `<path d="M4 5.5C6.5 4.5 9.5 4.5 12 6c2.5-1.5 5.5-1.5 8-.5V19c-2.5-1-5.5-1-8 .5-2.5-1.5-5.5-1.5-8-.5z"/><path d="M12 6v13.5"/>`,
  chart: `<path d="M4 20h16M7 16.5v-5M12 16.5V7M17 16.5v-8"/>`,
};
const icon = (name: string) => lineIcon(ICON[name], 'class="pc-icon"');

/** The four pages, in switcher order; each page shows only the two in its own half of the site. */
const PAGES: { tool: CoverageTool; label: string }[] = [
  { tool: "medicaidFamilies", label: "Medicaid for families" },
  { tool: "chipFamilies", label: "CHIP for families" },
  { tool: "medicaidProviders", label: "Medicaid for clinicians" },
  { tool: "chipProviders", label: "CHIP for clinicians" },
];

// ---------------------------------------------------------------------------------------------
// Shared facts, so the four pages say the same thing in the same words.

/** Dollar figure for a percent of the poverty line, family of four, 2026, 48 states and DC. */
const four = (pct: number) => money((povertyLine("US", 4) * pct) / 100);

// The median of the states' top limits for children, worked out from the table so it can't drift.
const tops = STATES.map(topLimit).sort((a, b) => a - b);
const MEDIAN_TOP = tops[Math.floor(tops.length / 2)];
const LOW = STATES.reduce((a, b) => (topLimit(b) < topLimit(a) ? b : a));
const HIGH = STATES.reduce((a, b) => (topLimit(b) > topLimit(a) ? b : a));
const SEPARATE = STATES.filter((s) => s.chip);
const SEPARATE_ONLY = ["CT", "WA"];
const COMBINED = SEPARATE.filter((s) => !SEPARATE_ONLY.includes(s.code));
const MEDICAID_ONLY = STATES.filter((s) => !s.chip);

const F = {
  what: (forFamilies: boolean) =>
    forFamilies
      ? "Together, Medicaid and CHIP cover about half of all children in the US.[[aap2023]] In August 2026, 34.8 million children had Medicaid or CHIP.[[snapshot]]"
      : "Medicaid and CHIP together cover about half of US children.[[aap2023]] In August 2026, 65.6 million people had Medicaid and 7.2 million had CHIP; 34.8 million of all enrollees were children.[[snapshot]]",
  limits: `In half of states, children qualify for Medicaid or CHIP up to at least **${MEDIAN_TOP}% of the poverty line**: about **${four(MEDIAN_TOP)} a year for a family of four** in 2026.[[kffChild,fpl2026]]`,
  range: `Top limits range from ${topLimit(LOW)}% in ${LOW.name} (about ${four(topLimit(LOW))} for a family of four) to ${topLimit(HIGH)}% in ${HIGH.name} (about ${four(topLimit(HIGH))}).[[kffChild,fpl2026]]`,
  immigration:
    "Lawful permanent residents (green card holders) can qualify, though many must wait 5 years. Federal rules for refugees, asylees and some other groups changed on October 1, 2026, but 39 states and DC have chosen to cover lawfully residing children and pregnant people, including those groups, without the 5-year wait.[[sho26001]] A legal aid office can help with your family's situation.",
  keep12:
    "Once enrolled, a child under 19 keeps Medicaid or CHIP for a full **12 months**, even if your income changes. This has been the rule in every state since January 1, 2024.[[sho25001]]",
  keepEnds:
    "Coverage can end sooner if your child turns 19, moves to another state, or you ask to end it.[[sho25001]] A parent losing Medicaid doesn't end a child's coverage.",
  keepLonger:
    "A few states keep young children enrolled longer. New Mexico, for one, keeps children up to age 6 enrolled through December 2029. CMS said in July 2025 it would stop approving waivers like these.[[ccfWebinar,nmCms,kffWaivers]]",
  renew:
    "Renewal comes once a year. **Open every letter from your state** and answer by the date it gives. Keep your address, phone and email up to date with the state: from January 1, 2027, states must check addresses regularly.[[wftc]]",
  unwinding:
    "This matters. When pandemic-era protections ended in 2023, more than 25 million people were disenrolled from Medicaid, and the share of children without insurance rose that year.[[unwinding]]",
  pregLimits:
    "Every state covers pregnancy through Medicaid. In half of states the income limit is at least 201% of the poverty line; it ranges from 138% (Idaho, Louisiana and South Dakota) to 324% (DC). Some states also use CHIP for pregnancy.[[kffPregnant]]",
  postpartum:
    "Coverage after birth lasts **12 months** in every state except Arkansas, where it lasts 60 days.[[kffPostpartum,ccfPostpartum,wisconsin,axios]]",
  newborn:
    "A baby born to a parent on Medicaid is covered from birth until their first birthday, without an application, in every state.[[healthyChildren,cfr435117]]",
  apply: [
    "**Apply any time.** There's no open enrollment period.[[healthcareGov]]",
    "You don't need to know which program fits. Apply through your state's Medicaid agency, or at <<https://www.healthcare.gov/medicaid-chip/childrens-health-insurance-program/|HealthCare.gov>>, which sends your information to your state if anyone in your household looks eligible.[[healthcareGov]]",
    "To find your state's program, call **1-877-KIDS-NOW** (1-877-543-7669) or visit <<https://www.insurekidsnow.gov/|InsureKidsNow.gov>>.[[ikn]]",
    "For applications made from January 1, 2027, Medicaid can pay a child's bills from up to 2 months before the month you applied; CHIP can too, if your state chooses.[[wftc]]",
  ],
  publicCharge: [
    "A federal rule took effect on September 18, 2026. When deciding some green card applications, immigration officers can now consider Medicaid and other means-tested benefits received on or after that date. Benefits received before then fall under the older rule.[[publicCharge]]",
    "How it applies depends on who in the family receives the benefit and their immigration status. Talk with an immigration lawyer or a legal aid office before deciding to drop or skip coverage.",
    "Emergency Medicaid still pays for emergency care for people who meet every rule except immigration status.[[sho26001]]",
  ],
  help: [
    "<<https://www.insurekidsnow.gov/|InsureKidsNow.gov>> or **1-877-KIDS-NOW** (1-877-543-7669) points you to your state's program.[[ikn]]",
    "HealthCare.gov's line, **1-800-318-2596** (TTY 1-855-889-4325), can take an application and pass it to your state.[[healthcareGov]]",
    "Your child's doctor's office, clinic or hospital may be able to help. In many states, they can enroll a child who looks eligible on the spot.[[pe,hpe]]",
  ],
  nmFamilies:
    "**In New Mexico**, Medicaid is called **Turquoise Care**, and CHIP is part of it.[[nmTurquoise,kffChild]] Children under 6 qualify in families up to 300% of the poverty line, and children 6 to 18 up to 240%; in the CHIP part, a child can't have private insurance.[[nmPamphlet]] Apply at <<https://www.yes.nm.gov/|yes.nm.gov>> or call 1-800-283-4465. The health plans are Blue Cross and Blue Shield of New Mexico, Molina Healthcare of New Mexico, Presbyterian Health Plan and UnitedHealthcare Community Plan of New Mexico.[[nmTurquoise]]",
};

// ---------------------------------------------------------------------------------------------

export function renderCoverage(opts: RenderOptions): string {
  const { tool, links } = opts;
  const forFamilies = tool === "chipFamilies" || tool === "medicaidFamilies";
  const isChip = tool === "chipFamilies" || tool === "chipProviders";

  // Sources are numbered in the order the page first cites them.
  const order: string[] = [];
  const num = (id: string) => {
    if (!SOURCES.some((s) => s.id === id)) throw new Error(`publicCoverage: unknown source ${id}`);
    let i = order.indexOf(id);
    if (i < 0) i = order.push(id) - 1;
    return i + 1;
  };

  /** Turns the marks in a line of text into HTML, numbering its sources as it goes. */
  const rich = (s: string): string => {
    // Pull out outside links first, so their addresses aren't escaped twice.
    const outside: string[] = [];
    s = s.replace(/<<(https:\/\/[^|>]+)\|([^>]+)>>/g, (_, url: string, words: string) => {
      outside.push(`<a class="pc-out" href="${esc(url)}" rel="noopener" target="_blank">${esc(words)}</a>`);
      return `\u0000${outside.length - 1}\u0000`;
    });
    let h = esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    h = h.replace(/\{\{(\w+)\|([^}]+)\}\}/g, (_, to: string, words: string) => {
      const href = links[to as CoverageTool];
      return href ? `<a class="pc-link" href="${esc(href)}">${words}</a>` : words;
    });
    h = h.replace(/\[\[([\w,]+)\]\]/g, (_, ids: string) => {
      const parts = ids.split(",").map((id) => {
        const n = num(id);
        return `<a href="#pc-src-${id}" aria-label="Source ${n}">${n}</a>`;
      });
      return `<sup class="pc-cite">${parts.join(", ")}</sup>`;
    });
    return h.replace(/\u0000(\d+)\u0000/g, (_, i: string) => outside[Number(i)]);
  };
  const p = (s: string, cls = "") => `<p${cls ? ` class="${cls}"` : ""}>${rich(s)}</p>`;
  const ul = (lines: string[], cls = "pc-list") =>
    `<ul class="${cls}">${lines.map((l) => `<li>${rich(l)}</li>`).join("")}</ul>`;
  const section = (id: string, ic: string, title: string, inner: string, cls = "") =>
    `<section id="${id}"${cls ? ` class="${cls}"` : ""} aria-labelledby="${id}-h"><h2 id="${id}-h">${icon(ic)}<span>${esc(title)}</span></h2>${inner}</section>`;
  const box = (inner: string, cls: string) => `<div class="${cls}">${inner}</div>`;
  const details = (q: string, inner: string) => `<details><summary>${esc(q)}</summary>${inner}</details>`;

  // This page and its partner in the same half of the site (families or clinicians), side by side.
  // The families' and clinicians' pages never link to each other.
  const switcher = `<nav class="pc-switch" aria-label="Medicaid and CHIP pages">${PAGES.filter(({ tool: t }) => t.endsWith("Families") === forFamilies).map(({ tool: t, label }) => {
    if (t === tool) return `<span aria-current="page">${esc(label)}</span>`;
    const href = links[t];
    return href ? `<a href="${esc(href)}">${esc(label)}</a>` : "";
  }).join("")}</nav>`;

  const disclaimer = forFamilies
    ? "This page shares general information, not legal or benefits advice. Only your state can decide who qualifies. Rules change often; everything here was checked against the sources at the bottom in December 2026."
    : "General information for clinicians, checked against the sources at the bottom in December 2026. Program rules vary by state and change often; confirm details with the state Medicaid or CHIP agency.";

  const body = forFamilies
    ? isChip
      ? chipFamilies()
      : medicaidFamilies()
    : isChip
      ? chipProviders()
      : medicaidProviders();

  // Built after the body, so the numbers follow the order of first citation.
  const sources = order
    .map((id) => {
      const s = SOURCES.find((x) => x.id === id)!;
      return `<li id="pc-src-${s.id}">${esc(s.cite)} <a href="${esc(s.url)}" rel="noopener" target="_blank">${esc(s.title)}</a>. ${esc(s.date)}.${s.pmid ? ` PMID ${esc(s.pmid)}.` : ""}${s.doi ? ` DOI ${esc(s.doi)}.` : ""}</li>`;
    })
    .join("");

  return `<div class="pc">${switcher}
<p class="pc-disclaimer">${esc(disclaimer)}</p>
${body}
<section class="pc-sources" aria-labelledby="pc-src-h">
  <h2 id="pc-src-h">Sources</h2>
  <ol>${sources}</ol>
</section>
</div>`;

  // -------------------------------------------------------------------------------------------
  // Pieces shared by more than one page.

  function jump(items: [string, string][]) {
    return `<nav class="pc-jump" aria-label="On this page">${items
      .map(([id, t]) => `<a href="#${id}">${esc(t)}</a>`)
      .join("")}</nav>`;
  }

  /** "Could your child qualify?" The answer is worked out in the browser (coverageEstimator.ts). */
  function estimator() {
    const data = {
      fpl: FPL_2026,
      states: STATES.map((s) => ({ c: s.code, n: s.name, m: s.medicaid, h: s.chip ?? 0, a: s.chipFromAge1 ? 1 : 0 })),
    };
    const options = STATES.map((s) => `<option value="${s.code}">${esc(s.name)}</option>`).join("");
    const intro = p(
      "Pick your state and enter your household's income before taxes. This gives a rough answer from each state's published limits; only your state can give the real one.[[kffChild,fpl2026]]",
    );
    return section(
      "pc-check",
      "check",
      "Could your child qualify?",
      `${intro}
<form class="pc-form" data-pc-estimate="${esc(JSON.stringify(data))}" data-page="${isChip ? "chip" : "medicaid"}" novalidate>
  <label><span>State</span><select name="state" required><option value="">Choose your state</option>${options}</select></label>
  <label><span>People in your household</span><input name="size" type="number" inputmode="numeric" min="1" max="15" value="3" required /><small>Usually you, your spouse and anyone you claim on your taxes</small></label>
  <label><span>Household income before taxes</span><span class="pc-money"><span aria-hidden="true">$</span><input name="income" type="text" inputmode="decimal" autocomplete="off" placeholder="50,000" required /></span></label>
  <fieldset><legend>Per</legend><label class="pc-radio"><input type="radio" name="per" value="year" checked /> Year</label><label class="pc-radio"><input type="radio" name="per" value="month" /> Month</label></fieldset>
  <label><span>Your child's age</span><select name="age"><option value="0">Under 1</option><option value="1" selected>1 to 5</option><option value="2">6 to 18</option></select></label>
</form>
<div class="pc-result" data-pc-result aria-live="polite"><p class="pc-hint">Your estimate shows here.</p></div>
<noscript><p class="pc-hint">This estimate needs JavaScript. InsureKidsNow.gov or 1-877-KIDS-NOW (1-877-543-7669) can point you to your state's limits instead.</p></noscript>`,
      "pc-check",
    );
  }

  function pregnancy() {
    return section("pc-pregnancy", "heart", "Pregnancy and new babies", ul([F.pregLimits, F.postpartum, F.newborn]));
  }

  function help() {
    return section(
      "pc-help",
      "phone",
      "Where to get help",
      `${ul(F.help)}${box(p(F.nmFamilies), "pc-nm")}`,
    );
  }

  function keeping() {
    return section("pc-keep", "calendar", "Keeping coverage", `${ul([F.keep12, F.keepEnds, F.keepLonger, F.renew])}${p(F.unwinding, "pc-note")}`);
  }

  function atGlance(items: [string, string][]) {
    return `<div class="pc-glance">${items
      .map(([big, small]) => `<div><strong>${esc(big)}</strong><span>${rich(small)}</span></div>`)
      .join("")}</div>`;
  }

  /** Continuous eligibility, for clinicians. */
  function ceClinicians() {
    return section(
      "pc-ce",
      "calendar",
      "Continuous eligibility",
      ul([
        "Since January 1, 2024, children under 19 in Medicaid and CHIP keep coverage for **12 months** after enrollment or renewal, whatever happens to family income.[[sho25001]]",
        "It ends early only if the child turns 19, the family asks, the child moves out of state or dies, or eligibility was granted in error or by fraud. A Medicaid child who loses satisfactory immigration status keeps coverage for emergency services only; a child in separate CHIP who loses satisfactory immigration status and isn't eligible for Medicaid is disenrolled. A CHIP child who becomes eligible for Medicaid moves to Medicaid.[[sho25001]]",
        "During the 12 months, CHIP can't end coverage for unpaid premiums (afterward, only with a grace period of at least 30 days), and a CHIP child who gains other insurance stays enrolled.[[sho25001]]",
        "States must recheck eligibility before a child's 19th birthday.[[sho25001]]",
        "Seven states (Hawaii, Minnesota, New Mexico, New York, North Carolina, Oregon and Washington) keep young children, mostly up to age 6, enrolled longer under section 1115 waivers. CMS stopped approving new or renewed waivers like these in July 2025, so they end on their own dates: New York in March 2027, Oregon in September 2027, New Mexico in December 2029.[[ccfWebinar,kffWaivers]]",
      ]),
    );
  }

  function costClinicians() {
    return section(
      "pc-cost",
      "coin",
      "Cost sharing",
      ul([
        "**Medicaid**: most children in the poverty-level groups can't be charged premiums or cost sharing, and preventive services for children under 18 are exempt at any income.[[cfr447]]",
        "**Separate CHIP**: premiums and copays are allowed, but a family's total can't exceed 5% of income, with tighter limits at or below 150% of the poverty line.[[chipCost]]",
        "No cost sharing in CHIP for well-baby and well-child care, including ACIP-recommended immunizations and routine preventive dental care.[[cfr457520]]",
        "No premiums or cost sharing in CHIP for American Indian and Alaska Native children.[[cfr457535]]",
        "CHIP may no longer impose waiting periods, premium lockout periods or annual or lifetime dollar limits (effective June 3, 2024; existing policies had until June 3, 2025).[[ccf2025]]",
      ]),
    );
  }

  function vaccinesClinicians() {
    return p(
      "**Vaccines for Children (VFC)**: children enrolled in a separate CHIP program count as insured and don't qualify for VFC vaccine; use private stock and bill the CHIP plan, which must cover age-appropriate vaccines.[[vfc,vfcOps,chipBenefits]] Children enrolled in Medicaid, including CHIP run as part of Medicaid, qualify for VFC.[[vfc,vfcOps]]",
    );
  }

  function enrollClinicians() {
    return section(
      "pc-enroll",
      "clipboard",
      "Enrolling, billing and signing children up",
      ul([
        "Clinicians who order or refer for Medicaid or CHIP patients must be enrolled with the state program, even if they don't bill it.[[cfr455,cfr457990]]",
        "In managed care, the state must screen and enroll every network provider and revalidate them periodically.[[cfr438]]",
        "Check the program and plan at each visit. In a state that combines Medicaid and separate CHIP, siblings of different ages can be in different programs, with different benefits and cost sharing.[[kffChild,chipBenefits]]",
        "**Presumptive eligibility**: states can let qualified entities, such as clinics, community organizations and schools, enroll children who appear eligible right away, while the full application is decided.[[pe]]",
        "Every state must let qualified hospitals that choose to do so make presumptive eligibility decisions for children, pregnant people and other groups, whether or not the state uses presumptive eligibility elsewhere.[[hpe]]",
      ]),
    );
  }

  function helpFamiliesClinicians() {
    return section(
      "pc-renew",
      "people",
      "Helping families stay covered",
      `${ul([
        "Coverage loss usually comes at renewal. When pandemic-era protections ended in 2023, more than 25 million people were disenrolled from Medicaid, and the uninsured rate among children rose that year.[[unwinding]]",
        "At visits, ask families whether their address, phone and email are current with the state. From January 1, 2027, states must check enrollees' addresses regularly, separate CHIP included.[[wftc]]",
        "Remind families to open and answer every letter from the state, and that a parent's loss of Medicaid in 2027 or later doesn't end a child's coverage.[[sho25001]]",
        "Point families to 1-877-KIDS-NOW (1-877-543-7669) or InsureKidsNow.gov to find their state's program; applications are taken any time of year.[[ikn,healthcareGov]]",
        "For applications from January 1, 2027, Medicaid covers up to 2 months before the month of application for children (1 month for expansion adults); separate CHIP may cover up to 2 months if the state chooses.[[wftc]]",
      ])}`,
    );
  }

  function changesTable() {
    const rows: [string, string, string][] = [
      ["Jan 1, 2024", "12-month continuous eligibility required in every state.[[sho25001]]", "Children under 19, Medicaid and CHIP"],
      ["Jun 3, 2024", "No CHIP waiting periods, premium lockouts or annual or lifetime dollar limits (existing policies by June 3, 2025). A 2025 law paused other parts of the same rule through September 30, 2034, but not these.[[ccf2025]]", "Separate CHIP"],
      ["Jul 2025", "CMS stops approving or renewing multi-year continuous eligibility waivers.[[kffWaivers]]", "Young children in 7 states"],
      ["Sep 18, 2026", "New public charge rule: means-tested benefits received from this date may be considered.[[publicCharge]]", "Some green card applicants"],
      ["Oct 1, 2026", "Federal match limited to citizens and nationals, green card holders, Cuban and Haitian entrants and COFA migrants. Refugees, asylees and others lose it, except under a state's CHIPRA 214 option for lawfully residing children and pregnant people (39 states and DC). Emergency Medicaid continues.[[sho26001,wftc]]", "Noncitizens in Medicaid and CHIP"],
      ["Jan 1, 2027", "Regular address checks.[[wftc]]", "All enrollees, separate CHIP included"],
      ["Jan 1, 2027", "Retroactive coverage shortened: 1 month for expansion adults, 2 months for others; CHIP optional, up to 2 months.[[wftc]]", "New applications"],
      ["Jan 1, 2027", "Work or community engagement of 80 hours a month (states showing good-faith effort can delay to as late as December 31, 2028), and renewals every 6 months.[[wftc]]", "Expansion adults 19 to 64. Exempt from work rules: parents and caregivers of a child under 14, pregnant and postpartum people, people under 19, and others"],
      ["Oct 1, 2028", "Cost sharing up to $35 a service, capped at 5% of income; primary care, behavioral health and community health center visits exempt.[[wftc]]", "Expansion adults above 100% of the poverty line"],
      ["Sep 30, 2029", "Current federal CHIP funding ends unless Congress extends it.[[macpacChip,ccf2023]]", "CHIP"],
      ["Oct 1, 2029", "National system to find people enrolled in more than one state.[[wftc]]", "All enrollees"],
    ];
    return section(
      "pc-changes",
      "chart",
      "What changed, and what's coming",
      `<div class="pc-table-wrap"><table class="pc-table pc-changes"><thead><tr><th scope="col">Date</th><th scope="col">Change</th><th scope="col">Who</th></tr></thead><tbody>${rows
        .map(([d, c, w]) => `<tr><th scope="row">${esc(d)}</th><td>${rich(c)}</td><td>${esc(w)}</td></tr>`)
        .join("")}</tbody></table></div>${p("The table scrolls sideways on a small screen.", "pc-note")}`,
    );
  }

  function stateTable() {
    const cell = (n: number) => `${n}%`;
    const rows = STATES.map((s: StateLimits) => {
      const chip = s.chip ? `${s.chip}%${s.chipFromAge1 ? " (from age 1)" : ""}` : "None";
      return `<tr><th scope="row">${esc(s.name)}${s.note ? `<small>${esc(s.note)}</small>` : ""}</th><td>${cell(s.medicaid[0])}</td><td>${cell(s.medicaid[1])}</td><td>${cell(s.medicaid[2])}</td><td>${chip}</td></tr>`;
    }).join("");
    const intro = p(
      `Top income limits for children as a percent of the poverty line, January 2026, including the 5-point income disregard. "Medicaid" includes CHIP run as part of Medicaid. For a family of four in 2026, every 10 points is about ${four(10)} a year.[[kffChild,fpl2026]]`,
    );
    const check = p(
      "Medicaid.gov's own table, which leaves out the disregard, matches these figures after subtracting 5 points in every state except Arizona, Iowa, North Dakota, Oregon and Tennessee, where limits have changed since December 2023; Iowa's and North Dakota's own pages confirm the current figures.[[mgovLevels,iowa2026,nd2026]]",
      "pc-note",
    );
    return section(
      "pc-states",
      "table",
      "Income limits in every state",
      `${intro}<details class="pc-states"><summary>Show all states</summary><div class="pc-table-wrap"><table class="pc-table"><thead><tr><th scope="col">State</th><th scope="col">Medicaid, under 1</th><th scope="col">Medicaid, 1 to 5</th><th scope="col">Medicaid, 6 to 18</th><th scope="col">Separate CHIP</th></tr></thead><tbody>${rows}</tbody></table></div>${p("The table scrolls sideways on a small screen.", "pc-note")}</details>${check}`,
    );
  }

  function nmClinicians() {
    return section(
      "pc-nm",
      "map",
      "New Mexico",
      box(
        ul([
          "Medicaid is **Turquoise Care**, which began July 1, 2024, with four managed care organizations: Blue Cross and Blue Shield of New Mexico, Molina Healthcare of New Mexico, Presbyterian Health Plan and UnitedHealthcare Community Plan of New Mexico.[[nmTurquoise]]",
          "CHIP is part of Medicaid. Children under 6: Medicaid to 200% of the poverty line (category 400), 200 to 240% (402), CHIP 240 to 300% (420). Ages 6 to 18: Medicaid to 138% (401), 138 to 190% (403), CHIP 190 to 240% (421).[[nmPamphlet]] With the standard 5-point income disregard, these limits work out to 305% under 6 and 245% at 6 to 18, as in the state table.[[kffChild]] Children in the CHIP categories can't have private insurance.[[nmPamphlet]]",
          "Pregnancy: Medicaid to 250% of the poverty line (category 301). Newborns of mothers on New Mexico Medicaid at birth are covered for 12 months (category 031).[[nmPamphlet]]",
          "The state's section 1115 waiver was renewed July 25, 2024.[[nmWaiver]] It runs through December 31, 2029, and includes longer continuous enrollment for young children.[[nmCms,ccfWebinar]] CMS's November 2, 2026 letter applies the October 2026 immigrant coverage limits to that expanded continuous eligibility.[[nmCms]]",
          "Families apply at yes.nm.gov or 1-800-283-4465.[[nmTurquoise]]",
        ]),
        "pc-nm",
      ),
    );
  }

  function aapReading() {
    return section(
      "pc-aap",
      "book",
      "From the American Academy of Pediatrics",
      ul([
        "The AAP's 2023 policy statement recommends changes to eligibility and length of coverage, standard benefits and quality, and financing and payment.[[aap2023]]",
        "Its 2026 technical report reviews enrollment, eligibility, funding, benefits, payment and managed care, and coverage for children with special health care needs, adolescents, immigrant children and children in foster care.[[aap2026]]",
        "Its 2022 statement on the scope of benefits sets out EPSDT and Bright Futures as the standard for children's coverage.[[aap2022]]",
        ...(isChip ? ["Its 2014 statement reviews CHIP's history and effects on coverage, access and health.[[aap2014]]"] : []),
      ]),
    );
  }

  // -------------------------------------------------------------------------------------------
  // The four pages.

  function chipFamilies() {
    return `${jump([
      ["pc-check", "Could your child qualify?"],
      ["pc-who", "Who qualifies"],
      ["pc-covers", "What it covers"],
      ["pc-cost", "What it costs"],
      ["pc-apply", "How to apply"],
      ["pc-keep", "Keeping coverage"],
      ["pc-pregnancy", "Pregnancy"],
      ["pc-help", "Help"],
    ])}
${section(
  "pc-what",
  "info",
  "What CHIP is",
  ul([
    "**CHIP**, the Children's Health Insurance Program, is free or low-cost health insurance for children and teens in families that earn too much for Medicaid.[[macpacChip,aap2014]]",
    `Each state runs its own CHIP with federal money, so the name, the income limits and the costs differ by state. In some states CHIP is part of Medicaid and works just like it; in ${SEPARATE.length} states, children just above the Medicaid limit get a separate CHIP plan.[[kffChild,chipBenefits]]`,
    F.what(true),
    "Congress has funded CHIP through September 2029.[[macpacChip,ccf2023]]",
  ]),
)}
${estimator()}
${section(
  "pc-who",
  "people",
  "Who qualifies",
  ul([
    "Children and teens **under 19** in families with incomes under the state's limit.[[kffChild]]",
    F.limits,
    F.range,
    "For a separate CHIP plan, a child can't have other health insurance, such as a plan through a parent's job.[[cfr457310]]",
  ]) + details("What if my child isn't a US citizen?", p(F.immigration)),
)}
${section(
  "pc-covers",
  "shield",
  "What CHIP covers",
  ul([
    "Every CHIP plan covers **checkups**, **vaccines**, **dental care**, and **mental health and substance use care**.[[chipBenefits]]",
    "Plans also cover emergency care and vision care; the full list depends on your state.[[healthyChildren]]",
    "Where CHIP is part of Medicaid, children get everything Medicaid covers for children, including its full checkup and treatment benefit.[[chipBenefits]] {{medicaidFamilies|See what Medicaid covers}}",
  ]),
)}
${section(
  "pc-cost",
  "coin",
  "What it costs",
  ul([
    "Many families pay nothing. Some states charge a monthly premium or copays, but a family's total can't go above **5% of its income**, and families with lower incomes pay less.[[chipCost]]",
    "**Checkups, routine vaccines and routine dental care are free**, with no copays.[[chipCost,cfr457520]]",
    "American Indian and Alaska Native children pay no premiums or copays.[[cfr457535]]",
    "During the 12 months of guaranteed coverage, a child can't lose CHIP over an unpaid premium. States also can't make a child wait before coverage starts or lock a child out for unpaid premiums.[[sho25001,ccf2025]]",
  ]),
)}
${section("pc-apply", "pen", "How to apply", ul(F.apply))}
${keeping()}
${pregnancy()}
${section("pc-immigration", "globe", "Immigration and green cards", F.publicCharge.map((l) => p(l)).join(""))}
${help()}`;
  }

  function medicaidFamilies() {
    return `${jump([
      ["pc-check", "Could your child qualify?"],
      ["pc-who", "Who qualifies"],
      ["pc-covers", "What it covers"],
      ["pc-keep", "Keeping coverage"],
      ["pc-2027", "Changes for adults"],
      ["pc-pregnancy", "Pregnancy"],
      ["pc-apply", "How to apply"],
      ["pc-help", "Help"],
    ])}
${section(
  "pc-what",
  "info",
  "What Medicaid is",
  ul([
    "**Medicaid** is public health insurance that each state runs with federal money. It covers children, pregnant people, parents, people with disabilities and older adults with low incomes, and in 41 states (counting DC) most other adults with low incomes too.[[expansion,aap2026]]",
    F.what(true),
    "{{chipFamilies|CHIP}} covers children in families that earn a bit too much for Medicaid. The same application works for both.[[healthcareGov]]",
  ]),
)}
${estimator()}
${section(
  "pc-who",
  "people",
  "Who qualifies",
  ul([
    `**Children**: every state covers children in families up to at least 138% of the poverty line (about ${four(138)} a year for a family of four in 2026), and many go higher for babies and young children.[[kffChild,fpl2026]]`,
    F.limits.replace("Medicaid or CHIP", "Medicaid or CHIP together"),
    "**Pregnancy**: in half of states, Medicaid covers pregnancy up to at least 201% of the poverty line.[[kffPregnant]]",
    "**Parents and other adults**: in the 41 states that expanded Medicaid, adults qualify up to 138% of the poverty line. In the other 10 states, adults have fewer ways to qualify.[[expansion]]",
  ]) + details("What if my child isn't a US citizen?", p(F.immigration)),
)}
${section(
  "pc-covers",
  "shield",
  "What Medicaid covers for children",
  `${p("Medicaid's benefit for children and young adults **under 21** is called **EPSDT**: early and periodic screening, diagnostic and treatment.[[sho24005]] It includes:")}${ul([
    "**Checkups on a set schedule**, with vision and hearing checks, development checks, lab tests and vaccines. Most states follow the American Academy of Pediatrics' Bright Futures schedule.[[sho24005,aap2022]]",
    "**Dental care.**[[sho24005]]",
    "**Any treatment that's medically necessary** to fix or help a health problem, even one your state doesn't cover for adults, with no fixed limits on visits or services.[[sho24005,aap2022]]",
    "**Help getting care**: the state must tell you about these services and help with scheduling appointments and rides to them.[[sho24005]]",
  ])}${p("Children in Medicaid usually pay little or nothing, and checkups and other preventive care for children under 18 are free.[[cfr447]]")}`,
)}
${keeping()}
${section(
  "pc-2027",
  "calendar",
  "Changes for adults starting in 2027",
  `${p("A 2025 federal law (Public Law 119-21) changes Medicaid for many adults. Most of it doesn't apply to children's own coverage or to pregnancy coverage.[[wftc]]")}${ul([
    "**Work requirements, from January 1, 2027**: adults 19 to 64 who qualify through Medicaid expansion must show 80 hours a month of work, school, volunteering or a work program. States can get until as late as December 31, 2028 if they show they're working toward it.[[wftc]]",
    "**Who's exempt**: parents and caregivers of a child under 14 or of a person with a disability, pregnant people and new parents in postpartum coverage, people under 19, people who are medically frail, American Indians and Alaska Natives, former foster youth, and some others.[[wftc]]",
    "**Renewals every 6 months**, from January 1, 2027, for adults who qualify through expansion. Children stay at 12 months.[[wftc,sho25001]]",
    "**Copays**, from October 1, 2028, for expansion adults above 100% of the poverty line: up to $35 a service and no more than 5% of income in total. Primary care, mental health care and community health center visits are exempt.[[wftc]]",
  ])}`,
)}
${pregnancy()}
${section("pc-apply", "pen", "How to apply", ul(F.apply))}
${section("pc-immigration", "globe", "Immigration and green cards", F.publicCharge.map((l) => p(l)).join(""))}
${help()}`;
  }

  function chipProviders() {
    return `${jump([
      ["pc-designs", "Program designs"],
      ["pc-benefits", "EPSDT and benefits"],
      ["pc-cost", "Cost sharing"],
      ["pc-ce", "Continuous eligibility"],
      ["pc-enroll", "Enrollment"],
      ["pc-changes", "2024 to 2029 changes"],
      ["pc-states", "Every state"],
      ["pc-nm", "New Mexico"],
    ])}
${atGlance([
  ["7.2 million", "people in CHIP, August 2026[[snapshot]]"],
  ["Sep 2029", "federal CHIP funding runs through[[macpacChip,ccf2023]]"],
  [`${SEPARATE.length} states`, "run a separate CHIP program[[kffChild]]"],
])}
${section(
  "pc-designs",
  "layers",
  "How states run CHIP",
  ul([
    `States can run CHIP as part of Medicaid (Medicaid expansion CHIP, or M-CHIP), as a separate program, or both.[[vfcOps]] In KFF's January 2026 table, ${MEDICAID_ONLY.length} states (counting DC) cover CHIP children only through Medicaid, ${COMBINED.length} combine the two, and Connecticut and Washington run separate CHIP only.[[kffChild]]`,
    "**M-CHIP**: children have Medicaid cards, the Medicaid benefit package including EPSDT, and Medicaid rules.[[chipBenefits]]",
    "**Separate CHIP**: its own benefit package (benchmark, benchmark-equivalent or Secretary-approved), premiums and copays allowed, and only for children without other health insurance.[[chipBenefits,chipCost,cfr457310]]",
    "In a combination state, the separate program covers children just above the Medicaid limit, and the limits differ by age.[[kffChild]]",
    F.what(false),
  ]),
)}
${section(
  "pc-benefits",
  "steth",
  "EPSDT and benefits",
  `${ul([
    "EPSDT applies to everyone under 21 in Medicaid and M-CHIP. Separate CHIP programs cover it only if the state chooses to: 16 states do, 10 for all EPSDT services and 6 for some.[[sho24005]]",
    "Separate CHIP must cover well-baby and well-child care, dental care, mental health and substance use services (with parity), and age-appropriate vaccines.[[chipBenefits]]",
  ])}${vaccinesClinicians()}${p("EPSDT in detail: {{medicaidProviders|Medicaid for clinicians}}.", "pc-note")}`,
)}
${costClinicians()}
${ceClinicians()}
${enrollClinicians()}
${helpFamiliesClinicians()}
${changesTable()}
${section("pc-quality", "chart", "Quality reporting", p("States must report the Child Core Set of quality measures for Medicaid and CHIP every year; reporting became mandatory in 2024.[[coreSet]]"))}
${stateTable()}
${nmClinicians()}
${aapReading()}`;
  }

  function medicaidProviders() {
    return `${jump([
      ["pc-epsdt", "EPSDT"],
      ["pc-ce", "Continuous eligibility"],
      ["pc-cost", "Cost sharing and VFC"],
      ["pc-pregnancy", "Pregnancy"],
      ["pc-enroll", "Enrollment"],
      ["pc-changes", "2024 to 2029 changes"],
      ["pc-immigrants", "Immigrant coverage"],
      ["pc-states", "Every state"],
      ["pc-nm", "New Mexico"],
    ])}
${atGlance([
  ["65.6 million", "people in Medicaid, August 2026[[snapshot]]"],
  ["41 states", "counting DC, have expanded Medicaid to adults[[expansion]]"],
  ["12 months", "postpartum coverage in every state but Arkansas[[kffPostpartum,ccfPostpartum]]"],
])}
${p(F.what(false))}
${section(
  "pc-epsdt",
  "steth",
  "EPSDT",
  `${ul([
    "EPSDT covers everyone under 21 in Medicaid, including M-CHIP.[[sho24005,chipBenefits]]",
    "**Screening** follows the state's periodicity schedule, which most states base on Bright Futures, and includes vision, hearing and dental services.[[sho24005,aap2022]]",
    "**Treatment**: states must cover every medically necessary service listed in section 1905(a) of the Social Security Act to correct or ameliorate a condition, even if the state plan doesn't cover it for adults.[[sho24005,aap2022]]",
    "No hard limits on services. Prior authorization is allowed case by case for treatment, but not for screenings.[[sho24005]]",
    "States must inform families about EPSDT within 60 days of eligibility and every year after, and offer help with scheduling and transportation.[[sho24005]]",
    "The state stays responsible for EPSDT when children are in managed care.[[sho24005]]",
  ])}`,
)}
${ceClinicians()}
${section(
  "pc-cost",
  "coin",
  "Cost sharing and vaccines",
  `${ul([
    "Most children in Medicaid's poverty-level groups can't be charged premiums or cost sharing, and preventive services for children under 18 are exempt at any income.[[cfr447]]",
    "From October 1, 2028, expansion adults above 100% of the poverty line face cost sharing of up to $35 a service, capped at 5% of income, with primary care, behavioral health and community health center visits exempt.[[wftc]]",
  ])}${vaccinesClinicians()}`,
)}
${section(
  "pc-pregnancy",
  "heart",
  "Pregnancy, postpartum and newborns",
  ul([
    F.pregLimits,
    "Federal law requires 60 days of postpartum coverage. The 12-month option, created by a 2021 law, was made permanent in 2023, and every state but Arkansas uses it; Wisconsin's took effect June 1, 2026.[[kffPostpartum,ccfPostpartum,wisconsin,axios]]",
    "Pregnant and postpartum people are exempt from the 2027 work requirements.[[wftc]]",
    F.newborn,
  ]),
)}
${enrollClinicians()}
${helpFamiliesClinicians()}
${changesTable()}
${section(
  "pc-immigrants",
  "globe",
  "Immigrant coverage and public charge",
  ul([
    "From October 1, 2026, federal Medicaid and CHIP match for full benefits is limited to citizens and nationals, lawful permanent residents (most after a 5-year wait), Cuban and Haitian entrants, and COFA migrants. Refugees, asylees, parolees, trafficking survivors and others lose it.[[sho26001,wftc]]",
    "The CHIPRA 214 option is unchanged: 39 states, DC and 3 territories cover lawfully residing children and pregnant people, refugees and asylees included.[[sho26001]]",
    "Emergency Medicaid continues, paid at the state's regular match rate from October 1, 2026. Separate CHIP has no emergency Medicaid equivalent.[[sho26001]]",
    F.publicCharge[0],
  ]),
)}
${section("pc-quality", "chart", "Quality reporting", p("States must report the Child Core Set of quality measures for Medicaid and CHIP every year; reporting became mandatory in 2024.[[coreSet]]"))}
${stateTable()}
${nmClinicians()}
${aapReading()}
${p("CHIP program designs and separate CHIP rules: {{chipProviders|CHIP for clinicians}}.", "pc-note")}`;
  }
}


/** The sources one of the four pages cites, in the order it numbers them. */
export function citedSources(tool: CoverageTool) {
  const none = { chipFamilies: null, chipProviders: null, medicaidFamilies: null, medicaidProviders: null };
  const ids = [...renderCoverage({ tool, links: none }).matchAll(/<li id="pc-src-(\w+)">/g)].map((m) => m[1]);
  return ids.map((id) => SOURCES.find((s) => s.id === id)!);
}

/** Whether a page's tool is one of the four coverage pages. */
export const isCoverageTool = (tool: string | undefined): tool is CoverageTool =>
  tool === "chipFamilies" || tool === "chipProviders" || tool === "medicaidFamilies" || tool === "medicaidProviders";
