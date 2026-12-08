import { FileText } from "lucide-react";
import { BoilBuilder } from "./boil-builder";
import { OrderProvider } from "./order-context";
import { OrderSummary } from "./order-summary";
import { withBasePath } from "@/lib/base-path";

export function MenuSection() {
  return (
    <section id="menu" className="border-y border-line bg-card py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-4xl uppercase text-ink sm:text-5xl">Menu</h2>
            <p className="mt-2 text-muted">
              Tap to build your order, then call us or copy it to send.
            </p>
          </div>
          <a
            href={withBasePath("/menu.png")}
            target="_blank"
            rel="noreferrer noopener"
            className="flex items-center gap-2 rounded-full border-2 border-ink px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-ink hover:text-white"
          >
            <FileText size={16} /> Full printed menu
          </a>
        </div>

        <OrderProvider>
          <BoilBuilder />
          <OrderSummary />
        </OrderProvider>
      </div>
    </section>
  );
}
