"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { streams } from "@/content/colleges";
import { site } from "@/content/site";

type Level = "ug" | "pg";

const levels: { id: Level; label: string }[] = [
  { id: "ug", label: "An undergraduate course" },
  { id: "pg", label: "A postgraduate course" },
];

/**
 * Sits at the foot of the hero. Three answers and it hands the family a filtered
 * list, which is faster than making them read the nav.
 */
export function Finder() {
  const router = useRouter();
  const [level, setLevel] = useState<Level>("ug");
  const [filter, setFilter] = useState("");
  const [city, setCity] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (city) params.set("city", city);
    if (filter) params.set("stream", filter);
    params.set("level", level);
    router.push(`/colleges?${params.toString()}`);
  }

  return (
    <form
      onSubmit={submit}
      className="border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm md:p-6"
    >
      <fieldset>
        <legend className="text-[1rem] text-white/85">I am looking for</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {levels.map((l) => (
            <label
              key={l.id}
              className={`micro cursor-pointer px-4 py-2 transition-colors ${
                level === l.id
                  ? "bg-white font-medium text-ink"
                  : "text-white/85 ring-1 ring-white/25 hover:bg-white/10"
              }`}
            >
              <input
                type="radio"
                name="level"
                value={l.id}
                checked={level === l.id}
                onChange={() => {
                  setLevel(l.id);
                  setFilter("");
                }}
                className="sr-only"
              />
              {l.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5 grid gap-3 md:grid-cols-[1.2fr_1fr_auto]">
        <label className="grid gap-1.5">
          <span className="text-[0.9375rem] text-white/80">Stream</span>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border border-white/20 bg-ink px-3 py-2.5 text-[1rem] text-white"
          >
            <option value="">Any</option>
            {streams.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-1.5">
          <span className="text-[0.9375rem] text-white/80">City</span>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="border border-white/20 bg-ink px-3 py-2.5 text-[1rem] text-white"
          >
            <option value="">Any</option>
            {site.cities.map((c) => (
              <option key={c} value={c.toLowerCase()}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <button
          type="submit"
          className="self-end bg-white px-6 py-2.5 font-display text-[0.9375rem] font-medium tracking-[0.06em] text-ink uppercase hover:bg-shell"
        >
          Show matches
        </button>
      </div>
    </form>
  );
}
