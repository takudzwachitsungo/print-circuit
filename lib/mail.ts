import nodemailer from "nodemailer";
import { SITE } from "./site";

export interface OutboundMail {
  replyTo: string;
  subject: string;
  text: string;
  html?: string;
}

export interface MailDeliveryResult {
  delivered: boolean;
  provider: "smtp" | "resend" | "none";
}

function isGmailAddress(value?: string): boolean {
  return Boolean(value && /@gmail\.com\b/i.test(value));
}

export function resolveSalesRecipient(): string {
  return SITE.email;
}

function resolveFromAddress(configuredFrom?: string, fallbackAddress?: string): string | undefined {
  const trimmed = configuredFrom?.trim();
  if (trimmed && !isGmailAddress(trimmed)) {
    return trimmed;
  }
  if (fallbackAddress && !isGmailAddress(fallbackAddress)) {
    return `"${SITE.name} Website" <${fallbackAddress}>`;
  }
  return undefined;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function formatMailHtml(
  title: string,
  fields: Array<[string, string]>,
  message: string,
): string {
  const rows = fields
    .map(
      ([label, value]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#6b7280;font-weight:600;vertical-align:top;white-space:nowrap;">${escapeHtml(label)}</td><td style="padding:6px 0;color:#111827;">${escapeHtml(value)}</td></tr>`,
    )
    .join("");

  return [
    `<div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;padding:20px;color:#111827;">`,
    `<h2 style="margin:0 0 16px;font-size:18px;color:#111827;">${escapeHtml(title)}</h2>`,
    `<table style="width:100%;border-collapse:collapse;margin-bottom:16px;">${rows}</table>`,
    `<div style="padding:14px 16px;background:#f8fafc;border:1px solid #e5e7eb;border-radius:10px;white-space:pre-wrap;line-height:1.5;">${escapeHtml(message)}</div>`,
    `</div>`,
  ].join("");
}

async function sendViaResend(
  apiKey: string,
  to: string,
  from: string,
  mail: OutboundMail,
): Promise<void> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: mail.replyTo,
      subject: mail.subject,
      text: mail.text,
      ...(mail.html ? { html: mail.html } : {}),
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Resend delivery failed (${res.status}): ${errText}`);
  }
}

/**
 * Always sends form mail strictly to sales@printcircuit.co.zw (never to any
 * legacy Gmail override) via Zoho/domain SMTP or Resend when configured.
 * Returns { delivered: false, provider: "none" } when unconfigured or when only
 * deprecated Gmail credentials remain in the environment.
 */
export async function sendMailToSales(mail: OutboundMail): Promise<MailDeliveryResult> {
  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_USER,
    SMTP_PASS,
    RESEND_API_KEY,
    QUOTE_FROM,
  } = process.env;

  const to = resolveSalesRecipient();
  const smtpUser = SMTP_USER?.trim();
  const smtpPass = SMTP_PASS?.trim();
  const smtpHost = SMTP_HOST?.trim();

  if (smtpUser && isGmailAddress(smtpUser)) {
    console.warn(
      "[mail] Ignoring Gmail SMTP_USER; configure sales@printcircuit.co.zw SMTP or RESEND_API_KEY.",
    );
  } else if (smtpHost && smtpUser && smtpPass) {
    // `|| 587` (not `?? 587`) so a blank SMTP_PORT="" falls back to 587, not 0.
    const port = Number(SMTP_PORT) || 587;
    const transport = nodemailer.createTransport({
      host: smtpHost,
      port,
      secure: port === 465,
      auth: { user: smtpUser, pass: smtpPass },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });

    await transport.sendMail({
      from: resolveFromAddress(QUOTE_FROM, smtpUser),
      to,
      replyTo: mail.replyTo,
      subject: mail.subject,
      text: mail.text,
      ...(mail.html ? { html: mail.html } : {}),
    });

    return { delivered: true, provider: "smtp" };
  }

  if (RESEND_API_KEY?.trim()) {
    const from =
      resolveFromAddress(QUOTE_FROM) || `"${SITE.name} Website" <onboarding@resend.dev>`;
    await sendViaResend(RESEND_API_KEY.trim(), to, from, mail);
    return { delivered: true, provider: "resend" };
  }

  console.info("[mail] Active SMTP/Resend not configured; submission deferred for:", to, {
    subject: mail.subject,
    replyTo: mail.replyTo,
  });
  return { delivered: false, provider: "none" };
}
