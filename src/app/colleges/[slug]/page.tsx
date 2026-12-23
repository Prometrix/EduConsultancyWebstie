import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  colleges,
  getCollege,
  streams,
  admissionRoutes,
  collegeKindLabel,
} from "@/content/colleges";
import { site } from "@/content/site";
import { EnquiryForm } from "@/components/enquiry-form";
import { Badge, DataRow, NeedsInfo, PageHeader, Section } from "@/components/ui";

// The whole page is URL-specific, so there is no useful shared shell to extract.
// Every slug is prerendered by generateStaticParams, so this stays static.
export const instant = false;

export function generateStaticParams() {
  return colleges.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const college = getCollege(slug);
  if (!college) return { title: "College not found" };
  return { title: college.name, description: college.summary };
}

export default async function CollegePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const college = getCollege(slug);
  if (!college) notFound();

  const streamLabels = college.streams.map(
    (s) => streams.find((x) => x.id === s)?.label ?? s,
  );
  const routes = college.intakeRoutes.map(
    (r) => admissionRoutes.find((x) => x.id === r) ?? { id: r, label: r, blurb: "" },
  );

  return (
    <>
      <PageHeader
        title={college.name}
        lead={college.summary}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Colleges", href: "/colleges" },
        ]}
      >
        <ul className="flex flex-wrap gap-2">
          <li>
            <Badge tone="solid">{collegeKindLabel[college.kind]}</Badge>
          </li>
          {college.accreditations.map((a) => (
            <li key={a}>
              <Badge tone="solid">{a}</Badge>
            </li>
          ))}
        </ul>
      </PageHeader>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
          <div>
            <h2 className="text-2xl">What we guide students into here</h2>
            <p className="measure mt-3 text-[1.0625rem] leading-relaxed text-body">
              {college.name} runs programmes in {streamLabels.join(", ").toLowerCase()}. We take
              you through eligibility, the admission route that applies to you, the application and
              the documentation, and we coordinate with the institution until the seat is
              confirmed.
            </p>
            {college.courses.length > 0 ? (
              <ul className="mt-5 grid gap-px overflow-hidden bg-rule sm:grid-cols-2 sm:hairfill-2">
                {college.courses.map((c) => (
                  <li key={c} className="bg-white px-5 py-4 text-[0.9375rem] text-ink">
                    {c}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="measure mt-4 text-[0.9375rem] leading-relaxed text-muted">
                We have not published a course-by-course list for this institution. Course
                availability changes each admission year and is confirmed with the institution
                before you apply.
              </p>
            )}
            <NeedsInfo>
              Which specific courses at {college.name} you actually file admissions for, and any
              accreditation you are permitted to repeat here, with its source
            </NeedsInfo>

            <h2 className="mt-14 text-2xl">Admission routes that apply here</h2>
            <dl className="mt-5 divide-y divide-rule border-y border-rule">
              {routes.map((r) => (
                <div key={r.id} className="py-4">
                  <dt className="text-[1.0625rem] font-medium text-ink">{r.label}</dt>
                  <dd className="measure mt-1 text-[0.9375rem] text-muted">{r.blurb}</dd>
                </div>
              ))}
            </dl>

            <h2 className="mt-14 text-2xl">Fees</h2>
            <p className="measure mt-3 text-[1.0625rem] leading-relaxed text-body">
              We do not print fee figures for {college.name}. They differ by course and by
              admission route, the institution revises them each session, and a stale number here
              would be worse than no number at all. Ask us and we will send what the institution
              has published, with the one-time items separated from the annual ones.
            </p>
            <Link
              href="/fee-structure"
              className="mt-5 inline-block text-[0.9375rem] font-medium text-ink underline decoration-rule decoration-2 hover:decoration-ink"
            >
              Request the fee schedule
            </Link>

            <h2 className="mt-14 text-2xl">Campus and facilities</h2>
            <p className="measure mt-3 text-[1.0625rem] leading-relaxed text-body">
              Anything we tell you about a campus comes from the institution or from a visit, not
              from a brochure we have not read. Ask and we will tell you what we actually know.
            </p>
            <NeedsInfo>
              Campus size, hostel capacity, transport routes and placement record &mdash; only for
              the institutions you know first-hand &mdash; plus any photographs you are licensed to
              use
            </NeedsInfo>
          </div>

          <aside className="lg:sticky lg:top-32 lg:self-start">
            <div className="border border-rule bg-white p-6">
              <h2 className="text-xl">At a glance</h2>
              <dl className="mt-4">
                <DataRow label="City" value={`${college.locality}, ${college.city}`} />
                <DataRow label="Streams" value={streamLabels.join(", ")} />
                <DataRow label="Type" value={collegeKindLabel[college.kind]} />
                <DataRow
                  label="Our relationship"
                  value={
                    college.relationship === "partner"
                      ? "Formal tie-up"
                      : "In our guidance network"
                  }
                />
              </dl>
              <p className="mt-5 border-t border-rule pt-4 text-sm leading-relaxed text-muted">
                Listing this institution does not confirm a formal authorised partnership or a
                direct admission arrangement between {college.name} and {site.name}.
              </p>
            </div>

            <div className="mt-6 border border-rule bg-shell p-6">
              <h2 className="text-xl">Ask about this college</h2>
              <p className="mt-2 text-[0.9375rem] text-muted">
                Seats, fees and eligibility for {college.name}.
              </p>
              <div className="mt-5">
                <EnquiryForm compact />
              </div>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
