// "Could your child qualify?" on the families' Medicaid and CHIP pages. The form and the states'
// limits come from renderCoverage.ts (the form's data-pc-estimate attribute), so this file needs
// no imports and a preview can inline it as it is. The answer updates as the family types.

interface EstimateState {
  c: string;
  n: string;
  /** Medicaid limits (percent of the poverty line) for under 1, 1 to 5, 6 to 18. */
  m: [number, number, number];
  /** Separate CHIP limit, or 0. */
  h: number;
  /** 1 if the separate CHIP program starts at age 1. */
  a: number;
}

interface EstimateData {
  fpl: Record<"us" | "AK" | "HI", { first: number; each: number }>;
  states: EstimateState[];
}

const escHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const dollars = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
const AGES = ["under 1", "1 to 5", "6 to 18"];

export interface EstimateInput {
  state: string;
  size: number;
  /** Yearly income before taxes. */
  income: number;
  /** 0: under 1, 1: 1 to 5, 2: 6 to 18. */
  age: number;
}

/** The answer, as HTML, or null when the form isn't filled in yet. */
export function estimate(data: EstimateData, page: string, input: EstimateInput): string | null {
  const s = data.states.find((x) => x.c === input.state);
  if (!s || !(input.size >= 1) || !(input.income >= 0) || !Number.isFinite(input.income)) return null;
  const size = Math.min(15, Math.round(input.size));
  const g = s.c === "AK" ? data.fpl.AK : s.c === "HI" ? data.fpl.HI : data.fpl.us;
  const line = g.first + g.each * (size - 1);
  const pct = (input.income / line) * 100;
  const age = Math.max(0, Math.min(2, input.age));

  const med = s.m[age];
  const chip = s.h > 0 && !(s.a && age === 0) ? s.h : 0;
  const top = Math.max(med, chip);
  const name = escHtml(s.n);
  const medName = s.c === "NM" ? "Medicaid (Turquoise Care)" : "Medicaid";

  let head: string;
  let more: string;
  let tone: string;
  if (pct <= med) {
    tone = "yes";
    head = `Your child would likely qualify for <strong>${medName}</strong>.`;
    more =
      page === "chip"
        ? s.h > 0
          ? `At this income, children in ${name} get Medicaid rather than the separate CHIP plan. Children's Medicaid has little or no cost.`
          : `In ${name}, CHIP is part of Medicaid. Children's Medicaid has little or no cost.`
        : "Children's Medicaid has little or no cost.";
  } else if (chip && pct <= chip) {
    tone = "yes";
    head = `Your child would likely qualify for <strong>CHIP</strong>, if they have no other health insurance.`;
    more = "CHIP may have a small monthly premium or copays, but never more than 5% of your income in total, and checkups and vaccines are free.";
  } else if (pct <= top + 10) {
    tone = "maybe";
    head = `Your income is just above ${name}'s limit for this age. <strong>Apply anyway.</strong>`;
    more = "The state counts income and household size its own way, and some income may not count, so a family this close can still qualify.";
  } else {
    tone = "no";
    head = `Your income is above ${name}'s limits for children this age.`;
    more =
      "Other options: a plan through a parent's job, or a Marketplace plan at HealthCare.gov or your state's site, where savings depend on income. Some states have other ways in for children with disabilities or large medical bills, so it's still worth asking.";
  }

  const limits = [`<li>Medicaid: up to ${med}% of the poverty line, about <strong>${dollars((line * med) / 100)}</strong> a year</li>`];
  if (chip) limits.push(`<li>Separate CHIP: up to ${chip}%, about <strong>${dollars((line * chip) / 100)}</strong> a year</li>`);
  else if (s.h > 0 && s.a && age === 0)
    limits.push(`<li>Separate CHIP starts at age 1 in ${name}; babies are covered by Medicaid.</li>`);

  return `<div class="pc-answer pc-answer-${tone}"><p class="pc-answer-head">${head}</p><p>${more}</p></div>
<p class="pc-answer-sub">For a household of ${size} in ${name}, with a child ${AGES[age]}:</p>
<ul class="pc-list">${limits.join("")}</ul>
<p class="pc-hint">Your income is about ${Math.round(pct)}% of the 2026 poverty line (${dollars(line)} a year for ${size}). Limits are each state's as of January 2026, and states move to new poverty figures at different times of year. Only your state can say for sure: apply, or call 1-877-KIDS-NOW (1-877-543-7669).</p>`;
}

/** Wires up every estimator form on the page. */
export function initEstimators(root: ParentNode = document): void {
  for (const form of root.querySelectorAll<HTMLFormElement>("form[data-pc-estimate]")) {
    const out = form.parentElement?.querySelector<HTMLElement>("[data-pc-result]");
    if (!out) continue;
    const data = JSON.parse(form.dataset.pcEstimate ?? "{}") as EstimateData;
    const page = form.dataset.page ?? "";
    const empty = out.innerHTML;
    const update = () => {
      const f = new FormData(form);
      const raw = String(f.get("income") ?? "").replace(/[$,\s]/g, "");
      const per = f.get("per") === "month" ? 12 : 1;
      const html =
        raw === ""
          ? null
          : estimate(data, page, {
              state: String(f.get("state") ?? ""),
              size: Number(f.get("size")),
              income: Number(raw) * per,
              age: Number(f.get("age")),
            });
      out.innerHTML = html ?? empty;
    };
    form.addEventListener("input", update);
    form.addEventListener("change", update);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      update();
    });
    update();
  }
}
