// Menu content lives in src/content/menu.json so it can be edited from Pages CMS (see .pages.yml).
import menu from "@/content/menu.json";

export type MenuOption = {
  label: string;
  price?: number;
  detail?: string;
};

export const boilProteins: MenuOption[] = menu.boilProteins;
export const sauces: MenuOption[] = menu.sauces;
export const spiceLevels: MenuOption[] = menu.spiceLevels;
export const menuExtras: MenuOption[] = menu.menuExtras;
export const friedRiceChoices: string[] = menu.friedRiceChoices;
