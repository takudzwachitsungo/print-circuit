"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

export interface HeroSlide {
  id: string;
  title: string;
  shortLabel: string;
  eyebrow: string;
  tagline: string;
  image: string;
  alt: string;
  href: string;
}

const SLIDES: HeroSlide[] = [
  {
    id: "t-shirt-printing",
    title: "T-Shirt Printing",
    shortLabel: "T-Shirts",
    eyebrow: "Custom Apparel",
    tagline: "Wear your brand with pride.",
    image: "/products/custom-t-shirts.jpg",
    alt: "Custom printed white t-shirt featuring the Print Circuit logo",
    href: "/shop/custom-t-shirts",
  },
  {
    id: "banner-printing",
    title: "Banner Printing",
    shortLabel: "Banners",
    eyebrow: "Large Format",
    tagline: "Where ideas meet colour.",
    image: "/showcase/large-format-printing.jpg",
    alt: "Large-format full-colour Print Circuit billboard and outdoor banner printing",
    href: "/shop?cat=signage-advertising",
  },
  {
    id: "stickers",
    title: "Stickers & Labels",
    shortLabel: "Stickers",
    eyebrow: "Die-Cut Print",
    tagline: "Sharp cut, waterproof finish.",
    image: "/showcase/hero-stickers.jpg",
    alt: "Custom die-cut gloss vinyl stickers and brand product labels",
    href: "/shop/stickers-labels",
  },
  {
    id: "logo-design",
    title: "Logo Design",
    shortLabel: "Logo Design",
    eyebrow: "Brand Identity",
    tagline: "Marks built to stand out.",
    image: "/products/brand-guidelines.jpg",
    alt: "Open brand book displaying logo design and colour guidelines on a studio desk",
    href: "/shop/logo-design",
  },
  {
    id: "website-development",
    title: "Website Development",
    shortLabel: "Websites",
    eyebrow: "Digital Studio",
    tagline: "Fast sites built to convert.",
    image: "/services/web-development/01.jpg",
    alt: "Print Circuit custom mobile-ready business website showcase",
    href: "/shop/business-websites",
  },
  {
    id: "stationery-supplies",
    title: "Stationery Supplies",
    shortLabel: "Stationery",
    eyebrow: "Office Essentials",
    tagline: "Cohesive print for every desk.",
    image: "/services/stationery-supplies/01.jpg",
    alt: "Assorted office stationery supplies, binders, notebooks, and pens",
    href: "/shop?cat=stationery-supplies",
  },
  {
    id: "flyers-brochures",
    title: "Flyers & Brochures",
    shortLabel: "Flyers",
    eyebrow: "Promo & Editorial",
    tagline: "Crisp campaigns in every hand.",
    image: "/showcase/hero-flyers.jpg",
    alt: "Full-colour folded company brochures and A5 flyers from Print Circuit",
    href: "/shop/flyers-brochures",
  },
];

const AUTO_ADVANCE_MS = 4500;
const SWIPE_THRESHOLD_PX = 40;

export default function HeroShowcaseSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const tabStripRef = useRef<HTMLDivElement>(null);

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
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(next, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [paused, next]);

  // Keep active mobile tab pill centered horizontally without scrolling the page vertically.
  useEffect(() => {
    const strip = tabStripRef.current;
    if (!strip) return;
    const btn = strip.children[index] as HTMLElement | undefined;
    if (!btn) return;
    const targetLeft = btn.offsetLeft - strip.clientWidth / 2 + btn.clientWidth / 2;
    strip.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }, [index]);

  const handleTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
    setPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    setPaused(false);
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) next();
      else prev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  };

  const counterLabel = `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;

  return (
    <section
      aria-label="Featured services showcase"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative mx-auto w-full max-w-[540px] pb-6 pt-3 focus:outline-none lg:ml-auto lg:mr-0"
    >
      {/* Decorative diagonal hatch texture at bottom-left like studio print proof */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-1 left-0 hidden h-20 w-28 bg-[repeating-linear-gradient(135deg,rgba(22,20,15,0.12)_0px,rgba(22,20,15,0.12)_1.5px,transparent_1.5px,transparent_6px)] opacity-75 sm:block"
      />

      {/* Circular "FROM CONCEPT TO CREATION" editorial seal at top-right */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-2 top-0 z-30 grid h-18 w-18 place-items-center rounded-full border border-primary/20 bg-white shadow-lg sm:-right-3 sm:-top-3 sm:h-24 sm:w-24"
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
            fill="#16140f"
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

      {/* Main sculptural arch-cropped slider frame (swipeable on touch devices) */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative overflow-hidden rounded-tl-[56px] rounded-tr-3xl rounded-br-3xl rounded-bl-2xl border border-line bg-ink shadow-[0_24px_56px_-14px_rgba(22,20,15,0.2)] sm:ml-6 sm:rounded-tl-[72px]"
      >
        <div className="relative aspect-[4/3.6] w-full select-none">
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
          <div className="absolute left-5 top-5 z-20 sm:left-8 sm:top-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/50 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden />
              {active.eyebrow}
            </span>
          </div>

          {/* Lower editorial serif tagline inside image frame */}
          <div className="absolute bottom-12 left-5 right-5 z-20 sm:bottom-16 sm:left-8">
            <p className="font-serif text-lg italic tracking-tight text-white drop-shadow sm:text-2xl">
              {active.tagline}
            </p>
          </div>
        </div>
      </div>

      {/* Floating crisp white bottom bar (interactive & mobile responsive) */}
      <div className="relative z-20 mx-2 -mt-7 rounded-2xl border border-line bg-white p-3.5 shadow-[0_18px_40px_-10px_rgba(22,20,15,0.14)] sm:-mt-9 sm:ml-14 sm:mr-1 sm:p-4">
        <div className="flex items-center justify-between gap-2.5 sm:gap-3">
          <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
            <span
              aria-hidden
              className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-line bg-base text-lg font-medium text-primary"
            >
              +
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[10px] font-semibold uppercase tracking-[0.16em] text-muted sm:text-[11px]">
                Featured Service
              </p>
              <Link
                href={active.href}
                className="group inline-flex max-w-full items-center gap-1.5 font-display text-sm font-bold text-primary transition-opacity hover:opacity-75 sm:text-[16px]"
              >
                <span className="truncate">{active.title}</span>
                <span aria-hidden className="shrink-0 transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <span className="mr-0.5 font-display text-xs font-semibold tabular-nums text-muted sm:mr-1">
              {counterLabel}
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-base text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="grid h-9 w-9 place-items-center rounded-full border border-line bg-white text-base text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white"
            >
              ›
            </button>
          </div>
        </div>

        {/* Interactive scrollable slide selector pills — scrollable on mobile, wraps cleanly on desktop */}
        <div
          ref={tabStripRef}
          role="tablist"
          aria-label="Choose a featured service slide"
          className="mt-3 flex w-full max-w-full snap-x items-center gap-1.5 overflow-x-auto border-t border-line/80 pt-2.5 sm:flex-wrap sm:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {SLIDES.map((slide, i) => {
            const isCurrent = i === index;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`Show ${slide.title}`}
                aria-current={isCurrent ? "true" : undefined}
                onClick={() => setIndex(i)}
                className={`shrink-0 snap-start whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium transition-all ${
                  isCurrent
                    ? "bg-primary text-white shadow-2xs"
                    : "border border-line bg-white text-muted hover:border-primary hover:text-primary"
                }`}
              >
                {slide.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
