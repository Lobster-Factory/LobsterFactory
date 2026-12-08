import Image from "next/image";
import { InstagramIcon, TiktokIcon } from "@/components/icons";
import { siteConfig } from "@/lib/site";
import { withBasePath } from "@/lib/base-path";

// One photo per dish. The first one is shown wide.
const posts = [
  { src: "/gallery/new/boil-15.jpg", caption: "Lobster, King Crab & Snow Crab Spread" },
  { src: "/gallery/new/boil-01.jpg", caption: "Lobster Boil" },
  { src: "/gallery/new/boil-10.jpg", caption: "King Crab Legs Boil" },
  { src: "/gallery/new/boil-05.jpg", caption: "Snow Crab Legs Boil" },
  { src: "/gallery/new/boil-13.jpg", caption: "Dungeness Crab Boil" },
  { src: "/gallery/new/boil-08.jpg", caption: "Shrimp, Clams & Mussels Boil" },
  { src: "/gallery/new/boil-06.jpg", caption: "Shrimp Boil" },
  { src: "/gallery/new/boil-04.jpg", caption: "Mussels Boil" },
  { src: "/gallery/new/boil-02.jpg", caption: "Clams Boil" },
  { src: "/gallery/new/boil-17.jpg", caption: "Chicken Slices Boil" },
  { src: "/gallery/new/boil-18.jpg", caption: "Shrimp Fried Rice" },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="text-4xl uppercase text-ink sm:text-5xl">
            Fresh <span className="text-accent">Catch</span>
          </h2>
          <div className="flex gap-3">
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-sm font-semibold text-ink transition hover:border-ink"
            >
              <InstagramIcon className="h-4 w-4" /> Instagram
            </a>
            <a
              href={siteConfig.social.tiktok}
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-sm font-semibold text-ink transition hover:border-ink"
            >
              <TiktokIcon className="h-4 w-4" /> TikTok
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {posts.map((post, i) => (
            <figure
              key={post.src}
              className={`flex flex-col overflow-hidden rounded-2xl border border-line bg-card ${
                i === 0 ? "col-span-2" : ""
              }`}
            >
              <div className={`relative ${i === 0 ? "aspect-[16/9] sm:aspect-auto sm:flex-1" : "aspect-[5/4]"}`}>
                <Image
                  src={withBasePath(post.src)}
                  alt={post.caption}
                  fill
                  sizes={i === 0 ? "(min-width: 640px) 66vw, 100vw" : "(min-width: 640px) 33vw, 50vw"}
                  className="object-cover"
                />
              </div>
              <figcaption className="px-4 py-3 text-sm font-semibold text-ink sm:text-base">
                {post.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
