"use client";

import Link from "next/link";
import { admissionPhases } from "@/content/calendar";
import { useCurrentMonth } from "@/lib/current-month";

/**
 * The admission-year board. This is the hero's centrepiece.
 *
 * It was a list of dated deadlines until the client's corporate profile made
 * clear they keep an operating calendar by phase, not a dated schedule, and
 * says so explicitly. Six honest phases beat six invented dates.
 *
 * The "now" marker is computed on the client so the prerendered HTML does not
 * bake in whichever month the build ran.
 */
export function AdmissionsBoard({ heading = "The admission year" }: { heading?: string }) {
  const currentMonth = useCurrentMonth();

  return (
    <div className="overflow-hidden border border-white/15 bg-white">
      <div className="flex items-baseline justify-between gap-4 border-b border-rule px-5 py-4">
        <h2 className="text-lg font-semibold">{heading}</h2>
        <span className="text-[0.875rem] text-muted">Bengaluru intake</span>
      </div>

      <ol className="divide-y divide-rule">
        {admissionPhases.map((phase) => {
          const isNow = currentMonth !== null && phase.months.includes(currentMonth);
          return (
            <li
              key={phase.id}
              className={`flex gap-4 px-5 py-3.5 ${isNow ? "bg-signal-wash" : ""}`}
            >
              <span
                aria-hidden
                className={`mt-1 w-0.5 shrink-0 self-stretch ${
                  isNow ? "bg-signal" : "bg-rule"
                }`}
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                  <h3 className="font-display text-base font-semibold">{phase.title}</h3>
                  {isNow && (
                    <span className="micro-tight bg-signal px-1.5 py-0.5 !text-white">
                      Happening now
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-[0.9375rem] text-muted">{phase.range}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="border-t border-rule px-5 py-4">
        <Link
          href="/calendar"
          className="text-[0.9375rem] font-medium text-ink underline decoration-rule decoration-2 underline-offset-4 hover:decoration-ink"
        >
          What happens in each phase
        </Link>
      </div>
    </div>
  );
}
