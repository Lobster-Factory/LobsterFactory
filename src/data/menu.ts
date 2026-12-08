// Menu content lives in src/content/menu.json so it can be edited from Pages CMS (see .pages.yml).
import menu from "@/content/menu.json";

export type MenuOption = {
  label: string;
  price?: number;
  detail?: string;
  image?: string;
};

export const boilProteins: MenuOption[] = menu.boilProteins;
export const sidesToChoose: number = menu.sidesToChoose;
export const sides: MenuOption[] = menu.sides;
export const sauces: MenuOption[] = menu.sauces;
export const spiceLevels: MenuOption[] = menu.spiceLevels;
export const premiumAddOnPrice: number = menu.premiumAddOnPrice;
export const premiumAddOns: MenuOption[] = menu.premiumAddOns;
export const specialsNote: string = menu.specialsNote;
export const specials: MenuOption[] = menu.specials;
export const menuExtras: MenuOption[] = menu.menuExtras;
export const friedRiceChoices: string[] = menu.friedRiceChoices;
export const comboPrice: number = menu.comboPrice;
export const comboDrinks: MenuOption[] = menu.comboDrinks;
