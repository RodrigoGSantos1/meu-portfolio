import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";
type IconName = "arrow-right" | "arrow-up-right" | "arrow-down" | "none";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap select-none transition-[background-color,border-color,color,transform] duration-200 ease-out active:translate-y-px active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-lime text-canvas hover:bg-[#d6ff85] active:bg-lime-press",
  secondary:
    "border border-line-strong text-ink hover:border-lime hover:text-lime",
  ghost: "text-ink hover:text-lime",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-12 px-6 text-[0.9375rem]",
};

function Icon({ name }: { name: IconName }) {
  const className = "size-4 transition-transform duration-300 ease-out";
  if (name === "arrow-right")
    return (
      <ArrowRight
        aria-hidden
        className={cn(className, "group-hover/btn:translate-x-1")}
      />
    );
  if (name === "arrow-down")
    return (
      <ArrowDown
        aria-hidden
        className={cn(className, "group-hover/btn:translate-y-1")}
      />
    );
  if (name === "arrow-up-right")
    return (
      <ArrowUpRight
        aria-hidden
        className={cn(
          className,
          "group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5",
        )}
      />
    );
  return null;
}

type BaseProps = {
  variant?: Variant;
  size?: Size;
  icon?: IconName;
  className?: string;
  children: ReactNode;
};

type ButtonProps = BaseProps & { href?: undefined } & Omit<
    ComponentProps<"button">,
    "className" | "children"
  >;
type LinkProps = BaseProps & {
  href: string;
  /** External links open in a new tab. Pass `plain` for same-page anchors and downloads. */
  external?: boolean;
  plain?: boolean;
} & Omit<ComponentProps<"a">, "className" | "children" | "href">;

export function Button(props: ButtonProps | LinkProps) {
  const {
    variant = "primary",
    size = "md",
    icon = "none",
    className,
    children,
    ...rest
  } = props;
  const classes = cn(base, variants[variant], sizes[size], className);
  const content = (
    <>
      <span>{children}</span>
      <Icon name={icon} />
    </>
  );

  if (props.href === undefined) {
    return (
      <button
        type="button"
        {...(rest as ComponentProps<"button">)}
        className={classes}
      >
        {content}
      </button>
    );
  }

  const { external, plain, href, ...anchor } = rest as Omit<
    LinkProps,
    keyof BaseProps
  >;

  if (external) {
    return (
      <a
        {...anchor}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {content}
      </a>
    );
  }
  if (plain || href.startsWith("mailto:")) {
    return (
      <a {...anchor} href={href} className={classes}>
        {content}
      </a>
    );
  }
  return (
    <Link {...anchor} href={href} className={classes}>
      {content}
    </Link>
  );
}
