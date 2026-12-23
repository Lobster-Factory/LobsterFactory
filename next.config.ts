import type { NextConfig } from "next";

// GitHub Pages serves this as a project site at /LobsterFactory/, so paths need that prefix there.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath ? `${basePath}/` : "",
  trailingSlash: true,
  // Lets the static HTML and the browser agree on whether opening day has passed (by-opening.tsx).
  env: { NEXT_PUBLIC_BUILT_AT: process.env.NEXT_PUBLIC_BUILT_AT ?? String(Date.now()) },
};

export default nextConfig;
