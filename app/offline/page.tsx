import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { buttonClass } from "@/components/ui/ButtonLink";
import ReloadButton from "@/components/pwa/ReloadButton";

export const metadata: Metadata = {
  title: "Offline",
  description: "You are offline. Reconnect to load live Print Circuit pages and prices.",
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 py-20 text-center sm:px-6">
      <div className="w-full rounded-3xl border border-line bg-surface p-8 shadow-sm sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-line bg-base p-2">
          <Image src="/logo.png" alt="Print Circuit" width={48} height={45} className="h-auto w-11" />
        </div>

        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-magenta">
          No Internet Connection
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-primary sm:text-4xl">
          You&rsquo;re currently offline.
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted">
          Check your connection to browse the full catalogue and submit live quote requests. Any
          pages you opened earlier remain available while offline.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <ReloadButton />
          <Link href="/" className={buttonClass("outline")}>
            Go to Home
          </Link>
          <Link href="/shop" className={buttonClass("outline")}>
            Browse Shop
          </Link>
        </div>

        <div className="mt-8 border-t border-line pt-6 text-sm text-muted">
          <p className="font-medium text-primary">Need urgent help from our Harare studio?</p>
          <p className="mt-1">
            Call{" "}
            <a
              href={`tel:${SITE.phones[0].replace(/\s+/g, "")}`}
              className="font-medium text-primary underline underline-offset-4 hover:text-magenta"
            >
              {SITE.phones[0]}
            </a>{" "}
            or email{" "}
            <a
              href={`mailto:${SITE.email}`}
              className="font-medium text-primary underline underline-offset-4 hover:text-magenta"
            >
              {SITE.email}
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
