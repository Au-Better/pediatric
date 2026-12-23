// Builds "What is Match Day?", the picture guide for parents of medical students, as HTML. The
// drawings carry it, so words are kept to a line or two a part; the drawings' pieces are in
// matchDayArt.ts, and dates, numbers and sources in data/matchDay.ts. Every drawing has a label
// that says what it shows, for screen readers. "Sam" is a made-up student and the three hospitals
// are made up too. The advice in "Say / Skip" is the author's, not from a source.
import { EARLY, MATCH, RATES, SOURCES } from "../../data/matchDay";
import {
  box, bubble, calendar, clock, confetti, dad, envelope, face, hospital, mom, person, sam, tick,
} from "./matchDayArt";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Superscript source numbers that link to the list at the foot of the page. */
function cite(...ids: string[]): string {
  const links = ids.map((id) => {
    const n = SOURCES.findIndex((s) => s.id === id) + 1;
    if (!n) throw new Error(`Unknown source id "${id}" on the Match Day page`);
    return `<a href="#md-src-${id}" aria-label="Source ${n}">${n}</a>`;
  });
  return `<sup class="c">${links.join(",")}</sup>`;
}

const art = (w: number, h: number, label: string, inner: string, attrs = 'class="art"') =>
  `<svg ${attrs} viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">${inner}</svg>`;

const txt = (x: number, y: number, size: number, s: string, cls = "") =>
  `<text x="${x}" y="${y}" font-size="${size}"${cls ? ` class="${cls}"` : ""}>${s}</text>`;

/* ---------- 1. The envelope ---------- */
const hero = art(
  360, 330,
  "A medical student in a white coat and two parents cheer as a letter slides out of a big envelope. The letter says: You matched! Lakeside Hospital.",
  `<g class="pop">${confetti(10, 6, 340, 150, 34)}</g><path class="ground" d="M8 312H352"/>
  ${envelope(178, 220, 146, `${txt(178, 162, 17, "You matched!")}<path class="fine" d="M140 172H216"/>${txt(178, 194, 16, "Lakeside")}${txt(178, 213, 16, "Hospital")}`, "slide")}
  ${sam({ x: 52, y: 312, s: 1.25, hands: [[-24, -92], [26, -88]], mouth: "open" })}
  ${mom({ x: 287, y: 312, s: 1.12, hands: [[-24, -88], [17, -40]], mouth: "open" })}
  ${dad({ x: 329, y: 312, s: 1.22, hands: [[-12, -42], [19, -96]], mouth: "open" })}`,
);

/* ---------- 2. The road ---------- */
const ROAD = "M60 530C260 540 356 480 284 412C214 350 36 404 56 300C72 208 306 256 304 174C300 84 150 116 116 62";
const road = art(
  360, 586,
  "A winding road from college, to medical school, to a flag marked Match Day, to residency, and up to a doctor.",
  `<path class="road" d="${ROAD}"/><path class="road-in" d="${ROAD}"/><path class="road-dash" d="${ROAD}"/>
  <g transform="translate(62 512)"><path class="hon" d="M0 -34L34 -20L0 -6L-34 -20Z"/><path class="hon" d="M-19 -13V2Q0 12 19 2V-13L0 -5Z"/><path class="fine" d="M30 -21V-2"/></g>
  ${txt(64, 574, 20, "College")}
  ${hospital(112, 500, 70, 42)}
  ${txt(228, 466, 20, "Medical")}${txt(228, 489, 20, "school")}
  <g transform="translate(57 296)"><path class="ln" d="M0 0V-88"/><path class="hon" d="M0 -88H120L104 -67L120 -46H0Z"/>${txt(54, -60, 20, "Match Day")}<circle class="hon" cx="0" cy="0" r="6"/></g>
  ${person({ x: 318, y: 184, s: 0.86, skin: "b", hair: "dark", cut: "curly", wear: "coat" })}
  ${txt(226, 158, 20, "Residency")}${txt(226, 179, 16, "3 to 9 years", "soft")}
  ${tick(116, 52, 17)}${txt(200, 44, 20, "Doctor on")}${txt(200, 67, 20, "their own")}`,
);

