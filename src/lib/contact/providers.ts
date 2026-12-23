import type { ContactValues } from "./schema";

/**
 * A provider turns a validated message into a real delivery.
 * `isConfigured` reads environment variables, so nothing is ever "sent" without real credentials.
 */
export type ContactProvider = {
  name: string;
  isConfigured: () => boolean;
  send: (values: ContactValues) => Promise<boolean>;
};

/** Resend (https://resend.com). Needs RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL. */
const resend: ContactProvider = {
  name: "resend",
  isConfigured: () =>
    Boolean(
      process.env.RESEND_API_KEY &&
      process.env.CONTACT_TO_EMAIL &&
      process.env.CONTACT_FROM_EMAIL,
    ),
  async send(values) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL,
        to: [process.env.CONTACT_TO_EMAIL],
        reply_to: values.email,
        subject: `[Portfolio] ${values.subject}`,
        text: `From: ${values.name} <${values.email}>\n\n${values.message}`,
      }),
    });
    return response.ok;
  },
};

/** Generic JSON webhook (Formspree, Zapier, n8n, your own API). Needs CONTACT_WEBHOOK_URL. */
const webhook: ContactProvider = {
  name: "webhook",
  isConfigured: () => Boolean(process.env.CONTACT_WEBHOOK_URL),
  async send(values) {
    const response = await fetch(process.env.CONTACT_WEBHOOK_URL as string, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(values),
    });
    return response.ok;
  },
};

const providers: Record<string, ContactProvider> = { resend, webhook };

/** CONTACT_PROVIDER picks one explicitly; otherwise the first configured provider wins. */
export function resolveProvider(): ContactProvider | null {
  const preferred = process.env.CONTACT_PROVIDER;
  if (preferred && providers[preferred]?.isConfigured())
    return providers[preferred];
  return (
    Object.values(providers).find((provider) => provider.isConfigured()) ?? null
  );
}
