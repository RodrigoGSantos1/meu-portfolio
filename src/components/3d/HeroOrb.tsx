"use client";

import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import { useRef, useState, useSyncExternalStore } from "react";
import { useInView } from "motion/react";
import { useMediaQuery, usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { cn } from "@/lib/cn";
import { OrbFallback } from "./OrbFallback";

// three.js and React Three Fiber are only requested once the hero decides WebGL is usable.
const OrbScene = dynamic(() => import("./OrbScene"), { ssr: false });

type NavigatorWithConnection = Navigator & {
  connection?: { saveData?: boolean };
};

let webglSupport: boolean | null = null;
function detectWebGL(): boolean {
  if (webglSupport !== null) return webglSupport;
  try {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    const saveData =
      (navigator as NavigatorWithConnection).connection?.saveData === true;
    webglSupport = Boolean(context) && !saveData;
    // Release the probe context immediately.
    (context as WebGLRenderingContext | null)
      ?.getExtension("WEBGL_lose_context")
      ?.loseContext();
  } catch {
    webglSupport = false;
  }
  return webglSupport;
}

const subscribe = () => () => {};

export function HeroOrb({ className }: { className?: string }) {
  const t = useTranslations("hero");
  const capable = useSyncExternalStore(subscribe, detectWebGL, () => false);
  const lowPower = useMediaQuery("(max-width: 767px)");
  const reducedMotion = usePrefersReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { margin: "120px" });
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  const use3d = capable && !failed;

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={t("orbLabel")}
      className={cn("relative aspect-square w-full", className)}
    >
      <div
        className={cn(
          "absolute inset-0 transition-opacity duration-1000",
          ready && use3d ? "opacity-0" : "opacity-100",
        )}
      >
        <OrbFallback />
      </div>
      {use3d ? (
        <div
          className={cn(
            "absolute inset-0 transition-opacity duration-1000",
            ready ? "opacity-100" : "opacity-0",
          )}
        >
          <OrbScene
            lowPower={lowPower}
            reducedMotion={reducedMotion}
            active={inView}
            onReady={() => setReady(true)}
            onFail={() => setFailed(true)}
          />
        </div>
      ) : null}
    </div>
  );
}
