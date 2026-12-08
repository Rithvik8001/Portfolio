import { Panel, PanelContent } from "@/components/ui/panel";
import { ProseMono } from "@/components/ui/typography";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import SectionSeparator from "@/components/ui/section-separator";
import { TechStack } from "@/components/about-page/tech-stack";
import { Beliefs } from "@/components/about-page/beliefs";
import { BucketList } from "@/components/about-page/bucket-list";
import { JsonLd } from "@/components/seo/json-ld";
import { ABOUT_PARAGRAPHS } from "@/constants/about";
import { PAGE } from "@/constants/page-meta";
import { aboutPageGraph } from "@/lib/seo/json-ld";

const { title, description, path, mdPath } = PAGE.about;
const socialTitle = `${title} — Rithvik Pallamreddy`;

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
      <JsonLd data={aboutPageGraph()} />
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
          <h1 className="text-3xl font-semibold">About me</h1>
        </div>
        <div className="p-4">
          <p className="font-mono text-sm text-balance text-muted-foreground">
            {description}
          </p>
        </div>
        <Panel id="about">
          <PanelContent>
            <ProseMono>
              {ABOUT_PARAGRAPHS.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </ProseMono>
          </PanelContent>
        </Panel>
        <SectionSeparator />
        <TechStack />
        <SectionSeparator />
        <Beliefs />
        <SectionSeparator />
        <BucketList />
        <SectionSeparator />
      </div>
    </div>
  );
}
