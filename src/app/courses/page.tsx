import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { NeedsInfo, PageHeader, Section } from "@/components/ui";
import { courses } from "@/content/courses";
import { streams } from "@/content/colleges";

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Undergraduate and postgraduate courses with eligibility, entrance exams and where each one leads.",
};

export default function CoursesPage() {
  return (
    <>
      <PageHeader
        title="Courses"
        lead="Eligibility, the entrance exams that matter, and what each course leads to. Written for families deciding between two or three options."
        breadcrumb={[{ label: "Home", href: "/" }]}
      />

      <Section>
        <ul className="grid gap-px overflow-hidden bg-rule md:grid-cols-2 md:hairfill-2">
          {courses.map((c) => (
            <li key={c.slug} id={c.slug} className="bg-white p-6 md:p-7">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-2xl">{c.name}</h2>
                <span className="text-sm text-muted">
                  {c.durationYears} {c.durationYears === 1 ? "year" : "years"}
                </span>
              </div>
              <p className="mt-1 text-[0.9375rem] text-muted">
                {streams.find((s) => s.id === c.stream)?.label}
              </p>
              <p className="measure mt-4 text-[0.9375rem] leading-relaxed text-muted">{c.summary}</p>
              <dl className="mt-5 text-[0.9375rem]">
                <div className="border-t border-rule py-3">
                  <dt className="text-muted">Eligibility</dt>
                  <dd className="mt-1 text-ink">{c.eligibility}</dd>
                </div>
                <div className="border-t border-rule py-3">
                  <dt className="text-muted">Entrance exams</dt>
                  <dd className="mt-1 text-ink">{c.entranceExams.join(", ")}</dd>
                </div>
                <div className="border-t border-rule py-3">
                  <dt className="text-muted">Leads to</dt>
                  <dd className="mt-1 text-ink">{c.careers.join(", ")}</dd>
                </div>
              </dl>
              <Link
                href={`/colleges?stream=${c.stream}`}
                className="mt-4 inline-block text-[0.9375rem] font-medium text-ink underline decoration-rule decoration-2 hover:decoration-ink"
              >
                Colleges offering this
              </Link>
            </li>
          ))}
        </ul>
        <NeedsInfo>
          Check the eligibility wording on each card against what you tell families. These are
          written from the general rules, and a few courses differ by state or by university
        </NeedsInfo>
      </Section>

      <CtaBand
        title="Torn between two courses?"
        lead="A counselling session exists exactly for this. Bring the marks and we will work through it."
      />
    </>
  );
}
