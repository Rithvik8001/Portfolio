import { absoluteUrl, PAGE } from "@/constants/page-meta";
import { renderRithixMarkdown } from "@/lib/profile/serialize";
import { textResponse } from "@/lib/profile/text-response";

export const dynamic = "force-static";

export function GET() {
  return textResponse(renderRithixMarkdown(), {
    type: "text/markdown",
    canonical: absoluteUrl(PAGE.rithix.path),
  });
}
