export interface ContactMessageRequest {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactMessageResponse {
  ok: boolean;
  error?: string;
}

export const CONTACT_LIMITS = {
  name: 120,
  email: 160,
  subject: 160,
  message: 3000,
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export function validateContactMessage(
  input: unknown,
):
  | { valid: true; data: ContactMessageRequest }
  | { valid: false; error: string } {
  if (typeof input !== "object" || input === null) {
    return { valid: false, error: "Invalid request body." };
  }

  const r = input as Record<string, unknown>;
  const name = str(r.name);
  const email = str(r.email);
  const subject = str(r.subject);
  const message = str(r.message);

  if (!name || name.length > CONTACT_LIMITS.name) {
    return { valid: false, error: "Please enter your name." };
  }
  if (!EMAIL_RE.test(email) || email.length > CONTACT_LIMITS.email) {
    return { valid: false, error: "Please enter a valid email address." };
  }
  if (!subject || subject.length > CONTACT_LIMITS.subject) {
    return { valid: false, error: "Please enter a subject." };
  }
  if (message.length < 5 || message.length > CONTACT_LIMITS.message) {
    return { valid: false, error: "Please enter a brief message." };
  }

  return {
    valid: true,
    data: { name, email, subject, message },
  };
}
