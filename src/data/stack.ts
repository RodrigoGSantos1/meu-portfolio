import type { Tech, TechCategoryId, TechId } from "@/types/content";

/**
 * Technology catalogue. `core: true` marks the primary stack; the rest is complementary.
 * No proficiency levels are stored on purpose.
 */
export const techs: Tech[] = [
  { id: "react", name: "React", category: "frontend", core: true },
  { id: "nextjs", name: "Next.js", category: "frontend", core: true },
  {
    id: "react-native",
    name: "React Native",
    category: "frontend",
    core: true,
  },
  { id: "typescript", name: "TypeScript", category: "frontend", core: true },
  { id: "javascript", name: "JavaScript", category: "frontend", core: true },
  { id: "tailwind", name: "Tailwind CSS", category: "styling", core: false },
  { id: "css-modules", name: "CSS Modules", category: "styling", core: false },
  {
    id: "styled-components",
    name: "Styled Components",
    category: "styling",
    core: false,
  },
  { id: "git", name: "Git", category: "tools", core: false },
  { id: "github", name: "GitHub", category: "tools", core: false },
  { id: "figma", name: "Figma", category: "tools", core: false },
  { id: "nodejs", name: "Node.js", category: "tools", core: false },
  { id: "rest-api", name: "REST APIs", category: "tools", core: false },
];

export const techCategories: TechCategoryId[] = [
  "frontend",
  "styling",
  "tools",
];

const byId = new Map<TechId, Tech>(techs.map((tech) => [tech.id, tech]));

export function getTech(id: TechId): Tech {
  const tech = byId.get(id);
  if (!tech) throw new Error(`Unknown tech id: ${id}`);
  return tech;
}
