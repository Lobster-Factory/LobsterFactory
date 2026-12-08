"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import Image from "next/image";
import { Check, Flame } from "lucide-react";
import {
  boilProteins,
  comboDrinks,
  comboPrice,
  friedRiceChoices,
  menuExtras,
  premiumAddOnPrice,
  premiumAddOns,
  sauces,
  sides,
  sidesToChoose,
  spiceLevels,
} from "@/data/menu";
import { withBasePath } from "@/lib/base-path";
import { useOrder } from "./order-context";

const money = (n: number) => `$${n.toFixed(2)}`;

function Pill({
  label,
  active,
  disabled = false,
  onClick,
  children,
}: {
  label: string;
  active: boolean;
  disabled?: boolean;
  onClick: () => void;
  children?: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      disabled={disabled}
      className={`flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-40 ${
        active
          ? "border-accent bg-accent text-black"
          : "border-line bg-card text-ink hover:border-accent"
      }`}
    >
      {active && <Check size={13} />}
      {label}
      {children}
    </button>
  );
}

function Step({ number, title, hint, children }: { number: number; title: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="mb-1 flex items-center gap-2 text-2xl uppercase text-ink">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-base text-black">
          {number}
        </span>
        {title}
      </h3>
      {hint && <p className="mb-4 text-sm text-muted">{hint}</p>}
      {!hint && <div className="mb-4" />}
      {children}
    </div>
  );
}

