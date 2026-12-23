"use client";

import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "motion/react";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { useActiveSection } from "@/hooks/useActiveSection";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import type { SectionId } from "@/lib/sections";
import { LanguageSwitcher } from "./LanguageSwitcher";

type HeaderBarProps = {
  sections: SectionId[];
  initials: string;
  social: { github: string; linkedin: string; email: string };
};

export function HeaderBar({ sections, initials, social }: HeaderBarProps) {
  const t = useTranslations("nav");
  const tHeader = useTranslations("header");
  const pathname = usePathname();
  const isHome = pathname === "/";
  const links = sections.filter((id) => id !== "contact");
  const active = useActiveSection(sections, isHome);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (value) => setScrolled(value > 8));

  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const [menuOpen, setMenuOpen] = useState(false);

  const openMenu = () => {
    dialogRef.current?.showModal();
    document.documentElement.style.overflow = "hidden";
    setMenuOpen(true);
  };
  const closeMenu = () => dialogRef.current?.close();
  const onMenuClosed = () => {
    document.documentElement.style.overflow = "";
    setMenuOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled
          ? "border-line bg-canvas/80 backdrop-blur-xl"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="page-container flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          translate="no"
          aria-label={t("home")}
          className="font-display text-xl font-semibold tracking-tight"
        >
          {initials}
          <span className="text-lime">/</span>
        </Link>

        <nav aria-label={t("label")} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((id) => (
              <li key={id}>
                <Link
                  href={`/#${id}`}
                  aria-current={active === id ? "location" : undefined}
                  className={cn(
                    "relative inline-flex min-h-11 items-center px-3 text-sm transition-colors duration-200",
                    active === id ? "text-ink" : "text-muted hover:text-ink",
                  )}
                >
                  {t(id)}
                  <span
                    aria-hidden
                    className={cn(
                      "bg-lime absolute inset-x-3 bottom-2.5 h-px origin-left transition-transform duration-300",
                      active === id ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher />
          <Button href="/#contact" size="md" className="hidden sm:inline-flex">
            {tHeader("contactCta")}
          </Button>
          <button
            ref={triggerRef}
            type="button"
            onClick={openMenu}
            aria-haspopup="dialog"
            aria-controls="mobile-menu"
            aria-expanded={menuOpen}
            aria-label={t("open")}
            className="border-line text-ink hover:border-lime hover:text-lime grid size-11 place-items-center rounded-md border transition-colors lg:hidden"
          >
            <Menu aria-hidden className="size-5" />
          </button>
        </div>
      </div>

      <motion.div
        aria-hidden
        className="bg-lime absolute inset-x-0 bottom-0 h-px origin-left"
        style={{ scaleX: progress }}
      />

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        aria-label={t("label")}
        onClose={onMenuClosed}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeMenu();
        }}
        className="bg-canvas text-ink fixed inset-0 m-0 h-dvh max-h-none w-dvw max-w-none overscroll-contain p-0 opacity-0 transition-opacity duration-300 backdrop:bg-transparent open:opacity-100 lg:hidden starting:open:opacity-0"
      >
        <div className="page-container flex h-full flex-col">
          <div className="flex h-16 shrink-0 items-center justify-between">
            <span className="font-display text-xl font-semibold tracking-tight">
              {initials}
              <span className="text-lime">/</span>
            </span>
            <button
              type="button"
              onClick={closeMenu}
              aria-label={t("close")}
              className="border-line text-ink hover:border-lime hover:text-lime grid size-11 place-items-center rounded-md border transition-colors"
            >
              <X aria-hidden className="size-5" />
            </button>
          </div>

          <nav aria-label={t("label")} className="mt-8 flex-1 overflow-y-auto">
            <ul className="flex flex-col">
              {sections.map((id, index) => (
                <li key={id} className="border-line border-b">
                  <Link
                    href={`/#${id}`}
                    onClick={closeMenu}
                    className="font-display hover:text-lime flex min-h-16 items-baseline gap-4 py-4 text-4xl tracking-tight transition-colors"
                  >
                    <span className="label-mono w-6">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {t(id)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-4 py-6">
            <div className="flex items-center gap-2">
              <a
                href={social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="border-line text-muted hover:border-lime hover:text-lime grid size-11 place-items-center rounded-md border transition-colors"
              >
                <BrandIcon id="github-social" size={20} />
              </a>
              <a
                href={social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="border-line text-muted hover:border-lime hover:text-lime grid size-11 place-items-center rounded-md border transition-colors"
              >
                <BrandIcon id="linkedin" size={20} />
              </a>
            </div>
            <LanguageSwitcher />
          </div>
        </div>
      </dialog>
    </header>
  );
}
