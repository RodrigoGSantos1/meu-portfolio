"use server";

import { resolveProvider } from "./providers";
import {
  validateContact,
  type ContactResult,
  type ContactValues,
} from "./schema";

/**
 * Server action behind the contact form.
 * Validates again on the server, then hands the message to the configured provider.
 * With no provider configured it answers "unconfigured" instead of pretending to send.
 */
export async function sendContact(
  values: ContactValues,
  honeypot: string,
): Promise<ContactResult> {
  // Bots fill the hidden field. Answer as if it worked, deliver nothing.
  if (honeypot.trim() !== "") return { status: "sent" };

  const clean: ContactValues = {
    name: String(values.name ?? "").trim(),
    email: String(values.email ?? "").trim(),
    subject: String(values.subject ?? "").trim(),
    message: String(values.message ?? "").trim(),
  };

  const errors = validateContact(clean);
  if (Object.keys(errors).length > 0) return { status: "invalid", errors };

  const provider = resolveProvider();
  if (!provider) return { status: "unconfigured" };

  try {
    return (await provider.send(clean))
      ? { status: "sent" }
      : { status: "failed" };
  } catch {
    return { status: "failed" };
  }
}
