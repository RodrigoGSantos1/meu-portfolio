export const contactFields = ["name", "email", "subject", "message"] as const;
export type ContactField = (typeof contactFields)[number];

export type ContactValues = Record<ContactField, string>;

/** Error codes, not sentences: the UI maps them to the visitor's language. */
export type ContactErrorCode = "required" | "email" | "tooShort" | "tooLong";
export type ContactErrors = Partial<
  Record<ContactField, { code: ContactErrorCode; min?: number; max?: number }>
>;

export const contactLimits: Record<ContactField, { min: number; max: number }> =
  {
    name: { min: 2, max: 100 },
    email: { min: 5, max: 200 },
    subject: { min: 3, max: 140 },
    message: { min: 10, max: 4000 },
  };

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Shared by the browser (instant feedback) and the server action (the authoritative check). */
export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};

  for (const field of contactFields) {
    const value = values[field].trim();
    const { min, max } = contactLimits[field];

    if (value.length === 0) {
      errors[field] = { code: "required" };
    } else if (field === "email" && !emailPattern.test(value)) {
      errors[field] = { code: "email" };
    } else if (value.length < min) {
      errors[field] = { code: "tooShort", min };
    } else if (value.length > max) {
      errors[field] = { code: "tooLong", max };
    }
  }

  return errors;
}

export type ContactResult =
  | { status: "sent" }
  | { status: "invalid"; errors: ContactErrors }
  | { status: "unconfigured" }
  | { status: "failed" };
