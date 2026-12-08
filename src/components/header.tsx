"use client";

import Image from "next/image";
import { useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { withBasePath } from "@/lib/base-path";

const navLinks = [
  { href: "#menu", label: "Menu" },
  { href: "#how-it-works", label: "How It Works" },
  { href: "#gallery", label: "Gallery" },
  { href: "#story", label: "Our Story" },
  { href: "#visit", label: "Visit" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-card/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#home" className="flex items-center gap-3">
          <Image
            src={withBasePath("/logo.jpg")}
            alt=""
            width={44}
            height={44}
            className="h-11 w-11 rounded-full object-cover"
          />
          <span className="font-brand text-xl leading-none text-ink">{siteConfig.name}</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-ink/80 transition hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={`tel:${siteConfig.phone}`}
          className="hidden items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-accent-dark md:flex"
        >
          <Phone size={15} /> Order Now
        </a>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink md:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-line bg-card px-4 pb-5 pt-2 md:hidden" aria-label="Mobile">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block border-b border-line py-3 font-semibold text-ink"
            >
              {link.label}
            </a>
          ))}
          <a
            href={`tel:${siteConfig.phone}`}
            className="mt-4 flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 font-semibold text-black"
          >
            <Phone size={16} /> Order Now · {siteConfig.phoneDisplay}
          </a>
        </nav>
      )}
    </header>
  );
}
