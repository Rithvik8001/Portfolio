// The public profile: an explicit allowlist of facts that may appear in
// machine-readable outputs (llms.txt, markdown pages, JSON-LD, chat facts).
//
// Never spread USER here. Email, street address, gender and time zone are
// intentionally left out; add a field only after deciding it is public.

import { EDUCATION } from "@/constants/education";
import { EXPERIENCES } from "@/constants/experiences";
import { JOBS } from "@/constants/jobs";
import { SITE_URL } from "@/constants/page-meta";
import { PROJECTS } from "@/constants/projects";
import { SKILLS } from "@/constants/skills";
import { SOCIAL_LINKS } from "@/constants/social-links";
import { USER } from "@/constants/user";
import { formatPeriod, toIsoMonth } from "@/lib/dates";
import { bulletsToList } from "@/lib/profile/markdown";

export type PublicProfile = {
  name: string;
  givenName: string;
  familyName: string;
  url: string;
  imageUrl: string;
  pronouns: string;
  role: string;
  summary: string;
  aboutBullets: string[];
  location: {
    label: string;
    locality: string;
    region: string;
    country: string;
  };
  job: { title: string; company: string; companyUrl: string } | null;
  socials: { title: string; handle?: string; href: string }[];
};

export type PublicExperience = {
  company: string;
  title: string;
  employmentType?: string;
  period: string;
  startIso: string;
  endIso?: string;
  current: boolean;
  bullets: string[];
  skills: string[];
};

export type PublicEducation = {
  institution: string;
  program?: string;
  period: string;
  gpa?: string;
  highlights: string[];
};

export type PublicProject = {
  id: string;
  title: string;
  url: string;
  summary?: string;
  bullets: string[];
  skills: string[];
};

export type SkillGroup = { title: string; skills: string[] };

const ROLE = "Full Stack Engineer";
const CORE_STACK = ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL"];

const LOCATION = {
  label: "Louisville, KY",
  locality: "Louisville",
  region: "KY",
  country: "US",
};

/** USER.about is hard-wrapped markdown bullets; turn it into clean sentences. */
function normalizeAbout(about: string): string[] {
  return about
    .trim()
    .split(/\n(?=- )/)
    .map((bullet) =>
      bullet
        .replace(/^- /, "")
        .replace(/\*\*/g, "")
        .replace(/\s*\n\s*/g, " ")
        .trim(),
    )
    .filter(Boolean);
}

export function getPublicProfile(): PublicProfile {
  const [job] = JOBS;
  const jobPhrase = job ? `, working as an ${job.title} at ${job.company}` : "";

  return {
    name: USER.fullName,
    givenName: USER.firstName,
    familyName: USER.lastName,
    url: SITE_URL,
    imageUrl: `${SITE_URL}${USER.avatar}`,
    pronouns: USER.pronouns,
    role: ROLE,
    summary: `${USER.fullName} is a full stack engineer based in ${LOCATION.label}${jobPhrase}. He builds web applications with ${CORE_STACK.slice(0, -1).join(", ")} and ${CORE_STACK.at(-1)}.`,
    aboutBullets: normalizeAbout(USER.about),
    location: LOCATION,
    job: job
      ? { title: job.title, company: job.company, companyUrl: job.website }
      : null,
    socials: SOCIAL_LINKS.map((link) => ({
      title: link.title.replace(/\s*\(.*\)$/, ""),
      handle: link.description,
      href: link.href,
    })),
  };
}

export function publicExperiences(): PublicExperience[] {
  return EXPERIENCES.flatMap((experience) =>
    experience.positions.map((position) => ({
      company: experience.companyName,
      title: position.title,
      employmentType: position.employmentType,
      period: formatPeriod(position.employmentPeriod),
      startIso: toIsoMonth(position.employmentPeriod.start),
      endIso: position.employmentPeriod.end
        ? toIsoMonth(position.employmentPeriod.end)
        : undefined,
      current: !position.employmentPeriod.end,
      bullets: bulletsToList(position.description),
      skills: position.skills ?? [],
    })),
  );
}

export function publicEducation(): PublicEducation[] {
  return EDUCATION.map((item) => {
    const [program, ...highlights] = bulletsToList(item.description);
    return {
      institution: item.title,
      program,
      period: formatPeriod(item.employmentPeriod),
      gpa: item.cgpa,
      highlights,
    };
  });
}

export function publicProjects(): PublicProject[] {
  return PROJECTS.map((project) => ({
    id: project.id,
    title: project.title,
    url: project.link,
    summary: project.summary,
    bullets: bulletsToList(project.description),
    skills: project.skills,
  }));
}

const SKILL_GROUPS: { title: string; categories: string[] }[] = [
  { title: "Languages", categories: ["Language"] },
  {
    title: "Frameworks & Libraries",
    categories: [
      "Framework",
      "Library",
      "UI Library",
      "Runtime Environment",
      "State Management",
    ],
  },
  {
    title: "Tools & Databases",
    categories: ["Database", "Containerization", "Version Control"],
  },
];

/** Groups SKILLS for display; each skill lands in the first matching group. */
export function skillGroups(): SkillGroup[] {
  const placed = new Set<string>();
  return SKILL_GROUPS.map((group) => {
    const skills = SKILLS.filter(
      (skill) =>
        !placed.has(skill.key) &&
        skill.categories.some((category) => group.categories.includes(category)),
    ).map((skill) => {
      placed.add(skill.key);
      return skill.title;
    });
    return { title: group.title, skills };
  }).filter((group) => group.skills.length > 0);
}

export function allSkillNames(): string[] {
  return SKILLS.map((skill) => skill.title);
}
