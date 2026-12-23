import Image from "next/image";
import { MapPin } from "lucide-react";
import { ByOpening } from "@/components/by-opening";
import { InstagramIcon } from "@/components/icons";
import { siteConfig } from "@/lib/site";
import { withBasePath } from "@/lib/base-path";

export function Story() {
  const { story, newLocation } = siteConfig;
  if (!story.enabled) return null;

  return (
    <section id="story" className="border-t border-line bg-sand py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">Our Story</p>
          <h2 className="mb-6 text-4xl uppercase leading-tight text-ink sm:text-5xl">
            {story.heading}
          </h2>
          <div className="space-y-4 text-lg text-muted">
            {story.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
          {story.signoff && (
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-black transition hover:bg-accent-dark"
            >
              <InstagramIcon className="h-4 w-4" /> {story.signoff}
            </a>
          )}
        </div>

        <figure className="overflow-hidden rounded-2xl border border-line bg-card shadow-lg">
          <span className="relative block aspect-[5/4]">
            <Image
              src={withBasePath("/gallery/new/boil-15.jpg")}
              alt="Lobster, king crab and snow crab seafood boil spread"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </span>
          <figcaption className="flex items-center gap-2 px-5 py-4 font-semibold text-ink">
            <MapPin size={18} className="shrink-0 text-accent" aria-hidden />
            <span>
              {siteConfig.isOpen && (
                <ByOpening before={`Opening ${siteConfig.openingLabel} at `} after="Now open at " />
              )}
              {newLocation.address}
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
