// Single source of truth for page-level SEO data: metadata, sitemap,
// llms.txt, JSON-LD dates and the markdown rewrites in next.config.ts.
// Keep this file free of "@/" imports: next.config.ts imports it directly.

export const SITE_URL = "https://rithvikpallamreddy.com";

export type PageKey = "home" | "about" | "rithix";

export type PageMeta = {
  key: PageKey;
  path: "/" | "/about" | "/rithix";
  mdPath: "/index.md" | "/about.md" | "/rithix.md";
  /** Short page name, used in llms.txt and as the metadata title. */
  name: string;
  title: string;
  description: string;
  /** YYYY-MM-DD the page first went live. */
  created: string;
  /** YYYY-MM-DD of the last meaningful content change. Bump it when you edit the page's content. */
  updated: string;
};

export const PAGE: Record<PageKey, PageMeta> = {
  home: {
    key: "home",
    path: "/",
    mdPath: "/index.md",
    name: "Home",
    title: "Rithvik Pallamreddy — Full Stack Engineer",
    description:
      "Rithvik Pallamreddy is a full stack engineer in Louisville, KY, building web apps with Next.js, React, and TypeScript. See his projects, experience and stack.",
    created: "2025-05-04",
    updated: "2026-11-02",
  },
  about: {
    key: "about",
    path: "/about",
    mdPath: "/about.md",
    name: "About",
    title: "About",
    description:
      "How Rithvik Pallamreddy got into full stack development, the tools he uses daily, what he believes about building software, and what is on his bucket list.",
    created: "2025-05-04",
    updated: "2026-11-02",
  },
  rithix: {
    key: "rithix",
    path: "/rithix",
    mdPath: "/rithix.md",
    name: "Rithix",
    title: "Rithix ⚡️ — My AI Assistant",
    description:
      "Chat with Rithix, Rithvik Pallamreddy's AI assistant. Ask about his projects, experience, tech stack, and availability for full stack engineering work.",
    created: "2025-11-29",
    updated: "2026-12-07",
  },
};

export const PAGES: readonly PageMeta[] = [PAGE.home, PAGE.about, PAGE.rithix];

export function absoluteUrl(path: string): string {
  // Matches how Next renders the canonical for "/" (no trailing slash).
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}
