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
        <div className="mx-auto w-full max-w-[1330px] px-4 pb-6 pt-6 sm:px-5 sm:pb-8 sm:pt-8 lg:px-5">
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
          <div className="mx-auto w-full max-w-[1330px] px-4 py-8 text-sm text-muted sm:px-5 lg:px-5">
            Loading your quote…
          </div>
        }
      >
        <QuoteWorkspace />
      </Suspense>
    </main>
  );
}
