"use client";

import { useSyncExternalStore } from "react";

const buildYear = 2026;
const subscribe = () => () => {};

/**
 * Current year, read on the client only.
 * The server snapshot is a fixed fallback, so prerendering never depends on the clock.
 */
export function Year() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => buildYear,
  );
  return <span suppressHydrationWarning>{year}</span>;
}
