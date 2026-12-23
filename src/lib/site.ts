// Business details live in src/content/settings.json so they can be edited from Pages CMS (see .pages.yml).
import raw from "@/content/settings.json";

// Pages CMS drops a field from the file when it's left blank, so every field needs a blank default
// here. Without one, clearing a field in the CMS would break the build and block the update.
const defaults = {
  isOpen: false,
  openingAt: "",
  openingLabel: "",
  name: "Lobster Factory",
  tagline: "",
  description: "",
  phone: "",
  phoneDisplay: "",
  smsBody: "",
  email: "",
  hours: [] as { day: string; time: string }[],
  hoursNote: "",
  slides: [] as { image: string; caption: string }[],
  instagramPosts: [] as { url: string }[],
};
const saved = raw as unknown as Partial<typeof defaults> & Record<string, object | undefined>;

const settings = {
  ...defaults,
  ...(saved as Partial<typeof defaults>),
  address: { line1: "", city: "", state: "", zip: "", country: "", ...saved.address },
  delivery: { enabled: false, ubereats: "", doordash: "", ...saved.delivery },
  newLocation: {
    enabled: false,
    heading: "",
    text: "",
    openHeading: "",
    openText: "",
    address: "",
    ...saved.newLocation,
  },
  special: {
    enabled: false,
    endsAt: "",
    eyebrow: "",
    heading: "",
    dates: "",
    text: "",
    prices: [] as { label: string; price: string }[],
    note: "",
    image: "",
    ...saved.special,
  },
  story: { enabled: false, heading: "", paragraphs: [] as string[], signoff: "", ...saved.story },
  social: { instagram: "", tiktok: "", yelp: "", ...saved.social },
  reviews: {
    rating: 0,
    count: 0,
    url: "",
    items: [] as { name: string; stars: number; text: string }[],
    ...saved.reviews,
  },
};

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
