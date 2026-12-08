import { ChefHat, Crown, MapPin, Tag } from "lucide-react";
import { boilProteins } from "@/data/menu";

const fromPrice = Math.min(...boilProteins.map((p) => p.price ?? Infinity));

const points = [
  {
    icon: Crown,
    title: "Premium catch",
    text: "Whole lobster, king crab legs, snow crab and Dungeness crab, the kind of seafood you'd save for a special night.",
  },
  {
    icon: Tag,
    title: "Honest prices",
    text: `Buckets from $${fromPrice.toFixed(2)} with two sides included. A feast that doesn't need an occasion.`,
  },
  {
    icon: MapPin,
    title: "Proudly local",
    text: "Toronto-owned and grown from a little food court stall on Yonge, one bucket at a time.",
  },
  {
    icon: ChefHat,
    title: "Cooked to order",
    text: "Your sauce, your spice, made fresh the moment you order. Never sitting under a heat lamp.",
  },
];

export function WhyUs() {
  return (
    <section id="why-us" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p className="mb-2 text-center font-serif text-xl italic text-accent">The Lobster Factory way</p>
        <h2 className="mb-10 text-center text-4xl uppercase text-ink sm:text-5xl">
          A luxury feast, <span className="text-accent">priced for everyone</span>
        </h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {points.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-2xl border border-line bg-card p-7">
              <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-accent/60 text-accent">
                <Icon size={22} aria-hidden />
              </span>
              <h3 className="mb-2 text-2xl uppercase text-ink">{title}</h3>
              <p className="text-muted">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
