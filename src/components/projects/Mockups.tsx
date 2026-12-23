import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { MockupVariant } from "@/types/content";

/*
 * Generated interface mockups. They are abstract wireframes (bars, blocks, one lime accent) that
 * stand in for real screenshots, so the project layouts can be reviewed before real images exist.
 * Replace them per project by setting `cover` in src/data/projects.ts.
 */

const faint = "fill-white/[0.07]";
const mid = "fill-white/[0.16]";
const line = "stroke-white/[0.12]";

function Screen({
  variant,
  w,
  h,
}: {
  variant: MockupVariant;
  w: number;
  h: number;
}) {
  const pad = Math.round(w * 0.06);

  switch (variant) {
    case "dashboard": {
      const side = Math.round(w * 0.17);
      const cardW = (w - side - pad * 3) / 3;
      return (
        <g>
          <rect
            x="0"
            y="0"
            width={side}
            height={h}
            className="fill-white/[0.04]"
          />
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={pad * 0.7}
              y={pad + i * pad * 1.5}
              width={side - pad * 1.4}
              height={pad * 0.55}
              rx="3"
              className={i === 1 ? "fill-lime/80" : mid}
            />
          ))}
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect
                x={side + pad + i * (cardW + pad / 2)}
                y={pad}
                width={cardW - pad / 2}
                height={h * 0.2}
                rx="6"
                className={faint}
              />
              <rect
                x={side + pad * 1.4 + i * (cardW + pad / 2)}
                y={pad * 1.5}
                width={cardW * 0.4}
                height={pad * 0.45}
                rx="2"
                className={mid}
              />
              <rect
                x={side + pad * 1.4 + i * (cardW + pad / 2)}
                y={pad * 2.4}
                width={cardW * 0.6}
                height={pad * 0.8}
                rx="2"
                className={i === 0 ? "fill-lime" : "fill-white/30"}
              />
            </g>
          ))}
          <rect
            x={side + pad}
            y={h * 0.33}
            width={w - side - pad * 2}
            height={h * 0.38}
            rx="6"
            className={faint}
          />
          <polyline
            points={`${side + pad * 1.5},${h * 0.65} ${w * 0.4},${h * 0.5} ${w * 0.52},${h * 0.58} ${w * 0.66},${h * 0.42} ${w * 0.8},${h * 0.47} ${w - pad * 1.5},${h * 0.37}`}
            fill="none"
            className="stroke-lime"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect
                x={side + pad}
                y={h * 0.76 + i * (h * 0.075)}
                width={(w - side - pad * 2) * (0.9 - i * 0.18)}
                height={h * 0.035}
                rx="2"
                className={faint}
              />
            </g>
          ))}
        </g>
      );
    }
    case "landing":
      return (
        <g>
          <rect
            x={pad}
            y={pad * 0.7}
            width={w * 0.1}
            height={pad * 0.5}
            rx="2"
            className={mid}
          />
          {[0, 1, 2].map((i) => (
            <rect
              key={i}
              x={w - pad - (3 - i) * w * 0.1}
              y={pad * 0.75}
              width={w * 0.07}
              height={pad * 0.4}
              rx="2"
              className={faint}
            />
          ))}
          <rect
            x={pad}
            y={h * 0.26}
            width={w * 0.52}
            height={h * 0.1}
            rx="4"
            className="fill-white/35"
          />
          <rect
            x={pad}
            y={h * 0.4}
            width={w * 0.4}
            height={h * 0.1}
            rx="4"
            className="fill-white/35"
          />
          <rect
            x={pad}
            y={h * 0.55}
            width={w * 0.45}
            height={h * 0.035}
            rx="2"
            className={mid}
          />
          <rect
            x={pad}
            y={h * 0.61}
            width={w * 0.35}
            height={h * 0.035}
            rx="2"
            className={mid}
          />
          <rect
            x={pad}
            y={h * 0.7}
            width={w * 0.2}
            height={h * 0.09}
            rx="5"
            className="fill-lime"
          />
          <circle
            cx={w * 0.77}
            cy={h * 0.48}
            r={Math.min(w, h) * 0.24}
            className="fill-white/[0.05]"
          />
          <circle
            cx={w * 0.77}
            cy={h * 0.48}
            r={Math.min(w, h) * 0.14}
            fill="none"
            className="stroke-lime/70"
            strokeWidth="2"
          />
          {[0, 1, 2].map((i) => (
            <rect
              key={i}
              x={pad + i * ((w - pad * 2) / 3)}
              y={h * 0.84}
              width={(w - pad * 2) / 3 - pad / 2}
              height={h * 0.12}
              rx="5"
              className={faint}
            />
          ))}
        </g>
      );
    case "list":
      return (
        <g>
          <rect
            x={pad}
            y={pad * 0.8}
            width={w * 0.3}
            height={pad * 0.7}
            rx="3"
            className="fill-white/35"
          />
          <rect
            x={pad}
            y={pad * 2}
            width={w - pad * 2}
            height={pad * 1.1}
            rx="6"
            className={faint}
          />
          {[0, 1, 2, 3, 4].map((i) => {
            const y = pad * 3.8 + i * (h * 0.135);
            return (
              <g key={i}>
                <circle
                  cx={pad + pad * 0.55}
                  cy={y + pad * 0.45}
                  r={pad * 0.5}
                  className={i === 1 ? "fill-lime" : mid}
                />
                <rect
                  x={pad * 2.4}
                  y={y}
                  width={w * (0.46 - (i % 3) * 0.06)}
                  height={pad * 0.45}
                  rx="2"
                  className="fill-white/30"
                />
                <rect
                  x={pad * 2.4}
                  y={y + pad * 0.7}
                  width={w * 0.3}
                  height={pad * 0.3}
                  rx="2"
                  className={faint}
                />
                <rect
                  x={w - pad - w * 0.1}
                  y={y + pad * 0.15}
                  width={w * 0.1}
                  height={pad * 0.5}
                  rx={pad * 0.25}
                  className={faint}
                />
                <line
                  x1={pad}
                  x2={w - pad}
                  y1={y + pad * 1.35}
                  y2={y + pad * 1.35}
                  className={line}
                />
              </g>
            );
          })}
        </g>
      );
    case "chart":
      return (
        <g>
          <rect
            x={pad}
            y={pad * 0.8}
            width={w * 0.28}
            height={pad * 0.7}
            rx="3"
            className="fill-white/35"
          />
          <path
            d={`M${pad},${h * 0.62} C${w * 0.22},${h * 0.62} ${w * 0.26},${h * 0.3} ${w * 0.42},${h * 0.34} S${w * 0.62},${h * 0.62} ${w * 0.76},${h * 0.4} S${w * 0.9},${h * 0.28} ${w - pad},${h * 0.3}`}
            fill="none"
            className="stroke-lime"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d={`M${pad},${h * 0.62} C${w * 0.22},${h * 0.62} ${w * 0.26},${h * 0.3} ${w * 0.42},${h * 0.34} S${w * 0.62},${h * 0.62} ${w * 0.76},${h * 0.4} S${w * 0.9},${h * 0.28} ${w - pad},${h * 0.3} L${w - pad},${h * 0.72} L${pad},${h * 0.72} Z`}
            className="fill-lime/10"
          />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect
              key={i}
              x={pad + i * ((w - pad * 2) / 6)}
              y={h * (0.88 - ((i * 37) % 5) * 0.03)}
              width={(w - pad * 2) / 6 - pad / 3}
              height={h * (0.1 + ((i * 37) % 5) * 0.03)}
              rx="2"
              className={i === 3 ? "fill-violet/80" : mid}
            />
          ))}
        </g>
      );
    case "form":
      return (
        <g>
          <rect
            x={pad}
            y={pad * 0.8}
            width={w * 0.34}
            height={pad * 0.75}
            rx="3"
            className="fill-white/35"
          />
          {[0, 1, 2].map((i) => {
            const y = pad * 2.6 + i * (h * 0.17);
            return (
              <g key={i}>
                <rect
                  x={pad}
                  y={y}
                  width={w * 0.2}
                  height={pad * 0.35}
                  rx="2"
                  className={mid}
                />
                <rect
                  x={pad}
                  y={y + pad * 0.65}
                  width={w - pad * 2}
                  height={h * 0.1}
                  rx="5"
                  fill="none"
                  className={i === 1 ? "stroke-lime" : "stroke-white/20"}
                  strokeWidth="1.5"
                />
              </g>
            );
          })}
          <rect
            x={pad}
            y={h * 0.82}
            width={w * 0.34}
            height={h * 0.09}
            rx="5"
            className="fill-lime"
          />
        </g>
      );
  }
}

