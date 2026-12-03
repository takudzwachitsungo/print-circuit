import type { Metadata } from "next";
import Link from "next/link";
import Form from "next/form";
import { SITE } from "@/lib/site";
import {
  CATEGORY_SHORT,
  PRODUCTS,
  isCategory,
  productsByCategory,
  searchProducts,
} from "@/lib/products";
import ProductGrid from "@/components/shop/ProductGrid";
import { SearchIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Shop printing & branding products",
  description:
    "Browse business cards, flyers, banners, signage, stationery and websites from Print Circuit in Harare — add what you need to a quote.",
  alternates: { canonical: "/shop" },
  openGraph: { url: "/shop" },
};

const PAGE_SIZE = 16;

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>;

/** Repeated params (?cat=a&cat=b) arrive as arrays — use the first. */
function first(value: string | string[] | undefined): string {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

function shopHref(cat: string | null, q: string, page = 1): string {
  const params = new URLSearchParams();
  if (cat) params.set("cat", cat);
  if (q) params.set("q", q);
  if (page > 1) params.set("page", String(page));
  const qs = params.toString();
  return qs ? `/shop?${qs}` : "/shop";
}

export default async function ShopPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const rawCat = first(params.cat);
  const category = isCategory(rawCat) ? rawCat : null;
  const q = first(params.q).trim().slice(0, 100);
  const results = searchProducts(q, category ? productsByCategory(category) : PRODUCTS);

  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const parsedPage = Number.parseInt(first(params.page), 10);
  const currentPage = Number.isFinite(parsedPage)
    ? Math.min(Math.max(1, parsedPage), totalPages)
    : 1;
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const pageProducts = results.slice(startIndex, startIndex + PAGE_SIZE);
  const endIndex = startIndex + pageProducts.length;

  const chips: { slug: string | null; label: string }[] = [
    { slug: null, label: "All" },
    ...SITE.services.map((s) => ({ slug: s.slug, label: CATEGORY_SHORT[s.slug] })),
  ];

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <main className="w-full">
      {/* First Page / Hero Section (White Background matching Services) */}
      <section
        aria-label="Shop Catalog"
        className="relative w-full border-b border-line bg-white"
      >
        <div className="relative mx-auto w-full max-w-screen-2xl px-4 pt-10 pb-12 sm:px-6 sm:pt-14 sm:pb-14 lg:px-8 xl:px-10">
          {/* Top Eyebrow */}
          <div className="flex items-center gap-3">
            <span className="h-0.5 w-10 bg-magenta" />
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-magenta">
              Catalog &amp; Pricing
            </p>
          </div>
          {/* Main Display Heading */}
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-primary sm:text-5xl lg:text-6xl">
            {category ? (
              <>
                Shop <span className="text-magenta">{CATEGORY_SHORT[category]}.</span>
              </>
            ) : (
              <>
                Shop <span className="text-magenta">all.</span>
              </>
            )}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Add what you need to your quote — we&rsquo;ll reply with prices, usually the same day.
          </p>

          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <nav aria-label="Categories" className="flex flex-wrap gap-2">
              {chips.map((chip) => {
                const active = chip.slug === category;
                return (
                  <Link
                    key={chip.label}
                    href={shopHref(chip.slug, q, 1)}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                      active
                        ? "border-primary bg-primary text-surface"
                        : "border-line bg-surface text-primary hover:border-primary"
                    }`}
                  >
                    {chip.label}
                  </Link>
                );
              })}
            </nav>
            <Form action="/shop" role="search" className="relative w-full lg:max-w-sm">
              {category && <input type="hidden" name="cat" value={category} />}
              <label htmlFor="shop-search" className="sr-only">
                Search the catalogue
              </label>
              <input
                key={q}
                id="shop-search"
                name="q"
                type="search"
                defaultValue={q}
                placeholder="Search products…"
                className="w-full rounded-xl border border-line bg-surface py-2.5 pl-10 pr-4 text-sm text-primary placeholder:text-muted focus:border-primary focus:outline-none"
              />
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            </Form>
          </div>
        </div>
      </section>

      {/* Catalog Grid Section */}
      <div className="mx-auto w-full max-w-screen-2xl px-4 pb-20 pt-8 sm:px-6 lg:px-8 xl:px-10">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
          <p aria-live="polite">
            {totalPages > 1 ? (
              <>
                Showing {startIndex + 1}&ndash;{endIndex} of {results.length}{" "}
                {results.length === 1 ? "product" : "products"}
              </>
            ) : (
              <>
                {results.length} {results.length === 1 ? "product" : "products"}
              </>
            )}
            {q && <> for &ldquo;{q}&rdquo;</>}
          </p>
          {totalPages > 1 && (
            <p className="font-medium text-primary">
              Page {currentPage} of {totalPages}
            </p>
          )}
        </div>

        {pageProducts.length > 0 ? (
          <>
            <div className="mt-6">
              <ProductGrid products={pageProducts} label="Products" />
            </div>

            {totalPages > 1 && (
              <nav
                aria-label="Pagination"
                className="mt-14 flex flex-wrap items-center justify-center gap-2 border-t border-line pt-8"
              >
                {currentPage > 1 ? (
                  <Link
                    href={shopHref(category, q, currentPage - 1)}
                    className="rounded-xl border border-line bg-surface px-4 py-2 text-sm font-medium text-primary transition-colors hover:border-primary"
                  >
                    ← Prev
                  </Link>
                ) : (
                  <span
                    aria-disabled="true"
                    className="rounded-xl border border-line bg-base px-4 py-2 text-sm font-medium text-muted opacity-50"
                  >
                    ← Prev
                  </span>
                )}

                {pageNumbers.map((num) => {
                  const active = num === currentPage;
                  return (
                    <Link
                      key={num}
                      href={shopHref(category, q, num)}
                      aria-current={active ? "page" : undefined}
                      aria-label={`Page ${num}`}
                      className={`grid h-10 min-w-10 place-items-center rounded-xl border px-3 text-sm font-semibold transition-colors ${
                        active
                          ? "border-magenta bg-magenta text-white"
                          : "border-line bg-surface text-primary hover:border-primary"
                      }`}
                    >
                      {num}
                    </Link>
                  );
                })}

                {currentPage < totalPages ? (
                  <Link
                    href={shopHref(category, q, currentPage + 1)}
                    className="rounded-xl border border-line bg-surface px-4 py-2 text-sm font-medium text-primary transition-colors hover:border-primary"
                  >
                    Next →
                  </Link>
                ) : (
                  <span
                    aria-disabled="true"
                    className="rounded-xl border border-line bg-base px-4 py-2 text-sm font-medium text-muted opacity-50"
                  >
                    Next →
                  </span>
                )}
              </nav>
            )}
          </>
        ) : (
          <div className="mt-6 rounded-3xl border border-line bg-surface p-10 text-center">
            <p className="font-display text-2xl text-primary">Can&rsquo;t find it?</p>
            <p className="mt-2 text-muted">We print and design far more than what&rsquo;s listed.</p>
            <Link
              href="/contact"
              className="mt-6 inline-block font-medium text-primary underline underline-offset-4 hover:text-magenta"
            >
              Describe it in a custom quote →
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
