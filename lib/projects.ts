import { readFileSync } from "node:fs";
import path from "node:path";
import inventory from "@/content/project-inventory.json";
import type { NeerData } from "@/lib/neer";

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

const pct = (share: number) => `${Math.round(share * 100)}%`;

/*
  The SGD-NEER facts come from public/data/sgd-neer.json, which the sync bot refreshes every
  weekday and each refresh redeploys the site, so the page never drifts from the model.
  Server-only: this module reads from disk at build time.
*/
function neerFacts(fallback: [string, string][]): [string, string][] {
  try {
    const data = JSON.parse(readFileSync(path.join(process.cwd(), "public/data/sgd-neer.json"), "utf8")) as NeerData;
    const check = data.meta.python_check;
    const asOf = new Date(`${data.meta.last_date}T00:00:00Z`).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC"
    });
    return [
      [String(data.weights.currencies.length), "currencies in the inferred basket"],
      [data.fit.full_r2.toFixed(2), "R² of the basket against weekly SGD moves"],
      [
        `${pct(check.assumed.share_outside_band)} → ${pct(check.inferred_rolling.share_outside_band)}`,
        `days outside a ±2% band: hand-set weights vs inferred (data to ${asOf})`
      ]
    ];
  } catch {
    return fallback;
  }
}

export const projects = (inventory as Project[]).map((p) =>
  p.slug === "sgd-neer-shadow-model" ? { ...p, facts: neerFacts(p.facts) } : p
);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function projectHref(p: Pick<Project, "slug">) {
  return p.slug === "market-intelligence-system" ? "/lab/market-intelligence-system" : `/lab/projects/${p.slug}`;
}
