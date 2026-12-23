import { education } from "@/data/education";
import { jobs } from "@/data/experience";

export type SectionId =
  "about" | "stack" | "projects" | "experience" | "education" | "contact";

/**
 * Sections in page order. Experience and education drop out (together with their
 * navigation links) when their data array is empty.
 */
export function getVisibleSections(): SectionId[] {
  const sections: SectionId[] = ["about", "stack", "projects"];
  if (jobs.length > 0) sections.push("experience");
  if (education.length > 0) sections.push("education");
  sections.push("contact");
  return sections;
}
