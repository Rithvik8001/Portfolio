import { absoluteUrl, PAGE } from "@/constants/page-meta";
import { renderHomeMarkdown } from "@/lib/profile/serialize";
import { textResponse } from "@/lib/profile/text-response";

export const dynamic = "force-static";

export function GET() {
  return textResponse(renderHomeMarkdown(), {
    type: "text/markdown",
    canonical: absoluteUrl(PAGE.home.path),
  });
}
