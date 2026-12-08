// Small, safe markdown primitives for the public text outputs.
// Content is first-party, but these keep a future constant from smuggling raw
// HTML, broken links or unexpected URL schemes into what agents ingest.

import { SITE_URL } from "@/constants/page-meta";

const ALLOWED_PROTOCOLS = new Set(["https:", "http:", "mailto:"]);

function stripHtml(value: string): string {
  return value.replace(/<[^>]*>/g, "");
}

/** Escape a plain-text value for inline use in markdown. */
export function mdText(value: string): string {
  return stripHtml(value)
    .replace(/\\/g, "\\\\")
    .replace(/([`*_[\]<>|])/g, "\\$1")
    .replace(/^(\s*)([#>+-])(?=\s)/gm, "$1\\$2")
    .replace(/^(\s*\d+)\.(?=\s)/gm, "$1\\.");
}

/** Validate and normalize a URL. Throws at build time for anything unexpected. */
export function safeUrl(href: string): string {
  const url = new URL(href, SITE_URL);
  if (!ALLOWED_PROTOCOLS.has(url.protocol)) {
    throw new Error(`Refusing to render URL with protocol ${url.protocol}`);
  }
  return url.href.replace(/[()\s]/g, (char) => encodeURIComponent(char));
}

export function mdLink(text: string, href: string): string {
  return `[${mdText(text)}](${safeUrl(href)})`;
}

/** "- one\n- two" → ["one", "two"] */
export function bulletsToList(description?: string): string[] {
  if (!description) return [];
  return description
    .split("\n")
    .map((line) => line.replace(/^\s*-\s+/, "").trim())
    .filter(Boolean);
}

/** "- one\n- two" → "one two", for JSON-LD descriptions. */
export function toPlainText(description?: string): string {
  return bulletsToList(description)
    .map((line) => stripHtml(line).replace(/\*\*/g, ""))
    .map((line) => (/[.!?]$/.test(line) ? line : `${line}.`))
    .join(" ");
}

export function mdList(items: string[]): string {
  return items.map((item) => `- ${item}`).join("\n");
}
