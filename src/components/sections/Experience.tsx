import { useFormatter, useLocale, useTranslations } from "next-intl";
import { Reveal } from "@/components/animations/Reveal";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PlaceholderTag, Tag } from "@/components/ui/Tag";
import { jobs } from "@/data/experience";
import { getTech } from "@/data/stack";
import type { Locale } from "@/i18n/routing";
import { Timeline } from "./Timeline";

export function Experience() {
  const t = useTranslations("experience");
  const tCommon = useTranslations("common");
  const format = useFormatter();
  const locale = useLocale() as Locale;

  // Fixed UTC noon avoids any timezone drift between server and browser.
  const month = (value: string) =>
    format.dateTime(new Date(`${value}-15T12:00:00Z`), {
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    });

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="section-y border-line scroll-mt-16 border-t"
    >
      <div className="page-container">
        <SectionHeader
          id="experience"
          eyebrow={t("eyebrow")}
          title={t("title")}
          intro={t("intro")}
        />

        <div className="mt-16 lg:ml-[calc(100%/12*3)]">
          <Timeline>
            <ol className="space-y-16">
              {jobs.map((job) => (
                <Reveal as="li" key={job.id} className="relative">
                  <span
                    aria-hidden
                    className="border-lime bg-canvas absolute top-2 -left-8 size-[9px] -translate-x-1/2 rounded-full border md:-left-12"
                  />
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <p className="label-mono">
                      <time dateTime={job.start}>{month(job.start)}</time>
                      <span aria-hidden> — </span>
                      <span className="sr-only"> {tCommon("to")} </span>
                      {job.end ? (
                        <time dateTime={job.end}>{month(job.end)}</time>
                      ) : (
                        <span>{tCommon("present")}</span>
                      )}
                    </p>
                    {job.placeholder ? <PlaceholderTag /> : null}
                  </div>
                  <h3 className="display-md mt-3">{job.role[locale]}</h3>
                  <p className="text-lime mt-1 text-lg">{job.company}</p>
                  <p className="text-muted mt-4 max-w-2xl">
                    {job.description[locale]}
                  </p>

                  <div className="mt-6 grid gap-8 md:grid-cols-2">
                    <div>
                      <h4 className="label-mono border-line border-b pb-3 !font-normal">
                        {t("responsibilities")}
                      </h4>
                      <ul className="text-ink/85 mt-3 space-y-2 text-[0.9375rem]">
                        {job.responsibilities[locale].map((item) => (
                          <li key={item} className="flex gap-3">
                            <span
                              aria-hidden
                              className="bg-lime mt-2.5 h-px w-3 shrink-0"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="label-mono border-line border-b pb-3 !font-normal">
                        {t("technologies")}
                      </h4>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {job.technologies.map((id) => (
                          <li key={id}>
                            <Tag className="gap-2 py-1.5">
                              <BrandIcon id={id} size={14} />
                              {getTech(id).name}
                            </Tag>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ol>
          </Timeline>
        </div>
      </div>
    </section>
  );
}
