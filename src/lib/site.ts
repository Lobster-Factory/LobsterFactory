// Business details live in src/content/settings.json so they can be edited from Pages CMS (see .pages.yml).
import settings from "@/content/settings.json";

function formatTime(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  if (h === 0 && m === 0) return "12 AM";
  const suffix = h >= 12 && h < 24 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return m ? `${hour12}:${String(m).padStart(2, "0")} ${suffix}` : `${hour12} ${suffix}`;
}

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
  hours: settings.hours.map((h) => ({
    ...h,
    day: h.label,
    time: `${formatTime(h.opens)} – ${formatTime(h.closes)}`,
  })),
  mapsEmbedSrc: `https://maps.google.com/maps?q=${mapsQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`,
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`,
};
