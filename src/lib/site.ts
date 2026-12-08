// Business details live in src/content/settings.json so they can be edited from Pages CMS (see .pages.yml).
import settings from "@/content/settings.json";

const { address } = settings;
const fullAddress = [
  address.line1,
  address.city,
  [address.state, address.zip].filter(Boolean).join(" "),
].join(", ");
const mapsQuery = encodeURIComponent(`${address.line1}, ${address.city}, ${address.state}`);

export const siteConfig = {
  ...settings,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://lobsterfactory.ca",
  fullAddress,
  mapsEmbedSrc: `https://maps.google.com/maps?q=${mapsQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`,
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`,
};
