import Link from "next/link";
import type { College } from "@/content/types";
import { admissionRoutes, streams, collegeKindLabel } from "@/content/colleges";
import { Badge } from "./ui";

const streamLabel = (id: string) => streams.find((s) => s.id === id)?.label ?? id;
const routeLabel = (id: string) => admissionRoutes.find((r) => r.id === id)?.label ?? id;

function Monogram({ name }: { name: string }) {
  const initials = name
    .replace(/[^A-Za-z ]/g, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  return (
    <span
      aria-hidden
      className="grid h-11 w-11 shrink-0 place-items-center bg-shell font-display text-lg font-semibold text-graphite"
    >
      {initials || "?"}
    </span>
  );
}

export function CollegeCard({ college }: { college: College }) {
  return (
    <article className="flex h-full flex-col border border-rule bg-white p-5 transition-colors hover:border-muted">
      <div className="flex items-start gap-4">
        <Monogram name={college.name} />
        <div className="min-w-0">
          <h3 className="text-[1.0625rem] leading-snug">
            <Link href={`/colleges/${college.slug}`} className="hover:underline">
              {college.name}
            </Link>
          </h3>
          <p className="mt-1 text-[0.9375rem] text-muted">
            {college.locality}, {college.city}
          </p>
        </div>
      </div>

      <ul className="mt-4 flex flex-wrap gap-1.5">
        <li>
          <Badge>{collegeKindLabel[college.kind]}</Badge>
        </li>
        {college.accreditations.slice(0, 2).map((a) => (
          <li key={a}>
            <Badge>{a}</Badge>
          </li>
        ))}
        {college.relationship === "partner" ? (
          <li>
            <Badge tone="verified">Formal tie-up</Badge>
          </li>
        ) : null}
      </ul>

      <p className="mt-4 flex-1 text-[1rem] leading-relaxed text-muted">{college.summary}</p>

      <dl className="mt-5 border-t border-rule pt-4 text-[0.9375rem]">
        <div className="flex gap-2">
          <dt className="text-muted">Streams</dt>
          <dd className="text-ink">{college.streams.map(streamLabel).join(", ")}</dd>
        </div>
        <div className="mt-2 flex gap-2">
          <dt className="text-muted">Routes</dt>
          <dd className="text-ink">{college.intakeRoutes.map(routeLabel).join(", ")}</dd>
        </div>
      </dl>

      <Link
        href={`/colleges/${college.slug}`}
        className="mt-5 text-[1rem] font-medium text-ink underline decoration-rule decoration-2 hover:decoration-ink"
      >
        How admission works here
      </Link>
    </article>
  );
}

export function LogoWall({ items }: { items: { name: string; href: string }[] }) {
  return (
    <ul className="grid grid-cols-2 gap-px overflow-hidden bg-rule sm:grid-cols-3 lg:grid-cols-4">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="flex h-full items-center gap-3 bg-white p-4 hover:bg-shell"
          >
            <Monogram name={item.name} />
            <span className="text-[1rem] leading-snug font-medium text-ink">{item.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
