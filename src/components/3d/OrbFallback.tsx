import { cn } from "@/lib/cn";

/**
 * Pure CSS stand-in for the 3D sphere. It is what the page shows before WebGL loads, when WebGL
 * is unavailable or when the visitor asked to save data, so the hero composition never changes.
 */
export function OrbFallback({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-[12%] grid place-items-center",
        className,
      )}
    >
      <div
        className="orb-float relative size-full rounded-full"
        style={{
          background:
            "radial-gradient(circle at 34% 28%, #4a5262 0%, #1b212d 30%, #0a0d13 62%, #06080c 100%)",
          boxShadow:
            "inset 0 0 0 1px rgba(198,255,94,0.28), inset -26px -34px 70px rgba(198,255,94,0.2), inset 22px 18px 60px rgba(130,117,255,0.14), 0 0 140px rgba(198,255,94,0.1)",
        }}
      >
        <span
          className="absolute top-[12%] left-[18%] h-[22%] w-[34%] -rotate-[28deg] rounded-full bg-white/25 blur-xl"
          aria-hidden
        />
      </div>
    </div>
  );
}