export function BoilBuilder() {
  const { setSectionLines } = useOrder();
  const [protein, setProtein] = useState<string | null>(null);
  const [chosenSides, setChosenSides] = useState<string[]>([]);
  const [sauce, setSauce] = useState<string | null>(null);
  const [spice, setSpice] = useState<string | null>(null);
  const [addOns, setAddOns] = useState<string[]>([]);
  const [extras, setExtras] = useState<string[]>([]);
  const [friedRiceChoice, setFriedRiceChoice] = useState<string | null>(null);
  const [drink, setDrink] = useState<string | null>(null);

  const toggle = (list: string[], set: (v: string[]) => void, label: string) =>
    set(list.includes(label) ? list.filter((x) => x !== label) : [...list, label]);

  const toggleSide = (label: string) => {
    if (chosenSides.includes(label)) setChosenSides(chosenSides.filter((x) => x !== label));
    else if (chosenSides.length < sidesToChoose) setChosenSides([...chosenSides, label]);
  };

  const toggleExtra = (label: string) => {
    if (label === "Fried Rice" && extras.includes(label)) setFriedRiceChoice(null);
    const next = extras.includes(label) ? extras.filter((x) => x !== label) : [...extras, label];
    if (next.length === 0) setDrink(null);
    setExtras(next);
  };

  const summary = useMemo(() => {
    const parts: string[] = [];
    const selectedProtein = boilProteins.find((item) => item.label === protein);
    const selectedExtras = menuExtras.filter((item) => extras.includes(item.label));
    const total =
      (selectedProtein?.price ?? 0) +
      addOns.length * premiumAddOnPrice +
      selectedExtras.reduce((sum, item) => sum + (item.price ?? 0), 0) +
      (drink ? comboPrice : 0);

    if (selectedProtein) parts.push(`Bucket: ${selectedProtein.label} (${money(selectedProtein.price ?? 0)})`);
    if (chosenSides.length) parts.push(`Sides: ${chosenSides.join(", ")}`);
    if (sauce) parts.push(`Sauce: ${sauce}`);
    if (spice) parts.push(`Spice: ${spice}`);
    if (addOns.length)
      parts.push(`Premium add-ons: ${addOns.join(", ")} (+${money(premiumAddOnPrice)} each)`);
    if (selectedExtras.length)
      parts.push(
        `Extras: ${selectedExtras
          .map((item) => {
            const choice = item.label === "Fried Rice" && friedRiceChoice ? ` (${friedRiceChoice})` : "";
            return `${item.label}${choice} ${money(item.price ?? 0)}`;
          })
          .join(", ")}`
      );
    if (drink) parts.push(`Combo drink: ${drink} (+${money(comboPrice)})`);
    if (total > 0) parts.push(`Estimated subtotal: ${money(total)}`);
    return parts;
  }, [protein, chosenSides, sauce, spice, addOns, extras, friedRiceChoice, drink]);

  useEffect(() => {
    setSectionLines(
      "boil",
      summary.length ? ["Lobster Factory Order:", ...summary.map((line) => `• ${line}`)] : []
    );
  }, [summary, setSectionLines]);

  return (
    <div className="space-y-12">
      <Step number={1} title="Pick your bucket">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {boilProteins.map((item) => {
            const active = protein === item.label;
            return (
              <button
                key={item.label}
                type="button"
                aria-pressed={active}
                onClick={() => setProtein(active ? null : item.label)}
                className={`group overflow-hidden rounded-2xl border-2 bg-card text-left transition ${
                  active ? "border-accent" : "border-line hover:border-accent/60"
                }`}
              >
                <span className="flex items-center justify-between gap-2 bg-accent px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-black">
                  {item.label}
                  {active && <Check size={14} />}
                </span>
                <span className="relative block aspect-square">
                  {item.image && (
                    <Image
                      src={withBasePath(item.image)}
                      alt={`${item.label} boil`}
                      fill
                      sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 50vw"
                      className="object-cover transition group-hover:scale-105"
                    />
                  )}
                  <span className="absolute bottom-2 right-2 rounded-full bg-accent px-3 py-1 text-sm font-bold text-black shadow">
                    {money(item.price ?? 0)}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </Step>

      <div className="grid gap-10 md:grid-cols-3">
        <Step
          number={2}
          title={`Choose ${sidesToChoose === 2 ? "two" : sidesToChoose} sides`}
          hint={`${chosenSides.length} of ${sidesToChoose} picked`}
        >
          <div className="flex flex-wrap gap-2">
            {sides.map((s) => (
              <Pill
                key={s.label}
                label={s.label}
                active={chosenSides.includes(s.label)}
                disabled={!chosenSides.includes(s.label) && chosenSides.length >= sidesToChoose}
                onClick={() => toggleSide(s.label)}
              />
            ))}
          </div>
        </Step>

        <Step number={3} title="Choose your sauce">
          <div className="flex flex-wrap gap-2">
            {sauces.map((s) => (
              <Pill
                key={s.label}
                label={s.label}
                active={sauce === s.label}
                onClick={() => setSauce(sauce === s.label ? null : s.label)}
              />
            ))}
          </div>
        </Step>

        <Step number={4} title="Choose your spice">
          <div className="flex flex-wrap gap-2">
            {spiceLevels.map((s, i) => (
              <Pill
                key={s.label}
                label={s.label}
                active={spice === s.label}
                onClick={() => setSpice(spice === s.label ? null : s.label)}
              >
                <span className="flex" aria-hidden>
                  {Array.from({ length: i + 1 }, (_, k) => (
                    <Flame key={k} size={12} className={spice === s.label ? "text-black" : "text-hot"} />
                  ))}
                </span>
              </Pill>
            ))}
          </div>
        </Step>
      </div>

      <div className="rounded-2xl border border-line bg-card p-5">
        <p className="mb-3 font-heading text-xl font-bold uppercase text-ink">
          Premium add-ons <span className="text-accent">+{money(premiumAddOnPrice)}</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {premiumAddOns.map((a) => (
            <Pill
              key={a.label}
              label={a.label}
              active={addOns.includes(a.label)}
              onClick={() => toggle(addOns, setAddOns, a.label)}
            />
          ))}
        </div>
      </div>

      <div className="border-t border-line pt-10">
        <h3 className="mb-6 text-3xl uppercase text-ink">
          Grab me <span className="text-accent">now!</span>
        </h3>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {menuExtras.map((item) => {
            const active = extras.includes(item.label);
            return (
              <button
                key={item.label}
                type="button"
                aria-pressed={active}
                onClick={() => toggleExtra(item.label)}
                className={`flex items-center justify-between gap-3 rounded-2xl border-2 bg-card p-4 text-left transition ${
                  active ? "border-accent" : "border-line hover:border-accent/60"
                }`}
              >
                <span>
                  <span className="flex items-center gap-2 font-heading text-lg font-bold uppercase leading-tight text-ink">
                    {active && <Check size={15} className="text-accent" />}
                    {item.label}
                  </span>
                  {item.detail && <span className="mt-1 block text-xs text-muted">{item.detail}</span>}
                </span>
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-hot text-sm font-bold text-white">
                  {money(item.price ?? 0)}
                </span>
              </button>
            );
          })}
        </div>

        {extras.includes("Fried Rice") && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="mr-2 text-sm font-semibold text-muted">Fried rice choice</span>
            {friedRiceChoices.map((choice) => (
              <Pill
                key={choice}
                label={choice}
                active={friedRiceChoice === choice}
                onClick={() => setFriedRiceChoice(friedRiceChoice === choice ? null : choice)}
              />
            ))}
          </div>
        )}

        <div className="mt-6 rounded-2xl border border-line bg-card p-5">
          <p className="font-heading text-xl font-bold uppercase text-ink">
            Make it a combo <span className="text-hot">add {money(comboPrice)}</span>
          </p>
          <p className="mb-3 text-sm text-muted">
            {extras.length ? "Pick a drink to go with your extras." : "Add any item above to make it a combo."}
          </p>
          <div className="flex flex-wrap gap-2">
            {comboDrinks.map((d) => (
              <Pill
                key={d.label}
                label={d.label}
                active={drink === d.label}
                disabled={extras.length === 0}
                onClick={() => setDrink(drink === d.label ? null : d.label)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
