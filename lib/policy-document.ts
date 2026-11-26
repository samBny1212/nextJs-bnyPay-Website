import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import type { PolicyDoc } from "./content";

/**
 * Loads the policy documents in content/policies and renders them to HTML
 * (ported from BNYPay.Web/Services/PolicyDocumentStore.cs). Each file is a word-for-word
 * transcription of a Board-approved PDF, in this format:
 *
 *   # / ## / ###     section heading (h2, listed under "On this page") / h3 / h4
 *   - item           bullet; indent two spaces per nesting level
 *   + item           list item without a bullet, for items that carry their own numbering ("a.", "1.")
 *   | a | b |        table row; a "| --- |" row after the first marks it as the header row,
 *                    and a "<" cell merges into the cell on its left
 *   ![alt](/img/...) figure (diagrams copied from the PDF)
 *   **text**         bold
 *
 * Any other line is paragraph text; consecutive lines are kept as line breaks. All text is HTML-encoded and
 * email addresses and URLs become links. Text before the first "#" heading is the document control block.
 */

export interface PolicySection {
  id: string;
  title: string;
  /** The title, HTML-encoded. */
  titleHtml: string;
  bodyHtml: string;
}

export interface PolicyDocument {
  documentControlHtml: string;
  sections: PolicySection[];
}

const POLICY_DIR = path.join(process.cwd(), "content", "policies");

export async function getPolicyDocument(policy: PolicyDoc): Promise<PolicyDocument | null> {
  if (!policy.contentFile) return null;
  try {
    const text = await fs.readFile(path.join(POLICY_DIR, policy.contentFile), "utf8");
    return parsePolicy(text.replace(/^﻿/, "").split(/\r?\n/));
  } catch (err) {
    console.error(`Policy file ${policy.contentFile} for ${policy.slug} is missing`, err);
    return null;
  }
}

