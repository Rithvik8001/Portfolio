import type { MetadataRoute } from "next";
import { SITE_URL } from "@/constants/page-meta";

// Endpoints that are not content. Every group repeats this list because a
// crawler that matches a named group ignores the "*" group entirely.
const DISALLOW = ["/api/", "/rp/"];

// AI crawlers and fetchers, listed explicitly to document that they are
// welcome: search indexing, user-triggered fetches and model training.
const AI_USER_AGENTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "meta-externalagent",
  "meta-webindexer",
  "Amazonbot",
  "CCBot",
  "DuckAssistBot",
  "MistralAI-User",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: DISALLOW },
      { userAgent: AI_USER_AGENTS, allow: "/", disallow: DISALLOW },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