/* ---------- 3. How the pairing works (pinned) ---------- */
const listCard = (x: number, y: number, title: string, rows: string[], w = 118) =>
  `<rect class="paper" x="${x}" y="${y}" width="${w}" height="${32 + rows.length * 24}" rx="10"/>${txt(x + w / 2, y + 21, 15, title)}<path class="fine" d="M${x + 10} ${y + 29}H${x + w - 10}"/>${rows
    .map((r, i) => txt(x + 14, y + 48 + i * 23, 15, `${i + 1}. ${r}`, "start"))
    .join("")}`;
const NAMES = ["Hilltop", "Lakeside", "Midtown"];
const SPOTS = [62, 180, 298];
const ana = (x: number, y: number, r = 17) => face(x, y, "d", "dark", r);
const ben = (x: number, y: number, r = 17) => face(x, y, "a", "honey", r);
const samFace = (x: number, y: number, r = 17) => face(x, y, "b", "dark", r, true);
const miniList = (cx: number, faces: string) =>
  `<rect class="paper" x="${cx - 50}" y="58" width="100" height="98" rx="10"/>${txt(cx - 26, 91, 17, "1")}${txt(cx - 26, 135, 17, "2")}${faces}`;
const rowMark = (i: number) =>
  `<rect x="126" y="${36 + i * 23}" width="108" height="23" rx="7" fill="#f6e3b4"/>`;
const pair = art(
  360, 340,
  "A drawing that changes as you scroll. Sam visits three hospitals. Sam ranks them: Hilltop, Lakeside, Midtown. Each hospital ranks students. A computer tries Hilltop first, but its spot is held by Ana. It tries Lakeside next, and Sam matches there. At the end every student has a hospital.",
  `<path class="ground" d="M6 312H354"/>
  ${SPOTS.map((cx, i) => `${hospital(cx - 42, 312, 84, 70)}${txt(cx, 333, 17, NAMES[i])}`).join("")}
  <g class="p p0"><path class="dash" d="M160 128Q90 140 66 192M180 140V192M200 128Q270 140 294 192"/>${sam({ x: 180, y: 128, s: 1.12, hands: [[-24, -58], [22, -30]] })}<rect class="card-box" x="194" y="92" width="30" height="22" rx="4"/><path class="fine" d="M203 92V86H215V92"/></g>
  <g class="p p1">${sam({ x: 74, y: 168, s: 1.35, hands: [[-19, -34], [34, -66]] })}<g transform="translate(132 34) scale(1.18)">${listCard(0, 0, "Sam's list", NAMES, 128)}</g></g>
  <g class="p p2">${miniList(62, ana(74, 85) + samFace(74, 129))}${miniList(180, samFace(192, 85) + ben(192, 129))}${miniList(298, ben(310, 85) + samFace(310, 129))}</g>
  <g class="p p3 p4"><rect class="paper" x="118" y="4" width="124" height="106" rx="10"/>${txt(180, 25, 15, "Sam's list")}</g>
  <g class="p p3">${rowMark(0)}</g><g class="p p4">${rowMark(1)}</g>
  <g class="p p3 p4">${NAMES.map((n, i) => txt(136, 53 + i * 23, 15, `${i + 1}. ${n}`, "start")).join("")}</g>
  <g class="p p4"><path class="ln thin" d="M132 48H206"/></g>
  <g class="p p3 p4 p5">${SPOTS.map((cx) => `<circle cx="${cx}" cy="172" r="23" class="paper"/>`).join("")}${ana(62, 172, 19)}</g>
  <g class="p p5">${ben(298, 172, 19)}${confetti(16, 34, 328, 92, 26)}${txt(180, 92, 34, "Match!")}</g>
  <g class="p p3 p4 p5"><g class="token">${samFace(0, 0, 19)}</g></g>
  <g class="p p3">${bubble(8, 100, 66, 30, "M46 127L58 127L58 144Z", ["Full"], 16)}</g>
  <g class="p p4 p5">${tick(202, 156, 10)}</g><g class="p p5">${tick(84, 156, 10)}${tick(320, 156, 10)}</g>`,
  'id="md-pair" data-step="0" preserveAspectRatio="xMidYMid meet"',
);
const STEPS: [string, string][] = [
  ["Fall and winter", `Sam applies to hospitals and interviews.${cite("nrmpIntro", "eras")}`],
  ["Sam ranks them", `Favorite first. Lists are due ${MATCH.listsDue}.${cite("nrmpCalendar")}`],
  ["They rank students", "Every hospital makes its own list."],
  ["A computer tries #1", `Hilltop's spot went to Ana, whom it ranked higher.${cite("nrmpAlgorithm")}`],
  ["Then #2", `Lakeside has room and ranked Sam. The spot is held while every list is checked.${cite("nrmpAlgorithm")}`],
  ["Then it's final", `Both sides have to honor it.${cite("nrmpAgreement")}`],
];

