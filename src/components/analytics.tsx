"use client";

import { useEffect, useSyncExternalStore } from "react";
import Script from "next/script";

// Google Analytics 4. Only loads when NEXT_PUBLIC_GA_ID is set at build time
// (GitHub repo → Settings → Secrets and variables → Actions → Variables).
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const CONSENT_KEY = "lf-analytics-consent";

type Consent = "granted" | "denied";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

function readConsent(): Consent | null {
  try {
    const value = window.localStorage.getItem(CONSENT_KEY);
    return value === "granted" || value === "denied" ? value : null;
  } catch {
    return null;
  }
}

// In-memory fallback so the choice still applies for this visit when storage is blocked.
let sessionConsent: Consent | null = null;
const listeners = new Set<() => void>();

function saveConsent(value: Consent) {
  sessionConsent = value;
  try {
    window.localStorage.setItem(CONSENT_KEY, value);
  } catch {
    // Storage blocked (private mode etc.).
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const getSnapshot = () => readConsent() ?? sessionConsent;
// Server render and first paint: assume a choice was made, so the banner never flashes.
const getServerSnapshot = (): Consent | null => "denied";

// Which clicks count as a "conversion" for a restaurant site.
function eventForLink(href: string): { name: string; params?: Record<string, string> } | null {
  if (href.startsWith("tel:")) return { name: "click_call" };
  if (href.startsWith("sms:")) return { name: "click_text_order" };
  if (href.startsWith("mailto:")) return { name: "click_email" };
  if (href.includes("google.com/maps/dir")) return { name: "get_directions" };
  if (href.includes("ubereats.com")) return { name: "click_delivery", params: { service: "uber_eats" } };
  if (href.includes("doordash.com")) return { name: "click_delivery", params: { service: "doordash" } };
  if (/instagram\.com|tiktok\.com|yelp\.com/.test(href)) {
    return { name: "click_social", params: { link_url: href } };
  }
  return null;
}

export function Analytics() {
  const consent = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    if (!GA_ID) return;

    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a");
      const href = link?.getAttribute("href");
      if (!href || typeof window.gtag !== "function") return;
      const event = eventForLink(href);
      if (event) window.gtag("event", event.name, event.params ?? {});
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!GA_ID) return null;

  const choose = (value: Consent) => {
    saveConsent(value);
    window.gtag?.("consent", "update", { analytics_storage: value });
  };

  return (
    <>
      <Script id="ga-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          var stored = null;
          try { stored = localStorage.getItem("${CONSENT_KEY}"); } catch (e) {}
          gtag("consent", "default", {
            analytics_storage: stored === "granted" ? "granted" : "denied",
            ad_storage: "denied",
            ad_user_data: "denied",
            ad_personalization: "denied"
          });
          gtag("js", new Date());
          gtag("config", "${GA_ID}");
        `}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />

      {consent === null && (
        <div
          role="dialog"
          aria-label="Cookie notice"
          className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-xl rounded-xl border border-brand-gold/60 bg-brand-charcoal p-4 text-sm text-brand-tan shadow-2xl sm:flex sm:items-center sm:gap-4"
        >
          <p className="mb-3 sm:mb-0">
            We use cookies to see how many people visit and what they look at, so we can
            improve the site. No ads, no selling your data.
          </p>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={() => choose("denied")}
              className="rounded-md border border-brand-gold/60 px-4 py-2 font-semibold uppercase tracking-wide text-brand-gold-light hover:bg-brand-black"
            >
              Decline
            </button>
            <button
              type="button"
              onClick={() => choose("granted")}
              className="rounded-md bg-brand-red px-4 py-2 font-semibold uppercase tracking-wide text-brand-cream hover:bg-brand-red-dark"
            >
              Accept
            </button>
          </div>
        </div>
      )}
    </>
  );
}
