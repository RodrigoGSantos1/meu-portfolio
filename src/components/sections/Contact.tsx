import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { LineReveal } from "@/components/animations/LineReveal";
import { Reveal } from "@/components/animations/Reveal";
import { profile } from "@/data/profile";
import { ContactForm } from "./ContactForm";

export function Contact() {
  const t = useTranslations("contact");
  const tCommon = useTranslations("common");

  const channels = [
    {
      key: "email",
      label: t("email"),
      value: profile.email,
      href: `mailto:${profile.email}`,
      external: false,
    },
    {
      key: "linkedin",
      label: t("linkedin"),
      value: `/${profile.linkedin.handle}`,
      href: profile.linkedin.url,
      external: true,
    },
    {
      key: "github",
      label: t("github"),
      value: `@${profile.github.handle}`,
      href: profile.github.url,
      external: true,
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="section-y border-line scroll-mt-16 border-t"
    >
      <div className="page-container">
        <Reveal>
          <p className="label-mono flex items-center gap-3">
            <span aria-hidden className="bg-lime h-px w-8" />
            {t("eyebrow")}
          </p>
        </Reveal>

        <LineReveal
          as="h2"
          id="contact-title"
          trigger="view"
          lines={t.raw("title") as string[]}
          accentLine={t.raw("accentLine") as number}
          className="display-xl mt-6 max-w-5xl"
        />

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="lead max-w-md">{t("intro")}</p>
            </Reveal>

            <Reveal as="ul" className="border-line mt-10 border-t" delay={0.1}>
              {channels.map((channel) => (
                <li key={channel.key} className="border-line border-b">
                  <a
                    href={channel.href}
                    {...(channel.external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group hover:text-lime flex min-h-20 items-center justify-between gap-4 py-5 transition-colors duration-300"
                  >
                    <span className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
                      <span className="label-mono w-20">{channel.label}</span>
                      <span className="font-display text-xl tracking-tight break-all sm:text-2xl">
                        {channel.value}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="text-lime size-6 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                    {channel.external ? (
                      <span className="sr-only">
                        ({tCommon("externalLink")})
                      </span>
                    ) : null}
                  </a>
                </li>
              ))}
            </Reveal>
          </div>

          <Reveal className="lg:col-span-6" delay={0.1}>
            <ContactForm email={profile.email} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
