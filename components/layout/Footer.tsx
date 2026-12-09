import Link from "next/link";
import Image from "next/image";
import { SITE } from "@/lib/site";
import { CATEGORY_SHORT, mostRequested } from "@/lib/products";
import SocialLinks from "@/components/ui/SocialLinks";
import InstallAppButton from "@/components/pwa/InstallAppButton";

const COMPANY = [
  { href: "/about", label: "About" },
  { href: "/work", label: "Our work" },
  { href: "/services", label: "Services" },
  { href: "/quote", label: "Online Quote" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
];

const heading = "text-xs font-medium uppercase tracking-[0.2em] text-surface/50";
const link = "text-sm text-surface/80 transition-colors hover:text-surface";

export default function Footer() {
  return (
    <footer className="mt-auto bg-ink text-surface print:hidden">
      <div className="mx-auto grid max-w-[1330px] gap-8 px-4 py-10 sm:gap-10 sm:px-5 sm:py-12 lg:px-5 md:grid-cols-2 lg:grid-cols-5">
        <div>
          <Link href="/" className="flex items-center gap-2.5 font-display text-lg font-semibold">
            <Image src="/logo.png" alt="" width={256} height={240} className="h-12 w-auto rounded-lg bg-surface p-1" />
            <span>PRINT <span className="text-magenta">CIRCUIT</span></span>
          </Link>
          <p className="mt-4 text-sm text-surface/70">{SITE.address}</p>
          <dl className="mt-4 space-y-1 text-sm text-surface/70">
            {SITE.hours.map((h) => (
              <div key={h.days} className="flex gap-2">
                <dt>{h.days}:</dt>
                <dd>{h.time}</dd>
              </div>
            ))}
          </dl>
          <InstallAppButton tone="dark" className="mt-4" />
        </div>

        <div>
          <h3 className={heading}>Shop</h3>
          <ul className="mt-4 space-y-2">
            {mostRequested(6).map((p) => (
              <li key={p.slug}>
                <Link href={`/shop/${p.slug}`} className={link}>
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className={heading}>Categories</h3>
          <ul className="mt-4 space-y-2">
            {SITE.services.map((s) => (
              <li key={s.slug}>
                <Link href={`/shop?cat=${s.slug}`} className={link}>
                  {CATEGORY_SHORT[s.slug]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className={heading}>Company</h3>
          <ul className="mt-4 space-y-2">
            {COMPANY.map((c) => (
              <li key={c.href}>
                <Link href={c.href} className={link}>
                  {c.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className={heading}>Get in touch</h3>
          <address className="mt-4 space-y-2 not-italic">
            {SITE.phones.map((p) => (
              <p key={p}>
                <a href={`tel:${p.replace(/\s+/g, "")}`} className={link}>
                  {p}
                </a>
              </p>
            ))}
            <p>
              <a href={`mailto:${SITE.email}`} className={link}>
                {SITE.email}
              </a>
            </p>
            <p>
              <a href={`mailto:${SITE.careersEmail}`} className={link}>
                {SITE.careersEmail}
              </a>
            </p>
            <p>
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className={link}>
                Chat on WhatsApp
              </a>
            </p>
          </address>
          <SocialLinks tone="dark" className="mt-4" />
        </div>
      </div>

      <div className="border-t border-line bg-white text-primary">
        <div className="mx-auto flex max-w-[1330px] flex-col items-center justify-between gap-3 px-4 py-4 pb-20 text-xs text-muted sm:flex-row sm:px-5 sm:pb-4 lg:px-5 lg:pr-20">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} {SITE.legalName}. All rights reserved.
          </p>

          <ul
            aria-label="Accepted payment methods"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
          >
            {/* VISA */}
            <li aria-label="Visa" title="Visa" className="flex items-center">
              <svg
                aria-hidden="true"
                viewBox="0 0 64 20"
                className="h-4 w-auto fill-[#1A1F71]"
              >
                <text
                  x="0"
                  y="16"
                  fontFamily="Arial, Helvetica, sans-serif"
                  fontSize="18"
                  fontWeight="900"
                  fontStyle="italic"
                  letterSpacing="-0.5"
                >
                  VISA
                </text>
              </svg>
              <span className="sr-only">Visa</span>
            </li>

            {/* Mastercard */}
            <li aria-label="Mastercard" title="Mastercard" className="flex flex-col items-center">
              <svg aria-hidden="true" viewBox="0 0 36 22" className="h-5 w-auto">
                <circle cx="13" cy="11" r="9.5" fill="#EB001B" />
                <circle cx="23" cy="11" r="9.5" fill="#F79E1B" fillOpacity="0.9" />
              </svg>
              <span className="-mt-0.5 text-[9px] font-semibold tracking-tight text-primary">
                mastercard
              </span>
            </li>

            {/* EcoCash */}
            <li aria-label="EcoCash" title="EcoCash" className="flex items-center font-display text-sm font-bold tracking-tight">
              <span className="text-[#1D5CA6]">Eco</span>
              <span className="text-[#D9232A]">Cash</span>
            </li>

            {/* Bank transfer */}
            <li className="flex items-center gap-1.5 text-xs font-semibold text-primary">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 text-muted"
              >
                <path d="M3 10h18" />
                <path d="M5 10v7" />
                <path d="M10 10v7" />
                <path d="M14 10v7" />
                <path d="M19 10v7" />
                <path d="M3 20h18" />
                <path d="m12 3 9 5H3l9-5Z" />
              </svg>
              <span>Bank transfer</span>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
