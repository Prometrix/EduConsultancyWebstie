import type { Metadata } from "next";
import Link from "next/link";
import { NeedsInfo, PageHeader, Section } from "@/components/ui";
import { guides, guideCategories } from "@/content/guides";

export const metadata: Metadata = {
  title: "Guides",
  description:
    "Plain explainers on entrance exams, Karnataka admission routes, what a degree really costs, education loans and scholarship portals.",
};

export default function GuidesPage() {
  return (
    <>
      <PageHeader
        title="Guides"
        lead="Explainers on the things families get caught out by. No sales copy, no padding."
        breadcrumb={[{ label: "Home", href: "/" }]}
      />

      <Section>
        {guideCategories.map((cat) => {
          const items = guides.filter((g) => g.category === cat.id);
          if (items.length === 0) return null;
          return (
            <section key={cat.id} className="mb-14 last:mb-0">
              <h2 className="text-2xl">{cat.label}</h2>
              <ul className="mt-5 divide-y divide-rule border-y border-rule">
                {items.map((g) => (
                  <li key={g.slug} className="py-5">
                    <h3 className="text-xl">
                      <Link href={`/guides/${g.slug}`} className="hover:underline">
                        {g.title}
                      </Link>
                    </h3>
                    <p className="measure mt-2 text-[1rem] leading-relaxed text-muted">
                      {g.excerpt}
                    </p>
                    <p className="mt-2 text-[0.9375rem] text-muted">
                      {g.readingMinutes} min read &middot; updated {g.updated}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
        <NeedsInfo>
          Do you want a maintained guides library? It is the main source of search traffic for
          consultancies, but it needs someone to write and refresh it. Tell us who, and we will
          size it
        </NeedsInfo>
      </Section>
    </>
  );
}
