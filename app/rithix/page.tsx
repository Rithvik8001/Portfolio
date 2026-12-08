import Link from "next/link";
import type { Metadata } from "next";
import { ChatInterface } from "@/components/rithix-page/chat-interface";
import { JsonLd } from "@/components/seo/json-ld";
import { Panel, PanelHeader, PanelTitle } from "@/components/ui/panel";
import SectionSeparator from "@/components/ui/section-separator";
import { ProseMono } from "@/components/ui/typography";
import { PAGE } from "@/constants/page-meta";
import { RITHIX_EXAMPLE_QUESTIONS, RITHIX_INTRO } from "@/constants/rithix";
import { rithixPageGraph } from "@/lib/seo/json-ld";
import { cn } from "@/lib/utils";

const { title, description, path, mdPath } = PAGE.rithix;
const socialTitle = "Rithix ⚡️ — Rithvik Pallamreddy";

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: path,
    types: { "text/markdown": mdPath },
  },
  openGraph: {
    title: socialTitle,
    description,
    url: path,
  },
  twitter: {
    card: "summary_large_image",
    creator: "@rithvik1907",
    title: socialTitle,
    description,
  },
};

export default function Page() {
  return (
    <div className="mx-auto border-x border-edge md:max-w-3xl">
      <JsonLd data={rithixPageGraph()} />
      <div
        className={cn(
          "h-8 px-2",
          "screen-line-after",
          "before:absolute before:-left-[100vw] before:-z-1 before:h-full before:w-[200vw]",
          "before:bg-[repeating-linear-gradient(315deg,var(--pattern-foreground)_0,var(--pattern-foreground)_1px,transparent_0,transparent_50%)] before:bg-size-[10px_10px] before:[--pattern-foreground:var(--color-edge)]/56",
        )}
      />
      <div className="min-h-svh">
        <div className="screen-line-after px-4">
          <h1 className="text-3xl font-semibold">Rithix⚡️</h1>
        </div>
        <div className="p-4">
          <p className="font-mono text-sm text-balance text-muted-foreground">
            {description}
          </p>
        </div>
        <Panel>
          <ChatInterface />
        </Panel>
        <SectionSeparator />
        <Panel id="about-rithix">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <PanelHeader>
              <PanelTitle>About Rithix</PanelTitle>
            </PanelHeader>
            <ProseMono className="col-span-2 text-muted-foreground">
              {RITHIX_INTRO.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
              <p>Questions it can answer:</p>
              <ul>
                {RITHIX_EXAMPLE_QUESTIONS.map((question) => (
                  <li key={question.id}>{question.text}</li>
                ))}
              </ul>
              <p>
                Prefer reading? See the <Link href="/">home page</Link> for
                experience and projects, or the{" "}
                <Link href="/about">about page</Link> for background.
              </p>
            </ProseMono>
          </div>
        </Panel>
        <SectionSeparator />
      </div>
    </div>
  );
}
