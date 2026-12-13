// Studio body content as Markdown, for /llms-full.txt (the full text of the site for AI tools).
// It writes out what the page shows: headings, paragraphs, bulleted and numbered lists, quotes,
// bold and italic text, links and code blocks. Placeholder paragraphs (text starting with the
// word "Placeholder") are left out, as they are on the page.
import type { PortableTextBlock } from "@portabletext/types";

interface Span {
  _type: string;
  text?: string;
  marks?: string[];
}

interface MarkDef {
  _key: string;
  _type: string;
  href?: string;
}

/** True when text is placeholder text, which starts with the word "Placeholder". */
const isPlaceholder = (text: string) => /^placeholder\b/i.test(text.trim());

/** Markdown characters in Studio text, escaped so they read as plain characters. */
const escapeText = (text: string) => text.replace(/([\\`*_[\]])/g, "\\$1");

/** A link's address, if it is a web or mail address; anything else is dropped. */
const safeHref = (href: string | undefined) =>
  href && /^(https?:|mailto:|\/)/i.test(href.trim())
    ? href
        .trim()
        .replace(/\(/g, "%28")
        .replace(/\)/g, "%29")
        .replace(/\s/g, "%20")
    : undefined;

function inlineText(block: PortableTextBlock): string {
  const markDefs = ((block as { markDefs?: MarkDef[] }).markDefs ?? []) as MarkDef[];
  return ((block.children ?? []) as Span[])
    .map((child) => {
      if (child._type !== "span" || typeof child.text !== "string" || child.text === "") return "";
      // Keep spaces at either end outside the markers, so "**bold** text" stays valid Markdown.
      const [, lead, core, trail] = child.text.match(/^(\s*)([\s\S]*?)(\s*)$/) ?? ["", "", child.text, ""];
      if (!core) return child.text;
      let text = escapeText(core);
      const marks = child.marks ?? [];
      if (marks.includes("em")) text = `*${text}*`;
      if (marks.includes("strong")) text = `**${text}**`;
      const link = markDefs.find((def) => def._type === "link" && marks.includes(def._key));
      const href = safeHref(link?.href);
      if (href) text = `[${text}](${href})`;
      return `${lead}${text}${trail}`;
    })
    .join("")
    .replace(/\n/g, "  \n");
}

const HEADING_LEVEL: Record<string, number> = { h1: 2, h2: 2, h3: 3, h4: 4 };

/**
 * Studio body content as Markdown. Headings start at level 2 (##), because the page's title is
 * the level-1 heading; an H1 in the body is written as level 2 for the same reason.
 * `headingOffset` pushes every heading down further, for text placed under another heading.
 */
export function portableTextToMarkdown(
  blocks: PortableTextBlock[] | undefined,
  headingOffset = 0,
): string {
  const out: string[] = [];
  // The kind of list the last part written was ("bullet" or "number"), or undefined if it wasn't a list.
  let listKind: string | undefined;
  let number = 0;

  for (const block of blocks ?? []) {
    if (block._type === "code") {
      const { code = "", language = "" } = block as { code?: string; language?: string };
      if (code.trim()) {
        const fence = code.includes("```") ? "~~~" : "```";
        out.push(`${fence}${language}\n${code}\n${fence}`);
        listKind = undefined;
      }
      continue;
    }
    if (block._type !== "block") continue;

    const text = inlineText(block).trim();
    if (!text || isPlaceholder(text.replace(/\\/g, ""))) continue;

    const { listItem, level = 1, style = "normal" } = block as {
      listItem?: string;
      level?: number;
      style?: string;
    };

    if (listItem) {
      const indent = "  ".repeat(Math.max(0, level - 1));
      if (listItem === listKind) {
        // List items sit together, with no blank line between them.
        number += 1;
        out[out.length - 1] += `\n${indent}${listItem === "number" ? `${number}.` : "-"} ${text}`;
      } else {
        number = 1;
        out.push(`${indent}${listItem === "number" ? "1." : "-"} ${text}`);
      }
      listKind = listItem;
      continue;
    }
    listKind = undefined;

    const headingLevel = HEADING_LEVEL[style];
    if (headingLevel) {
      out.push(`${"#".repeat(Math.min(6, headingLevel + headingOffset))} ${text}`);
    } else if (style === "blockquote") {
      out.push(text.split("\n").map((line) => `> ${line}`).join("\n"));
    } else {
      out.push(text);
    }
  }

  return out.join("\n\n");
}
