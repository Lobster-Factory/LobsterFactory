import { MapPin } from "lucide-react";
import { ByOpening } from "@/components/by-opening";
import { siteConfig } from "@/lib/site";

export function NewLocation() {
  const { newLocation } = siteConfig;
  if (!newLocation.enabled) return null;

  return (
    <section aria-labelledby="new-location-heading" className="px-4 pt-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 rounded-2xl bg-hot px-6 py-6 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
            New Location
          </p>
          <h2 id="new-location-heading" className="text-2xl uppercase sm:text-3xl">
            <ByOpening before={newLocation.heading} after={newLocation.openHeading} />
          </h2>
          <p className="mt-1 text-white/90">
            <ByOpening before={newLocation.text} after={newLocation.openText} />
          </p>
        </div>
        {newLocation.address && (
          <p className="flex shrink-0 items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-hot">
            <MapPin size={16} aria-hidden />
            {newLocation.address}
          </p>
        )}
      </div>
    </section>
  );
}
