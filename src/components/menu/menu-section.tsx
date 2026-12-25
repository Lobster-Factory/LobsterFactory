import { formatPrice, menuFootnotes, menuIntro, menuSections, type MenuCategory } from "@/data/menu";
import { withBasePath } from "@/lib/base-path";
import Image from "next/image";

const printedMenus = [
  { src: "/menu/menu-page-1.jpg", label: "Feasts, boils & add-ons" },
  { src: "/menu/menu-page-2.jpg", label: "Lobster, bites & grill" },
];

function Category({ section }: { section: MenuCategory }) {
  const wide = section.blocks.length > 1;
  return (
    <section
      id={`menu-${section.id}`}
      aria-labelledby={`menu-${section.id}-title`}
      className={`scroll-mt-24 rounded-2xl border border-line bg-card p-6 sm:p-8 ${wide ? "lg:col-span-2" : ""}`}
    >
      <h3 id={`menu-${section.id}-title`} className="text-3xl uppercase text-ink sm:text-4xl">
        {section.title && <>{section.title} </>}
        <span className="font-serif normal-case italic text-accent">{section.accent}</span>
      </h3>
      {section.intro && <p className="mt-1 text-muted">{section.intro}</p>}

      <div
        className={`mt-6 grid gap-x-10 gap-y-8 ${
          wide ? (section.blocks.length % 3 === 0 ? "md:grid-cols-3" : "md:grid-cols-2") : ""
        }`}
      >
        {section.blocks.map((block, b) => (
          <div key={b}>
            {block.heading && (
              <h4 className="mb-3 flex items-baseline justify-between gap-3 border-b border-line pb-2 font-heading text-lg font-bold uppercase tracking-wide text-hot">
                {block.heading}
                {block.price && <span className="text-accent">{formatPrice(block.price)}</span>}
              </h4>
            )}
            <ul className="space-y-3">
              {block.items.map((item, i) => (
                <li key={i}>
                  <div className="flex items-baseline gap-3">
                    <span className="font-heading text-lg uppercase tracking-wide text-ink">{item.name}</span>
                    {item.price && (
                      <>
                        <span aria-hidden className="min-w-4 flex-1 border-b border-dotted border-white/25" />
                        <span className="shrink-0 font-semibold text-accent">{formatPrice(item.price)}</span>
                      </>
                    )}
                  </div>
                  {item.detail && <p className="text-sm text-muted">{item.detail}</p>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export function MenuSection() {
  return (
    <section id="menu" className="border-y border-line bg-sand py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="text-5xl uppercase text-ink sm:text-6xl">
          Our <span className="text-accent">Menu</span>
        </h2>
        <p className="mt-2 text-muted">{menuIntro}</p>

        <nav aria-label="Menu sections" className="-mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
          {menuSections.map((s) => (
            <a
              key={s.id}
              href={`#menu-${s.id}`}
              className="shrink-0 rounded-full border border-line bg-card px-4 py-2 text-sm font-semibold text-ink transition hover:border-accent hover:text-accent"
            >
              {[s.title, s.accent].filter(Boolean).join(" ").replace(":", "")}
            </a>
          ))}
        </nav>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {menuSections.map((section) => (
            <Category key={section.id} section={section} />
          ))}
        </div>

        {menuFootnotes.length > 0 && (
          <div className="mt-8 space-y-2 text-xs leading-relaxed text-muted">
            {menuFootnotes.map((note) => (
              <p key={note}>{note}</p>
            ))}
          </div>
        )}

        <div className="mt-14 border-t border-line pt-10">
          <h3 className="mb-5 text-2xl uppercase text-ink">Printed menu</h3>
          <div className="grid max-w-2xl grid-cols-2 gap-3 sm:gap-4">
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
                    alt={`Lobster Factory menu: ${m.label.toLowerCase()}`}
                    fill
                    sizes="(min-width: 640px) 320px, 50vw"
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
