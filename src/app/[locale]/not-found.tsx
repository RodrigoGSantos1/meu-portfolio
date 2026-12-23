import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  const t = useTranslations("notFound");

  return (
    <main
      id="main"
      tabIndex={-1}
      className="page-container grid min-h-[70svh] content-center py-24 outline-none"
    >
      <p className="label-mono flex items-center gap-3">
        <span aria-hidden className="bg-lime h-px w-8" />
        404
      </p>
      <h1 className="display-xl mt-6">{t("title")}</h1>
      <p className="lead mt-6 max-w-md">{t("body")}</p>
      <div className="mt-10">
        <Button href="/" size="lg" icon="arrow-right">
          {t("home")}
        </Button>
      </div>
    </main>
  );
}
