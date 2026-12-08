import { absoluteUrl, PAGE } from "@/constants/page-meta";
import { renderAboutMarkdown } from "@/lib/profile/serialize";
import { textResponse } from "@/lib/profile/text-response";

export const dynamic = "force-static";

export function GET() {
  return textResponse(renderAboutMarkdown(), {
    type: "text/markdown",
    canonical: absoluteUrl(PAGE.about.path),
  });
}
