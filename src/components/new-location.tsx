import { MapPin, UtensilsCrossed } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function NewLocation() {
  const { newLocation } = siteConfig;
  if (!newLocation.enabled) return null;

  return (
    <section aria-labelledby="new-location-heading" className="bg-brand-black px-6 py-12">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 rounded-xl border-2 border-brand-gold/60 bg-gradient-to-br from-brand-red/25 via-brand-charcoal to-brand-charcoal p-8 text-center shadow-lg sm:flex-row sm:text-left">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2 border-brand-gold bg-brand-red text-brand-cream">
          <UtensilsCrossed size={24} aria-hidden />
        </span>
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.4em] text-brand-gold-light">
            New Location
          </p>
          <h2 id="new-location-heading" className="mb-2 text-3xl text-brand-cream">
            {newLocation.heading}
          </h2>
          <p className="text-brand-tan">{newLocation.text}</p>
          {newLocation.address && (
            <p className="mt-2 flex items-center justify-center gap-1.5 font-semibold text-brand-gold-light sm:justify-start">
              <MapPin size={16} className="shrink-0 text-brand-red" aria-hidden />
              {newLocation.address}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
