import inventory from "@/content/project-inventory.json";

/* Only systems that are running somewhere a visitor can see them are listed. */
export type Project = {
  name: string;
  slug: string;
  status: "Live";
  /** Where the live part runs, e.g. "Live chart on this site". */
  liveLabel: string;
  kicker: string;
  tagline: string;
  description: string;
  cadence: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  /** Route of the long-form research write-up, if there is one. */
  caseStudy: string;
  facts: [string, string][];
  steps: [string, string][];
  findings: string[];
  whyItMatters: string;
  whatILearned: string;
  limitations: string;
};

export const projects = inventory as Project[];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function projectHref(p: Pick<Project, "slug">) {
  return p.slug === "market-intelligence-system" ? "/lab/market-intelligence-system" : `/lab/projects/${p.slug}`;
}
