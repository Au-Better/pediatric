// Small building blocks shared by the clinician finance tools, styled to match the dose calculator.

import type { ReactNode } from "react";
import {
  financeSources,
  type FinanceSourceId,
} from "../../data/finance/sources";

export const focusRing =
  "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-rosewood";

/** The white panel each tool sits in. */
export const panel =
  "au-card p-5 sm:p-8";

export const inputClass = `ts-field h-12 w-full min-w-0 px-4 font-semibold tabular-nums placeholder:text-ink/50 ${focusRing}`;

const usd0 = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const usd2 = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** $1,234 */
export function money(n: number): string {
  return usd0.format(Math.round(n));
}

/** $1,234.56 */
export function moneyCents(n: number): string {
  return usd2.format(n);
}

/** Reads a dollar amount typed by a person, allowing "$1,200" or "1200.50". Empty or bad input gives NaN. */
export function parseMoney(text: string): number {
  const cleaned = text.replace(/[$,\s]/g, "");
  if (!/^\d*\.?\d+$/.test(cleaned)) return NaN;
  return parseFloat(cleaned);
}

/** "Nov 15, 2026" from "2026-11-15", read as a calendar day (no time zone shift). */
export function formatDay(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/** "November 15, 2026" from "2026-11-15": the way the rest of the site writes a date in a sentence. */
export function formatLongDay(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

/** The educational note at the top of every finance tool. Yellow is kept for notes like this. */
export function Warning({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-[1.25rem_1.25rem_1.25rem_0.45rem] bg-warn px-3.5 py-3 leading-snug">
      <span
        aria-hidden="true"
        className="mt-px grid size-6 shrink-0 place-items-center rounded-[0.5rem_0.5rem_0.5rem_0.2rem] bg-ink font-display text-sm font-bold text-warn"
      >
        !
      </span>
      <div className="grid gap-1">{children}</div>
    </div>
  );
}

export function EducationalNote() {
  return (
    <Warning>
      <p>
        <strong>Educational only, not financial, tax or legal advice.</strong>{" "}
        Everyone’s situation is different. Check with a licensed professional
        before making decisions.
      </p>
    </Warning>
  );
}

export function Summary({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <summary
      className={`flex min-h-13 cursor-pointer list-none items-center gap-2.5 rounded-[1.25rem_1.25rem_1.25rem_0.45rem] px-4 py-2.5 font-extrabold [&::-webkit-details-marker]:hidden ${focusRing} ${className}`}
    >
      <span
        aria-hidden="true"
        className="ts-dot size-6 font-display text-lg leading-none font-bold"
      >
        <span className="group-open:hidden">+</span>
        <span className="hidden group-open:inline">−</span>
      </span>
      {children}
    </summary>
  );
}

export function More({
  summary,
  children,
  open = false,
}: {
  summary: string;
  children: ReactNode;
  open?: boolean;
}) {
  return (
    <details className="group rounded-[1.25rem_1.25rem_1.25rem_0.45rem] bg-cream-light" open={open}>
      <Summary>{summary}</Summary>
      <div className="grid gap-3 px-4 pb-4">{children}</div>
    </details>
  );
}

export function Button({
  onClick,
  children,
  kind = "primary",
  className = "",
  type = "button",
}: {
  onClick?: () => void;
  children: ReactNode;
  kind?: "primary" | "secondary" | "quiet";
  className?: string;
  type?: "button" | "submit";
}) {
  // Shapes and colours are the tool shell's (styles/tool-shell.css): the main action glows,
  // a second choice sits on a soft blush, and a quiet one has no fill until pointed at.
  const look =
    kind === "primary" ? "ts-btn-main" : kind === "secondary" ? "" : "ts-btn-quiet";
  return (
    <button
      type={type}
      onClick={onClick}
      className={`ts-btn min-h-11 px-5 py-2 ${look} ${focusRing} ${className}`}
    >
      {children}
    </button>
  );
}

/** A list of sources, numbered in the order given, for the foot of a tool. */
export function SourceList({
  ids,
  heading = "Sources",
}: {
  ids: readonly FinanceSourceId[];
  heading?: string;
}) {
  const unique = [...new Set(ids)];
  return (
    <details className="group mt-4">
      <Summary className="text-ink/80">{heading}</Summary>
      <ol className="grid list-decimal gap-1.5 px-4 pb-4 pl-10 text-[0.95rem] text-ink/80">
        {unique.map((id) => {
          const s = financeSources[id];
          return (
            <li key={id}>
              {s.publisher},{" "}
              <a
                href={s.url}
                className="text-ink underline underline-offset-2"
                rel="noopener"
              >
                {s.title}
              </a>
              . Read {formatDay(s.accessed)}.
            </li>
          );
        })}
      </ol>
    </details>
  );
}
