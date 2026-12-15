import { Phone } from "lucide-react";
import { InstagramIcon } from "@/components/icons";
import { siteConfig } from "@/lib/site";

// Main button. While settings.isOpen is false nobody can order, so it points to Instagram instead.
export function PrimaryCta({
  className,
  openLabel = "Call to Order",
  closedLabel = "Follow for Opening Date",
}: {
  className: string;
  openLabel?: string;
  closedLabel?: string;
}) {
  if (siteConfig.isOpen) {
    return (
      <a href={`tel:${siteConfig.phone}`} className={className}>
        <Phone size={16} /> {openLabel}
      </a>
    );
  }
  return (
    <a href={siteConfig.social.instagram} target="_blank" rel="noreferrer noopener" className={className}>
      <InstagramIcon className="h-4 w-4" /> {closedLabel}
    </a>
  );
}
