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
  ctaLabel: string;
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
    ctaLabel: "Shop T-Shirts",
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
    ctaLabel: "Explore Banners",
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
    ctaLabel: "Order Stickers",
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
    ctaLabel: "Start Branding",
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
    ctaLabel: "View Web Packages",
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
    ctaLabel: "Browse Stationery",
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
    ctaLabel: "Order Flyers",
    image: "/showcase/hero-flyers.jpg",
    alt: "Full-colour folded company brochures and A5 flyers from Print Circuit",
    href: "/shop/flyers-brochures",
  },
];

const AUTO_ADVANCE_MS = 4500;
const DRAG_THRESHOLD_PX = 40;

export default function HeroShowcaseSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [manualPause, setManualPause] = useState(false);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const tabStripRef = useRef<HTMLDivElement>(null);

  const total = SLIDES.length;
  const active = SLIDES[index];
  const isAutoPaused = paused || manualPause;

  const next = useCallback(() => {
    setIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isAutoPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(next, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isAutoPaused, next]);

  // Keep active mobile tab pill centered horizontally without scrolling the page vertically.
  useEffect(() => {
    const strip = tabStripRef.current;
    if (!strip) return;
    const btn = strip.children[index] as HTMLElement | undefined;
    if (!btn) return;
    const targetLeft = btn.offsetLeft - strip.clientWidth / 2 + btn.clientWidth / 2;
    strip.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }, [index]);

  const handlePointerDown = (e: React.PointerEvent) => {
    pointerStart.current = { x: e.clientX, y: e.clientY };
    setPaused(true);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    const start = pointerStart.current;
    pointerStart.current = null;
    setPaused(false);
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > DRAG_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy)) {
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
      onMouseLeave={() => {
        setPaused(false);
        pointerStart.current = null;
      }}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative w-full focus:outline-none"
    >
      {/* Large Rectangular Sliding Banner Frame */}
      <div className="relative">
        <div
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            pointerStart.current = null;
            setPaused(false);
          }}
          className="relative w-full touch-pan-y overflow-hidden rounded-sm border border-line bg-ink shadow-[0_18px_45px_-14px_rgba(22,20,15,0.2)] cursor-grab active:cursor-grabbing"
        >
          {/* Horizontal Sliding Track */}
          <div
            className="flex transition-transform duration-500 ease-out select-none"
            style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}
          >
            {SLIDES.map((slide, i) => (
              <div
                key={slide.id}
                aria-hidden={i !== index}
                className="relative aspect-[4/3] w-full shrink-0 sm:aspect-[16/9]"
              >
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  priority={i < 2}
                  draggable={false}
                  sizes="(min-width: 1024px) 760px, 100vw"
                  className="object-cover"
                />

                {/* Editorial gradient overlay for legible headline & CTA */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15 sm:bg-gradient-to-r sm:from-black/15 sm:via-black/30 sm:to-black/80"
                />

                {/* Top-left service badge */}
                <div className="absolute left-3.5 top-3.5 z-10 sm:left-6 sm:top-5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/55 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md sm:text-[11px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-magenta" aria-hidden />
                    {slide.eyebrow}
                  </span>
                </div>

                {/* Slide overlay headline + CTA positioned clear of side arrow buttons */}
                <div className="absolute inset-x-12 bottom-3.5 z-10 flex flex-col items-center justify-end text-center sm:inset-y-6 sm:left-auto sm:right-12 sm:max-w-[54%] sm:items-end sm:justify-center sm:text-right">
                  <p className="font-display text-lg font-extrabold uppercase leading-tight tracking-tight text-white drop-shadow sm:text-2xl lg:text-3xl">
                    {slide.title}
                  </p>
                  <p className="mt-1 font-serif text-xs italic text-white/95 drop-shadow sm:mt-1.5 sm:text-lg">
                    {slide.tagline}
                  </p>
                  <Link
                    href={slide.href}
                    tabIndex={i === index ? 0 : -1}
                    className="mt-2.5 inline-flex min-h-10 items-center gap-2 rounded-full bg-magenta px-4 py-2 text-xs font-bold uppercase tracking-wide text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-white hover:text-magenta active:scale-95 sm:mt-4 sm:min-h-11 sm:px-5 sm:py-2.5 sm:text-sm"
                  >
                    <span>{slide.ctaLabel}</span>
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Left & Right Double-Chevron Edge Arrows (like Pixartprinting) */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous slide"
          className="absolute left-2 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-white/95 text-sm font-bold text-primary shadow-md transition-all hover:scale-105 hover:bg-magenta hover:text-white hover:border-magenta sm:-left-4"
        >
          «
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next slide"
          className="absolute right-2 top-1/2 z-20 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-white/95 text-sm font-bold text-primary shadow-md transition-all hover:scale-105 hover:bg-magenta hover:text-white hover:border-magenta sm:-right-4"
        >
          »
        </button>
      </div>

      {/* Interactive Bottom Selector Bar */}
      <div className="mt-3 rounded-xl border border-line bg-white p-3 shadow-xs sm:p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 flex-1 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setManualPause((p) => !p)}
              aria-label={manualPause ? "Resume slideshow" : "Pause slideshow"}
              title={manualPause ? "Play" : "Pause"}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line bg-base text-xs font-bold text-primary transition-colors hover:border-magenta hover:text-magenta active:scale-95"
            >
              {manualPause ? "▶" : "❚❚"}
            </button>
            <div className="min-w-0 flex-1">
              <Link
                href={active.href}
                className="group inline-flex max-w-full items-center gap-1.5 font-display text-sm font-bold text-primary transition-colors hover:text-magenta sm:text-base"
              >
                <span className="truncate">{active.title}</span>
                <span aria-hidden className="shrink-0 transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
            </div>
          </div>

          <span className="font-display text-xs font-semibold tabular-nums text-muted">
            {counterLabel}
          </span>
        </div>

        {/* Scrollable on phones, wrapped cleanly on desktop */}
        <div
          ref={tabStripRef}
          role="tablist"
          aria-label="Choose a featured service slide"
          className="mt-2.5 flex w-full max-w-full snap-x items-center gap-1.5 overflow-x-auto border-t border-line/80 pt-2.5 sm:flex-wrap sm:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
                className={`shrink-0 snap-start whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-all active:scale-95 ${
                  isCurrent
                    ? "bg-magenta text-white shadow-2xs"
                    : "border border-line bg-base text-primary hover:border-magenta hover:bg-tint-pink hover:text-magenta"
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
