import type { Metadata } from "next";
import { ResearchCaseStudyView } from "@/components/ResearchCaseStudyView";
import { RESEARCH_CASE_STUDIES } from "@/lib/archive-data";

const study = RESEARCH_CASE_STUDIES["sgd-neer"];

export const metadata: Metadata = {
  title: "SGD-NEER Case Study",
  description: study.shortDescription
};

export default function SgdNeerCaseStudyPage() {
  return <ResearchCaseStudyView study={study} />;
}
