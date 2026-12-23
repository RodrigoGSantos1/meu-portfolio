import { useLocale, useTranslations } from "next-intl";
import { HeroOrb } from "@/components/3d/HeroOrb";
import { LineReveal } from "@/components/animations/LineReveal";
import { Magnetic } from "@/components/animations/Magnetic";
import { Reveal } from "@/components/animations/Reveal";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Button } from "@/components/ui/Button";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { profile } from "@/data/profile";
import type { Locale } from "@/i18n/routing";

const specialties = ["React", "Next.js", "React Native"];

export function Hero() {
  const t = useTranslations("hero");
  const locale = useLocale() as Locale;
  const title = t.raw("title") as string[];

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate overflow-x-clip"
    >
      {/* Column guides: a quiet nod to the 12-column grid the layout is built on. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(255_255_255/0.045)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_at_30%_40%,black,transparent_72%)] bg-[length:calc(100%/12)_100%]"
      />

      <div className="page-container relative flex min-h-[calc(100svh-4rem)] flex-col justify-center py-12 md:py-16">
        {/* One orb for every width: inline above the text on phones, behind the headline on desktop. */}
        <div className="pointer-events-none relative z-0 mx-auto -mb-8 w-[min(66vw,290px)] md:absolute md:top-1/2 md:right-[-14%] md:mb-0 md:w-[62%] md:max-w-[880px] md:-translate-y-1/2 lg:right-[-8%]">
          <HeroOrb />
        </div>

        <div className="relative z-10 max-w-[56rem]">
          <Reveal>
            <p className="label-mono flex flex-wrap items-center gap-x-3 gap-y-1">
              <span aria-hidden className="bg-lime h-px w-8" />
              {profile.role[locale]}
              <span aria-hidden className="text-line-strong">
                /
              </span>
              <span>{specialties.join(" · ")}</span>
            </p>
          </Reveal>

          <LineReveal
            id="hero-title"
            lines={title}
            accentLine={t.raw("accentLine") as number}
            className="display-mega mt-6"
            delay={0.1}
          />

          <Reveal delay={0.55}>
            <p className="lead mt-8 max-w-[34rem] md:max-w-[25rem] lg:max-w-[34rem]">
              {t("lead")}
            </p>
          </Reveal>

          <Reveal
            delay={0.65}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Magnetic className="sm:w-auto">
              <Button
                href="/#projects"
                size="lg"
                icon="arrow-down"
                className="w-full sm:w-auto"
              >
                {t("ctaProjects")}
              </Button>
            </Magnetic>
            <Magnetic className="sm:w-auto">
              <Button
                href="/#contact"
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
              >
                {t("ctaContact")}
              </Button>
            </Magnetic>
          </Reveal>

          <Reveal
            delay={0.75}
            className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8"
          >
            <ul className="flex items-center gap-6 text-sm">
              <li>
                <ExternalLink
                  href={profile.github.url}
                  className="link-underline text-ink hover:text-lime min-h-11 transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <BrandIcon id="github-social" size={18} />
                    GitHub
                  </span>
                </ExternalLink>
              </li>
              <li>
                <ExternalLink
                  href={profile.linkedin.url}
                  className="link-underline text-ink hover:text-lime min-h-11 transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <BrandIcon id="linkedin" size={18} />
                    LinkedIn
                  </span>
                </ExternalLink>
              </li>
            </ul>
            <AvailabilityBadge status={profile.availability} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
