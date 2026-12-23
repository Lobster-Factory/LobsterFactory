"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { withBasePath } from "@/lib/base-path";
import { ByDate, ByOpening } from "@/components/by-opening";
import { PrimaryCta } from "@/components/primary-cta";
import { DeliveryLinks } from "@/components/delivery-links";

const slides = siteConfig.slides;
const SLIDE_MS = 5000;

export function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduceMotion || slides.length < 2) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), SLIDE_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  const go = (step: number) => setIndex((i) => (i + step + slides.length) % slides.length);

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[640px] items-end overflow-hidden bg-black md:min-h-[88vh] md:items-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Our dishes"
    >
      {slides.map((slide, i) => (
        <div
          key={slide.image}
          className={`absolute inset-0 -z-20 transition-opacity duration-1000 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={i !== index}
        >
          <Image
            src={withBasePath(slide.image)}
            alt={slide.caption}
            fill
            priority={i === 0}
            sizes="100vw"
            className={`object-cover transition-transform duration-[6000ms] ease-out ${
              i === index ? "scale-105" : "scale-100"
            }`}
          />
        </div>
      ))}
      {/* Darken the left/bottom so the text always reads, keep the food bright on the right. */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/70 to-black/10 md:bg-gradient-to-r md:from-black md:via-black/75 md:to-transparent" />

      <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-40 sm:px-6 md:py-24">
        <div className="max-w-xl">
          <p className="mb-4 font-serif text-xl italic text-accent">
            Toronto&rsquo;s neighbourhood seafood boil
          </p>
          <h1 className="text-5xl uppercase leading-[1.02] text-white sm:text-6xl lg:text-7xl">
            Luxury seafood.
            <br />
            <span className="text-accent">Local prices.</span>
          </h1>
          <p className="mt-5 max-w-md text-lg text-white/85">
            Seafood feasts and boils with lobster, king crab and Dungeness crab, cooked fresh in our
            signature sauces. Plus lobster favourites and steaks off the grill.
          </p>
          {siteConfig.isOpen && (
            <p className="mt-5 flex items-start gap-2 font-semibold text-white">
              <MapPin size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden />
              <span>
                <ByOpening before={`Opening ${siteConfig.openingLabel} at`} after="Now open at" />{" "}
                {siteConfig.newLocation.address}
              </span>
            </p>
          )}
          {siteConfig.special.enabled && (
            <ByDate
              at={siteConfig.special.endsAt}
              after={null}
              before={
                <a
                  href="#special"
                  className="mt-4 inline-block font-semibold text-accent underline underline-offset-4 hover:text-white"
                >
                  {siteConfig.special.heading} special: ${siteConfig.special.prices[0]?.price}{" "}
                  {siteConfig.special.prices[0]?.label}
                </a>
              }
            />
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            <PrimaryCta className="flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-semibold text-black transition hover:bg-accent-dark" />
            <a
              href="#menu"
              className="rounded-full border-2 border-white px-7 py-3 font-semibold text-white transition hover:bg-white hover:text-black"
            >
              View Menu
            </a>
          </div>
          <DeliveryLinks className="mt-4" />
        </div>
      </div>

      {slides.length > 1 && (
        <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 pb-6 sm:px-6">
          <p className="rounded-full bg-black/60 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur" aria-live="polite">
            {slides[index].caption}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition hover:bg-accent hover:text-black"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="hidden gap-1.5 sm:flex">
              {slides.map((slide, i) => (
                <button
                  key={slide.image}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Show ${slide.caption}`}
                  aria-current={i === index}
                  className={`h-2 rounded-full transition-all ${
                    i === index ? "w-6 bg-accent" : "w-2 bg-white/50 hover:bg-white"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photo"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition hover:bg-accent hover:text-black"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