/* ---------- 4. Match Week ---------- */
const [mon, tue, wed, thu, fri] = MATCH.week;
const week = art(
  360, 218,
  `Calendar pages for March ${mon} to ${fri}, ${MATCH.year}. Monday has an email with a question mark. Friday has an open envelope with a map pin.`,
  `${calendar(6, 10, 112, 116, "Monday", String(mon))}
  ${calendar(127, 52, 32, 44, "T", String(tue))}${calendar(164, 52, 32, 44, "W", String(wed))}${calendar(201, 52, 32, 44, "T", String(thu))}
  ${calendar(242, 10, 112, 116, "Friday", String(fri))}
  <rect class="paper" x="24" y="146" width="76" height="54" rx="8"/><path class="ln thin" d="M27 151L62 178L97 151"/><circle class="hon" cx="98" cy="148" r="15"/>${txt(98, 155, 20, "?")}
  <path class="env-in" d="M260 168L298 142L336 168Z"/><rect class="env-in" x="260" y="168" width="76" height="42" rx="6"/><path class="hon" d="M298 196C282 178 280 158 298 156C316 158 314 178 298 196Z"/><circle class="paper" cx="298" cy="170" r="6"/><path class="env" d="M260 170L298 194L336 170V204Q336 210 330 210H266Q260 210 260 204Z"/>`,
);

/* ---------- 5. Friday ---------- */
const clocks = art(
  360, 92,
  "Four clocks showing the same moment: 12 noon Eastern, 11 a.m. Central, 10 a.m. Mountain and 9 a.m. Pacific.",
  [[12, "Eastern"], [11, "Central"], [10, "Mountain"], [9, "Pacific"]]
    .map(([h, z], i) => clock(48 + i * 88, 34, 28, h as number, z as string).replace("<text ", '<text class="bare" '))
    .join(""),
);
const crowd = art(
  120, 120,
  "Students on a stage holding up envelopes.",
  `${confetti(4, 2, 112, 20, 14)}<rect class="roof" x="4" y="100" width="112" height="16" rx="4"/>
  ${person({ x: 22, y: 101, s: 0.6, skin: "d", hair: "dark", cut: "short", wear: "coat", hands: [[-15, -104], [15, -104]], mouth: "open" })}
  ${sam({ x: 60, y: 101, s: 0.6, hands: [[-15, -108], [15, -108]], mouth: "open" })}
  ${person({ x: 98, y: 101, s: 0.6, skin: "a", hair: "honey", cut: "long", wear: "coat", hands: [[-15, -104], [15, -104]], mouth: "open" })}
  ${[22, 60, 98].map((x, i) => `<rect class="hon" x="${x - 10}" y="${i === 1 ? 27 : 30}" width="20" height="13" rx="2"/>`).join("")}`,
);
const home = art(
  120, 120,
  "A family together at home on a couch.",
  `<path class="roof" d="M4 46L60 6L116 46Z"/><rect class="wall" x="12" y="46" width="96" height="70" rx="4"/>
  ${mom({ x: 32, y: 112, s: 0.56 })}${sam({ x: 60, y: 112, s: 0.6, mouth: "open" })}${dad({ x: 88, y: 112, s: 0.58 })}
  <path class="roof" d="M18 116V92Q18 86 24 86Q30 86 30 92V98H90V92Q90 86 96 86Q102 86 102 92V116Z"/><rect class="hon" x="48" y="82" width="24" height="16" rx="2"/><path class="fine" d="M49 84L60 92L71 84"/>`,
);
const alone = art(
  120, 120,
  "A student sitting quietly under a tree with an envelope.",
  `<path class="ln" d="M92 116V60"/><path class="hon" d="M92 78C66 78 62 52 76 42C74 22 108 18 110 40C126 52 116 78 92 78Z"/><path class="ground" d="M4 116H116"/>
  ${sam({ x: 44, y: 116, s: 0.86, hands: [[-6, -40], [8, -40]] })}<rect class="hon" x="30" y="72" width="28" height="18" rx="3"/><path class="fine" d="M31 74L44 83L57 74"/>`,
);

