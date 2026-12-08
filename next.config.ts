import type { NextConfig } from "next";
import { PAGES } from "./constants/page-meta";

const SECURITY_HEADERS = [
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      // Agents that ask for markdown on a page URL get the .md version.
      // beforeFiles so this runs before the page itself is matched.
      beforeFiles: PAGES.map((page) => ({
        source: page.path,
        destination: page.mdPath,
        has: [
          {
            type: "header" as const,
            key: "accept",
            value: "(.*)text/markdown(.*)",
          },
        ],
      })),
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return [
      { source: "/:path*", headers: SECURITY_HEADERS },
      // The same URL can return HTML or markdown, so caches must key on Accept.
      ...PAGES.map((page) => ({
        source: page.path,
        headers: [{ key: "Vary", value: "Accept" }],
      })),
    ];
  },
};

export default nextConfig;
