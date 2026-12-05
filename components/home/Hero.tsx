import Link from "next/link";
import { PRODUCTS, CATEGORY_SHORT } from "@/lib/products";
import { SITE } from "@/lib/site";
import HeroShowcaseSlider from "./HeroShowcaseSlider";

export default function Hero() {
  return (
    <section
      aria-label="Introduction"
      className="relative w-full overflow-hidden border-b border-line bg-white text-primary"
    >
      {/* Crisp subtle studio registration grid on pure white */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#e5e2da_1px,transparent_1px)] bg-[size:24px_24px] opacity-40"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1330px] px-4 py-6 sm:px-5 sm:py-8 lg:px-5 lg:py-9">
        {/* Our Services / Quick Category Tabs */}
        <div className="mb-7 flex flex-wrap items-center gap-2">
          <span className="mr-1 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            <span className="h-0.5 w-6 bg-primary" aria-hidden />
            Our Services ·
          </span>
          {SITE.services.map((s) => (
            <Link
              key={s.slug}
              href={`/shop?cat=${s.slug}`}
              className="rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-medium text-primary shadow-2xs transition-all hover:border-primary hover:bg-primary hover:text-white"
            >
              {CATEGORY_SHORT[s.slug]}
            </Link>
          ))}
        </div>

        {/* Hero Grid — wider right column for prominent rectangular showcase slider */}
        <div className="grid items-center gap-7 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Heading, Pitch & CTAs */}
          <div className="flex min-w-0 flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">
                Harare, Zimbabwe
              </p>

              <h1 className="mt-3 max-w-xl font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-primary sm:mt-4 sm:text-5xl lg:text-[3.1rem] xl:text-[3.45rem]">
                Bringing Your Ideas{" "}
                <br className="hidden sm:inline" />
                to Print.
              </h1>

              <p className="mt-4 max-w-lg text-base leading-relaxed text-muted sm:mt-5 sm:text-lg sm:leading-relaxed">
                Professional printing, graphic design, branding, stationery supplies and web
                development solutions that help your business stand out.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/15 transition-all hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-xl"
                >
                  Get a Quote
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center rounded-xl border border-line bg-white px-6 py-3.5 text-sm font-semibold text-primary shadow-2xs transition-all hover:border-primary hover:bg-base"
                >
                  Explore Our Services
                </Link>
              </div>
            </div>

            {/* Quick Metrics Bar */}
            <ul className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 text-sm text-muted">
              <li className="flex items-center gap-2 font-medium text-primary">
                <span className="h-2 w-2 rounded-full bg-primary" aria-hidden />
                {PRODUCTS.length} products
              </li>
              <li className="font-medium text-primary">{SITE.services.length} categories</li>
              <li>
                <a
                  href={`tel:${SITE.phones[0].replace(/\s+/g, "")}`}
                  className="font-medium text-primary underline underline-offset-4 transition-opacity hover:opacity-70"
                >
                  {SITE.phones[0]}
                </a>
              </li>
              <li>
                {SITE.hours[0].days} {SITE.hours[0].time}
              </li>
            </ul>
          </div>

          {/* Right Column: Large Rectangular Rotating Showcase Slider */}
          <div className="min-w-0 lg:col-span-7">
            <HeroShowcaseSlider />
          </div>
        </div>
      </div>
    </section>
  );
}
