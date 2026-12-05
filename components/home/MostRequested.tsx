import SectionHeading from "@/components/ui/SectionHeading";
import ProductGrid from "@/components/shop/ProductGrid";
import { mostRequested } from "@/lib/products";

export default function MostRequested() {
  return (
    <section aria-labelledby="popular-heading" className="mx-auto w-full max-w-[1330px] px-4 py-6 sm:px-5 sm:py-8 lg:px-5">
      <SectionHeading
        id="popular-heading"
        label="Products"
        title="Most requested"
        link={{ href: "/shop", label: "View all" }}
      />
      <div className="mt-8">
        <ProductGrid products={mostRequested(8)} />
      </div>
    </section>
  );
}
