import { siteConfig } from "@/lib/site";

const services = [
  { key: "ubereats", label: "Uber Eats", className: "bg-[#06C167] text-black hover:bg-[#05a457]" },
  { key: "doordash", label: "DoorDash", className: "bg-[#FF3008] text-white hover:bg-[#e02a06]" },
] as const;

// Shows a button per delivery app whose link is filled in (src/content/settings.json → delivery).
export function DeliveryLinks({ className = "" }: { className?: string }) {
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
          className={`rounded-md px-6 py-3 text-sm font-bold uppercase tracking-wider shadow-[0_5px_0_rgba(0,0,0,0.3)] transition hover:-translate-y-0.5 ${s.className}`}
        >
          Order on {s.label}
        </a>
      ))}
    </div>
  );
}
