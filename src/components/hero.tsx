import Image from "next/image";
import { Phone } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { withBasePath } from "@/lib/base-path";
import { DeliveryLinks } from "@/components/delivery-links";

export function Hero() {
  return (
    <section id="home" className="bg-paper">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 md:py-20">
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Seafood Boil &amp; Grill · {siteConfig.address.city}
          </p>
          <h1 className="text-5xl uppercase leading-[1.02] text-ink sm:text-6xl lg:text-7xl">
            Your boil,
            <br />
            <span className="text-accent">your way.</span>
          </h1>
          <p className="mt-5 max-w-md text-lg text-muted">
            Lobster, crab legs, shrimp, mussels and clams, tossed in your sauce and cooked fresh
            to order. Every bucket comes with two sides.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-semibold text-black transition hover:bg-accent-dark"
            >
              <Phone size={17} /> Call to Order
            </a>
            <a
              href="#menu"
              className="rounded-full border-2 border-ink px-7 py-3 font-semibold text-ink transition hover:bg-ink hover:text-black"
            >
              View Menu
            </a>
          </div>
          <DeliveryLinks className="mt-4" />
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-xl md:aspect-[5/6]">
          <Image
            src={withBasePath("/gallery/new/boil-11.jpg")}
            alt="Lobster, king crab and snow crab boils from Lobster Factory"
            fill
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
