"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef, type ReactNode } from "react";

/** Vertical rail whose lime fill grows with the scroll position through the list. */
export function Timeline({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div ref={ref} className="relative pl-8 md:pl-12">
      <span
        aria-hidden
        className="bg-line-strong absolute top-2 bottom-2 left-0 w-px"
      />
      <motion.span
        aria-hidden
        className="bg-lime absolute top-2 bottom-2 left-0 w-px origin-top"
        style={{ scaleY: reduced ? 1 : scaleY }}
      />
      {children}
    </div>
  );
}
