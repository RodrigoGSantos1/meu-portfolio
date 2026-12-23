import { useTranslations } from "next-intl";
import { cn } from "@/lib/cn";
import type { Availability } from "@/types/content";

const dot: Record<Availability, string> = {
  available: "bg-lime",
  limited: "bg-[#ffc857]",
  unavailable: "bg-muted",
};

/** Status dot plus text. The state is always written out, never conveyed by colour alone. */
export function AvailabilityBadge({
  status,
  className,
}: {
  status: Availability;
  className?: string;
}) {
  const t = useTranslations("hero.availability");
  return (
    <p
      className={cn(
        "text-muted inline-flex items-center gap-3 text-sm",
        className,
      )}
    >
      <span className="relative flex size-2.5" aria-hidden>
        {status === "available" ? (
          <span className="bg-lime absolute inline-flex size-full animate-ping rounded-full opacity-60" />
        ) : null}
        <span
          className={cn(
            "relative inline-flex size-2.5 rounded-full",
            dot[status],
          )}
        />
      </span>
      {t(status)}
    </p>
  );
}