const HeadingRegex = /^(#{1,3}) (.+)$/;
const ImageRegex = /^!\[(.*)\]\((\/img\/policies\/[\w./-]+)\)$/;
const ListItemRegex = /^( *)([-+]) (.+)$/;
const SeparatorRegex = /^-{3,}$/;
const BoldRegex = /\*\*(.+?)\*\*/g;
const LinkRegex =
  /(?<url>https?:\/\/[^\s<>"]+)|(?<email>[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,})/g;

const isBlank = (s: string) => s.trim() === "";
const startsWithPipe = (s: string) => s.trimStart().startsWith("|");

export function parsePolicy(lines: string[]): PolicyDocument {
  let documentControl = "";
  const sections: PolicySection[] = [];
  const usedIds = new Set<string>();
  let title: string | null = null;
  let id: string | null = null;
  let body: string[] = [];
  let inSection = false;

  const append = (s: string) => {
    if (inSection) body.push(s);
    else documentControl += s;
  };
  const closeSection = () => {
    if (title !== null) sections.push({ id: id!, title, titleHtml: encode(title), bodyHtml: body.join("") });
  };

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (isBlank(line)) {
      i++;
      continue;
    }

    const heading = HeadingRegex.exec(line);
    if (heading) {
      const level = heading[1].length;
      const text = heading[2].trim();
      if (level === 1) {
        closeSection();
        title = text;
        id = uniqueId(text, usedIds);
        body = [];
        inSection = true;
      } else {
        append(`<h${level + 1}>${inline(text)}</h${level + 1}>`);
      }
      i++;
      continue;
    }

    const image = ImageRegex.exec(line);
    if (image) {
      append(
        `<figure class="policy-figure"><img src="${encode(image[2])}" alt="${encode(image[1])}" loading="lazy" decoding="async" /></figure>`,
      );
      i++;
      continue;
    }

    if (startsWithPipe(line)) {
      const rows: string[] = [];
      while (i < lines.length && startsWithPipe(lines[i])) rows.push(lines[i++]);
      append(renderTable(rows));
      continue;
    }

    if (ListItemRegex.test(line)) {
      const items: { level: number; plain: boolean; text: string }[] = [];
      let m: RegExpExecArray | null;
      while (i < lines.length && (m = ListItemRegex.exec(lines[i]))) {
        items.push({ level: Math.floor(m[1].length / 2), plain: m[2] === "+", text: m[3].trim() });
        i++;
      }
      append(renderList(items));
      continue;
    }

    const paragraph: string[] = [];
    do {
      paragraph.push(inline(lines[i].trim()));
      i++;
    } while (i < lines.length && !isBlank(lines[i]) && !isBlockStart(lines[i]));
    append(`<p>${paragraph.join("<br />")}</p>`);
  }

  closeSection();
  return { documentControlHtml: documentControl, sections };
}

function isBlockStart(line: string): boolean {
  return HeadingRegex.test(line) || ImageRegex.test(line) || startsWithPipe(line) || ListItemRegex.test(line);
}

function renderList(items: { level: number; plain: boolean; text: string }[]): string {
  let sb = "";
  let depth = -1;
  for (const { level: requested, plain, text } of items) {
    const level = Math.min(requested, depth + 1);
    if (level > depth) {
      // Opens the first list, or a nested list inside the item that is still open.
      sb += depth < 0 ? '<ul class="policy-list">' : "<ul>";
      depth = level;
    } else {
      sb += "</li>";
      for (; depth > level; depth--) sb += "</ul></li>";
    }
    sb += (plain ? '<li class="policy-list__plain">' : "<li>") + inline(text);
  }
  sb += "</li>";
  for (; depth > 0; depth--) sb += "</ul></li>";
  sb += "</ul>";
  return sb;
}

function renderTable(rows: string[]): string {
  const cells = rows.map(splitRow);
  const hasHeader = cells.length > 1 && cells[1].every((c) => SeparatorRegex.test(c));
  let sb =
    '<div class="policy-table" role="region" tabindex="0" aria-label="Table, scrolls sideways on small screens"><table>';
  if (hasHeader) sb += "<thead>" + row(cells[0], 'th scope="col"', "th") + "</thead>";
  sb += "<tbody>";
  for (const r of cells.slice(hasHeader ? 2 : 0)) sb += row(r, "td", "td");
  sb += "</tbody></table></div>";
  return sb;
}

function row(cells: string[], open: string, close: string): string {
  // A "<" cell is the continuation of a merged cell to its left.
  const merged: { text: string; span: number }[] = [];
  for (const cell of cells) {
    if (cell === "<" && merged.length > 0) merged[merged.length - 1].span++;
    else merged.push({ text: cell, span: 1 });
  }
  return (
    "<tr>" +
    merged.map(({ text, span }) => `<${open}${span > 1 ? ` colspan="${span}"` : ""}>${inline(text)}</${close}>`).join("") +
    "</tr>"
  );
}

function splitRow(r: string): string[] {
  let t = r.trim();
  if (t.startsWith("|")) t = t.slice(1);
  if (t.endsWith("|")) t = t.slice(0, -1);
  return t.split("|").map((c) => c.trim());
}

/** Encodes text, applying **bold** and linking email addresses and URLs. */
function inline(text: string): string {
  let sb = "";
  let pos = 0;
  for (const m of text.matchAll(BoldRegex)) {
    sb += linkify(text.slice(pos, m.index));
    sb += "<strong>" + linkify(m[1]) + "</strong>";
    pos = m.index! + m[0].length;
  }
  return sb + linkify(text.slice(pos));
}

function linkify(text: string): string {
  let sb = "";
  let pos = 0;
  for (const m of text.matchAll(LinkRegex)) {
    sb += encode(text.slice(pos, m.index));
    if (m.groups?.url) {
      const url = m[0].replace(/[.,;)]+$/, "");
      sb += `<a href="${encode(url)}" rel="noopener">${encode(url)}</a>` + encode(m[0].slice(url.length));
    } else {
      sb += `<a href="mailto:${encode(m[0])}">${encode(m[0])}</a>`;
    }
    pos = m.index! + m[0].length;
  }
  return sb + encode(text.slice(pos));
}

function uniqueId(title: string, used: Set<string>): string {
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  let id = slug.length === 0 ? "section" : slug;
  for (let n = 2; used.has(id); n++) id = `${slug}-${n}`;
  used.add(id);
  return id;
}

function encode(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;");
}
