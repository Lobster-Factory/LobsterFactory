"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ClipboardCopy, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { DeliveryLinks } from "@/components/delivery-links";
import { useOrder } from "./order-context";

export function OrderSummary() {
  const { lines, hasSelection } = useOrder();
  const [copied, setCopied] = useState(false);

  const orderText = `${siteConfig.smsBody}\n${lines.join("\n")}`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(orderText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {hasSelection && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-10 overflow-hidden rounded-2xl border-2 border-accent bg-card p-6 text-white"
        >
          <p className="mb-3 font-heading text-xl uppercase">
            Your Order
          </p>
          <ul className="mb-5 space-y-1 text-sm text-white/80">
            {lines.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${siteConfig.phone}`}
              className="flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-black hover:bg-accent-dark"
            >
              <Phone size={15} /> Call to Order
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1.5 rounded-full border border-white/40 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              <ClipboardCopy size={15} /> {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <DeliveryLinks className="mt-4" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
