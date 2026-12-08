import { MapPin } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function AnnouncementBar() {
  const { announcement } = siteConfig;
  if (!announcement.enabled || !announcement.text) return null;

  return (
    <div className="bg-brand-red px-4 py-2 text-center text-sm text-brand-cream">
      <MapPin size={14} className="mr-1.5 inline-block align-[-2px]" aria-hidden />
      {announcement.text}
      {announcement.linkLabel && announcement.linkHref && (
        <a
          href={announcement.linkHref}
          className="ml-2 font-semibold underline underline-offset-2 hover:text-brand-gold-light"
        >
          {announcement.linkLabel}
        </a>
      )}
    </div>
  );
}
