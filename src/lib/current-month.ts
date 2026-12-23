"use client";

import { useSyncExternalStore } from "react";

/** The month never changes while a tab is open, so nothing ever needs to resubscribe. */
const subscribe = () => () => {};
const clientMonth = () => new Date().getMonth() + 1;
const serverMonth = () => null;

/**
 * The current month (1-12) on the client, and `null` during prerender.
 *
 * Cache Components rejects `new Date()` during a prerender, and baking the build
 * month into static HTML would go stale within weeks. `useSyncExternalStore`
 * with a null server snapshot gives us the month after hydration without a
 * setState-in-effect.
 */
export function useCurrentMonth(): number | null {
  return useSyncExternalStore(subscribe, clientMonth, serverMonth);
}
