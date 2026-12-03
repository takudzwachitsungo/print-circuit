"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

export interface HeroSlide {
  id: string;
  title: string;
  eyebrow: string;
  tagline: string;
  image: string;
  alt: string;
  href: string;
  ctaLabel: string;
}

const SLIDES: HeroSlide[] = [
  {
    id: "t-shirt-printing",
    title: "T-Shirt Printing",
    eyebrow: "Custom Apparel",
    tagline: "Wear your brand with pride.",
    image: "/products/custom-t-shirts.jpg",
    alt: "Custom printed white t-shirt featuring the Print Circuit logo",
    href: "/shop/custom-t-shirts",
    ctaLabel: "Explore T-Shirt Printing",
  },
  {
    id: "banner-printing",
    title: "Banner Printing",
    eyebrow: "Large Format",
    tagline: "Where ideas meet colour.",
    image: "/showcase/large-format-printing.jpg",
    alt: "Large-format full-colour Print Circuit billboard and outdoor banner printing",
    href: "/shop?cat=signage-advertising",
    ctaLabel: "Explore Banner Printing",
  },
  {
    id: "stickers",
    title: "Stickers & Labels",
    eyebrow: "Die-Cut Print",
    tagline: "Sharp cut, waterproof finish.",
    image: "/showcase/hero-stickers.jpg",
    alt: "Custom die-cut gloss vinyl stickers and brand product labels",
    href: "/shop/stickers-labels",
    ctaLabel: "Explore Stickers",
  },
  {
    id: "logo-design",
    title: "Logo Design",
    eyebrow: "Brand Identity",
    tagline: "Marks built to stand out.",
    image: "/products/brand-guidelines.jpg",
    alt: "Open brand book displaying logo design and colour guidelines on a studio desk",
    href: "/shop/logo-design",
    ctaLabel: "Explore Logo Design",
  },
  {
    id: "website-development",
    title: "Website Development",
    eyebrow: "Digital Studio",
    tagline: "Fast sites built to convert.",
    image: "/services/web-development/01.jpg",
    alt: "Print Circuit custom mobile-ready business website showcase",
    href: "/shop/business-websites",
    ctaLabel: "Explore Websites",
  },
  {
    id: "stationery-supplies",
    title: "Stationery Supplies",
    eyebrow: "Office Essentials",
    tagline: "Cohesive print for every desk.",
    image: "/services/stationery-supplies/01.jpg",
    alt: "Assorted office stationery supplies, binders, notebooks, and pens",
    href: "/shop?cat=stationery-supplies",
    ctaLabel: "Explore Stationery",
  },
  {
    id: "flyers-brochures",
    title: "Flyers & Brochures",
    eyebrow: "Promo & Editorial",
    tagline: "Crisp campaigns in every hand.",
    image: "/showcase/hero-flyers.jpg",
    alt: "Full-colour folded company brochures and A5 flyers from Print Circuit",
    href: "/shop/flyers-brochures",
    ctaLabel: "Explore Flyers & Brochures",
  },
];

const AUTO_ADVANCE_MS = 4500;

