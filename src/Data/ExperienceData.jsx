import { contentData } from "@data/Data.json";

const { systemsLimited, upwork, bitbash } = contentData;

// Newest first
export const experience = [
  {
    ...systemsLimited,
    highlights: systemsLimited.achievements ?? [],
    tags: [...systemsLimited.projects, "React", "TanStack Query", "JWT", "GraphQL"],
  },
  {
    ...upwork,
    highlights: upwork.achievements ?? [],
    tags: ["Python", "Selenium", "Pycord", "API Integration", "Data Mining", "React", "Node.js", "OAuth2", "Airtable API"],
  },
  {
    ...bitbash,
    highlights: bitbash.achievements,
    tags: ["Python", "JavaScript", "React", "Selenium", "APIs"],
  },
];
