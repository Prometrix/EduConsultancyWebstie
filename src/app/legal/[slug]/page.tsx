import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { legalPages, getLegalPage } from "@/content/legal";
import { NeedsInfo, PageHeader, Section } from "@/components/ui";
import { site } from "@/content/site";

// The whole page is URL-specific, so there is no useful shared shell to extract.
// Every slug is prerendered by generateStaticParams, so this stays static.
export const instant = false;

export function generateStaticParams() {
  return legalPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getLegalPage(slug);
  if (!page) return { title: "Page not found" };
  return { title: page.title, robots: { index: false, follow: true } };
}

export default async function LegalPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getLegalPage(slug);
  if (!page) notFound();

  return (
    <>
      <PageHeader
        title={page.title}
        lead={page.intro}
        breadcrumb={[{ label: "Home", href: "/" }]}
      />

      <Section>
        <div className="measure">
          <div className="mb-10 border-l-2 border-ink bg-white p-5">
            <p className="text-[0.9375rem] leading-relaxed text-body">
              This page is a structure, not finished legal text. It must be written or approved by
              someone qualified before launch.{" "}
              <NeedsInfo>
                Legal review. A consultancy that collects marksheets, ID documents and phone numbers
                has real obligations under India&apos;s Digital Personal Data Protection Act, and
                template text will not cover them
              </NeedsInfo>
            </p>
          </div>

          {page.sections.map((section) => (
            <section key={section.heading} className="mb-10 last:mb-0">
              <h2 className="text-2xl">{section.heading}</h2>
              <ul className="mt-4 grid gap-3">
                {section.points.map((point) => (
                  <li
                    key={point}
                    className="border-b border-rule pb-3 text-[1.0625rem] leading-relaxed text-body"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <p className="mt-12 text-[0.9375rem] text-muted">
            Questions about this page go to{" "}
            <a
              href={`mailto:${site.emails.grievance}`}
              className="text-ink underline decoration-rule decoration-2 hover:decoration-ink"
            >
              {site.emails.grievance}
            </a>
            .
          </p>
        </div>
      </Section>
    </>
  );
}
