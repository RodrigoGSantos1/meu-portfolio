import type { Locale } from "@/i18n/routing";

/** A value written once per supported locale. */
export type Localized<T> = Record<Locale, T>;

export type TechId =
  | "react"
  | "nextjs"
  | "react-native"
  | "typescript"
  | "javascript"
  | "tailwind"
  | "css-modules"
  | "styled-components"
  | "git"
  | "github"
  | "figma"
  | "nodejs"
  | "rest-api";

export type TechCategoryId = "frontend" | "styling" | "tools";

export type Tech = {
  id: TechId;
  name: string;
  category: TechCategoryId;
  /** Core = the stack the developer lists as primary. Everything else is complementary. */
  core: boolean;
};

export type Availability = "available" | "limited" | "unavailable";

export type Profile = {
  name: string;
  initials: string;
  role: Localized<string>;
  location: Localized<string>;
  email: string;
  github: { url: string; handle: string };
  linkedin: { url: string; handle: string };
  availability: Availability;
  /** Set a real photo to replace the monogram placeholder. File lives in /public. */
  photo: {
    src: string;
    width: number;
    height: number;
    alt: Localized<string>;
  } | null;
  /** Content flagged as placeholder renders a visible "placeholder" tag. */
  placeholder: boolean;
};

export type ProjectCategory = "web" | "mobile" | "landing" | "experiment";

export type MockupVariant = "dashboard" | "landing" | "list" | "chart" | "form";

export type Project = {
  slug: string;
  category: ProjectCategory;
  /** Four-digit year as text. Optional until the real value is known. */
  year?: string;
  placeholder: boolean;
  title: Localized<string>;
  summary: Localized<string>;
  /** Optional. When missing, the card and case study simply skip the block. */
  problem?: Localized<string>;
  role: Localized<string>;
  overview: Localized<string>;
  /** Narrative blocks are optional: only write what is true and known. Missing ones are not rendered. */
  context?: Localized<string>;
  challenge?: Localized<string>;
  solution?: Localized<string>;
  decisions?: Localized<{ title: string; body: string }[]>;
  features: Localized<string[]>;
  technologies: TechId[];
  demoUrl?: string;
  repoUrl?: string;
  /** Primary mockup frame. Mobile apps use a smartphone. */
  device: "browser" | "phone";
  /** Optional real cover image. Falls back to the generated mockup. */
  cover?: {
    src: string;
    width: number;
    height: number;
    alt: Localized<string>;
  };
  /**
   * Real screenshots, possibly hosted externally (host must be allowed in next.config.ts).
   * The gallery section is only rendered when this has at least one item.
   */
  screenshots?: {
    src: string;
    width: number;
    height: number;
    alt: Localized<string>;
    caption?: Localized<string>;
  }[];
  /** Mockup variants. The first one is the illustration shown at the top of the case study. */
  gallery: MockupVariant[];
};

export type Job = {
  id: string;
  placeholder: boolean;
  company: string;
  role: Localized<string>;
  /** ISO year-month, e.g. "2024-03". `end: null` means current. */
  start: string;
  end: string | null;
  description: Localized<string>;
  responsibilities: Localized<string[]>;
  technologies: TechId[];
};

export type EducationItem = {
  id: string;
  placeholder: boolean;
  kind: "degree" | "course" | "certification" | "specialization";
  institution: string;
  title: Localized<string>;
  /** Four-digit years as text. */
  start?: string;
  end?: string;
};
