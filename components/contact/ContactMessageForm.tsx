"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";
import { shouldUseFallback } from "@/lib/quote";
import type { ContactMessageRequest } from "@/lib/contact";

const EMAILJS = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
};

async function sendViaEmailJs(data: ContactMessageRequest): Promise<boolean> {
  if (!EMAILJS.serviceId || !EMAILJS.templateId || !EMAILJS.publicKey) return false;
  const emailjs = (await import("@emailjs/browser")).default;
  await emailjs.send(
    EMAILJS.serviceId,
    EMAILJS.templateId,
    {
      service: data.subject,
      name: data.name,
      email: data.email,
      phone: "N/A",
      details: `Subject: ${data.subject}\n\n${data.message}`,
    },
    { publicKey: EMAILJS.publicKey },
  );
  return true;
}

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
      if (res.ok) return succeed();
      if (shouldUseFallback(res.status) && (await sendViaEmailJs(form).catch(() => false))) {
        return succeed();
      }
      const body = await res.json().catch(() => ({}));
      setStatus("error");
      setError(typeof body.error === "string" ? body.error : "Something went wrong.");
    } catch {
      if (shouldUseFallback(null) && (await sendViaEmailJs(form).catch(() => false))) {
        return succeed();
      }
      setStatus("error");
      setError("We couldn't reach the server.");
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
            Your message has been routed to our sales desk and we&rsquo;ll reply shortly.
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
              placeholder="Message"
              value={form.message}
              onChange={(e) => set("message", e.target.value)}
              className={fieldClass}
            />
          </div>

          {status === "error" && (
            <p role="alert" className="text-sm text-magenta">
              {error} Please try again, or reach us on{" "}
              <a href={SITE.whatsapp} className="underline">
                WhatsApp
              </a>
              .
            </p>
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
