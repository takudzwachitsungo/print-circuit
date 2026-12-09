import ButtonLink from "@/components/ui/ButtonLink";
import { type Service } from "@/lib/services";

export default function StickyQuoteCta({ service }: { service: Service }) {
  return (
    <div className="sticky bottom-4 z-40 ml-4 mr-auto mt-12 w-[calc(100%-5.5rem)] max-w-3xl sm:mx-auto sm:mt-14 sm:w-full sm:px-4">
      <div className="flex flex-col items-center justify-between gap-3 rounded-3xl border border-line bg-surface/95 p-3.5 shadow-lg backdrop-blur sm:flex-row sm:rounded-full sm:pl-6">
        <p className="text-center font-display text-sm text-primary sm:text-left sm:text-base">
          Ready to start your {service.label.toLowerCase()} project?
        </p>
        <ButtonLink href="/contact" className="w-full rounded-full sm:w-auto">
          Request a quote for this
        </ButtonLink>
      </div>
    </div>
  );
}
