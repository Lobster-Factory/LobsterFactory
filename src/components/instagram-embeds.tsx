"use client";

import { useEffect } from "react";
import Script from "next/script";

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

// Real posts, rendered by Instagram's official embed script. Instagram needs at least 326px per post,
// so they sit in a row that scrolls sideways when the screen is too narrow for all of them.
export function InstagramEmbeds({ urls }: { urls: string[] }) {
  useEffect(() => {
    window.instgrm?.Embeds.process();
  }, [urls]);

  return (
    <>
      <div className="-mx-4 flex snap-x snap-mandatory items-start gap-4 overflow-x-auto px-4 pb-3 sm:-mx-6 sm:px-6">
        {urls.map((url) => (
          <div key={url} className="w-[328px] shrink-0 snap-start sm:w-[340px]">
            <blockquote
              className="instagram-media"
              data-instgrm-permalink={url}
              data-instgrm-version="14"
              style={{
                background: "#fff",
                border: 0,
                borderRadius: 16,
                margin: 0,
                minWidth: 280,
                maxWidth: 540,
                width: "100%",
              }}
            >
              <a
                href={url}
                target="_blank"
                rel="noreferrer noopener"
                className="block p-6 text-center text-sm font-semibold text-black"
              >
                View this post on Instagram
              </a>
            </blockquote>
          </div>
        ))}
      </div>
      <Script
        src="https://www.instagram.com/embed.js"
        strategy="lazyOnload"
        onLoad={() => window.instgrm?.Embeds.process()}
      />
    </>
  );
}
