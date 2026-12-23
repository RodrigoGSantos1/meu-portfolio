import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Link to another site: opens in a new tab and says so to screen readers. */
export function ExternalLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const t = useTranslations("common");
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("group/ext inline-flex items-center gap-1.5", className)}
    >
      <span>{children}</span>
      <ArrowUpRight
        aria-hidden
        className="size-4 shrink-0 transition-transform duration-300 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5"
      />
      <span className="sr-only">({t("externalLink")})</span>
    </a>
  );
}
