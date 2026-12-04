import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${SITE.legalName} (${SITE.name}) website and mobile application.`,
  alternates: { canonical: "/privacy" },
  openGraph: { url: "/privacy" },
};

const SECTIONS = [
  {
    title: "1. Information You Provide",
    body: `When you submit a contact message or quote request on ${SITE.name}, we collect the name, email address, phone number (for quote requests), and project or product details you enter so our Harare team can respond to your inquiry.`,
  },
  {
    title: "2. How We Use Information",
    body: `Your submission details are routed to our sales team at ${SITE.email} strictly to prepare quotations, clarify print specifications, schedule production or delivery, and provide customer support. We do not sell, rent, or trade your personal information to third parties.`,
  },
  {
    title: "3. Local Storage & App Data",
    body: "Items you add to your Quote Basket and your app install banner preferences are stored locally on your device using browser storage so your selections stay intact between visits. No payment card numbers or sensitive personal accounts are stored by the app.",
  },
  {
    title: "4. Third-Party Services & Links",
    body: "If you choose to message us via WhatsApp, WhatsApp handles that conversation under its own privacy policy. Embedded maps on our Contact page are provided by OpenStreetMap, and aggregate anonymised performance/traffic metrics are collected via Vercel Analytics and Speed Insights without cross-site advertising trackers.",
  },
  {
    title: "5. Data Retention & Your Rights",
    body: `You may request access to, correction of, or deletion of any inquiry information you have sent us at any time by emailing ${SITE.email} or calling ${SITE.phones[0]}.`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="w-full bg-white pb-20">
      <section aria-label="Privacy Policy" className="border-b border-line bg-white">
        <div className="mx-auto w-full max-w-screen-2xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-14 lg:px-8 xl:px-10">
          <div className="flex items-center gap-3">
            <span className="h-0.5 w-10 bg-magenta" />
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-magenta">
              Legal &amp; Trust
            </p>
          </div>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-primary sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            How {SITE.legalName} (&ldquo;{SITE.name}&rdquo;) handles inquiry data across our website
            and mobile app.
          </p>
          <p className="mt-2 text-xs text-muted">Last updated: December 2026</p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-4xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="space-y-6 rounded-3xl border border-line bg-surface p-6 sm:p-10">
          {SECTIONS.map((sec) => (
            <section key={sec.title} className="space-y-2">
              <h2 className="font-display text-lg font-bold text-primary sm:text-xl">
                {sec.title}
              </h2>
              <p className="text-sm leading-relaxed text-muted sm:text-base">{sec.body}</p>
            </section>
          ))}

          <section className="border-t border-line pt-6 text-sm text-muted">
            <p className="font-semibold text-primary">Contact Details</p>
            <p className="mt-1">{SITE.legalName}</p>
            <p>{SITE.address}</p>
            <p className="mt-1">
              Email:{" "}
              <a
                href={`mailto:${SITE.email}`}
                className="font-medium text-primary underline underline-offset-4 hover:text-magenta"
              >
                {SITE.email}
              </a>{" "}
              ·{" "}
              <Link
                href="/contact"
                className="font-medium text-primary underline underline-offset-4 hover:text-magenta"
              >
                Contact page
              </Link>
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
