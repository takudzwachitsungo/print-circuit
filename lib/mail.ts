import nodemailer from "nodemailer";
import { SITE } from "./site";

export interface OutboundMail {
  replyTo: string;
  subject: string;
  text: string;
  html?: string;
}

/**
 * Sends mail through SMTP when credentials are present in environment variables.
 * Always targets QUOTE_TO or falls back to SITE.email (sales@printcircuit.co.zw).
 * Returns false in local/CI environments where SMTP credentials are not configured.
 */
export async function sendMailToSales(mail: OutboundMail): Promise<boolean> {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, QUOTE_TO, QUOTE_FROM } =
    process.env;

  const to = QUOTE_TO?.trim() || SITE.email;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.info("[mail] SMTP not configured; submission logged for:", to, {
      subject: mail.subject,
      replyTo: mail.replyTo,
    });
    return false;
  }

  // `|| 587` (not `?? 587`) so a blank SMTP_PORT="" falls back to 587, not 0.
  const port = Number(SMTP_PORT) || 587;
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  await transport.sendMail({
    from: QUOTE_FROM?.trim() || `"${SITE.name} Website" <${SMTP_USER}>`,
    to,
    replyTo: mail.replyTo,
    subject: mail.subject,
    text: mail.text,
    ...(mail.html ? { html: mail.html } : {}),
  });

  return true;
}
