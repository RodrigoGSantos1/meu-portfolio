"use client";

import { motion } from "motion/react";
import { Fragment } from "react";
import { cn } from "@/lib/cn";

type LineRevealProps = {
  lines: string[];
  /** Index of the line painted in the accent colour. */
  accentLine?: number;
  as?: "h1" | "h2";
  className?: string;
  /** Animate on load (hero) or when scrolled into view. */
  trigger?: "load" | "view";
  delay?: number;
  id?: string;
};

/**
 * Headline whose lines rise out of a mask, one after another.
 * Text stays real text in a single heading, so assistive technology reads it as one sentence.
 */
export function LineReveal({
  lines,
  accentLine,
  as = "h1",
  className,
  trigger = "load",
  delay = 0,
  id,
}: LineRevealProps) {
  const Heading = motion[as];
  const animation =
    trigger === "load"
      ? { animate: "show" as const }
      : { whileInView: "show" as const, viewport: { once: true, amount: 0.4 } };

  return (
    <Heading
      id={id}
      className={className}
      initial="hidden"
      {...animation}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: 0.11, delayChildren: delay } },
      }}
    >
      {lines.map((line, index) => (
        <Fragment key={line}>
          {/* A real space between the block lines keeps the heading one readable sentence. */}
          {index > 0 ? " " : null}
          <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
            <motion.span
              className={cn(
                "block will-change-transform",
                index === accentLine && "text-lime",
              )}
              variants={{
                hidden: { y: "108%" },
                show: { y: "0%", transition: { duration: 0.9 } },
              }}
            >
              {line}
            </motion.span>
          </span>
        </Fragment>
      ))}
    </Heading>
  );
}
