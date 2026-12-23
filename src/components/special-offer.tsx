import Image from "next/image";
import { CalendarDays, Phone } from "lucide-react";
import { ByDate } from "@/components/by-opening";
import { siteConfig } from "@/lib/site";
import { withBasePath } from "@/lib/base-path";

// Limited-time offer. Hides itself once settings.special.endsAt passes.
export function SpecialOffer() {
  const { special } = siteConfig;
  if (!special.enabled) return null;

  return (
    <ByDate
      at={special.endsAt}
      after={null}
      before={
        <section id="special" aria-labelledby="special-heading" className="scroll-mt-20 px-4 pt-10 sm:px-6">
          <div className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl border border-accent bg-card md:grid-cols-[2fr_3fr]">
            <a
              href={withBasePath(special.image)}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Open the special's flyer"
            >
              <Image
                src={withBasePath(special.image)}
                alt={`${special.heading} flyer`}
                width={836}
                height={1050}
                sizes="(min-width: 768px) 40vw, 100vw"
                className="h-full w-full object-cover"
              />
            </a>

            <div className="flex flex-col justify-center p-6 sm:p-10">
              <p className="font-serif text-xl italic text-accent">{special.eyebrow}</p>
              <h2 id="special-heading" className="mt-1 text-4xl uppercase leading-tight text-ink sm:text-5xl">
                {special.heading}
              </h2>
              <p className="mt-3 flex items-center gap-2 font-semibold text-ink">
                <CalendarDays size={18} className="shrink-0 text-accent" aria-hidden />
                {special.dates}
              </p>
              <p className="mt-4 text-lg text-muted">{special.text}</p>

              <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
                {special.prices.map((p) => (
                  <div key={p.label} className="flex flex-col-reverse">
                    <dt className="text-sm text-muted">{p.label}</dt>
                    <dd className="font-heading text-4xl font-bold text-accent">${p.price}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7">
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-semibold text-black transition hover:bg-accent-dark"
                >
                  <Phone size={16} aria-hidden /> Call to Reserve
                  <span className="hidden sm:inline">· {siteConfig.phoneDisplay}</span>
                </a>
              </div>
              <p className="mt-4 text-sm text-muted">{special.note}</p>
            </div>
          </div>
        </section>
      }
    />
  );
}
