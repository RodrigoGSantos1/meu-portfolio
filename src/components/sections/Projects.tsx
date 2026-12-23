import { useLocale, useTranslations } from "next-intl";
import { DeviceMockup } from "@/components/projects/Mockups";
import {
  ProjectsBrowser,
  type ProjectCardItem,
} from "@/components/projects/ProjectsBrowser";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { projectCategories, projects } from "@/data/projects";
import { getTech } from "@/data/stack";
import type { Locale } from "@/i18n/routing";

export function Projects() {
  const t = useTranslations("projects");
  const locale = useLocale() as Locale;

  const items: ProjectCardItem[] = projects.map((project) => ({
    slug: project.slug,
    category: project.category,
    title: project.title[locale],
    summary: project.summary[locale],
    problem: project.problem?.[locale],
    technologies: project.technologies.map((id) => getTech(id).name),
    demoUrl: project.demoUrl,
    repoUrl: project.repoUrl,
    placeholder: project.placeholder,
    mockup: (
      <DeviceMockup
        device={project.device}
        variant={project.gallery[0]}
        className={project.device === "phone" ? "max-w-[11rem]" : undefined}
      />
    ),
  }));

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="section-y border-line scroll-mt-16 border-t"
    >
      <div className="page-container">
        <SectionHeader
          id="projects"
          eyebrow={t("eyebrow")}
          title={t("title")}
          intro={t("intro")}
        />
        <div className="mt-14">
          <ProjectsBrowser items={items} categories={projectCategories} />
        </div>
      </div>
    </section>
  );
}
