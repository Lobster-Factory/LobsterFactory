import Image from "next/image";
import { Star } from "lucide-react";
import { InstagramIcon } from "@/components/icons";
import { siteConfig } from "@/lib/site";
import { withBasePath } from "@/lib/base-path";

function Stars({ value, size = 16 }: { value: number; size?: number }) {
  return (
    <span className="flex" aria-label={`${value} out of 5 stars`} role="img">
      {Array.from({ length: 5 }, (_, i) => {
        const fill = Math.max(0, Math.min(1, value - i)) * 100;
        return (
          <span key={i} className="relative" style={{ width: size, height: size }} aria-hidden>
            <Star size={size} className="absolute inset-0 text-accent/30" />
            <span className="absolute inset-0 overflow-hidden" style={{ width: `${fill}%` }}>
              <Star size={size} className="fill-accent text-accent" />
            </span>
          </span>
        );
      })}
    </span>
  );
}

function instagramHandle(url: string) {
  return "@" + url.replace(/\/+$/, "").split("/").pop();
}

export function SocialProof() {
  const { reviews, instagramPhotos, social } = siteConfig;

  return (
    <section id="reviews" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="mb-2 font-serif text-xl italic text-accent">Loved by locals</p>
        <h2 className="mb-10 text-4xl uppercase text-ink sm:text-5xl">
          What Toronto <span className="text-accent">is saying</span>
        </h2>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Google reviews */}
          <div className="flex flex-col rounded-2xl border border-line bg-card p-6">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="font-heading text-6xl font-bold leading-none text-ink">
                  {reviews.rating.toFixed(1)}
                </span>
                <span>
                  <Stars value={reviews.rating} size={20} />
                  <span className="mt-1 block text-sm text-muted">
                    {reviews.count} Google reviews
                  </span>
                </span>
              </div>
              <span className="rounded-full border border-line px-3 py-1 text-xs font-semibold uppercase tracking-wider text-muted">
                Google
              </span>
            </div>

            <ul className="flex-1 space-y-4">
              {reviews.items.map((review) => (
                <li key={review.name} className="rounded-xl bg-sand p-4">
                  <Stars value={review.stars} size={14} />
                  <blockquote className="mt-2 text-ink">&ldquo;{review.text}&rdquo;</blockquote>
                  <p className="mt-2 text-sm font-semibold text-muted">{review.name}</p>
                </li>
              ))}
            </ul>

            <a
              href={reviews.url}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-6 self-start rounded-full bg-accent px-6 py-3 font-semibold text-black transition hover:bg-accent-dark"
            >
              Read all reviews on Google
            </a>
          </div>

          {/* Instagram */}
          <div className="flex flex-col rounded-2xl border border-line bg-card p-6">
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] p-[2px]">
                <Image
                  src={withBasePath("/logo.jpg")}
                  alt=""
                  width={44}
                  height={44}
                  className="h-full w-full rounded-full object-cover"
                />
              </span>
              <span>
                <span className="block font-semibold text-ink">{instagramHandle(social.instagram)}</span>
                <span className="block text-sm text-muted">Fresh boils, new specials, opening news</span>
              </span>
            </div>

            <div className="grid flex-1 grid-cols-3 content-start gap-1.5">
              {instagramPhotos.map((photo) => (
                <a
                  key={photo.image}
                  href={social.instagram}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group relative aspect-square overflow-hidden rounded-lg"
                >
                  <Image
                    src={withBasePath(photo.image)}
                    alt={photo.caption}
                    fill
                    sizes="(min-width: 1024px) 16vw, 33vw"
                    className="object-cover transition group-hover:scale-105"
                  />
                  <span className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 to-transparent p-2 text-xs font-semibold text-white opacity-0 transition group-hover:opacity-100">
                    {photo.caption}
                  </span>
                </a>
              ))}
            </div>

            <a
              href={social.instagram}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-6 flex items-center gap-2 self-start rounded-full border-2 border-white px-6 py-2.5 font-semibold text-white transition hover:bg-white hover:text-black"
            >
              <InstagramIcon className="h-4 w-4" /> Follow on Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
