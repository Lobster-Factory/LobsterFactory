import { siteConfig } from "@/lib/site";

const services = [
  { key: "ubereats", label: "Uber Eats", className: "bg-[#06C167] text-black hover:bg-[#05a457]" },
  { key: "doordash", label: "DoorDash", className: "bg-[#FF3008] text-white hover:bg-[#e02a06]" },
] as const;

// Shows a button per delivery app with a link, only while we're open and delivery is switched on
// (src/content/settings.json → isOpen, delivery.enabled).
export function DeliveryLinks({ className = "" }: { className?: string }) {
  if (!siteConfig.isOpen || !siteConfig.delivery.enabled) return null;
  const links = services.filter((s) => siteConfig.delivery[s.key]);
  if (links.length === 0) return null;

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {links.map((s) => (
        <a
          key={s.key}
          href={siteConfig.delivery[s.key]}
          target="_blank"
          rel="noreferrer noopener"
          className={`rounded-full px-6 py-3 text-sm font-semibold transition ${s.className}`}
        >
          Order on {s.label}
        </a>
      ))}
    </div>
  );
}
