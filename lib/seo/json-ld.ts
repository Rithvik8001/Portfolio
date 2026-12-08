// JSON-LD graphs for each page. Built only from the public profile allowlist:
// no email, no street address, no /api/* URLs.

import { PAGE, SITE_URL, absoluteUrl, type PageMeta } from "@/constants/page-meta";
import { toPlainText } from "@/lib/profile/markdown";
import {
  allSkillNames,
  getPublicProfile,
  publicEducation,
  publicProjects,
} from "@/lib/profile/public-profile";
import { PROJECTS } from "@/constants/projects";

type JsonLdNode = Record<string, unknown>;

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const UNIVERSITY_URLS: Record<string, string> = {
  "Wichita State University": "https://www.wichita.edu",
};

/**
 * Serialize for a <script type="application/ld+json"> tag. Escapes characters
 * that could end the script element or confuse an HTML parser.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    // String patterns, not regex literals: minifiers inline these characters
    // raw, and a raw line separator inside a regex literal is a syntax error.
    .replaceAll(" ", "\\u2028")
    .replaceAll(" ", "\\u2029");
}

export function websiteNode(): JsonLdNode {
  const profile = getPublicProfile();
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: `${profile.name} — Portfolio`,
    inLanguage: "en",
    publisher: { "@id": PERSON_ID },
  };
}

export function personNode(): JsonLdNode {
  const profile = getPublicProfile();
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: profile.name,
    givenName: profile.givenName,
    familyName: profile.familyName,
    url: profile.url,
    image: profile.imageUrl,
    description: profile.summary,
    jobTitle: profile.job?.title ?? profile.role,
    worksFor: profile.job
      ? {
          "@type": "Organization",
          name: profile.job.company,
          url: profile.job.companyUrl,
        }
      : undefined,
    hasOccupation: {
      "@type": "Occupation",
      name: profile.role,
    },
    alumniOf: publicEducation().map((item) => ({
      "@type": "CollegeOrUniversity",
      name: item.institution,
      url: UNIVERSITY_URLS[item.institution],
    })),
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.location.locality,
      addressRegion: profile.location.region,
      addressCountry: profile.location.country,
    },
    knowsAbout: ["Full Stack Development", ...allSkillNames()],
    sameAs: profile.socials.map((social) => social.href),
  };
}

function webPageBase(page: PageMeta, type: string): JsonLdNode {
  const url = absoluteUrl(page.path);
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    dateCreated: page.created,
    dateModified: page.updated,
  };
}

function projectsNode(): JsonLdNode {
  const descriptions = new Map(
    PROJECTS.map((project) => [project.id, project.description]),
  );
  return {
    "@type": "ItemList",
    "@id": `${SITE_URL}/#projects`,
    name: "Projects",
    itemListElement: publicProjects().map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "CreativeWork",
        name: project.title,
        url: project.url,
        abstract: project.summary,
        description: toPlainText(descriptions.get(project.id)),
        keywords: project.skills.join(", "),
        creator: { "@id": PERSON_ID },
      },
    })),
  };
}

function graph(...nodes: JsonLdNode[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}

export function homePageGraph() {
  return graph(
    websiteNode(),
    personNode(),
    {
      ...webPageBase(PAGE.home, "ProfilePage"),
      mainEntity: { "@id": PERSON_ID },
      hasPart: { "@id": `${SITE_URL}/#projects` },
    },
    projectsNode(),
  );
}

export function aboutPageGraph() {
  return graph(websiteNode(), personNode(), {
    ...webPageBase(PAGE.about, "AboutPage"),
    about: { "@id": PERSON_ID },
    mainEntity: { "@id": PERSON_ID },
  });
}

export function rithixPageGraph() {
  return graph(websiteNode(), personNode(), {
    ...webPageBase(PAGE.rithix, "WebPage"),
    about: { "@id": PERSON_ID },
  });
}
