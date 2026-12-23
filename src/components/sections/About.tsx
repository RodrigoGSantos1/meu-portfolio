import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Parallax } from "@/components/animations/Parallax";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/animations/Reveal";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { profile } from "@/data/profile";
import type { Locale } from "@/i18n/routing";

function Portrait() {
  const t = useTranslations("about");
  const locale = useLocale() as Locale;

  return (
    <div className="border-line bg-surface relative aspect-[4/5] w-full overflow-hidden rounded-lg border">
      {profile.photo ? (
        <Image
          src={profile.photo.src}
          width={profile.photo.width}
          height={profile.photo.height}
          alt={profile.photo.alt[locale]}
          sizes="(min-width: 1024px) 40vw, 90vw"
          className="size-full object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={t("photoAlt")}
          className="relative grid size-full place-items-center"
        >
          <svg
            aria-hidden
            className="text-line absolute inset-0 size-full"
            preserveAspectRatio="none"
          >
            <defs>
              <pattern
                id="portrait-hatch"
                width="14"
                height="14"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
              >
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="14"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#portrait-hatch)" />
          </svg>
          <span className="font-display text-ink/90 relative text-[clamp(5rem,12vw,9rem)] font-medium tracking-tighter">
            {profile.initials}
            <span className="text-lime">/</span>
          </span>
          <span className="label-mono absolute inset-x-4 bottom-4 text-center normal-case">
            {t("photoPlaceholder")}
          </span>
        </div>
      )}
    </div>
  );
}

function ListBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <StaggerItem>
      <h3 className="label-mono border-line border-b pb-4 !font-normal">
        {title}
      </h3>
      <ul>
        {items.map((item, index) => (
          <li
            key={item}
            className="border-line flex gap-4 border-b py-4 text-[0.9375rem]"
          >
            <span aria-hidden className="label-mono text-lime pt-0.5">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </StaggerItem>
  );
}

export function About() {
  const t = useTranslations("about");
  const locale = useLocale() as Locale;
  const summary = t.raw("summary") as string[];

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="section-y border-line scroll-mt-16 border-t"
    >
      <div className="page-container">
        <SectionHeader id="about" eyebrow={t("eyebrow")} title={t("title")} />

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <Reveal className="space-y-6">
              {summary.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-ink/90 text-lg leading-relaxed md:text-xl"
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <Reveal as="dl" className="border-line mt-12 border-t">
              <div className="border-line grid grid-cols-[8.5rem_1fr] gap-4 border-b py-4 text-sm">
                <dt className="label-mono pt-0.5">{t("details.location")}</dt>
                <dd>{profile.location[locale]}</dd>
              </div>
              <div className="border-line grid grid-cols-[8.5rem_1fr] gap-4 border-b py-4 text-sm">
                <dt className="label-mono pt-0.5">
                  {t("details.availability")}
                </dt>
                <dd>
                  <AvailabilityBadge
                    status={profile.availability}
                    className="text-ink"
                  />
                </dd>
              </div>
              <div className="border-line grid grid-cols-[8.5rem_1fr] gap-4 border-b py-4 text-sm">
                <dt className="label-mono pt-0.5">{t("details.focus")}</dt>
                <dd>{t("details.focusValue")}</dd>
              </div>
            </Reveal>

            <Reveal className="mt-12">
              <h3 className="label-mono !font-normal">
                {t("trajectoryTitle")}
              </h3>
              <p className="text-muted mt-4 max-w-xl">{t("trajectory")}</p>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <Parallax distance={36}>
              <Reveal>
                <Portrait />
              </Reveal>
            </Parallax>
          </div>
        </div>

        <StaggerGroup className="mt-24 grid gap-12 md:grid-cols-3 md:gap-8">
          <ListBlock
            title={t("specialtiesTitle")}
            items={t.raw("specialties") as string[]}
          />
          <ListBlock
            title={t("resultsTitle")}
            items={t.raw("results") as string[]}
          />
          <ListBlock
            title={t("domainsTitle")}
            items={t.raw("domains") as string[]}
          />
        </StaggerGroup>
      </div>
    </section>
  );
}