export default function HeroShowcaseSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = SLIDES.length;
  const active = SLIDES[index];

  const next = useCallback(() => {
    setIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (paused) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = window.setInterval(next, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [paused, next]);

  const counterLabel = `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

  return (
    <section
      aria-label="Featured services showcase"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative mx-auto w-full max-w-[540px] pb-6 pt-3 lg:ml-auto lg:mr-0"
    >
      {/* Decorative diagonal hatch texture at bottom-left like studio print proof */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-1 left-0 h-20 w-28 bg-[repeating-linear-gradient(135deg,rgba(22,20,15,0.14)_0px,rgba(22,20,15,0.14)_1.5px,transparent_1.5px,transparent_6px)] opacity-75"
      />

      {/* Circular "FROM CONCEPT TO CREATION" editorial seal at top-right */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-2 right-2 z-30 grid h-20 w-20 place-items-center rounded-full border border-primary/20 bg-white shadow-lg sm:-right-3 sm:-top-3 sm:h-24 sm:w-24"
      >
        <svg viewBox="0 0 100 100" className="h-full w-full p-1">
          <defs>
            <path id="sealTopArc" d="M 16,50 A 34,34 0 1,1 84,50" />
            <path id="sealBottomArc" d="M 16,52 A 34,34 0 0,0 84,52" />
          </defs>
          <text
            fill="#16140f"
            fontSize="8.2"
            fontWeight="700"
            letterSpacing="1.5"
          >
            <textPath href="#sealTopArc" startOffset="50%" textAnchor="middle">
              FROM CONCEPT
            </textPath>
          </text>
          <text
            fill="#ec008c"
            fontSize="8.2"
            fontWeight="700"
            letterSpacing="1.5"
          >
            <textPath href="#sealBottomArc" startOffset="50%" textAnchor="middle">
              TO CREATION
            </textPath>
          </text>
          <path
            d="M42 58 L58 42 M46 42 H58 V54"
            fill="none"
            stroke="#16140f"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Main sculptural arch-cropped slider frame */}
      <div className="relative ml-4 overflow-hidden rounded-tl-[72px] rounded-tr-3xl rounded-br-3xl rounded-bl-2xl border border-line bg-ink shadow-[0_24px_56px_-14px_rgba(22,20,15,0.22)] sm:ml-6">
        <div className="relative aspect-[4/3.6] w-full">
          {SLIDES.map((slide, i) => {
            const isCurrent = i === index;
            return (
              <div
                key={slide.id}
                aria-hidden={!isCurrent}
                className={`absolute inset-0 transition-all duration-700 ease-out ${
                  isCurrent
                    ? "z-10 scale-100 opacity-100"
                    : "pointer-events-none z-0 scale-[1.03] opacity-0"
                }`}
              >
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={i < 2}
                  sizes="(min-width: 1024px) 520px, 100vw"
                  className="object-cover"
                />
              </div>
            );
          })}

          {/* Rich editorial bottom scrim so white text pops cleanly */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-black/25 to-black/10"
          />

          {/* Top-left service badge pill inside frame */}
          <div className="absolute left-6 top-6 z-20 sm:left-8 sm:top-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/45 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-magenta" aria-hidden />
              {active.eyebrow}
            </span>
          </div>

          {/* Lower editorial serif tagline inside image frame */}
          <div className="absolute bottom-14 left-6 right-6 z-20 sm:bottom-16 sm:left-8">
            <p className="font-serif text-xl italic tracking-tight text-white drop-shadow sm:text-2xl">
              {active.tagline}
            </p>
          </div>
        </div>
      </div>

      {/* Floating crisp white bottom bar (overlapping frame bottom-right like reference) */}
      <div className="relative z-20 -mt-9 ml-8 mr-1 rounded-2xl border border-line bg-white px-4 py-3.5 shadow-[0_18px_40px_-10px_rgba(22,20,15,0.14)] sm:ml-14 sm:px-5 sm:py-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span
              aria-hidden
              className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-tint-pink text-lg font-light text-magenta"
            >
              +
            </span>
            <div className="min-w-0">
              <p className="truncate text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                Featured Service
              </p>
              <Link
                href={active.href}
                className="group inline-flex items-center gap-1.5 truncate font-display text-sm font-bold text-primary transition-colors hover:text-magenta sm:text-[16px]"
              >
                <span>{active.title}</span>
                <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <span className="mr-1 font-display text-xs font-semibold tabular-nums text-muted">
              {counterLabel}
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="grid h-8 w-8 place-items-center rounded-full border border-line bg-surface text-sm text-primary transition-colors hover:border-magenta hover:text-magenta"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="grid h-8 w-8 place-items-center rounded-full border border-line bg-surface text-sm text-primary transition-colors hover:border-magenta hover:text-magenta"
            >
              ›
            </button>
          </div>
        </div>

        {/* Interactive slide indicator dots */}
        <div className="mt-3 flex items-center gap-1.5 border-t border-line/70 pt-2.5">
          {SLIDES.map((slide, i) => {
            const isCurrent = i === index;
            return (
              <button
                key={slide.id}
                type="button"
                aria-label={`Show ${slide.title}`}
                aria-current={isCurrent ? "true" : undefined}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all ${
                  isCurrent
                    ? "w-6 bg-magenta"
                    : "w-2 bg-line hover:bg-muted/60"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
