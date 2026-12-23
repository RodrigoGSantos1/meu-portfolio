import type { Profile } from "@/types/content";

/**
 * SINGLE SOURCE OF TRUTH for personal information.
 * Source: LinkedIn (linkedin.com/in/dev-rodrigo-guedes-dos-santos) and GitHub (RodrigoGSantos1).
 *  - name / initials: shown in the header, hero, footer and metadata
 *  - email / github / linkedin: shown in hero, contact and footer
 *  - availability: "available" | "limited" | "unavailable" (drives the hero/about indicator)
 *  - photo: file lives in /public
 */
export const profile: Profile = {
  name: "Rodrigo Guedes dos Santos",
  initials: "RG",
  role: { pt: "Desenvolvedor Front-end", en: "Front-end Developer" },
  location: { pt: "São Paulo, Brasil", en: "São Paulo, Brazil" },
  email: "rodrigo.guantos@gmail.com",
  github: {
    url: "https://github.com/RodrigoGSantos1",
    handle: "RodrigoGSantos1",
  },
  linkedin: {
    url: "https://www.linkedin.com/in/dev-rodrigo-guedes-dos-santos",
    handle: "dev-rodrigo-guedes-dos-santos",
  },
  availability: "available",
  photo: {
    src: "/rodrigo.jpg",
    width: 460,
    height: 460,
    alt: {
      pt: "Retrato de Rodrigo Guedes dos Santos",
      en: "Portrait of Rodrigo Guedes dos Santos",
    },
  },
  placeholder: false,
};

/** Published address of the portfolio. */
export const PRODUCTION_URL = "https://meu-portfolio-ruby-zeta.vercel.app";

/**
 * Site origin. NEXT_PUBLIC_SITE_URL wins (use it for a custom domain); then the
 * Vercel production domain; production builds fall back to PRODUCTION_URL and
 * local development to http://localhost:3000.
 */
export function siteUrl(): string {
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const fallback =
    process.env.NODE_ENV === "production"
      ? PRODUCTION_URL
      : "http://localhost:3000";
  const origin =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (vercel ? `https://${vercel}` : fallback);
  return origin.replace(/\/$/, "");
}
