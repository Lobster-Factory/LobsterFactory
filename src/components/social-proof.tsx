import Image from "next/image";
import { Star } from "lucide-react";
import { InstagramIcon } from "@/components/icons";
import { InstagramEmbeds } from "@/components/instagram-embeds";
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
  const { reviews, instagramPosts, social } = siteConfig;

  return (
    <section id="reviews" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="mb-2 font-serif text-xl italic text-accent">Loved by locals</p>
        <h2 className="mb-10 text-4xl uppercase text-ink sm:text-5xl">
          What Toronto <span className="text-accent">is saying</span>
        </h2>

        {/* Google reviews */}
        <div className="rounded-2xl border border-line bg-card p-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="font-heading text-6xl font-bold leading-none text-ink">
                {reviews.rating.toFixed(1)}
              </span>
              <span>
                <Stars value={reviews.rating} size={20} />
                <span className="mt-1 block text-sm text-muted">
                  {reviews.count} reviews on Google
                </span>
              </span>
            </div>
            <a
              href={reviews.url}
              target="_blank"
              rel="noreferrer noopener"
              className="rounded-full bg-accent px-6 py-3 font-semibold text-black transition hover:bg-accent-dark"
            >
              Read all reviews on Google
            </a>
          </div>

          <ul className="grid gap-4 md:grid-cols-3">
            {reviews.items.map((review) => (
              <li key={review.name} className="flex flex-col rounded-xl bg-sand p-5">
                <Stars value={review.stars} size={14} />
                <blockquote className="mt-3 flex-1 text-ink">&ldquo;{review.text}&rdquo;</blockquote>
                <p className="mt-3 text-sm font-semibold text-muted">{review.name}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Instagram */}
        {instagramPosts.length > 0 && (
          <div className="mt-6 overflow-hidden rounded-2xl border border-line bg-card p-4 sm:p-6">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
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
                  <span className="block text-sm text-muted">Latest from our Instagram</span>
                </span>
              </div>
              <a
                href={social.instagram}
                target="_blank"
                rel="noreferrer noopener"
                className="flex items-center gap-2 rounded-full border-2 border-white px-6 py-2.5 font-semibold text-white transition hover:bg-white hover:text-black"
              >
                <InstagramIcon className="h-4 w-4" /> Follow on Instagram
              </a>
            </div>

            <InstagramEmbeds urls={instagramPosts.map((p) => p.url)} />
          </div>
        )}
      </div>
    </section>
  );
}
