// PUBLIC OUTPUT. Everything rendered here is served to crawlers and agents
// (llms.txt, llms-full.txt, /*.md) and reused as the chat assistant's facts.
//
// Rules:
// - Build only from lib/profile/public-profile.ts and plain site constants.
// - Never import lib/chat-prompt (it holds chat-only facts and guardrails).
// - No email address, no /api/* paths, no third-party data (e.g. GitHub stats).
// - Factual, third-person text only; nothing that reads like an instruction.

import { ABOUT_PARAGRAPHS } from "@/constants/about";
import { BELIEFS } from "@/constants/beliefs";
import { BUCKET_LIST } from "@/constants/bucket-list";
import { PAGE, PAGES, absoluteUrl, SITE_URL } from "@/constants/page-meta";
import { RESUME } from "@/constants/resume";
import { RITHIX_EXAMPLE_QUESTIONS, RITHIX_INTRO } from "@/constants/rithix";
import { TECH_STACK } from "@/constants/tech-stack";
import {
  getPublicProfile,
  publicEducation,
  publicExperiences,
  publicProjects,
  skillGroups,
  type PublicProfile,
} from "@/lib/profile/public-profile";
import { mdLink, mdList, mdText } from "@/lib/profile/markdown";

type HeadingLevel = 2 | 3;

function heading(level: number, text: string): string {
  return `${"#".repeat(level)} ${mdText(text)}`;
}

function blocks(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join("\n\n");
}

const BUCKET_STATUS: Record<string, string> = {
  todo: "not yet",
  "in-progress": "in progress",
  done: "done",
};

/**
 * The core facts block: profile, experience, education, projects, skills
 * and links. Shared by llms-full.txt, /index.md and the chat prompt.
 */
export function renderProfileFacts(
  profile: PublicProfile = getPublicProfile(),
  { headingLevel = 2 }: { headingLevel?: HeadingLevel } = {},
): string {
  const h = headingLevel;

  const profileLines = [
    `Name: ${mdText(profile.name)}`,
    `Role: ${mdText(profile.role)}`,
    profile.job &&
      `Current position: ${mdText(profile.job.title)} at ${mdLink(profile.job.company, profile.job.companyUrl)}`,
    `Location: ${mdText(profile.location.label)}, USA`,
    `Pronouns: ${mdText(profile.pronouns)}`,
    `Website: ${mdLink(profile.url.replace(/^https:\/\//, ""), profile.url)}`,
  ].filter((line): line is string => Boolean(line));

  const experience = publicExperiences().map((item) =>
    blocks(
      heading(
        h + 1,
        `${item.title}, ${item.company} (${[item.employmentType, item.period].filter(Boolean).join(", ")})`,
      ),
      mdList(item.bullets.map(mdText)),
      item.skills.length > 0 &&
        `Technologies: ${item.skills.map(mdText).join(", ")}`,
    ),
  );

  const education = publicEducation().map((item) =>
    blocks(
      heading(
        h + 1,
        `${item.institution}${item.program ? `, ${item.program}` : ""} (${item.period})`,
      ),
      item.gpa && `GPA: ${mdText(item.gpa)}`,
      item.highlights.length > 0 && mdList(item.highlights.map(mdText)),
    ),
  );

  const projects = publicProjects().map((project) =>
    blocks(
      heading(h + 1, project.title),
      `Link: ${mdLink(project.url.replace(/^https?:\/\//, ""), project.url)}`,
      project.summary && mdText(project.summary),
      project.skills.length > 0 &&
        `Stack: ${project.skills.map(mdText).join(", ")}`,
      project.bullets.length > 0 && mdList(project.bullets.map(mdText)),
    ),
  );

  const skills = mdList(
    skillGroups().map(
      (group) =>
        `${mdText(group.title)}: ${group.skills.map(mdText).join(", ")}`,
    ),
  );

  const links = mdList([
    ...profile.socials.map((social) => mdLink(social.title, social.href)),
    mdLink(RESUME.title, RESUME.href),
  ]);

  return blocks(
    heading(h, "Profile"),
    mdList(profileLines),
    heading(h, "Experience"),
    ...experience,
    heading(h, "Education"),
    ...education,
    heading(h, "Projects"),
    ...projects,
    heading(h, "Skills"),
    skills,
    heading(h, "Links"),
    links,
  );
}

