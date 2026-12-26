import Image from "next/image";
import { InstagramIcon, TiktokIcon } from "@/components/icons";
import { withBasePath } from "@/lib/base-path";
import { siteConfig } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line bg-black py-10 text-white/80">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <Image
            src={withBasePath("/logo-full.png")}
            alt={`${siteConfig.name} ${siteConfig.tagline}`}
            width={640}
            height={395}
            className="h-auto w-48"
          />
          <p className="mt-4 text-sm">
            {siteConfig.isOpen ? "" : "Opening soon: "}
            {siteConfig.fullAddress} ·{" "}
            <a href={`tel:${siteConfig.phone}`} className="hover:text-white">
              {siteConfig.phoneDisplay}
            </a>
          </p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={siteConfig.social.instagram}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="Instagram"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 hover:bg-white hover:text-black"
          >
            <InstagramIcon className="h-4 w-4" />
          </a>
          <a
            href={siteConfig.social.tiktok}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="TikTok"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 hover:bg-white hover:text-black"
          >
            <TiktokIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-6xl px-4 text-xs text-white/50 sm:px-6">
        &copy; {new Date().getFullYear()} {siteConfig.name}. Thank you for supporting local.
      </p>
    </footer>
  );
}
