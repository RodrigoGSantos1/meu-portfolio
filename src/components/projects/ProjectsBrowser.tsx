"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";
import { PlaceholderTag, Tag } from "@/components/ui/Tag";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import type { ProjectCategory } from "@/types/content";

export type ProjectCardItem = {
  slug: string;
  category: ProjectCategory;
  title: string;
  summary: string;
  problem?: string;
  technologies: string[];
  demoUrl?: string;
  repoUrl?: string;
  placeholder: boolean;
  mockup: ReactNode;
};

type Filter = "all" | ProjectCategory;

function ProjectCard({
  item,
  index,
  featured,
}: {
  item: ProjectCardItem;
  index: number;
  featured: boolean;
}) {
  const t = useTranslations("projects");
  const tCommon = useTranslations("common");

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12, transition: { duration: 0.2 } }}
      transition={{ layout: { duration: 0.5 }, duration: 0.6 }}
      className={cn(
        "group border-line bg-surface hover:border-lime/60 focus-within:border-lime/60 relative overflow-hidden rounded-xl border transition-[border-color,transform] duration-300 ease-out hover:-translate-y-0.5",
        featured ? "md:col-span-2" : "",
      )}
    >
      <div className={cn("grid", featured ? "lg:grid-cols-12" : "")}>
        <div
          data-cursor="view"
          className={cn(
            "bg-canvas/60 relative overflow-hidden p-6 sm:p-10",
            featured ? "lg:col-span-7" : "",
            item.category === "mobile" ? "grid place-items-center" : "",
          )}
        >
          <div className="w-full origin-center transition-transform duration-700 ease-out group-hover:scale-[1.025]">
            {item.mockup}
          </div>
        </div>

        <div
          className={cn(
            "flex flex-col p-6 sm:p-8",
            featured ? "lg:col-span-5 lg:justify-center lg:p-10" : "",
          )}
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="label-mono text-lime">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="label-mono">
              {t(`categories.${item.category}`)}
            </span>
            {item.placeholder ? <PlaceholderTag /> : null}
          </div>

          <h3 className="display-md mt-4">
            <Link
              href={`/projects/${item.slug}`}
              className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-offset-[-4px]"
            >
              {item.title}
            </Link>
          </h3>

          <p className="text-muted mt-3 text-[0.9375rem]">{item.summary}</p>

          {item.problem ? (
            <dl className="mt-5 text-sm">
              <dt className="label-mono">{t("problemLabel")}</dt>
              <dd className="text-ink/80 mt-1">{item.problem}</dd>
            </dl>
          ) : null}

          <ul
            aria-label={t("technologiesLabel")}
            className="mt-5 flex flex-wrap gap-2"
          >
            {item.technologies.map((name) => (
              <li key={name}>
                <Tag>{name}</Tag>
              </li>
            ))}
          </ul>

          <div className="relative z-10 mt-6 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm">
            <span className="text-lime inline-flex min-h-11 items-center gap-1.5 font-medium">
              {t("caseStudy")}
              <ArrowUpRight
                aria-hidden
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
            {item.demoUrl ? (
              <a
                href={item.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-ink hover:text-lime inline-flex min-h-11 items-center gap-1 transition-colors"
              >
                {t("demo")}
                <ArrowUpRight aria-hidden className="size-3.5" />
                <span className="sr-only">
                  ({tCommon("externalLink")}) — {item.title}
                </span>
              </a>
            ) : null}
            {item.repoUrl ? (
              <a
                href={item.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-ink hover:text-lime inline-flex min-h-11 items-center gap-1 transition-colors"
              >
                {t("repo")}
                <ArrowUpRight aria-hidden className="size-3.5" />
                <span className="sr-only">
                  ({tCommon("externalLink")}) — {item.title}
                </span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsBrowser({
  items,
  categories,
}: {
  items: ProjectCardItem[];
  categories: ProjectCategory[];
}) {
  const t = useTranslations("projects");
  const [filter, setFilter] = useState<Filter>("all");
  const visible =
    filter === "all" ? items : items.filter((item) => item.category === filter);
  const available = categories.filter((category) =>
    items.some((item) => item.category === category),
  );
  const filters: Filter[] = ["all", ...available];

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div
          role="group"
          aria-label={t("filterLabel")}
          className="-mx-1 flex flex-wrap gap-x-1 gap-y-1"
        >
          {filters.map((value) => {
            const active = value === filter;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(value)}
                className={cn(
                  "relative inline-flex min-h-11 items-center px-3 text-sm transition-colors duration-200",
                  active ? "text-ink" : "text-muted hover:text-ink",
                )}
              >
                {value === "all" ? t("all") : t(`categories.${value}`)}
                {active ? (
                  <motion.span
                    layoutId="project-filter-underline"
                    aria-hidden
                    className="bg-lime absolute inset-x-3 bottom-1.5 h-px"
                  />
                ) : null}
              </button>
            );
          })}
        </div>
        <p className="label-mono" role="status" aria-live="polite">
          {t("count", { count: visible.length })}
        </p>
      </div>

      <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2">
        <AnimatePresence initial={false}>
          {visible.map((item, index) => (
            <ProjectCard
              key={item.slug}
              item={item}
              index={index}
              featured={index === 0}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {visible.length === 0 ? (
        <p className="text-muted mt-10">{t("empty")}</p>
      ) : null}
    </div>
  );
}
