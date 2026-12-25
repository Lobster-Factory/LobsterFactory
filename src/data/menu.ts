// Menu content lives in src/content/menu.json so it can be edited from Pages CMS (see .pages.yml).
import raw from "@/content/menu.json";

export type MenuItem = { name: string; price?: string; detail?: string };
export type MenuBlock = { heading?: string; price?: string; items: MenuItem[] };
export type MenuCategory = {
  id: string;
  title?: string;
  accent: string;
  intro?: string;
  blocks: MenuBlock[];
};

// Pages CMS drops blank fields from the file, so anything may be missing.
const menu: { intro?: string; sections?: MenuCategory[]; footnotes?: string[] } = raw;

export const menuIntro = menu.intro ?? "";
export const menuSections = menu.sections ?? [];
export const menuFootnotes = menu.footnotes ?? [];

// "10.99 / 18.99" -> "$10.99 / $18.99"; text like "Market price" is left alone.
export const formatPrice = (price: string) => price.replace(/(\d+(?:\.\d{1,2})?)/g, "$$$1");
