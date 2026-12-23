import { useLocale, useTranslations } from "next-intl";
import { StaggerGroup, StaggerItem } from "@/components/animations/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PlaceholderTag } from "@/components/ui/Tag";
import { education } from "@/data/education";
import type { Locale } from "@/i18n/routing";

export function Education() {
  const t = useTranslations("education");
  const locale = useLocale() as Locale;

  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="section-y border-line scroll-mt-16 border-t"
    >
      <div className="page-container">
        <SectionHeader
          id="education"
          eyebrow={t("eyebrow")}
          title={t("title")}
        />

        <StaggerGroup as="ul" className="border-line mt-16 border-t">
          {education.map((item) => (
            <StaggerItem
              as="li"
              key={item.id}
              className="group border-line grid gap-2 border-b py-6 transition-colors duration-300 hover:bg-white/[0.02] md:grid-cols-12 md:items-baseline md:gap-8"
            >
              <p className="label-mono md:col-span-3">
                {t(`kinds.${item.kind}`)}
              </p>
              <div className="md:col-span-6">
                <h3 className="font-display group-hover:text-lime text-xl tracking-tight transition-colors duration-300 md:text-2xl">
                  {item.title[locale]}
                </h3>
                <p className="text-muted mt-1">{item.institution}</p>
              </div>
              <div className="flex items-center gap-3 md:col-span-3 md:justify-end">
                {item.start || item.end ? (
                  <p className="label-mono">
                    {item.start}
                    {item.start && item.end ? (
                      <span aria-hidden> — </span>
                    ) : null}
                    {item.end}
                  </p>
                ) : null}
                {item.placeholder ? <PlaceholderTag /> : null}
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
