import { ArrowUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { profile } from "@/data/profile";
import { Link } from "@/i18n/navigation";
import { getVisibleSections } from "@/lib/sections";
import { Year } from "./Year";

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const sections = getVisibleSections();

  return (
    <footer className="border-line border-t">
      <div className="page-container py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              translate="no"
              aria-label={tNav("home")}
              className="font-display text-3xl font-semibold tracking-tight"
            >
              {profile.initials}
              <span className="text-lime">/</span>
            </Link>
            <p className="text-muted mt-5 max-w-xs text-sm">{t("tagline")}</p>
          </div>

          <nav aria-label={t("navigation")} className="md:col-span-4">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-1">
              {sections.map((id) => (
                <li key={id}>
                  <Link
                    href={`/#${id}`}
                    className="link-underline text-muted hover:text-ink inline-flex min-h-11 items-center text-sm transition-colors"
                  >
                    {tNav(id)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="label-mono">{t("social")}</h2>
            <ul className="mt-4 flex flex-col gap-1">
              <li>
                <ExternalLink
                  href={profile.github.url}
                  className="link-underline text-muted hover:text-ink min-h-11 text-sm transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <BrandIcon id="github-social" size={16} />
                    GitHub
                  </span>
                </ExternalLink>
              </li>
              <li>
                <ExternalLink
                  href={profile.linkedin.url}
                  className="link-underline text-muted hover:text-ink min-h-11 text-sm transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <BrandIcon id="linkedin" size={16} />
                    LinkedIn
                  </span>
                </ExternalLink>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-line text-muted mt-14 flex flex-col gap-4 border-t pt-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <Year /> {profile.name}. {t("rights")}
          </p>
          <p className="hidden md:block">{t("builtWith")}</p>
          <a
            href="#top"
            className="group text-ink hover:text-lime inline-flex min-h-11 items-center gap-2 transition-colors"
          >
            {t("backToTop")}
            <ArrowUp
              aria-hidden
              className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
