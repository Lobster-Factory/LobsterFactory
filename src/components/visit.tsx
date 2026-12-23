import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { ByOpening } from "@/components/by-opening";
import { PrimaryCta } from "@/components/primary-cta";
import { DeliveryLinks } from "@/components/delivery-links";

export function Visit() {
  return (
    <section id="visit" className="border-t border-line bg-card py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="mb-8 text-4xl uppercase text-ink sm:text-5xl">
            {siteConfig.isOpen ? "Visit" : "Opening"}{" "}
            <span className="text-accent">{siteConfig.isOpen ? "Us" : "Soon"}</span>
          </h2>

          <ul className="mb-8 space-y-5">
            <li className="flex items-start gap-4">
              <MapPin size={20} className="mt-0.5 shrink-0 text-accent" />
              <address className="not-italic">{siteConfig.fullAddress}</address>
            </li>
            <li className="flex items-start gap-4">
              <Clock size={20} className="mt-0.5 shrink-0 text-accent" />
              <span className="space-y-1">
                {siteConfig.isOpen && (
                  <ByOpening
                    before={
                      <span className="block font-semibold text-accent">
                        Opening {siteConfig.openingLabel}
                      </span>
                    }
                    after={null}
                  />
                )}
                {siteConfig.isOpen
                  ? siteConfig.hours.map((h) => (
                      <span key={h.day} className="block">
                        <span className="font-semibold">{h.day}:</span> {h.time}
                      </span>
                    ))
                  : "Not open yet. Opening date and hours coming soon."}
                {siteConfig.isOpen && siteConfig.hoursNote && (
                  <span className="block text-muted">{siteConfig.hoursNote}</span>
                )}
              </span>
            </li>
            <li className="flex items-center gap-4">
              <Phone size={20} className="shrink-0 text-accent" />
              <a href={`tel:${siteConfig.phone}`} className="hover:text-accent">
                {siteConfig.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-4">
              <Mail size={20} className="shrink-0 text-accent" />
              <a href={`mailto:${siteConfig.email}`} className="break-all hover:text-accent">
                {siteConfig.email}
              </a>
            </li>
          </ul>

          <div className="flex flex-wrap gap-3">
            <PrimaryCta className="flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-semibold text-black transition hover:bg-accent-dark" />
            {siteConfig.isOpen && (
              <a
                href={siteConfig.directionsUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-2 rounded-full border-2 border-ink px-7 py-3 font-semibold text-ink transition hover:bg-ink hover:text-black"
              >
                <Navigation size={17} /> Directions
              </a>
            )}
          </div>
          <DeliveryLinks className="mt-4" />
        </div>

        <div className="overflow-hidden rounded-2xl border border-line">
          <iframe
            title={`Map of ${siteConfig.name} at ${siteConfig.fullAddress}`}
            src={siteConfig.mapsEmbedSrc}
            className="h-full min-h-[360px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
