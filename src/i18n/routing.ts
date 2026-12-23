import { defineRouting } from "next-intl/routing";

/**
 * Locales are the URL segments: /pt and /en.
 * `htmlLang` / `ogLocale` map them to the BCP-47 tags used by browsers and crawlers.
 */
export const routing = defineRouting({
  locales: ["pt", "en"],
  defaultLocale: "pt",
  localePrefix: "always",
});

export type Locale = (typeof routing.locales)[number];

export const localeMeta: Record<
  Locale,
  { htmlLang: string; ogLocale: string; label: string; name: string }
> = {
  pt: { htmlLang: "pt-BR", ogLocale: "pt_BR", label: "PT", name: "Português" },
  en: { htmlLang: "en", ogLocale: "en_US", label: "EN", name: "English" },
};

export function isLocale(value: string): value is Locale {
  return (routing.locales as readonly string[]).includes(value);
}
