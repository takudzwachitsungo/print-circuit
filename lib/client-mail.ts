import { SITE } from "./site";

const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

export interface EmailJsPayload {
  service: string;
  name: string;
  email: string;
  phone: string;
  details: string;
}

export type FormSubmitOutcome =
  | { status: "sent" }
  | { status: "needs_activation"; message: string }
  | { status: "failed" };

export async function sendViaEmailJs(payload: EmailJsPayload): Promise<boolean> {
  if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
    return false;
  }
  const emailjs = (await import("@emailjs/browser")).default;
  await emailjs.send(
    EMAILJS_SERVICE_ID,
    EMAILJS_TEMPLATE_ID,
    { ...payload, to_email: SITE.email },
    { publicKey: EMAILJS_PUBLIC_KEY },
  );
  return true;
}

export function isLocalHostname(): boolean {
  if (typeof window === "undefined") return true;
  const host = window.location.hostname;
  return host === "localhost" || host === "127.0.0.1" || host === "0.0.0.0";
}

/**
 * Fallback relay via FormSubmit directly to sales@printcircuit.co.zw when
 * server SMTP/Resend and EmailJS are not configured. Requires one-time inbox
 * activation on the live domain; skipped on localhost where FormSubmit rejects
 * submissions and tests expect local behavior.
 */
export async function sendViaFormSubmit(
  fields: Record<string, string>,
): Promise<FormSubmitOutcome> {
  if (isLocalHostname()) {
    return { status: "failed" };
  }

  try {
    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(SITE.email)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        ...fields,
        _template: "table",
        _captcha: "false",
      }),
    });

    const data = (await res.json().catch(() => ({}))) as {
      success?: boolean | string;
      message?: string;
    };

    if (res.ok && (data.success === true || data.success === "true")) {
      return { status: "sent" };
    }

    const msg = typeof data.message === "string" ? data.message : "";
    if (/activat/i.test(msg)) {
      return { status: "needs_activation", message: msg };
    }

    return { status: "failed" };
  } catch {
    return { status: "failed" };
  }
}

export function buildSalesMailtoUrl(subject: string, body: string): string {
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export interface RelayResult {
  sent: boolean;
  reason?: string;
}

export async function relaySubmission(options: {
  emailJs: EmailJsPayload;
  formSubmit: Record<string, string>;
}): Promise<RelayResult> {
  if (await sendViaEmailJs(options.emailJs).catch(() => false)) {
    return { sent: true };
  }

  const fsResult = await sendViaFormSubmit(options.formSubmit);
  if (fsResult.status === "sent") {
    return { sent: true };
  }
  if (fsResult.status === "needs_activation") {
    return {
      sent: false,
      reason: `One-time activation needed: open ${SITE.email} and click the "Activate Form" link just sent to finish setup.`,
    };
  }
  if (isLocalHostname()) {
    return {
      sent: false,
      reason: `Local preview has no SMTP/Resend credentials configured. Add them in .env.local or send directly to ${SITE.email} below.`,
    };
  }
  return {
    sent: false,
    reason: "Direct mail delivery is unavailable right now.",
  };
}
