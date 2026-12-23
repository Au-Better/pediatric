// Builds the HTML of the "Teen privacy laws by state" tool from its content file.
//
// A plain function that returns a string, so the same markup serves the site (through
// TeenPrivacyGuide.astro) and a standalone preview. Everything reads without JavaScript: the map
// shows the four patterns, each state's tile links to its entry in the list of states, and each
// entry opens by itself. The small script (teenPrivacyClient.ts) adds the "Show" choices that
// recolor the map, the state picker, and the card that opens under the map.
// Only types are imported here; the content comes in as an argument.

import type {
  AbortionRule,
  CareId,
  CareRule,
  Line,
  RecordsRule,
  Source,
  StateEntry,
} from "../../data/teenPrivacy";

export interface GuideContent {
  CHECKED_ON: string;
  CARE: { id: CareId; label: string; short: string }[];
  STATES: StateEntry[];
  FEDERAL: { title: string; lines: Line[] }[];
  WHY: Line[];
  LIMITS: Line[];
  SOURCES: Source[];
}

export interface RenderOptions {
  /** The address of the site's terms of use, or null to leave the sentence out. */
  termsHref: string | null;
  /** The birth control comparison's address, linked under the birth control map, or null. */
  contraceptionHref?: string | null;
  /** Today as YYYY-MM-DD, for rules that change on a set day. */
  today: string;
}

export type GroupId = "A" | "B" | "C" | "D";

export const GROUPS: { id: GroupId; title: string; about: string }[] = [
  {
    id: "A",
    title: "Most care alone, kept private",
    about:
      "Teens can get most of these kinds of care on their own, and state law keeps those records from parents without the teen's OK.",
  },
  {
    id: "B",
    title: "Most care alone, providers may tell parents",
    about:
      "Teens can get most care on their own, but providers may tell parents, or the state leaves it to the provider's judgment.",
  },
  {
    id: "C",
    title: "Some care alone",
    about: "Teens can get only some kinds of care on their own, most often STI care and substance use care.",
  },
  {
    id: "D",
    title: "Parents can see most records",
    about: "Whatever teens can get on their own, state law lets parents see most of their records.",
  },
];

/** The map, as an 11 by 8 grid of squares, roughly where each state sits. */
const TILES: Record<string, [col: number, row: number]> = {
  AK: [1, 1], ME: [11, 1],
  VT: [10, 2], NH: [11, 2],
  WA: [1, 3], ID: [2, 3], MT: [3, 3], ND: [4, 3], MN: [5, 3], IL: [6, 3], WI: [7, 3], MI: [8, 3], NY: [9, 3], RI: [10, 3], MA: [11, 3],
  OR: [1, 4], NV: [2, 4], WY: [3, 4], SD: [4, 4], IA: [5, 4], IN: [6, 4], OH: [7, 4], PA: [8, 4], NJ: [9, 4], CT: [10, 4],
  CA: [1, 5], UT: [2, 5], CO: [3, 5], NE: [4, 5], MO: [5, 5], KY: [6, 5], WV: [7, 5], VA: [8, 5], MD: [9, 5], DE: [10, 5],
  AZ: [2, 6], NM: [3, 6], KS: [4, 6], AR: [5, 6], TN: [6, 6], NC: [7, 6], SC: [8, 6], DC: [9, 6],
  OK: [4, 7], LA: [5, 7], MS: [6, 7], AL: [7, 7], GA: [8, 7],
  HI: [1, 8], TX: [4, 8], FL: [9, 8],
};

const esc = (text: string): string =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const CHEVRON = `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>`;

/** A care rule as it stands today: a change enacted for a later day shows from that day. */
export function ruleOn(rule: CareRule, today: string): CareRule {
  return rule.next && today >= rule.next.on ? rule.next.rule : rule;
}

/** How a teen can get a kind of care, scored for the patterns: 1, 0.5 or 0. */
export function careScore(rule: CareRule): number {
  if (rule.l === "any" || (rule.l === "age" && (rule.age ?? 99) <= 14)) return 1;
  if (rule.l === "age" || rule.l === "some") return 0.5;
  return 0;
}

/** A state's pattern. Parent access to records decides group D first. */
export function groupOf(state: StateEntry, care: CareId[], today: string): GroupId {
  if (state.records.l === "parent") return "D";
  const score = care.reduce((sum, id) => sum + careScore(ruleOn(state[id], today)), 0);
  if (score < 4) return "C";
  return state.records.l === "teen" ? "A" : "B";
}

/** The color key for a care rule on the map. */
export function careKey(rule: CareRule): string {
  if (rule.l === "age") return (rule.age ?? 99) <= 14 ? "c-young" : "c-older";
  return `c-${rule.l}`;
}

