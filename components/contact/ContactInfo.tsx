import { SITE } from "@/lib/site";
import ButtonLink from "@/components/ui/ButtonLink";

const MAP_SRC =
  "https://www.google.com/maps?q=" +
  encodeURIComponent(SITE.address) +
  "&output=embed";

export default function ContactInfo() {
  return (
    <aside
      aria-label="Our studio hours and map"
      className="space-y-6 rounded-3xl border border-line bg-surface p-6 sm:p-8"
    >
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-magenta">
          Direct Chat
        </p>
        <h2 className="mt-2 font-display text-xl font-semibold text-primary">
          Need a faster reply?
        </h2>
        <p className="mt-2 text-sm text-muted">
          Message our studio team directly on WhatsApp for quick quotes and artwork checks.
        </p>
        <ButtonLink href={SITE.whatsapp} variant="whatsapp" external className="mt-4 w-full sm:w-auto">
          Chat on WhatsApp
        </ButtonLink>
      </div>

      <div className="border-t border-line pt-6">
        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
          Opening hours
        </h3>
        <dl className="mt-3 space-y-2 text-sm">
          {SITE.hours.map((h) => (
            <div key={h.days} className="flex justify-between gap-6">
              <dt className="text-muted">{h.days}</dt>
              <dd className="font-medium text-primary">{h.time}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="overflow-hidden rounded-2xl border border-line">
        <iframe
          title="Print Circuit location map"
          src={MAP_SRC}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="aspect-[4/3] w-full"
        />
      </div>
    </aside>
  );
}
