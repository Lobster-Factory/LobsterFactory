import Image from "next/image";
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

        <div>
          <figure className="overflow-hidden rounded-2xl border border-line bg-card shadow-lg">
            <Image
              src={withBasePath("/brand-banner.jpg")}
              alt="Lobster Factory banner from our original stall at 335 Yonge Street"
              width={2048}
              height={768}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-auto w-full"
            />
            <figcaption className="px-4 py-3 text-sm text-muted">
              Where it started: our stall at {siteConfig.address.line1}
            </figcaption>
          </figure>

          <ol className="mt-6 grid grid-cols-2 gap-4">
            <li className="rounded-2xl border border-line bg-card p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Where it started</p>
              <p className="mt-1 font-heading text-xl font-bold uppercase text-ink">
                Food court stall
              </p>
              <p className="text-sm text-muted">{siteConfig.address.line1}</p>
            </li>
            <li className="rounded-2xl border border-accent bg-card p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Coming soon</p>
              <p className="mt-1 font-heading text-xl font-bold uppercase text-ink">
                Our own dine-in
              </p>
              <p className="text-sm text-muted">{newLocation.address}</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