const CARE_CHIP = (rule: CareRule): string => {
  switch (rule.l) {
    case "any":
      return "Alone, any age";
    case "age":
      return `Alone from ${rule.age}`;
    case "some":
      return "In some situations";
    case "parent":
      return "Parent needed";
    case "none":
      return "No law for teens alone";
    default:
      return "Unclear";
  }
};

const ABORTION_CHIP: Record<AbortionRule["k"], string> = {
  none: "No parent rule",
  notice: "Parent is told",
  consent: "Parent consents",
  both: "Consent and notice",
  paused: "Blocked by courts",
};

const RECORDS_CHIP: Record<RecordsRule["l"], string> = {
  teen: "Kept private by law",
  provider: "Provider decides",
  parent: "Parents can see most",
};

/** The "Show" choices above the map, each with its legend. */
interface View {
  id: string;
  label: string;
  /** The tile's color key and its small note (an age, for example) in this view. */
  key: (s: StateEntry) => { key: string; note?: string; ban?: boolean };
  legend: { key: string; label: string }[];
  /** A line under the legend. */
  foot?: Line;
}

export function renderTeenPrivacyGuide(content: GuideContent, options: RenderOptions): string {
  const { STATES, SOURCES, CARE } = content;
  const today = options.today;
  const careIds = CARE.map((c) => c.id);

  // Sources are numbered in the order the page first cites them, and only cited ones are listed.
  const known = new Set(SOURCES.map((s) => s.id));
  const sourceNumber = new Map<string, number>();
  const cites = (ids: string[] | undefined): string => {
    if (!ids?.length) return "";
    const parts = [...new Set(ids)].map((id) => {
      if (!known.has(id)) throw new Error(`Unknown source id "${id}" in teen privacy content`);
      if (!sourceNumber.has(id)) sourceNumber.set(id, sourceNumber.size + 1);
      const n = sourceNumber.get(id);
      return `<a href="#tp-src-${id}" aria-label="Source ${n}">${n}</a>`;
    });
    return `<sup class="tp-cite">${parts.join(", ")}</sup>`;
  };
  const line = (l: Line): string => `${esc(l.text)}${cites(l.src)}`;
  const list = (lines: Line[]): string => `<ul class="tp-list">${lines.map((l) => `<li>${line(l)}</li>`).join("")}</ul>`;

  // The page reads top to bottom; numbering the sources in that order means the opening lines
  // and the patterns claim the first numbers, then the map's notes, then the states.
  const groupOfState = new Map(STATES.map((s) => [s.code, groupOf(s, careIds, today)]));
  const byGroup = (g: GroupId) => STATES.filter((s) => groupOfState.get(s.code) === g);
  const names = (states: StateEntry[]): string => states.map((s) => s.name).join(", ");

  const careView = (id: CareId, label: string, foot?: Line): View => ({
    id,
    label,
    key: (s) => {
      const r = ruleOn(s[id], today);
      return { key: careKey(r), note: r.l === "age" ? `${r.age}+` : undefined };
    },
    legend: [
      { key: "c-any", label: "Any age" },
      { key: "c-young", label: "From 12 to 14" },
      { key: "c-older", label: "From 15 or 16" },
      { key: "c-some", label: "Only in some situations" },
      { key: "c-parent", label: "Parent needed" },
      { key: "c-none", label: "No law for teens alone" },
      { key: "c-unclear", label: "Unclear" },
    ],
    foot,
  });

  // Under the birth control map, a link to the page that compares the methods.
  const birthControlLink = options.contraceptionHref
    ? ` <a href="${esc(options.contraceptionHref)}">Compare birth control</a>`
    : "";

  const VIEWS: View[] = [
    {
      id: "group",
      label: "Overall pattern",
      key: (s) => ({ key: `g${groupOfState.get(s.code)}` }),
      legend: GROUPS.map((g) => ({ key: `g${g.id}`, label: g.title })),
    },
    careView("c", "Birth control", {
      text: "Where state law is silent, Title X family planning clinics can still offer birth control without a parent, except in Texas, Louisiana and Mississippi, where federal officials don't enforce that rule over state law.",
      src: ["titleX"],
    }),
    careView("s", "STI care"),
    careView("p", "Pregnancy care"),
    careView("m", "Mental health"),
    careView("u", "Substance use"),
    {
      id: "abortion",
      label: "Abortion: parent rules",
      key: (s) => ({ key: `a-${s.abortion.k}`, ban: !!s.abortion.ban }),
      legend: [
        { key: "a-none", label: "No parent rule" },
        { key: "a-paused", label: "Law blocked by courts" },
        { key: "a-notice", label: "A parent is told" },
        { key: "a-consent", label: "A parent consents" },
        { key: "a-both", label: "Consent and notice" },
      ],
      foot: { text: "A dot marks states where abortion itself is banned, with narrow exceptions.", src: ["gutAbortion"] },
    },
    {
      id: "records",
      label: "Parent access to records",
      key: (s) => ({ key: `r-${s.records.l}` }),
      legend: [
        { key: "r-teen", label: "Kept private by law" },
        { key: "r-provider", label: "Provider decides, or no state rule" },
        { key: "r-parent", label: "Parents can see most records" },
      ],
      foot: {
        text: "This is about records of care a teen got on their own. Under HIPAA, parents can usually see the rest.",
        src: ["hipaa"],
      },
    },
  ];

  // ---- Patterns, counted from the entries so the numbers always match the map. ----
  const stiAlone = STATES.filter((s) => ["any", "age"].includes(ruleOn(s.s, today).l));
  const stiNot = STATES.filter((s) => !stiAlone.includes(s));
  const abortionRule = STATES.filter((s) => !["none", "paused"].includes(s.abortion.k));
  const abortionBan = abortionRule.filter((s) => s.abortion.ban);
  const mh = STATES.map((s) => ruleOn(s.m, today));
  const mhAnyStates = STATES.filter((s) => ruleOn(s.m, today).l === "any");
  const mhAges = [...new Set(mh.filter((r) => r.l === "age").map((r) => r.age ?? 0))].sort((a, b) => a - b);
  const mhAge = mh.filter((r) => r.l === "age").length;
  const mhSome = mh.filter((r) => r.l === "some").length;
  const mhNo = mh.filter((r) => ["parent", "none"].includes(r.l)).length;
  const mhUnclear = mh.filter((r) => r.l === "unclear").length;
  const toParents = ["WV", "TX", "ID", "TN", "UT", "IA", "LA"];
  const toTeens = ["CT", "IL"];
  const nameOf = (code: string): string => {
    const s = STATES.find((x) => x.code === code);
    if (!s) throw new Error(`No state ${code} in teen privacy content`);
    return s.name;
  };
  const count = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
  const stateWord = (states: StateEntry[]) =>
    states.some((s) => s.code === "DC") ? `${states.length - 1} states and DC` : count(states.length, "state");

  const patterns: { title: string; body: () => string }[] = [
    {
      title: "STI care is the one thing nearly every state agrees on",
      body: () => `In ${stateWord(stiAlone)}, a teen can get STI testing and treatment without a parent, though some set a starting age of 12 or 14. ${
        stiNot.length ? `The exception is ${names(stiNot)}, which repealed its law in 2026.` : ""
      }${cites(["ncyl", "gutSti"])}`,
    },
    {
      title: "Abortion has the most parent rules",
      body: () => `${stateWord(abortionRule)} require a parent to be told or to consent before a teen's abortion, usually with the option of asking a judge instead. In ${abortionBan.length} of these states, abortion itself is banned.${cites(["gutAbortion"])}`,
    },
    {
      title: "Mental health care varies the most",
      body: () => `${stateWord(mhAnyStates)} let any minor start outpatient mental health care alone, ${mhAge} set a starting age between ${mhAges[0]} and ${
        mhAges[mhAges.length - 1]
      }, ${mhSome} allow it only in some situations, and ${mhNo} have no such law or require a parent${
        mhUnclear ? `. In ${mhUnclear === 1 ? "1 state" : `${mhUnclear} states`}, the law is unclear` : ""
      }. Many limit the number of visits or leave out medicines.${cites(["ncyl", "jama2026"])}`,
    },
    {
      title: "Parent access to records is changing fastest",
      body: () => `Since mid-2025, ${toParents.length} states (${toParents.map(nameOf).join(", ")}) have widened parents' access to records or their say over care, and Ohio signed a records law in December 2026. ${toTeens
        .map(nameOf)
        .join(" and ")} went the other way, widening teens' own consent to birth control.${cites(["ncyl", "txSB1188", "utHB259", "idHB860", "laHB775", "ctPA2528"])}`,
    },
    {
      title: "Where a teen lives matters",
      body: () => `The states that keep the most care private are mostly in the Northeast and the West, plus Minnesota and DC. Most of the states where parents can see most records are in the South, plus Idaho and Utah.`,
    },
  ];

  const patternCards = (): string =>
    patterns.map((p) => `<li class="tp-pattern"><h3>${esc(p.title)}</h3><p>${p.body()}</p></li>`).join("");

  const groupCards = GROUPS.map((g) => {
    const states = byGroup(g.id);
    return `<li class="tp-group tp-k-g${g.id}-soft">
      <span class="tp-swatch tp-k-g${g.id}" aria-hidden="true"></span>
      <div><h3>${esc(g.title)} <span class="tp-count">${stateWord(states)}</span></h3>
      <p>${esc(g.about)}</p>
      <p class="tp-group-states">${esc(names(states))}</p></div>
    </li>`;
  }).join("");

  // ---- The map. Each tile carries its key in every view; the script picks one. ----
  const tiles = STATES.map((s) => {
    const pos = TILES[s.code];
    if (!pos) throw new Error(`No map square for ${s.code}`);
    const data = VIEWS.map((v) => {
      const k = v.key(s);
      return ` data-v-${v.id}="${k.key}"${k.note ? ` data-n-${v.id}="${esc(k.note)}"` : ""}${k.ban ? ` data-b-${v.id}="1"` : ""}`;
    }).join("");
    const g = groupOfState.get(s.code);
    return `<a class="tp-tile" href="#tp-s-${s.code}" style="grid-column:${pos[0]};grid-row:${pos[1]}" data-tile="${s.code}" data-level="g${g}"${data} aria-label="${esc(s.name)}"><b>${s.code}</b><small aria-hidden="true"></small></a>`;
  }).join("");

  const viewButtons = VIEWS.map(
    (v, i) =>
      `<button type="button" class="ts-choice tp-view" data-view="${v.id}" aria-pressed="${i === 0}">${esc(v.label)}</button>`,
  ).join("");

  const legends = (): string => VIEWS.map((v, i) => {
    const items = v.legend
      .map((item) => {
        const n = STATES.filter((s) => v.key(s).key === item.key).length;
        if (!n) return "";
        return `<li><span class="tp-swatch tp-k-${item.key}" aria-hidden="true"></span>${esc(item.label)}</li>`;
      })
      .join("");
    return `<div class="tp-legend" data-legend="${v.id}"${i === 0 ? "" : " hidden"}>
      <ul>${items}</ul>
      ${v.foot ? `<p class="tp-legend-foot">${line(v.foot)}${v.id === "c" ? birthControlLink : ""}</p>` : ""}
    </div>`;
  }).join("");

  // ---- Each state's entry. ----
  const titleX: Line = { text: "Title X family planning clinics can still offer it without a parent.", src: ["titleX"] };
  const stateCard = (s: StateEntry): string => {
    const g = groupOfState.get(s.code) as GroupId;
    const group = GROUPS.find((x) => x.id === g);
    const rows = CARE.map((c) => {
      const r = ruleOn(s[c.id], today);
      const extra = c.id === "c" && ["none", "unclear", "parent"].includes(r.l) && !["TX", "LA", "MS"].includes(s.code) ? ` ${line(titleX)}` : "";
      const srcs = c.id === "c" ? ["gutContraception", ...(r.s ?? [])] : r.s;
      return `<div class="tp-row"><dt>${esc(c.label)}</dt><dd><span class="tp-chip tp-k-${careKey(r)}">${esc(CARE_CHIP(r))}</span> ${esc(r.t)}${cites(srcs)}${extra}</dd></div>`;
    }).join("");
    const a = s.abortion;
    const abortionRow = `<div class="tp-row"><dt>Abortion: parent rules</dt><dd><span class="tp-chip tp-k-a-${a.k}">${esc(ABORTION_CHIP[a.k])}</span>${
      a.ban ? ` <span class="tp-chip tp-chip-ban">Abortion banned</span>` : ""
    } ${esc(a.t)}${cites(["gutAbortion", ...(a.s ?? [])])}</dd></div>`;
    const rec = s.records;
    const recordsRow = `<div class="tp-row"><dt>Parent access to records</dt><dd><span class="tp-chip tp-k-r-${rec.l}">${esc(RECORDS_CHIP[rec.l])}</span> ${esc(rec.t)}${cites(rec.s)}</dd></div>`;
    const changes = s.changes?.length
      ? `<div class="tp-changes"><h4>Recent changes</h4><ul>${s.changes
          .map((c) => `<li><b>${esc(c.when)}:</b> ${esc(c.what)}${cites(c.s)}</li>`)
          .join("")}</ul></div>`
      : "";
    return `<details class="tp-state" id="tp-s-${s.code}" data-state-card="${s.code}">
      <summary>
        <span class="tp-st-name"><strong>${esc(s.name)}</strong><small><span class="tp-swatch tp-k-g${g}" aria-hidden="true"></span>${esc(group?.title ?? "")}</small></span>
        <span class="tp-open ts-dot" aria-hidden="true">${CHEVRON}</span>
      </summary>
      <div class="tp-st-body">
        ${s.note ? `<p class="tp-note">${esc(s.note)}</p>` : ""}
        <dl class="tp-rows">${rows}${abortionRow}${recordsRow}</dl>
        ${changes}
        <p class="tp-checked">Checked against the state's chapter of the 2026 compendium, current as of ${esc(s.asOf)}${cites(["ncyl"])}.</p>
      </div>
    </details>`;
  };

  // Cite in reading order: the opening, the patterns and the map come before the states.
  const intro = `<p class="tp-lede">Each state sets its own rules for which care a teen can get without a parent, and for what parents can see afterward. Below, every state and DC as of ${esc(
    content.CHECKED_ON,
  )}, grouped into four patterns.</p>`;
  const groupsSection = (): string => `<section class="tp-section" aria-labelledby="tp-groups-title">
    <h2 id="tp-groups-title">Four patterns</h2>
    <ul class="tp-groups">${groupCards}</ul>
  </section>`;
  const mapSection = (): string => `<section class="tp-section tp-map-section" id="tp-map" aria-labelledby="tp-map-title">
    <h2 id="tp-map-title">Find a state</h2>
    <div class="tp-views" role="group" aria-label="Show on the map" data-views hidden>${viewButtons}</div>
    <div class="tp-map" data-map>${tiles}</div>
    ${legends()}
    <label class="tp-pick" data-pick-box hidden><span>Or pick a state</span>
      <select class="ts-field" data-state-picker>
        <option value="">Choose a state</option>
        ${STATES.map((s) => `<option value="${s.code}">${esc(s.name)}</option>`).join("")}
      </select>
    </label>
    <div class="tp-picked" data-picked aria-live="polite"></div>
  </section>`;
  const patternsSection = (): string => `<section class="tp-section" aria-labelledby="tp-pat-title">
    <h2 id="tp-pat-title">What the map shows</h2>
    <ul class="tp-patterns">${patternCards()}</ul>
  </section>`;
  // Built in reading order so the source numbers run down the page.
  const built = [intro, mapSection(), groupsSection(), patternsSection()];
  const statesSection = `<section class="tp-section" aria-labelledby="tp-all-title">
    <h2 id="tp-all-title">Every state</h2>
    <div class="tp-states" data-states>${STATES.map(stateCard).join("")}</div>
  </section>`;
  const federalSection = `<section class="tp-section" aria-labelledby="tp-fed-title">
    <h2 id="tp-fed-title">Federal rules that apply everywhere</h2>
    <div class="tp-feds">${content.FEDERAL.map(
      (f) => `<div class="tp-fed"><h3>${esc(f.title)}</h3>${list(f.lines)}</div>`,
    ).join("")}</div>
  </section>`;
  const whySection = `<section class="tp-section" aria-labelledby="tp-why-title">
    <h2 id="tp-why-title">Why privacy matters for teens</h2>
    ${list(content.WHY)}
  </section>`;
  const limitsSection = `<section class="tp-section tp-limits" aria-labelledby="tp-lim-title">
    <h2 id="tp-lim-title">How this page was made, and what it leaves out</h2>
    ${list(content.LIMITS)}
  </section>`;
  const disclaimer = `<p class="tp-disclaimer">General information, not legal advice.${
    options.termsHref ? ` Please read <a href="${esc(options.termsHref)}">the terms of use</a> too.` : ""
  }</p>`;

  const body = [...built, statesSection, federalSection, whySection, limitsSection, disclaimer].join("\n");

  const sources = SOURCES.filter((s) => sourceNumber.has(s.id))
    .sort((a, b) => (sourceNumber.get(a.id) ?? 0) - (sourceNumber.get(b.id) ?? 0))
    .map(
      (s) => `
      <li id="tp-src-${s.id}" value="${sourceNumber.get(s.id)}">
        ${esc(s.cite)} <a href="${esc(s.url)}" rel="noopener" target="_blank">${esc(s.title)}</a>.
        ${esc(s.date)}.${s.pmid ? ` PMID ${esc(s.pmid)}.` : ""}${s.doi ? ` DOI ${esc(s.doi)}.` : ""}
      </li>`,
    )
    .join("");

  return `
<div class="tp-guide" data-tp-guide data-view="group">
  ${body}
  <section class="tp-sources" aria-labelledby="tp-src-title">
    <h2 id="tp-src-title">Sources</h2>
    <ol>${sources}</ol>
  </section>
</div>`;
}
