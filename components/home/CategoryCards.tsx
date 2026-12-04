import Link from "next/link";
import Reveal from "@/components/animation/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { CATEGORY_ICONS } from "@/components/ui/icons";
import { SITE } from "@/lib/site";

export default function CategoryCards() {
  return (
    <section
      aria-labelledby="categories-heading"
      className="mx-auto w-full max-w-screen-2xl px-4 py-16 sm:px-6 lg:px-8 xl:px-10"
    >
      <Reveal>
        <div data-testid="reveal-probe">
          <SectionHeading
            id="categories-heading"
            label="Categories"
            title="Shop by category"
            link={{ href: "/shop", label: "All categories" }}
          />
        </div>
      </Reveal>
      <ul className="-mx-4 mt-8 flex snap-x scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-5">
        {SITE.services.map((s) => {
          const Icon = CATEGORY_ICONS[s.slug];
          return (
            <li key={s.slug} className="w-44 shrink-0 snap-start sm:w-auto">
              <Link
                href={`/shop?cat=${s.slug}`}
                className="group flex h-full flex-col items-center rounded-2xl border border-line bg-white p-6 text-center shadow-2xs transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-md"
              >
                <span className="grid h-14 w-14 place-items-center rounded-full border border-line bg-base text-primary transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <span className="mt-4 font-medium text-primary">{s.label}</span>
                <span className="mt-1 text-xs text-muted">View products</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