/* ---------- 6. How many match ---------- */
function caps(on: number): string {
  const cap = (x: number, y: number) =>
    `M${x} ${y - 5}L${x + 8} ${y - 1}L${x} ${y + 3}L${x - 8} ${y - 1}ZM${x - 4.5} ${y + 2.4}V${y + 5.5}Q${x} ${y + 8} ${x + 4.5} ${y + 5.5}V${y + 2.4}L${x} ${y + 4.7}Z`;
  let filled = "";
  let empty = "";
  for (let i = 0; i < 100; i++) {
    const d = cap(10 + (i % 20) * 18, 9 + Math.floor(i / 20) * 20);
    if (i < on) filled += d;
    else empty += d;
  }
  return art(362, 100, `${on} of 100 graduation caps are filled in.`, `<path class="cap-on" d="${filled}"/><path class="cap-off" d="${empty}"/>`, "");
}

/* ---------- 7. If Monday says no ---------- */
const no = art(
  360, 330,
  "A parent stands beside a student who is looking at a phone. From them, one path leads to a hospital by way of Thursday's calendar page. Another path loops around to next year.",
  `<path class="ground" d="M6 316H354"/>
  <path class="road" d="M150 292C230 292 210 200 280 190"/><path class="road-in" d="M150 292C230 292 210 200 280 190"/><path class="road-dash" d="M150 292C230 292 210 200 280 190"/>
  <path class="road" d="M150 292C190 270 90 190 126 112"/><path class="road-in" d="M150 292C190 270 90 190 126 112"/><path class="road-dash" d="M150 292C190 270 90 190 126 112"/>
  ${hospital(262, 160, 80, 62)}
  ${calendar(196, 196, 56, 60, "Thursday", String(thu))}
  ${txt(308, 244, 17, "Open spots")}
  ${calendar(94, 34, 66, 66, "Next", "’28")}${txt(127, 22, 17, "Try again")}
  ${mom({ x: 46, y: 316, s: 1.2, hands: [[-19, -34], [28, -52]], mouth: "flat" })}
  ${sam({ x: 100, y: 316, s: 1.2, hands: [[-6, -42], [16, -48]], mouth: "sad" })}
  <rect class="paper" x="112" y="240" width="15" height="25" rx="3"/>`,
);

/* ---------- 8. Say / skip ---------- */
const sayIcon = `<svg viewBox="0 0 34 34" aria-hidden="true">${tick(17, 17, 15)}</svg>`;
const skipIcon = `<svg viewBox="0 0 34 34" aria-hidden="true"><circle class="roof" cx="17" cy="17" r="15"/><path class="ln thin" d="M11.500 11.500L22.500 22.500M22.500 11.500L11.500 22.500"/></svg>`;
const say = ["How do you want to spend the day?", "I'm proud of you, wherever it is.", "Can I help you move?"];
const skip = ["Was that your first choice?", "Why so far away?", "I already posted it!"];

