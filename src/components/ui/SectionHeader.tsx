import type { ReactNode } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { cn } from "@/lib/cn";

type SectionHeaderProps = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  intro?: string;
  className?: string;
  titleClassName?: string;
};

/** Eyebrow + h2 + optional intro. The h2 id is `${id}-title` for aria-labelledby. */
export function SectionHeader({
  id,
  eyebrow,
  title,
  intro,
  className,
  titleClassName,
}: SectionHeaderProps) {
  return (
    <header className={cn("max-w-3xl", className)}>
      <Reveal>
        <p className="label-mono flex items-center gap-3">
          <span aria-hidden className="bg-lime h-px w-8" />
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={0.06}>
        <h2
          id={`${id}-title`}
          className={cn("display-xl mt-6", titleClassName)}
        >
          {title}
        </h2>
      </Reveal>
      {intro ? (
        <Reveal delay={0.12}>
          <p className="lead mt-6 max-w-xl">{intro}</p>
        </Reveal>
      ) : null}
    </header>
  );
}
