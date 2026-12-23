"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * One motion configuration for the whole app.
 * `reducedMotion="user"` turns transform/layout animations off for visitors who ask for it,
 * while keeping gentle opacity changes.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionConfig>
  );
}
