import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import ContactMessageForm from "@/components/contact/ContactMessageForm";
import QuoteForm from "@/components/contact/QuoteForm";
import ContactInfo from "@/components/contact/ContactInfo";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get a quote from Print Circuit — Harare printing, branding, signage and web. Call, WhatsApp, or send us your project details.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
};

export default function ContactPage() {
  return (
    <main className="w-full">
      {/* First Page / Hero Section (White Background matching Services) */}
      <section
        aria-label="Contact Print Circuit"
        className="relative w-full border-b border-line bg-white"
      >
        <div className="relative mx-auto w-full max-w-screen-2xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-14 lg:px-8 xl:px-10">
          {/* Top Eyebrow */}
          <div className="flex items-center gap-3">
            <span className="h-0.5 w-10 bg-magenta" />
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-magenta">
              Get In Touch
            </p>
          </div>

          {/* Main Display Heading */}
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-primary sm:text-5xl lg:text-6xl">
            Contact <span className="text-magenta">Print Circuit.</span>
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Tell us about your project and we&rsquo;ll get you a quote — usually the same day. Call, WhatsApp, email, or visit our Harare studio.
          </p>
        </div>
      </section>

      {/* Contact Strip + Forms & Studio Details */}
      <div className="mx-auto w-full max-w-screen-2xl px-4 pb-20 pt-10 sm:px-6 sm:pt-14 lg:px-8 xl:px-10">
        {/* Clean 3-column Contact Bar (Call Us / Send an Email / Our Location) */}
        <section
          aria-label="Contact summary"
          className="grid gap-6 rounded-3xl border border-line bg-surface p-6 sm:p-8 md:grid-cols-3 md:gap-8"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              Call Us
            </p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-display text-base font-semibold text-primary">
              {SITE.phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="transition-colors hover:text-magenta"
                >
                  {phone}
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              Send an Email
            </p>
            <div className="mt-2 flex flex-col gap-1 font-display text-base font-semibold text-primary">
              <a
                href={`mailto:${SITE.email}`}
                className="transition-colors hover:text-magenta"
              >
                {SITE.email}
              </a>
              <a
                href={`mailto:${SITE.careersEmail}`}
                className="text-sm font-medium text-muted transition-colors hover:text-magenta"
              >
                {SITE.careersEmail}
              </a>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              Our Location
            </p>
            <p className="mt-2 font-display text-base font-semibold text-primary">
              {SITE.address}
            </p>
          </div>
        </section>

        {/* Main Workspace: Message Form & Quote Builder + Studio Hours & Map */}
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.25fr_1fr]">
          <div className="space-y-8">
            <ContactMessageForm />
            <QuoteForm />
          </div>
          <ContactInfo />
        </div>
      </div>
    </main>
  );
}