function renderAboutSections(headingLevel: HeadingLevel): string {
  const h = headingLevel;
  return blocks(
    ...ABOUT_PARAGRAPHS.map(mdText),
    heading(h, "Personal Stack"),
    mdList(TECH_STACK.map((item) => mdLink(item.title, item.href))),
    heading(h, "Beliefs"),
    mdList(BELIEFS.map(mdText)),
    heading(h, "Bucket List"),
    mdList(
      BUCKET_LIST.map(
        (item) =>
          `${mdText(item.text)} (${BUCKET_STATUS[item.status] ?? item.status})`,
      ),
    ),
  );
}

function renderRithixSections(headingLevel: HeadingLevel): string {
  return blocks(
    ...RITHIX_INTRO.map(mdText),
    heading(headingLevel, "Example questions"),
    mdList(RITHIX_EXAMPLE_QUESTIONS.map((question) => mdText(question.text))),
  );
}

function renderPageLinks(): string {
  return mdList(
    PAGES.map(
      (page) =>
        `${mdLink(page.name, absoluteUrl(page.path))}: ${mdText(page.description)}`,
    ),
  );
}

export function renderHomeMarkdown(): string {
  const profile = getPublicProfile();
  return (
    blocks(
      `# ${mdText(profile.name)}`,
      `> ${mdText(profile.summary)}`,
      mdList(profile.aboutBullets.map(mdText)),
      renderProfileFacts(profile),
      heading(2, "Pages"),
      renderPageLinks(),
    ) + "\n"
  );
}

export function renderAboutMarkdown(): string {
  const profile = getPublicProfile();
  return (
    blocks(
      `# About ${mdText(profile.name)}`,
      `> ${mdText(PAGE.about.description)}`,
      renderAboutSections(2),
      heading(2, "Pages"),
      renderPageLinks(),
    ) + "\n"
  );
}

export function renderRithixMarkdown(): string {
  return (
    blocks(
      "# Rithix",
      `> ${mdText(PAGE.rithix.description)}`,
      renderRithixSections(2),
      heading(2, "Pages"),
      renderPageLinks(),
    ) + "\n"
  );
}

/** llms.txt per https://llmstxt.org: a short index pointing at markdown pages. */
export function renderLlmsTxt(): string {
  const profile = getPublicProfile();
  return (
    blocks(
      `# ${mdText(profile.name)}`,
      `> ${mdText(profile.summary)}`,
      `This is the personal portfolio of ${mdText(profile.name)} (${mdText(profile.pronouns)}): work experience, education, projects, skills and background. Each page below has a markdown version.`,
      heading(2, "Pages"),
      mdList(
        PAGES.map(
          (page) =>
            `${mdLink(page.name, absoluteUrl(page.mdPath))}: ${mdText(page.description)}`,
        ),
      ),
      heading(2, "Projects"),
      mdList(
        publicProjects().map((project) =>
          project.summary
            ? `${mdLink(project.title, project.url)}: ${mdText(project.summary)}`
            : mdLink(project.title, project.url),
        ),
      ),
      heading(2, "Profiles"),
      mdList(profile.socials.map((social) => mdLink(social.title, social.href))),
      heading(2, "Optional"),
      mdList([
        `${mdLink("Full profile", `${SITE_URL}/llms-full.txt`)}: Every page's content in a single file`,
        `${mdLink(RESUME.title, RESUME.href)}: ${mdText(RESUME.description)}`,
      ]),
    ) + "\n"
  );
}

/** llms-full.txt: all public content in one file. */
export function renderLlmsFullTxt(): string {
  const profile = getPublicProfile();
  return (
    blocks(
      `# ${mdText(profile.name)}`,
      `> ${mdText(profile.summary)}`,
      `Source: ${mdLink(profile.url.replace(/^https:\/\//, ""), profile.url)}. Last updated ${[...PAGES].map((page) => page.updated).sort().at(-1)}.`,
      mdList(profile.aboutBullets.map(mdText)),
      renderProfileFacts(profile),
      heading(2, "About"),
      renderAboutSections(3),
      heading(2, "Rithix, the portfolio assistant"),
      renderRithixSections(3),
      heading(2, "Pages"),
      renderPageLinks(),
    ) + "\n"
  );
}
