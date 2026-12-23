import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Parallax } from "@/components/animations/Parallax";
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/components/animations/Reveal";
import { DeviceMockup } from "@/components/projects/Mockups";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Button } from "@/components/ui/Button";
import { PlaceholderTag, Tag } from "@/components/ui/Tag";
import { profile } from "@/data/profile";
import { getAdjacentProjects, getProject, projects } from "@/data/projects";
import { getTech } from "@/data/stack";
import { Link } from "@/i18n/navigation";
import { localeMeta, routing } from "@/i18n/routing";
import { absoluteUrl, buildAlternates } from "@/lib/seo";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    projects.map((project) => ({ locale, slug: project.slug })),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!hasLocale(routing.locales, locale) || !project) return {};
  const t = await getTranslations({ locale, namespace: "metadata" });
  const title = project.title[locale];
  const description = `${t("projectsDescription", { title })} ${project.summary[locale]}`;
  const ogImage = {
    url: absoluteUrl(locale, "/opengraph-image"),
    width: 1200,
    height: 630,
    alt: `${title} | ${profile.name}`,
  };

  return {
    title,
    description,
    alternates: buildAlternates(locale, `/projects/${slug}`),
    openGraph: {
      type: "article",
      title: `${title} | ${profile.name}`,
      description,
      locale: localeMeta[locale].ogLocale,
      url: absoluteUrl(locale, `/projects/${slug}`),
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${profile.name}`,
      description,
      images: [ogImage.url],
    },
  };
}

export default function ProjectPage({
  params,
}: PageProps<"/[locale]/projects/[slug]">) {
  // `params` is URL data: it is awaited inside the Suspense boundary so the shell stays shareable.
  return (
    <Suspense fallback={<ProjectSkeleton />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}

function ProjectSkeleton() {
  return (
    <main id="main" tabIndex={-1} aria-busy="true" className="outline-none">
      <div className="page-container pt-10 pb-24 md:pt-16 md:pb-32">
        <div className="bg-surface h-11 w-32 rounded-md" />
        <div className="bg-surface mt-10 h-4 w-40 rounded-sm" />
        <div className="bg-surface mt-6 h-24 max-w-3xl rounded-lg md:h-40" />
        <div className="bg-surface mt-10 aspect-[16/9] rounded-xl" />
      </div>
    </main>
  );
}

async function ProjectContent({
  params,
}: {
  params: PageProps<"/[locale]/projects/[slug]">["params"];
}) {
  const { locale, slug } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const project = getProject(slug);
  if (!project) notFound();
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "project" });
  const tProjects = await getTranslations({ locale, namespace: "projects" });
  const title = project.title[locale];
  const { prev, next } = getAdjacentProjects(slug);
  const [lead] = project.gallery;
  const screenshots = project.screenshots ?? [];

  // Narrative blocks are optional; only the ones that exist get rendered and numbered.
  const numbered = [
    {
      id: "overview",
      heading: t("sections.overview"),
      body: project.overview[locale],
    },
    project.context && {
      id: "context",
      heading: t("sections.context"),
      body: project.context[locale],
    },
    project.challenge && {
      id: "challenge",
      heading: t("sections.challenge"),
      body: project.challenge[locale],
    },
    project.solution && {
      id: "solution",
      heading: t("sections.solution"),
      body: project.solution[locale],
    },
  ].filter((section) => Boolean(section)) as {
    id: string;
    heading: string;
    body: string;
  }[];
  const decisions = project.decisions?.[locale] ?? [];
  const pad = (value: number) => String(value).padStart(2, "0");
  const decisionsNumber = numbered.length + 1;
  const featuresNumber = decisionsNumber + (decisions.length > 0 ? 1 : 0);
  const technologiesNumber = featuresNumber + 1;

  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <article
        aria-labelledby="project-title"
        className="pt-10 pb-24 md:pt-16 md:pb-32"
      >
        <div className="page-container">
          <nav aria-label={t("breadcrumb")}>
            <Link
              href="/#projects"
              className="group text-muted hover:text-lime inline-flex min-h-11 items-center gap-2 text-sm transition-colors"
            >
              <ArrowLeft
                aria-hidden
                className="size-4 transition-transform duration-300 group-hover:-translate-x-1"
              />
              {t("back")}
            </Link>
          </nav>

          <header className="mt-8 max-w-4xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="label-mono text-lime">
                {tProjects(`categories.${project.category}`)}
              </span>
              {project.placeholder ? <PlaceholderTag /> : null}
            </div>
            <Reveal>
              <h1 id="project-title" className="display-xl mt-5">
                {title}
              </h1>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="lead mt-6 max-w-2xl">{project.summary[locale]}</p>
            </Reveal>
          </header>

          <Reveal delay={0.12} className="mt-12">
            <div className="border-line bg-surface overflow-hidden rounded-xl border p-6 sm:p-12">
              {project.cover ? (
                <Image
                  src={project.cover.src}
                  width={project.cover.width}
                  height={project.cover.height}
                  alt={project.cover.alt[locale]}
                  priority
                  sizes="(min-width: 1280px) 1100px, 92vw"
                  className="h-auto w-full rounded-lg"
                />
              ) : (
                <Parallax distance={24}>
                  <DeviceMockup
                    device={project.device}
                    variant={lead}
                    label={t("mockupAlt", { title })}
                    className={
                      project.device === "phone"
                        ? "max-w-[14rem]"
                        : "mx-auto max-w-4xl"
                    }
                  />
                </Parallax>
              )}
            </div>
            {project.cover ? null : (
              <p className="label-mono mt-4 normal-case">{t("mockupNote")}</p>
            )}
          </Reveal>

          <div className="mt-20 grid gap-14 lg:grid-cols-12 lg:gap-10">
            <aside
              aria-label={t("meta.links")}
              className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start"
            >
              <dl className="border-line border-t">
                <div className="border-line border-b py-5">
                  <dt className="label-mono">{t("meta.category")}</dt>
                  <dd className="mt-2">
                    {tProjects(`categories.${project.category}`)}
                  </dd>
                </div>
                <div className="border-line border-b py-5">
                  <dt className="label-mono">{t("meta.role")}</dt>
                  <dd className="mt-2">{project.role[locale]}</dd>
                </div>
                {project.year ? (
                  <div className="border-line border-b py-5">
                    <dt className="label-mono">{t("meta.year")}</dt>
                    <dd className="mt-2">{project.year}</dd>
                  </div>
                ) : null}
                <div className="border-line border-b py-5">
                  <dt className="label-mono">{t("meta.stack")}</dt>
                  <dd className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map((id) => (
                      <Tag key={id}>{getTech(id).name}</Tag>
                    ))}
                  </dd>
                </div>
                <div className="border-line border-b py-5">
                  <dt className="label-mono">{t("meta.links")}</dt>
                  <dd className="mt-3 flex flex-col items-start gap-1">
                    {project.demoUrl ? (
                      <Button
                        href={project.demoUrl}
                        external
                        variant="ghost"
                        icon="arrow-up-right"
                        className="!px-0"
                      >
                        {t("demo")}
                      </Button>
                    ) : null}
                    {project.repoUrl ? (
                      <Button
                        href={project.repoUrl}
                        external
                        variant="ghost"
                        icon="arrow-up-right"
                        className="!px-0"
                      >
                        {t("repo")}
                      </Button>
                    ) : null}
                  </dd>
                </div>
              </dl>
            </aside>

            <div className="lg:col-span-7 lg:col-start-6">
              {project.placeholder ? (
                <p className="border-violet/60 text-muted mb-10 rounded-md border border-dashed p-4 text-sm">
                  {t("placeholderNote")}
                </p>
              ) : null}

              <div className="space-y-16">
                {numbered.map((section, index) => (
                  <Reveal
                    as="section"
                    key={section.id}
                    className="grid gap-4 sm:grid-cols-[3.5rem_1fr]"
                  >
                    <p aria-hidden className="label-mono text-lime pt-2">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <div>
                      <h2 className="display-md">{section.heading}</h2>
                      <p className="text-ink/85 mt-4 text-[1.0625rem] leading-relaxed">
                        {section.body}
                      </p>
                    </div>
                  </Reveal>
                ))}

                {decisions.length > 0 ? (
                  <Reveal
                    as="section"
                    className="grid gap-4 sm:grid-cols-[3.5rem_1fr]"
                  >
                    <p aria-hidden className="label-mono text-lime pt-2">
                      {pad(decisionsNumber)}
                    </p>
                    <div>
                      <h2 className="display-md">{t("sections.decisions")}</h2>
                      <ul className="border-line mt-5 border-t">
                        {decisions.map((decision) => (
                          <li
                            key={decision.title}
                            className="border-line border-b py-5"
                          >
                            <h3 className="font-display text-lg tracking-tight">
                              {decision.title}
                            </h3>
                            <p className="text-muted mt-2">{decision.body}</p>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                ) : null}

                <Reveal
                  as="section"
                  className="grid gap-4 sm:grid-cols-[3.5rem_1fr]"
                >
                  <p aria-hidden className="label-mono text-lime pt-2">
                    {pad(featuresNumber)}
                  </p>
                  <div>
                    <h2 className="display-md">{t("sections.features")}</h2>
                    <ul className="border-line mt-5 border-t">
                      {project.features[locale].map((feature, index) => (
                        <li
                          key={feature}
                          className="border-line flex gap-4 border-b py-4"
                        >
                          <span
                            aria-hidden
                            className="label-mono text-lime pt-0.5"
                          >
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>

                <Reveal
                  as="section"
                  className="grid gap-4 sm:grid-cols-[3.5rem_1fr]"
                >
                  <p aria-hidden className="label-mono text-lime pt-2">
                    {pad(technologiesNumber)}
                  </p>
                  <div>
                    <h2 className="display-md">{t("sections.technologies")}</h2>
                    <ul className="mt-5 flex flex-wrap gap-3">
                      {project.technologies.map((id) => (
                        <li
                          key={id}
                          className="border-line bg-surface flex items-center gap-3 rounded-md border px-4 py-3"
                        >
                          <BrandIcon id={id} size={20} className="text-lime" />
                          <span>{getTech(id).name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>

          {screenshots.length > 0 ? (
            <section aria-labelledby="gallery-title" className="mt-28">
              <Reveal>
                <h2 id="gallery-title" className="display-md">
                  {t("sections.gallery")}
                </h2>
              </Reveal>
              <StaggerGroup
                as="ul"
                className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3"
              >
                {screenshots.map((shot) => (
                  <StaggerItem as="li" key={shot.src}>
                    <figure>
                      <div className="border-line bg-surface overflow-hidden rounded-xl border">
                        <Image
                          src={shot.src}
                          width={shot.width}
                          height={shot.height}
                          alt={shot.alt[locale]}
                          sizes="(min-width: 1280px) 380px, (min-width: 768px) 30vw, 46vw"
                          className="h-auto w-full"
                        />
                      </div>
                      {shot.caption ? (
                        <figcaption className="text-muted mt-3 text-sm">
                          {shot.caption[locale]}
                        </figcaption>
                      ) : null}
                    </figure>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </section>
          ) : null}

          <nav
            aria-label={t("breadcrumb")}
            className="border-line bg-line mt-28 grid gap-px overflow-hidden rounded-xl border md:grid-cols-2"
          >
            <Link
              href={`/projects/${prev.slug}`}
              className="group bg-canvas hover:bg-surface p-8 transition-colors duration-300"
            >
              <span className="label-mono flex items-center gap-2">
                <ArrowLeft
                  aria-hidden
                  className="size-4 transition-transform duration-300 group-hover:-translate-x-1"
                />
                {t("prev")}
              </span>
              <span className="display-md group-hover:text-lime mt-4 block transition-colors duration-300">
                {prev.title[locale]}
              </span>
            </Link>
            <Link
              href={`/projects/${next.slug}`}
              className="group bg-canvas hover:bg-surface p-8 text-left transition-colors duration-300 md:text-right"
            >
              <span className="label-mono flex items-center gap-2 md:justify-end">
                {t("next")}
                <ArrowRight
                  aria-hidden
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>
              <span className="display-md group-hover:text-lime mt-4 block transition-colors duration-300">
                {next.title[locale]}
              </span>
            </Link>
          </nav>
        </div>
      </article>
    </main>
  );
}
