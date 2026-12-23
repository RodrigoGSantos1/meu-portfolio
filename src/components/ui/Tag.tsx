import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Mono technology / metadata tag. */
export function Tag({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "border-line text-muted inline-flex items-center rounded-xs border px-2 py-1 font-mono text-xs leading-none",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Visible marker for content that still has to be replaced with real data. */
export function PlaceholderTag({ className }: { className?: string }) {
  const t = useTranslations("common");
  return (
    <span
      className={cn(
        "border-violet/60 inline-flex items-center rounded-xs border border-dashed px-2 py-1 font-mono text-[0.6875rem] leading-none tracking-wider text-[#a89fff] uppercase",
        className,
      )}
    >
      {t("placeholder")}
    </span>
  );
}
