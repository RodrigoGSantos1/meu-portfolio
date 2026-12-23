import {
  siCssmodules,
  siFigma,
  siGit,
  siGithub,
  siJavascript,
  siNextdotjs,
  siNodedotjs,
  siReact,
  siStyledcomponents,
  siTailwindcss,
  siTypescript,
} from "simple-icons";
import type { TechId } from "@/types/content";

export type BrandIconId = TechId | "linkedin" | "github-social";

const linkedinPath =
  "M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z";

const filled: Partial<Record<BrandIconId, string>> = {
  react: siReact.path,
  nextjs: siNextdotjs.path,
  typescript: siTypescript.path,
  javascript: siJavascript.path,
  tailwind: siTailwindcss.path,
  "css-modules": siCssmodules.path,
  "styled-components": siStyledcomponents.path,
  git: siGit.path,
  github: siGithub.path,
  "github-social": siGithub.path,
  figma: siFigma.path,
  nodejs: siNodedotjs.path,
  linkedin: linkedinPath,
};

/**
 * Monochrome brand glyphs that follow `currentColor`, so every icon shares one weight and one hover colour.
 * React Native and REST APIs have no official glyph, so they are drawn on the same 24px grid.
 */
export function BrandIcon({
  id,
  className,
  size = 24,
}: {
  id: BrandIconId;
  className?: string;
  size?: number;
}) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    className,
    "aria-hidden": true,
    focusable: false,
  } as const;

  if (id === "react-native") {
    return (
      <svg {...common} fill="currentColor">
        <rect
          x="6.5"
          y="0.75"
          width="11"
          height="22.5"
          rx="2.6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <g transform="translate(7.4 8.4) scale(0.4)">
          <path d={siReact.path} />
        </g>
        <path
          d="M10.5 3.2h3"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (id === "rest-api") {
    return (
      <svg
        {...common}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3.5 8h14M14 4.5 17.5 8 14 11.5" />
        <path d="M20.5 16h-14M10 12.5 6.5 16 10 19.5" />
      </svg>
    );
  }

  return (
    <svg {...common} fill="currentColor">
      <path d={filled[id]} />
    </svg>
  );
}
