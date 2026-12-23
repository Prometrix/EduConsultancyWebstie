import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { PhaseNow } from "@/components/phase-now";
import { ButtonLink, NeedsInfo, PageHeader, Section } from "@/components/ui";
import { admissionPhases } from "@/content/calendar";
import { exams } from "@/content/exams";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "The admission year",
  description:
    "How an Indian admission year runs, month by month: enquiries, applications, entrance exams, results, counselling and the seats that remain.",
};

export default function CalendarPage() {
  return (
    <>
      <PageHeader
        title="The admission year"
        lead="Six periods, from the first enquiry to the seat. Knowing where you are in this cycle is most of knowing what to do next."
        breadcrumb={[{ label: "Home", href: "/" }]}
      />

      <Section>
        <ol className="border-t border-rule">
          {admissionPhases.map((p) => (
            <li
              key={p.id}
              id={p.id}
              className="grid gap-5 border-b border-rule py-8 md:grid-cols-[13rem_1fr] md:gap-10"
            >
              <div>
                <p className="font-display text-[1.375rem] leading-snug text-ink">{p.range}</p>
                <div className="mt-3">
                  <PhaseNow id={p.id} />
                </div>
              </div>
              <div>
                <h2 className="text-2xl">{p.title}</h2>
                <ul className="mt-5 grid gap-2 text-[1.0625rem] text-body">
                  {p.activities.map((a) => (
                    <li key={a} className="flex gap-2.5 border-b border-rule pb-2">
                      <span aria-hidden className="text-ink">
                        &bull;
                      </span>
                      {a}
                    </li>
                  ))}
                </ul>
                <p className="measure mt-5 bg-white p-4 text-[0.9375rem] leading-relaxed text-body">
                  <span className="font-medium text-ink">If you are here now:</span>{" "}
                  {p.studentAction}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <p className="measure mt-10 border-l-2 border-rule pl-4 text-[0.9375rem] leading-relaxed text-muted">
          This is {site.name}&apos;s operating calendar for the {site.admissionSession} admission
          year. It is not an official university or authority admission schedule. Exact dates are
          announced by each conducting body and each institution, and they move.
        </p>
      </Section>

      {/* Where the real dates come from ----------------------------------- */}
      <Section surface="white">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <h2 className="text-3xl">Where the actual dates come from</h2>
            <p className="measure-tight mt-5 text-[1.0625rem] leading-relaxed text-body">
              We do not publish exam or counselling dates here. Every one of them is set by a
              conducting body that can change it, and a wrong date on an admissions site costs a
              student a seat. Check the official notification, or ask us and we will track the ones
              that apply to you.
            </p>
            <ButtonLink href="/exams" tone="primary" className="mt-7">
              The exams and who conducts them
            </ButtonLink>
          </div>
          <ul className="grid gap-px self-start overflow-hidden bg-rule sm:grid-cols-2 sm:hairfill-2">
            {exams.map((e) => (
              <li key={e.slug} className="bg-white px-5 py-4">
                <Link href={`/exams#${e.slug}`} className="hover:underline">
                  <p className="text-[1.0625rem] font-medium text-ink">{e.name}</p>
                  <p className="mt-0.5 text-sm text-muted">{e.conductingBody}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <NeedsInfo>
          Confirm these six periods match how your season actually runs, and whether you want a
          maintained date list instead. A dated page needs an owner on your side and a source link
          for every entry
        </NeedsInfo>
      </Section>

      <CtaBand
        title="Not sure where you are in the cycle?"
        lead="Tell us your course and your year, and we will tell you what should be happening this month."
        primary={{ label: "Ask a counsellor", href: "/enquiry" }}
      />
    </>
  );
}
