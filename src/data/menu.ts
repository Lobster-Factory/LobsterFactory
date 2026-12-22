// Menu content lives in src/content/menu.json so it can be edited from Pages CMS (see .pages.yml).
import menu from "@/content/menu.json";

export type MenuItem = { name: string; price?: string; detail?: string };
export type MenuBlock = { heading?: string; items: MenuItem[] };
export type MenuCategory = {
  id: string;
  title?: string;
  accent: string;
  intro?: string;
  blocks: MenuBlock[];
};

export const menuIntro: string = menu.intro;
export const menuSections: MenuCategory[] = menu.sections;
export const menuFootnotes: string[] = menu.footnotes;

// "10.99 / 18.99" -> "$10.99 / $18.99"; text like "Market price" is left alone.
export const formatPrice = (price: string) => price.replace(/(\d+(?:\.\d{1,2})?)/g, "$$$1");