/* ---------- 9. What comes next ---------- */
const next = art(
  360, 250,
  "A van stacked with moving boxes drives to a hospital. A calendar page says July 1.",
  `<path class="ground" d="M4 226H356"/>${hospital(246, 226, 98, 96)}
  ${calendar(154, 14, 78, 84, "July", "1")}
  ${box(34, 128, 40, 30)}${box(80, 128, 34, 24)}${box(50, 98, 34, 24)}
  <path class="hon" d="M14 204V140Q14 128 26 128H128Q138 128 144 136L166 166H186Q200 166 200 180V204Z"/>
  <path class="glass" d="M112 138H128Q134 138 138 143L154 166H112Z"/><rect class="glass" x="66" y="138" width="38" height="28" rx="4"/>
  ${face(130, 155, "b", "dark", 10)}${face(85, 153, "b", "grey", 10)}
  <circle class="roof" cx="50" cy="206" r="19"/><circle class="paper" cx="50" cy="206" r="7"/><circle class="roof" cx="160" cy="206" r="19"/><circle class="paper" cx="160" cy="206" r="7"/>
  <path class="ln thin" d="M2 158H8M0 178H8"/>`,
);

/* ---------- 10. Different calendars, couples ---------- */
const early = EARLY.map(({ who, when, source }) => {
  const [m, d] = when.split(" ");
  return `<figure>${art(100, 104, `Calendar page: ${m} ${d}`, calendar(4, 4, 92, 94, m, d), "")}<figcaption>${who}${cite(source)}</figcaption></figure>`;
}).join("");
const couple = art(
  360, 190,
  "Two students, each holding a list, with the lists joined by a chain. Behind them is one city with two hospitals.",
  `<path class="ground" d="M6 178H354"/>${hospital(8, 178, 70, 62)}${hospital(282, 178, 70, 62)}
  ${sam({ x: 118, y: 178, s: 1.2, hands: [[-19, -36], [22, -56]] })}
  ${person({ x: 242, y: 178, s: 1.2, skin: "d", hair: "dark", cut: "long", wear: "coat", hands: [[-22, -56], [19, -36]] })}
  <rect class="paper" x="138" y="82" width="32" height="42" rx="5"/><path class="fine" d="M145 93H163M145 103H163M145 113H157"/>
  <rect class="paper" x="190" y="82" width="32" height="42" rx="5"/><path class="fine" d="M197 93H215M197 103H215M197 113H209"/>
  <rect class="hon" x="162" y="97" width="22" height="13" rx="6.500"/><rect class="hon" x="177" y="97" width="22" height="13" rx="6.500"/>
  <path class="c-wine" d="M180 62C166 50 160 42 166 36C171 31 178 34 180 39C182 34 189 31 194 36C200 42 194 50 180 62Z"/>`,
);

const hug = art(
  300, 170,
  "The student and both parents with their arms around each other.",
  `<path class="ground" d="M30 158H270"/>
  ${mom({ x: 108, y: 158, s: 1.25, hands: [[-19, -34], [22, -56]] })}
  ${dad({ x: 194, y: 158, s: 1.32, hands: [[-24, -54], [19, -34]] })}
  ${sam({ x: 151, y: 158, s: 1.28, hands: [[-22, -46], [22, -46]], mouth: "open" })}`,
);

interface Options {
  /** The careers roadmap's address, or null while it isn't live. */
  careersHref: string | null;
}

