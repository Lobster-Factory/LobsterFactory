import Image from "next/image";
import { BoilBuilder } from "./boil-builder";
import { OrderProvider } from "./order-context";
import { OrderSummary } from "./order-summary";
import { specials, specialsNote } from "@/data/menu";
import { siteConfig } from "@/lib/site";
import { withBasePath } from "@/lib/base-path";

const printedMenus = [
  { src: "/menu/boil-menu.jpg", label: "Boil menu", width: 1600, height: 1600 },
  { src: "/menu/specials.jpg", label: "Specials", width: 731, height: 1600 },
  { src: "/menu/sides-and-combos.jpg", label: "Sides & combos", width: 1236, height: 1600 },
];

export function MenuSection() {
  return (
    <section id="menu" className="border-y border-line bg-sand py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-5xl uppercase text-ink sm:text-6xl">
          Our <span className="text-accent">Menu</span>
        </h2>
        <p className="mt-2 text-muted">
          {siteConfig.isOpen
            ? "Tap to build your order, then call us or copy it to send."
            : "We're not taking orders yet. Have a look around and plan your first boil for opening day."}
        </p>

        {specials.length > 0 && (
          <div className="mt-10">
            <h3 className="text-4xl uppercase text-hot">Our Specials</h3>
            {specialsNote && <p className="mb-5 text-lg text-ink">{specialsNote}</p>}
            <div className="grid gap-4 sm:grid-cols-3">
              {specials.map((item) => (
                <div key={item.label} className="relative overflow-hidden rounded-2xl border border-line bg-card">
                  <div className="relative aspect-[16/9] sm:aspect-[4/3]">
                    {item.image && (
                      <Image
                        src={withBasePath(item.image)}
                        alt={`${item.label} special`}
                        fill
                        sizes="(min-width: 640px) 33vw, 100vw"
                        className="object-cover"
                      />
                    )}
                    <span className="absolute left-3 top-3 flex h-16 w-16 flex-col sm:h-20 sm:w-20 items-center justify-center rounded-full bg-hot text-center leading-tight text-white shadow-lg">
                      <span className="text-xs font-semibold">Only</span>
                      <span className="text-base font-bold text-[#ffd25a] sm:text-lg">${item.price?.toFixed(2)}</span>
                    </span>
                  </div>
                  <p className="bg-[#ffd25a] px-4 py-2 font-heading text-2xl font-bold uppercase text-black">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-14">
          <OrderProvider>
            <BoilBuilder />
            <OrderSummary />
          </OrderProvider>
        </div>

        <div className="mt-14 border-t border-line pt-10">
          <h3 className="mb-5 text-2xl uppercase text-ink">Printed menus</h3>
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {printedMenus.map((m) => (
              <a
                key={m.src}
                href={withBasePath(m.src)}
                target="_blank"
                rel="noreferrer noopener"
                className="group overflow-hidden rounded-xl border border-line bg-card transition hover:border-accent"
              >
                <span className="relative block aspect-[3/4]">
                  <Image
                    src={withBasePath(m.src)}
                    alt={`Lobster Factory ${m.label.toLowerCase()} flyer`}
                    fill
                    sizes="33vw"
                    className="object-cover object-top transition group-hover:scale-105"
                  />
                </span>
                <span className="block px-3 py-2 text-sm font-semibold text-ink">{m.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
