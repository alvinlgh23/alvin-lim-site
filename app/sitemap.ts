import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

/* Every public page: add new ones here. /card is left out on purpose, it is noindex. */
const PAGES = [
  "/",
  "/research",
  "/research/sgd-neer",
  "/research/markets",
  "/research/semiconductors",
  "/research/macro",
  "/lab",
  "/lab/market-intelligence-system",
  "/journey",
  "/archive",
  "/archive/education",
  "/archive/campus-election",
  "/archive/behind-the-scenes",
  "/archive/elsewhere",
  "/now",
  "/contact",
  "/thoughts"
];

export default function sitemap(): MetadataRoute.Sitemap {
  // The Market Intelligence System has its own page, listed above.
  const projectPages = projects.filter((p) => p.slug !== "market-intelligence-system").map((p) => `/lab/projects/${p.slug}`);
  return [...PAGES, ...projectPages].map((path) => ({ url: `${SITE_URL}${path}` }));
}