export function renderMatchDay({ careersHref }: Options): string {
  const band = (cls: string, inner: string) =>
    `<section class="md-band ${cls}"><div class="md-in${cls.includes("wide") ? " md-wide" : ""}${cls.includes("flip") ? " md-flip" : ""}">${inner}</div></section>`;
  const words = (h: string, p: string) => `<div class="md-words"><h2>${h}</h2>${p}</div>`;

  return `<div class="md-page" data-match-day>
${band("md-hero", `<div class="md-words"><p>The day your student learns which hospital will train them next.${cite("nrmpIntro")}</p></div>${hero}`)}
${band("md-paper flip", words("Where it fits", `<p>Residency is the hands-on training almost all new doctors do after medical school.${cite("bls")}</p>`) + road)}
<section class="md-story">
<div class="md-words"><h2>How the pairing works</h2><p>Meet Sam.</p></div>
<div class="md-pin"><div class="fig">${pair}</div><div class="steps">
${STEPS.map(([h, p], i) => `<div class="step" data-i="${i}"><div><h3>${h}</h3><p>${p}</p></div></div>`).join("\n")}
</div></div>
</section>
${band("md-honey", words("Two days matter", "") + `<div class="md-week">${week}<div class="md-two"><div><b>If</b>Did they match?<br>10 a.m. Eastern${cite("nrmpWeek")}</div><div><b>Where</b>Match Day<br>Noon Eastern${cite("nrmpWeek")}</div></div></div>`)}
${band("md-dark flip", words(MATCH.matchDay, `<p>Results come out everywhere at once.${cite("nrmpWeek")}</p>`) + `<div>${clocks}</div>`)}
${band("wide", words("Three ways to open it", `<p>Let your student pick.${cite("amaDay")}</p>`) + `<div class="md-three"><figure>${crowd}<figcaption>With classmates</figcaption></figure><figure>${home}<figcaption>With family</figcaption></figure><figure>${alone}<figcaption>Alone first</figcaption></figure></div>`)}
${band("md-paper wide", words(`Most students match`, "") + `<div class="md-count"><div><p class="n">${RATES.usSchools} <small>of 100</small></p><p>seniors at US medical schools</p>${caps(RATES.usSchools)}</div><div><p class="n">${RATES.usCitizensAbroad} <small>of 100</small></p><p>US citizens from schools abroad</p>${caps(RATES.usCitizensAbroad)}</div></div><p class="md-small">${RATES.year}, of those who turned in a ranked list. Thursday's open spots aren't counted.${cite("nrmpResults")}</p>`)}
${band("flip", words("If Monday says no", `<p>It isn't the end. Open spots are offered that Thursday.${cite("nrmpWeek")} Some students apply again.${cite("amaGuide")}</p><p><strong>Listen first. Please don't call hospitals:</strong> the rules don't allow it.${cite("nrmpAgreement")}</p>`) + no)}
${band("md-honey wide md-saying", `<div class="md-say"><div><h3>${sayIcon}Say</h3>${say.map((s) => `<p>“${s}”</p>`).join("")}</div><div class="skip"><h3>${skipIcon}Skip</h3>${skip.map((s) => `<p>“${s}”</p>`).join("")}</div></div>`)}
${band("md-paper", words("Then come the boxes", `<p>Work starts around July 1.${cite("nrmpIntro")} It's a paid job.${cite("amaPay")}</p>`) + next)}
${band("wide", words("Some hear sooner", `<p>Their matches run on their own calendars.${cite("nrmpEarly")}</p>`) + `<div class="md-three">${early}</div>`)}
${band("md-paper flip", words("Couples can match together", `<p>They link their lists and match as a pair.${cite("nrmpCouples")}</p>`) + couple)}
${band("md-honey wide", `<div class="md-line">${hug}<p><strong>Bottom line:</strong> Monday says if. Friday says where. Your part is to be there.</p></div>`)}
<div class="md-foot">${careersHref ? `<p class="md-small md-next">See the whole road: <a href="${esc(careersHref)}">Careers in medicine</a>.</p>` : ""}
<!--byline-->
<section class="md-sources" aria-labelledby="md-src-h"><h2 id="md-src-h">Sources</h2><ol>
${SOURCES.map((s) => `<li id="md-src-${s.id}">${esc(s.cite)} <a href="${esc(s.url)}" rel="noopener" target="_blank">${esc(s.title)}</a>. ${esc(s.date)}.</li>`).join("\n")}
</ol></section></div>
</div>`;
}
