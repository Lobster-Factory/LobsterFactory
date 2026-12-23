"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { siteConfig } from "@/lib/site";

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 30_000);
  return () => window.clearInterval(id);
}

// Shows `before` until the moment `at`, then `after`, without needing a new deploy.
// The static HTML uses the build time, so both sides agree on first paint.
// An empty or unreadable date counts as already passed.
export function ByDate({ at, before, after }: { at: string; before: ReactNode; after: ReactNode }) {
  const moment = Date.parse(at);
  const isPast = (time: number) => Number.isNaN(moment) || time >= moment;
  const passed = useSyncExternalStore(
    subscribe,
    () => isPast(Date.now()),
    () => isPast(Number(process.env.NEXT_PUBLIC_BUILT_AT)),
  );
  return <>{passed ? after : before}</>;
}

export function ByOpening({ before, after }: { before: ReactNode; after: ReactNode }) {
  return <ByDate at={siteConfig.openingAt} before={before} after={after} />;
}
