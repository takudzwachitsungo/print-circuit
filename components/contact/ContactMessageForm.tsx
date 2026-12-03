"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";
import { shouldUseFallback } from "@/lib/quote";
import { CONTACT_LIMITS, type ContactMessageRequest } from "@/lib/contact";
import {
  buildSalesMailtoUrl,
  relaySubmission,
} from "@/lib/client-mail";

type Status = "idle" | "submitting" | "success" | "error";

const fieldClass =
  "w-full rounded-xl border border-line/80 bg-base px-4 py-3.5 text-sm text-primary placeholder:text-muted/80 transition-colors focus:border-magenta focus:bg-white focus:outline-none";

export default function ContactMessageForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [form, setForm] = useState<ContactMessageRequest>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const set = (k: keyof ContactMessageRequest, v: string) =>
    setForm((prev) => ({ ...prev, [k]: v }));

  const mailtoHref = buildSalesMailtoUrl(
    form.subject || "Website inquiry",
    `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
  );

  const tryClientRelays = (data: ContactMessageRequest) =>
    relaySubmission({
      emailJs: {
        service: data.subject,
        name: data.name,
        email: data.email,
        phone: "N/A",
        details: `Subject: ${data.subject}\n\n${data.message}`,
      },
      formSubmit: {
        name: data.name,
        email: data.email,
        _replyto: data.email,
        subject: data.subject,
        _subject: `Website message: ${data.subject} — ${data.name}`,
        message: data.message,
      },
    });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setError("");

    const succeed = () => {
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const deliveredHeader = res.headers.get("X-Mail-Delivered");
      if (res.ok && deliveredHeader !== "false") {
        return succeed();
      }

      if (res.ok || shouldUseFallback(res.status)) {
        const relay = await tryClientRelays(form);
        if (relay.sent) return succeed();
        setStatus("error");
        setError(relay.reason || "Something went wrong.");
        return;
      }

      const body = await res.json().catch(() => ({}));
      setStatus("error");
      setError(typeof body.error === "string" ? body.error : "Something went wrong.");
    } catch {
      const relay = await tryClientRelays(form);
      if (relay.sent) return succeed();
      setStatus("error");
      setError(relay.reason || "We couldn't reach the server.");
    }
  }

  return (
    <section
      aria-labelledby="send-message-heading"
      className="rounded-3xl border border-line bg-surface p-6 sm:p-10"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="send-message-heading"
          className="font-display text-2xl font-bold tracking-tight text-primary sm:text-3xl"
        >
          Send Us a Message
        </h2>
        <span className="text-xs font-medium text-muted">Same-day response</span>
      </div>

      {status === "success" ? (
        <div className="mt-6 rounded-2xl border border-line bg-base p-6">
          <p className="font-display text-lg font-semibold text-primary">
            Message sent — thank you.
          </p>
          <p className="mt-2 text-sm text-muted">
            Your message has been delivered to {SITE.email} and our team will reply shortly.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-4 text-sm font-medium text-magenta underline underline-offset-4 hover:text-primary"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form aria-label="Send us a message" onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="contact-name" className="sr-only">
              Your Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              maxLength={CONTACT_LIMITS.name}
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              className={fieldClass}
            />
          </div>

          <div>
            <label htmlFor="contact-email" className="sr-only">
              Your E-mail Address
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              maxLength={CONTACT_LIMITS.email}
              placeholder="Your E-mail Address"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
              className={fieldClass}
            />
          </div>

          <div>
            <label htmlFor="contact-subject" className="sr-only">
              Subject
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              required
              maxLength={CONTACT_LIMITS.subject}
              placeholder="Subject"
              value={form.subject}
              onChange={(e) => set("subject", e.target.value)}
              className={fieldClass}
            />
          </div>

          <div>
            <label htmlFor="contact-message" className="sr-only">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={6}
              required
              minLength={5}
              maxLength={CONTACT_LIMITS.message}
              placeholder="Message"
              value={form.message}
              onChange={(e) => set("message", e.target.value)}
              className={fieldClass}
            />
          </div>

          {status === "error" && (
            <div role="alert" className="space-y-2 rounded-xl border border-magenta/30 bg-magenta/5 p-4 text-sm text-primary">
              <p className="text-magenta">{error}</p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <a
                  href={mailtoHref}
                  className="font-semibold text-primary underline underline-offset-4 hover:text-magenta"
                >
                  Open in Email App ({SITE.email}) →
                </a>
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-muted underline underline-offset-4 hover:text-magenta"
                >
                  Chat on WhatsApp →
                </a>
              </div>
            </div>
          )}

          <div className="pt-2">
            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex items-center justify-center rounded-xl bg-cyan px-7 py-3.5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-magenta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan disabled:opacity-40"
            >
              {status === "submitting" ? "Sending…" : "Send Message"}
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
