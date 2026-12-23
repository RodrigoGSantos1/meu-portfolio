import { ImageResponse } from "next/og";
import { hasLocale } from "next-intl";
import { getTranslations } from "next-intl/server";
import { profile } from "@/data/profile";
import { routing } from "@/i18n/routing";

export const alt = `${profile.name} — Portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safeLocale = hasLocale(routing.locales, locale)
    ? locale
    : routing.defaultLocale;
  const t = await getTranslations({ locale: safeLocale, namespace: "hero" });
  const lines = t.raw("title") as string[];
  const accent = t.raw("accentLine") as number;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#090B10",
        color: "#F5F5F0",
        padding: 72,
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", fontSize: 40, fontWeight: 700 }}>
        {profile.initials}
        <span style={{ color: "#C6FF5E" }}>/</span>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 112,
          fontWeight: 600,
          lineHeight: 0.98,
          letterSpacing: -4,
        }}
      >
        {lines.map((line, index) => (
          <div
            key={line}
            style={{
              display: "flex",
              color: index === accent ? "#C6FF5E" : "#F5F5F0",
            }}
          >
            {line}
          </div>
        ))}
      </div>
      <div style={{ display: "flex", fontSize: 30, color: "#9299A8" }}>
        {profile.name} — {profile.role[safeLocale]}
      </div>
    </div>,
    size,
  );
}
