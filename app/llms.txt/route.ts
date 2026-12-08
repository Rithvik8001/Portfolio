import { renderLlmsTxt } from "@/lib/profile/serialize";
import { textResponse } from "@/lib/profile/text-response";

export const dynamic = "force-static";

export function GET() {
  return textResponse(renderLlmsTxt(), { type: "text/plain", noindex: true });
}
