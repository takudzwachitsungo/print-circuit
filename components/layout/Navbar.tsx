"use client";

import Link from "next/link";
import Image from "next/image";
import Form from "next/form";
import { usePathname } from "next/navigation";
import { useId, useState } from "react";
import { SITE } from "@/lib/site";
import { CATEGORY_SHORT } from "@/lib/products";
import SocialLinks from "@/components/ui/SocialLinks";
import InstallAppButton from "@/components/pwa/InstallAppButton";
import { BagIcon, SearchIcon } from "@/components/ui/icons";
import { useBasket } from "@/components/shop/BasketProvider";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Our work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const PHONE = SITE.phones[0];
const tel = (p: string) => `tel:${p.replace(/\s+/g, "")}`;

function SearchForm({ className = "", autoFocus = false }: { className?: string; autoFocus?: boolean }) {
  const id = useId();
  return (
    <Form action="/shop" role="search" className={`relative ${className}`}>
      <label htmlFor={id} className="sr-only">
        Search products
      </label>
      <input
        id={id}
        name="q"
        type="search"
        autoFocus={autoFocus}
        placeholder="Search products…"
        className="w-full rounded-xl border border-line bg-surface py-2.5 pl-10 pr-4 text-sm text-primary placeholder:text-muted focus:border-primary focus:outline-none"
      />
      <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
    </Form>
  );
}

function BasketButton() {
  const { count, open } = useBasket();
  return (
    <button
      type="button"
      onClick={open}
      aria-label={`Quote basket, ${count} ${count === 1 ? "item" : "items"}`}
      className="relative grid h-10 w-10 place-items-center rounded-full text-primary transition-colors hover:bg-line"
    >
      <BagIcon className="h-5 w-5" />
      {count > 0 && (
        <span
          aria-hidden
          className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-magenta px-1 text-[11px] font-semibold text-white"
        >
          {count}
        </span>
      )}
    </button>
  );
}

const navItemBase =
  "relative rounded-lg px-3.5 py-2 font-medium transition-all duration-200";
const navItemActive = "bg-white text-magenta font-semibold shadow-xs";
const navItemIdle =
  "text-white/95 hover:bg-white/20 hover:text-white hover:-translate-y-0.5 after:absolute after:inset-x-3.5 after:bottom-1 after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:bg-white after:transition-transform after:duration-200 hover:after:scale-x-100";

function CategoriesMenu({ isActive = false }: { isActive?: boolean }) {
  return (
    <div className="group relative">
      <button
        type="button"
        aria-haspopup="true"
        className={`${navItemBase} ${
          isActive
            ? navItemActive
            : `${navItemIdle} group-focus-within:bg-white/20 group-focus-within:text-white`
        }`}
      >
        Categories ▾
      </button>
      <div className="invisible absolute left-0 top-full z-50 pt-2 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
        <ul className="w-56 rounded-2xl border border-line bg-surface p-2 shadow-lg">
          {SITE.services.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/shop?cat=${s.slug}`}
                onClick={(e) => e.currentTarget.blur()}
                className="block rounded-lg px-3 py-2 text-sm text-primary transition-colors hover:bg-tint-pink hover:text-magenta"
              >
                {CATEGORY_SHORT[s.slug]}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const linkClass = (href: string) => `${navItemBase} ${isActive(href) ? navItemActive : navItemIdle}`;
  const mobileLinkClass = (href: string) =>
    `rounded-lg px-3 py-1.5 font-medium transition-colors ${
      isActive(href) ? "bg-tint-pink text-magenta font-semibold" : "text-muted hover:text-primary"
    }`;

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-base/95 backdrop-blur print:hidden">
        <div className="mx-auto flex max-w-[1330px] items-center gap-2 px-4 py-2.5 sm:gap-4 sm:px-5 lg:px-5">
          <Link href="/" className="flex shrink-0 items-center gap-2 font-display text-base font-bold text-primary transition-opacity hover:opacity-95 sm:gap-2.5 sm:text-lg">
            {/* Decorative — the wordmark beside it carries the name. */}
            <Image src="/logo.png" alt="" width={256} height={240} priority className="h-9 w-auto sm:h-10" />
            <span>PRINT <span className="text-magenta">CIRCUIT</span></span>
          </Link>

          <SearchForm className="mx-auto hidden w-full max-w-xl md:block" />

          <div className="ml-auto flex items-center gap-1 md:ml-0">
            <button
              type="button"
              aria-label="Search products"
              aria-expanded={searchOpen}
              onClick={() => setSearchOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-full text-primary hover:bg-line md:hidden"
            >
              <SearchIcon className="h-5 w-5" />
            </button>
            <BasketButton />
            <button
              type="button"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-full text-xl leading-none text-primary hover:bg-line md:hidden"
            >
              ☰
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-line px-4 py-3 md:hidden">
            <SearchForm autoFocus />
          </div>
        )}

        {menuOpen && (
          <div className="border-t border-line bg-base px-4 py-4 md:hidden">
            <ul className="space-y-1">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={() => setMenuOpen(false)} className={`block ${mobileLinkClass(l.href)}`}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 px-3 text-xs font-medium uppercase tracking-[0.2em] text-muted">Categories</p>
            <ul className="mt-1 space-y-1">
              {SITE.services.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/shop?cat=${s.slug}`}
                    onClick={() => setMenuOpen(false)}
                    className="block rounded-lg px-3 py-1.5 text-muted hover:text-primary"
                  >
                    {CATEGORY_SHORT[s.slug]}
                  </Link>
                </li>
              ))}
            </ul>
            <a href={tel(PHONE)} className="mt-4 block px-3 text-sm text-primary">
              Call {PHONE}
            </a>
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 block px-3 text-sm font-medium text-[#1e8e4e] hover:underline"
            >
              Chat on WhatsApp →
            </a>
            <SocialLinks className="mt-3 px-3" />
            <InstallAppButton tone="light" className="mt-4 px-3" />
          </div>
        )}
      </header>

      {/* Mobile scrollable pink navigation bar */}
      <nav
        aria-label="Mobile navigation"
        className="flex items-center gap-1.5 overflow-x-auto border-b border-magenta/90 bg-magenta px-4 py-2 text-xs text-white md:hidden print:hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {LINKS.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1.5 font-medium transition-colors ${
              isActive(l.href)
                ? "bg-white text-magenta font-semibold shadow-2xs"
                : "text-white/95 hover:bg-white/20 hover:text-white"
            }`}
          >
            {l.label}
          </Link>
        ))}
      </nav>

      <nav aria-label="Primary" className="hidden border-b border-magenta/90 bg-magenta text-white shadow-xs md:block print:hidden">
        <div className="mx-auto flex max-w-[1330px] items-center justify-between gap-4 px-4 py-2 text-sm sm:px-5 lg:px-5">
          <div className="flex flex-1 items-center justify-center gap-1 lg:gap-2">
            {LINKS.slice(0, 2).map((l) => (
              <Link key={l.href} href={l.href} className={linkClass(l.href)}>
                {l.label}
              </Link>
            ))}
            <CategoriesMenu isActive={pathname.includes("cat=")} />
            {LINKS.slice(2).map((l) => (
              <Link key={l.href} href={l.href} className={linkClass(l.href)}>
                {l.label}
              </Link>
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-4">
            <a href={tel(PHONE)} className="text-white/90 transition-colors hover:text-white">
              Call <span className="font-semibold text-white">{PHONE}</span>
            </a>
            <SocialLinks variant="compact" tone="dark" />
          </div>
        </div>
      </nav>
    </>
  );
}
