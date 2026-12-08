// Shared response builder for the static llms.txt / markdown routes.

type TextResponseOptions = {
  type: "text/plain" | "text/markdown";
  /** Absolute URL of the HTML page this document mirrors. */
  canonical?: string;
  /** Keep the document itself out of search results. */
  noindex?: boolean;
};

export function textResponse(
  body: string,
  { type, canonical, noindex }: TextResponseOptions,
): Response {
  const headers = new Headers({
    "Content-Type": `${type}; charset=utf-8`,
    "Cache-Control":
      "public, max-age=0, s-maxage=86400, stale-while-revalidate=604800",
    "X-Content-Type-Options": "nosniff",
  });

  if (canonical) {
    headers.set("Link", `<${canonical}>; rel="canonical"`);
    // HTML and markdown share the page URL via Accept-based rewrites.
    headers.set("Vary", "Accept");
  }
  if (noindex) headers.set("X-Robots-Tag", "noindex");

  return new Response(body, { headers });
}
