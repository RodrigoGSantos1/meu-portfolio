import type { Metadata } from "next";
import { getPathname } from "@/i18n/navigation";
import { localeMeta, routing, type Locale } from "@/i18n/routing";
import { siteUrl } from "@/data/profile";

type AppHref = Parameters<typeof getPathname>[0]["href"];

function absolute(locale: Locale, href: AppHref): string {
  const path = getPathname({ locale, href });
  // The home page canonical has no trailing slash noise: "/pt" not "/pt/".
  return `${siteUrl()}${path === "/" ? "" : path}`;
}

/**
 * Canonical + hreflang alternates for one page in every supported locale.
 * `href` is the locale-agnostic route, e.g. "/" or "/projects/my-slug".
 */
export function buildAlternates(
  locale: Locale,
  href: AppHref,
): NonNullable<Metadata["alternates"]> {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) {
    languages[localeMeta[l].htmlLang] = absolute(l, href);
  }
  languages["x-default"] = absolute(routing.defaultLocale, href);
  return { canonical: absolute(locale, href), languages };
}

export function absoluteUrl(locale: Locale, href: AppHref): string {
  return absolute(locale, href);
}
