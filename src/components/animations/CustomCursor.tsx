"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { useFinePointer } from "@/hooks/useMediaQuery";

type Mode = "idle" | "link" | "view";

/**
 * Decorative cursor follower for mouse/trackpad devices only.
 * The native cursor is never hidden, so the follower can never get in the way of accessibility.
 */
export function CustomCursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  if (!fine || reduced) return null;
  return <CursorFollower />;
}

function CursorFollower() {
  const t = useTranslations("cursor");
  const [mode, setMode] = useState<Mode>("idle");
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 260, damping: 28, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 260, damping: 28, mass: 0.5 });

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
    };
    const onOver = (event: PointerEvent) => {
      const target = event.target as Element | null;
      if (!target?.closest) return;
      if (target.closest("[data-cursor='view']")) setMode("view");
      else if (
        target.closest(
          "a, button, summary, [role='button'], input, textarea, select",
        )
      )
        setMode("link");
      else setMode("idle");
    };
    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [x, y]);

  return (
    <div
      aria-hidden="true"
      className="cursor-follower pointer-events-none fixed inset-0 z-[90]"
    >
      <motion.div
        className="bg-lime absolute top-0 left-0 size-1.5 rounded-full"
        style={{
          x,
          y,
          translateX: "-50%",
          translateY: "-50%",
          opacity: visible ? 1 : 0,
        }}
      />
      <motion.div
        className="border-lime/70 text-canvas absolute top-0 left-0 grid place-items-center rounded-full border font-mono text-[0.625rem] tracking-widest uppercase"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          opacity: visible ? 1 : 0,
        }}
        animate={{
          width: mode === "view" ? 76 : mode === "link" ? 52 : 34,
          height: mode === "view" ? 76 : mode === "link" ? 52 : 34,
          backgroundColor:
            mode === "view"
              ? "#c6ff5e"
              : mode === "link"
                ? "rgba(198,255,94,0.14)"
                : "rgba(198,255,94,0)",
        }}
        transition={{ duration: 0.3 }}
      >
        {mode === "view" ? t("view") : null}
      </motion.div>
    </div>
  );
}
