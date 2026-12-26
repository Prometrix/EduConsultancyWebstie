"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { colleges, streams, admissionRoutes } from "@/content/colleges";
import { CollegeCard } from "./cards";

export function CollegeBrowser() {
  const params = useSearchParams();
  const [stream, setStream] = useState(params.get("stream") ?? "");
  const [route, setRoute] = useState(params.get("route") ?? "");
  const [query, setQuery] = useState("");

  const results = useMemo(
    () =>
      colleges.filter((c) => {
        if (stream && !c.streams.includes(stream as never)) return false;
        if (route && !c.intakeRoutes.includes(route as never)) return false;
        if (query) {
          const hay = `${c.name} ${c.city} ${c.locality} ${c.courses.join(" ")}`.toLowerCase();
          if (!hay.includes(query.toLowerCase())) return false;
        }
        return true;
      }),
    [stream, route, query],
  );

  const selectClass =
    "border border-rule bg-white px-3 py-2.5 text-[1rem] text-body";

  return (
    <div>
      <div className="grid gap-3 border border-rule bg-white p-4 md:grid-cols-[1.4fr_1fr_1fr]">
        <label className="grid gap-1.5">
          <span className="text-[0.9375rem] text-muted">Search by name or locality</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className={selectClass}
            placeholder="e.g. Yelahanka"
          />
        </label>
        <label className="grid gap-1.5">
          <span className="text-[0.9375rem] text-muted">Stream</span>
          <select value={stream} onChange={(e) => setStream(e.target.value)} className={selectClass}>
            <option value="">All streams</option>
            {streams.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1.5">
          <span className="text-[0.9375rem] text-muted">Admission route</span>
          <select value={route} onChange={(e) => setRoute(e.target.value)} className={selectClass}>
            <option value="">All routes</option>
            {admissionRoutes.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p aria-live="polite" className="mt-6 text-[1rem] text-muted">
        {results.length} {results.length === 1 ? "institution" : "institutions"}
        {stream ? ` in ${streams.find((s) => s.id === stream)?.label.toLowerCase()}` : ""}
      </p>

      {results.length === 0 ? (
        <div className="mt-6 border border-dashed border-rule bg-white p-8">
          <h2 className="text-xl">Nothing matches that combination</h2>
          <p className="measure mt-2 text-muted">
            Widen the filters, or tell us what you are looking for and a counsellor will come back
            with options.
          </p>
        </div>
      ) : (
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((c) => (
            <li key={c.slug}>
              <CollegeCard college={c} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
