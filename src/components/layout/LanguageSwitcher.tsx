"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { localeMeta, routing } from "@/i18n/routing";
import { cn } from "@/lib/cn";

/**
 * PT / EN switch. Plain links to the same route in the other locale, so the current page is
 * preserved, the URL changes, and it works as a crawlable link as well.
 */
export function LanguageSwitcher({ className }: { className?: string }) {
  const t = useTranslations("language");
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <div
      role="group"
      aria-label={t("label")}
      className={cn(
        "border-line inline-flex items-center rounded-md border p-0.5",
        className,
      )}
    >
      {routing.locales.map((code) => {
        const active = code === locale;
        return (
          <Link
            key={code}
            href={pathname}
            locale={code}
            scroll={false}
            lang={localeMeta[code].htmlLang}
            hrefLang={localeMeta[code].htmlLang}
            aria-label={t("switchTo", { language: localeMeta[code].name })}
            aria-current={active ? "true" : undefined}
            className={cn(
              "grid min-h-10 min-w-10 place-items-center rounded-sm px-2 font-mono text-xs tracking-wider transition-colors duration-200",
              active ? "bg-lime text-canvas" : "text-muted hover:text-ink",
            )}
          >
            {localeMeta[code].label}
          </Link>
        );
      })}
    </div>
  );
}