function MockSvg({
  variant,
  w,
  h,
  label,
}: {
  variant: MockupVariant;
  w: number;
  h: number;
  label?: string;
}) {
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="block size-full"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width={w} height={h} className="fill-[#0d1118]" />
      <Screen variant={variant} w={w} h={h} />
    </svg>
  );
}

export function BrowserMockup({
  variant,
  label,
  className,
}: {
  variant: MockupVariant;
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "border-line-strong bg-surface overflow-hidden rounded-lg border",
        className,
      )}
    >
      <div
        className="border-line flex h-7 items-center gap-1.5 border-b px-3"
        aria-hidden
      >
        <span className="size-2 rounded-full bg-white/15" />
        <span className="size-2 rounded-full bg-white/15" />
        <span className="size-2 rounded-full bg-white/15" />
        <span className="ml-3 h-3 w-1/3 rounded-full bg-white/[0.06]" />
      </div>
      <div className="aspect-[16/10]">
        <MockSvg variant={variant} w={480} h={300} label={label} />
      </div>
    </div>
  );
}

export function PhoneMockup({
  variant,
  label,
  className,
}: {
  variant: MockupVariant;
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "border-line-strong bg-surface relative mx-auto w-full max-w-[15rem] rounded-[2.1rem] border p-[0.45rem]",
        className,
      )}
    >
      <div className="relative aspect-[9/19] overflow-hidden rounded-[1.7rem]">
        <MockSvg variant={variant} w={225} h={475} label={label} />
        <span
          aria-hidden
          className="absolute top-2 left-1/2 h-4 w-16 -translate-x-1/2 rounded-full bg-black"
        />
      </div>
    </div>
  );
}

/** Picks the right frame for a project's device type. */
export function DeviceMockup({
  device,
  variant,
  label,
  className,
}: {
  device: "browser" | "phone";
  variant: MockupVariant;
  label?: string;
  className?: string;
}): ReactNode {
  return device === "phone" ? (
    <PhoneMockup variant={variant} label={label} className={className} />
  ) : (
    <BrowserMockup variant={variant} label={label} className={className} />
  );
}
