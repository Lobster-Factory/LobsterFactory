import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { withBasePath } from "@/lib/base-path";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} ${siteConfig.tagline}`,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: withBasePath("/"),
    display: "standalone",
    background_color: "#14100c",
    theme_color: "#b5352a",
    icons: [{ src: withBasePath("/icon-512.png"), sizes: "512x512", type: "image/png" }],
  };
}
