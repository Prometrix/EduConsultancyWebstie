"use client";

import { phaseForMonth } from "@/content/calendar";
import { useCurrentMonth } from "@/lib/current-month";

/**
 * Renders a "Happening now" chip, but only for the phase the reader is in.
 *
 * The month is read on the client. A prerendered page cannot know it: Cache
 * Components rejects `new Date()` during prerender, and a baked-in build month
 * would be wrong within weeks.
 */
export function PhaseNow({ id }: { id: string }) {
  const month = useCurrentMonth();
  if (month === null || phaseForMonth(month)?.id !== id) return null;

  return (
    <span className="micro inline-flex items-center gap-2 bg-signal px-2.5 py-1 !text-white">
      <span aria-hidden className="hex size-2 bg-white" />
      Happening now
    </span>
  );
}
