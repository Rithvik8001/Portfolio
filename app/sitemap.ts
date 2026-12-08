import type { MetadataRoute } from "next";
import { absoluteUrl, PAGES } from "@/constants/page-meta";

// lastModified comes from the manually maintained dates in page-meta.ts, so it
// only changes when content does. Google ignores changefreq and priority.
export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((page) => ({
    url: absoluteUrl(page.path),
    lastModified: page.updated,
  }));
}
