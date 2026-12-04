import type { Metadata } from "next";
import { Suspense } from "react";
import QuoteWorkspace from "@/components/quote/QuoteWorkspace";

export const metadata: Metadata = {
  title: "Online Quotation",
  description:
    "Review your selected Print Circuit items, calculate estimated pricing with 15% VAT, and download an instant formal PDF quotation.",
  alternates: { canonical: "/quote" },
  openGraph: { url: "/quote" },
};

export default function QuotePage() {
  return (
    <main className="w-full">
      <section
        aria-label="Online Quotation"
        className="w-full border-b border-line bg-white print:hidden"
      >
        <div className="mx-auto w-full max-w-screen-2xl px-4 pb-10 pt-10 sm:px-6 sm:pb-12 sm:pt-14 lg:px-8 xl:px-10">
          <div className="flex items-center gap-3">
            <span className="h-0.5 w-10 bg-magenta" />
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-magenta">
              Instant Estimate
            </p>
          </div>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-primary sm:text-5xl">
            Request a <span className="text-magenta">quote.</span>
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Review your items, enter your contact details, and download a formal Print Circuit PDF quotation in seconds.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="mx-auto w-full max-w-screen-2xl px-4 py-12 text-sm text-muted sm:px-6 lg:px-8 xl:px-10">
            Loading your quote…
          </div>
        }
      >
        <QuoteWorkspace />
      </Suspense>
    </main>
  );
}
