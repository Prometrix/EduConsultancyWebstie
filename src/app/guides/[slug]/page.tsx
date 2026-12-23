import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/cta-band";
import { NeedsInfo, PageHeader, Section } from "@/components/ui";
import { guides, getGuide } from "@/content/guides";

// The whole page is URL-specific, so there is no useful shared shell to extract.
// Every slug is prerendered by generateStaticParams, so this stays static.
export const instant = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: "Guide not found" };
  return { title: guide.title, description: guide.excerpt };
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const related = guides.filter((g) => g.slug !== guide.slug).slice(0, 3);

  return (
    <>
      <PageHeader
        title={guide.title}
        lead={guide.excerpt}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Guides", href: "/guides" },
        ]}
      >
        <p className="text-[0.9375rem] text-white/60">
          {guide.readingMinutes} min read &middot; updated {guide.updated} &middot; {guide.author}
        </p>
      </PageHeader>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <article className="measure text-[1.125rem] leading-relaxed text-body">
            {guide.body.map((para, i) => (
              <p key={i} className="mt-5 first:mt-0">
                {para}
              </p>
            ))}
            <NeedsInfo>
              The finished copy for this guide, or a brief and we will draft it for your review
            </NeedsInfo>
          </article>

          <aside>
            <h2 className="text-xl">Read next</h2>
            <ul className="mt-4 divide-y divide-rule border-y border-rule">
              {related.map((g) => (
                <li key={g.slug} className="py-3.5">
                  <Link href={`/guides/${g.slug}`} className="text-[0.9375rem] font-medium text-ink hover:underline">
                    {g.title}
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
