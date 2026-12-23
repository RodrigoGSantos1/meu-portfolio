"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";

type RevealTag =
  "div" | "section" | "header" | "article" | "li" | "p" | "ul" | "ol" | "dl";

type RevealProps = {
  children: ReactNode;
  as?: RevealTag;
  className?: string;
  delay?: number;
  y?: number;
};

/** Fades and lifts an element once when it enters the viewport. */
export function Reveal({
  children,
  as = "div",
  className,
  delay = 0,
  y = 18,
}: RevealProps) {
  const Component = motion[as] as typeof motion.div;
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2, margin: "0px 0px -8% 0px" }}
      transition={{ delay }}
    >
      {children}
    </Component>
  );
}

const groupVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};

type StaggerProps = { children: ReactNode; as?: RevealTag; className?: string };

/** Parent that staggers any `StaggerItem` descendants as it enters the viewport. */
export function StaggerGroup({
  children,
  as = "div",
  className,
}: StaggerProps) {
  const Component = motion[as] as typeof motion.div;
  return (
    <Component
      className={className}
      variants={groupVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15, margin: "0px 0px -6% 0px" }}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({ children, as = "div", className }: StaggerProps) {
  const Component = motion[as] as typeof motion.div;
  return (
    <Component className={className} variants={itemVariants}>
      {children}
    </Component>
  );
}
