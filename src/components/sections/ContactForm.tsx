"use client";

import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useState, type FormEvent } from "react";
import { cn } from "@/lib/cn";
import { sendContact } from "@/lib/contact/actions";
import {
  contactFields,
  contactLimits,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactValues,
} from "@/lib/contact/schema";

type Status = "idle" | "submitting" | "success" | "unconfigured" | "failed";

const empty: ContactValues = { name: "", email: "", subject: "", message: "" };

const fieldConfig: Record<
  ContactField,
  { type: string; autoComplete: string; rows?: number }
> = {
  name: { type: "text", autoComplete: "name" },
  email: { type: "email", autoComplete: "email" },
  subject: { type: "text", autoComplete: "off" },
  message: { type: "text", autoComplete: "off", rows: 6 },
};

export function ContactForm({ email }: { email: string }) {
  const t = useTranslations("contact.form");
  const [values, setValues] = useState<ContactValues>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<ContactField, boolean>>
  >({});
  const [status, setStatus] = useState<Status>("idle");
  const [honeypot, setHoneypot] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const failureRef = useRef<HTMLDivElement>(null);

  const messageFor = (field: ContactField): string | null => {
    const error = errors[field];
    if (!error) return null;
    return t(`errors.${error.code}`, {
      min: error.min ?? contactLimits[field].min,
      max: error.max ?? contactLimits[field].max,
    });
  };

  const update = (field: ContactField, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    // Once a field has been visited, keep its message in sync while typing.
    if (touched[field] || errors[field]) {
      const result = validateContact(next);
      setErrors((current) => ({ ...current, [field]: result[field] }));
    }
  };

  const blur = (field: ContactField) => {
    setTouched((current) => ({ ...current, [field]: true }));
    const result = validateContact(values);
    setErrors((current) => ({ ...current, [field]: result[field] }));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const result = validateContact(values);
    setErrors(result);
    setTouched({ name: true, email: true, subject: true, message: true });

    const firstInvalid = contactFields.find((field) => result[field]);
    if (firstInvalid) {
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus();
      return;
    }

    setStatus("submitting");
    try {
      const response = await sendContact(values, honeypot);
      if (response.status === "sent") {
        setStatus("success");
        setValues(empty);
        setTouched({});
        requestAnimationFrame(() => successRef.current?.focus());
      } else if (response.status === "invalid") {
        setErrors(response.errors);
        setStatus("idle");
      } else {
        setStatus(
          response.status === "unconfigured" ? "unconfigured" : "failed",
        );
        requestAnimationFrame(() => failureRef.current?.focus());
      }
    } catch {
      setStatus("failed");
      requestAnimationFrame(() => failureRef.current?.focus());
    }
  };

  if (status === "success") {
    return (
      <div className="surface flex flex-col items-start gap-5 p-8 sm:p-10">
        <CheckCircle2 aria-hidden className="text-lime size-8" />
        <div role="status">
          <h3
            ref={successRef}
            tabIndex={-1}
            className="display-md outline-none"
          >
            {t("success.title")}
          </h3>
          <p className="text-muted mt-3">{t("success.body")}</p>
        </div>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="link-underline text-lime inline-flex min-h-11 items-center text-sm"
        >
          {t("success.again")}
        </button>
      </div>
    );
  }

  const submitting = status === "submitting";
  const hasErrors = Object.values(errors).some(Boolean);
  const failed = status === "failed" || status === "unconfigured";

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      aria-busy={submitting}
      className="surface p-6 sm:p-8"
      aria-labelledby="contact-form-title"
    >
      <h3 id="contact-form-title" className="display-md">
        {t("title")}
      </h3>

      {hasErrors ? (
        <p
          role="alert"
          className="text-danger mt-5 flex items-start gap-2 text-sm"
        >
          <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" />
          {t("errorSummary")}
        </p>
      ) : null}

      {failed ? (
        <div
          ref={failureRef}
          tabIndex={-1}
          role="alert"
          className="border-danger/50 mt-5 rounded-md border p-4 text-sm outline-none"
        >
          <p className="text-danger flex items-center gap-2 font-medium">
            <AlertCircle aria-hidden className="size-4 shrink-0" />
            {t("failure.title")}
          </p>
          <p className="text-muted mt-2">
            {status === "unconfigured"
              ? t("failure.unconfigured")
              : t("failure.generic")}
          </p>
          <a
            href={`mailto:${email}`}
            className="link-underline text-lime mt-3 inline-flex min-h-11 items-center"
          >
            {t("failure.writeDirectly", { email })}
          </a>
        </div>
      ) : null}

      <div className="mt-6 grid gap-5">
        {contactFields.map((field) => {
          const config = fieldConfig[field];
          const error = messageFor(field);
          const id = `contact-${field}`;
          const inputClass = cn(
            "w-full rounded-md border bg-canvas px-4 text-[0.9375rem] text-ink placeholder:text-muted/70 transition-colors duration-200",
            "hover:border-line-strong focus:border-lime focus:outline-none focus-visible:ring-2 focus-visible:ring-lime/40",
            error ? "border-danger" : "border-line",
          );

          return (
            <div key={field}>
              <label
                htmlFor={id}
                className="mb-2 flex items-baseline justify-between text-sm font-medium"
              >
                {t(field)}
                <span className="label-mono text-[0.6875rem] font-normal">
                  {t("required")}
                </span>
              </label>
              {field === "message" ? (
                <textarea
                  id={id}
                  name={field}
                  rows={config.rows}
                  value={values[field]}
                  onChange={(event) => update(field, event.target.value)}
                  onBlur={() => blur(field)}
                  placeholder={t("messagePlaceholder")}
                  aria-required="true"
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? `${id}-error` : undefined}
                  disabled={submitting}
                  className={cn(inputClass, "min-h-36 resize-y py-3")}
                />
              ) : (
                <input
                  id={id}
                  name={field}
                  type={config.type}
                  autoComplete={config.autoComplete}
                  spellCheck={field === "email" ? false : undefined}
                  autoCapitalize={field === "email" ? "none" : undefined}
                  value={values[field]}
                  onChange={(event) => update(field, event.target.value)}
                  onBlur={() => blur(field)}
                  placeholder={t(`${field}Placeholder`)}
                  aria-required="true"
                  aria-invalid={error ? true : undefined}
                  aria-describedby={error ? `${id}-error` : undefined}
                  disabled={submitting}
                  className={cn(inputClass, "min-h-12")}
                />
              )}
              {error ? (
                <p
                  id={`${id}-error`}
                  className="text-danger mt-2 flex items-start gap-2 text-sm"
                >
                  <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" />
                  {error}
                </p>
              ) : null}
            </div>
          );
        })}

        {/* Honeypot: invisible to people, tempting to bots. */}
        <div
          aria-hidden
          className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
        >
          <label>
            Company
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(event) => setHoneypot(event.target.value)}
            />
          </label>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="group/btn bg-lime text-canvas active:bg-lime-press inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-6 text-[0.9375rem] font-medium transition-[background-color,transform] duration-200 hover:bg-[#d6ff85] active:translate-y-px active:scale-[0.98] disabled:cursor-wait disabled:opacity-70 sm:justify-self-start"
        >
          {submitting ? (
            <>
              <Loader2 aria-hidden className="size-4 animate-spin" />
              {t("sending")}
            </>
          ) : (
            <>
              {t("submit")}
              <Send
                aria-hidden
                className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
              />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
