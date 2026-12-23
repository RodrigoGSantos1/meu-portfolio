import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { localeMeta, routing } from "@/i18n/routing";
import { absoluteUrl } from "@/lib/seo";

/** Every page in every locale, each entry listing its translations for hreflang. */
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    ...projects.map((project) => `/projects/${project.slug}`),
  ];

  return routes.flatMap((route) =>
    routing.locales.map((locale) => ({
      url: absoluteUrl(locale, route),
      changeFrequency:
        route === "/" ? ("monthly" as const) : ("yearly" as const),
      priority: route === "/" ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((l) => [
            localeMeta[l].htmlLang,
            absoluteUrl(l, route),
          ]),
        ),
      },
    })),
  );
}
