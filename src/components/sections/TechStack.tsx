import { useTranslations } from "next-intl";
import { StaggerGroup, StaggerItem } from "@/components/animations/Reveal";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { techCategories, techs } from "@/data/stack";
import { cn } from "@/lib/cn";

export function TechStack() {
  const t = useTranslations("stack");

  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="section-y border-line scroll-mt-16 border-t"
    >
      <div className="page-container">
        <SectionHeader
          id="stack"
          eyebrow={t("eyebrow")}
          title={t("title")}
          intro={t("intro")}
        />

        <div className="mt-16 grid gap-14 lg:grid-cols-3 lg:gap-8">
          {techCategories.map((category) => {
            const items = techs.filter((tech) => tech.category === category);
            return (
              <div key={category}>
                <h3 className="label-mono border-line flex items-center justify-between border-b pb-4 !font-normal">
                  <span>{t(`categories.${category}`)}</span>
                  <span aria-hidden>
                    {String(items.length).padStart(2, "0")}
                  </span>
                </h3>
                <StaggerGroup as="ul" className="mt-5 grid gap-3">
                  {items.map((tech) => (
                    <StaggerItem as="li" key={tech.id}>
                      <div
                        className={cn(
                          "group bg-surface relative flex min-h-[4.5rem] items-center gap-4 overflow-hidden rounded-lg border px-5 py-4 transition-[border-color,background-color,transform] duration-300 ease-out",
                          "hover:border-lime/70 hover:bg-elevated focus-within:border-lime/70 hover:-translate-y-0.5",
                          tech.core ? "border-line-strong" : "border-line",
                        )}
                      >
                        <span className="border-line bg-canvas text-muted group-hover:border-lime/40 group-hover:text-lime grid size-10 shrink-0 place-items-center rounded-md border transition-colors duration-300">
                          <BrandIcon
                            id={tech.id}
                            size={22}
                            className="transition-transform duration-300 group-hover:scale-110"
                          />
                        </span>
                        <span
                          translate="no"
                          className="font-display flex-1 text-lg tracking-tight"
                        >
                          {tech.name}
                        </span>
                        <span
                          className={cn(
                            "label-mono flex items-center gap-2 text-[0.6875rem]",
                            tech.core ? "text-ink" : "text-muted",
                          )}
                        >
                          <span
                            aria-hidden
                            className={cn(
                              "size-1.5 rounded-full",
                              tech.core ? "bg-lime" : "border-muted border",
                            )}
                          />
                          {tech.core ? t("core") : t("complementary")}
                        </span>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerGroup>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
