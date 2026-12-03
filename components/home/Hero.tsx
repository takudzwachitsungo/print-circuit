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
      {/* Subtle CMYK studio ambient highlights on pure white */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[540px] rounded-full bg-magenta/[0.06] blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-28 -left-16 h-80 w-80 rounded-full bg-cyan/[0.07] blur-[110px]"
      />

      {/* Crisp subtle registration grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#d8d3c8_1px,transparent_1px)] bg-[size:24px_24px] opacity-45"
      />

      <div className="relative z-10 mx-auto w-full max-w-screen-2xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16 xl:px-10">
        {/* Our Services / Quick Category Tabs */}
        <div className="mb-7 flex flex-wrap items-center gap-2">
          <span className="mr-1 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-magenta">
            <span className="h-0.5 w-6 bg-magenta" aria-hidden />
            Our Services ·
          </span>
          {SITE.services.map((s) => (
            <Link
              key={s.slug}
              href={`/shop?cat=${s.slug}`}
              className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-primary shadow-2xs transition-all hover:border-magenta/40 hover:bg-tint-pink hover:text-magenta"
            >
              {CATEGORY_SHORT[s.slug]}
            </Link>
          ))}
        </div>

        {/* Hero Grid */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Heading, Pitch & CTAs */}
          <div className="flex flex-col justify-between lg:col-span-6 xl:col-span-7">
            <div>
              <div className="inline-flex items-center gap-2.5">
                <span className="flex items-center gap-1" aria-hidden>
                  <span className="h-2 w-2 rounded-full bg-cyan" />
                  <span className="h-2 w-2 rounded-full bg-magenta" />
                  <span className="h-2 w-2 rounded-full bg-yellow" />
                </span>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">
                  Harare, Zimbabwe
                </p>
              </div>

              <h1 className="mt-4 max-w-2xl font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-primary sm:mt-5 sm:text-6xl sm:leading-[1.1] lg:text-[4rem]">
                Bringing Your Ideas{" "}
                <br className="hidden sm:inline" />
                to <span className="text-magenta">Print.</span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:mt-6 sm:text-lg sm:leading-relaxed">
                Professional printing, graphic design, branding, stationery supplies and web
                development solutions that help your business stand out.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-xl bg-magenta px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-magenta/20 transition-all hover:-translate-y-0.5 hover:bg-primary hover:shadow-xl"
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
                <span className="h-2 w-2 rounded-full bg-magenta animate-pulse" aria-hidden />
                {PRODUCTS.length} products
              </li>
              <li className="font-medium text-primary">{SITE.services.length} categories</li>
              <li>
                <a
                  href={`tel:${SITE.phones[0].replace(/\s+/g, "")}`}
                  className="font-medium text-primary underline underline-offset-4 transition-colors hover:text-magenta"
                >
                  {SITE.phones[0]}
                </a>
              </li>
              <li>
                {SITE.hours[0].days} {SITE.hours[0].time}
              </li>
            </ul>
          </div>

          {/* Right Column: Editorial Rotating Showcase Slider */}
          <div className="lg:col-span-6 xl:col-span-5">
            <HeroShowcaseSlider />
          </div>
        </div>
      </div>
    </section>
  );
}
