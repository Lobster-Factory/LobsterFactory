"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { siteConfig } from "@/lib/site";

const opensAt = Date.parse(siteConfig.openingAt);
// An empty or unreadable date counts as already open.
const isPast = (time: number) => Number.isNaN(opensAt) || time >= opensAt;

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 30_000);
  return () => window.clearInterval(id);
}

// Shows `before` until settings.openingAt, then `after`, without needing a new deploy.
// The static HTML uses the build time, so both sides agree on first paint.
export function ByOpening({ before, after }: { before: ReactNode; after: ReactNode }) {
  const opened = useSyncExternalStore(
    subscribe,
    () => isPast(Date.now()),
    () => isPast(Number(process.env.NEXT_PUBLIC_BUILT_AT)),
  );
  return <>{opened ? after : before}</>;
}
