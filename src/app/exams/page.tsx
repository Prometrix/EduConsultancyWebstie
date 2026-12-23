import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { ButtonLink, NeedsInfo, PageHeader, Section } from "@/components/ui";
import { exams } from "@/content/exams";
import { streams } from "@/content/colleges";

export const metadata: Metadata = {
  title: "Entrance exams",
  description:
    "The entrance exams that decide admission in India, who conducts each one, and which courses it opens.",
};

export default function ExamsPage() {
  return (
    <>
      <PageHeader
        title="Entrance exams"
        lead="Which exam you sit decides which institutions are open to you, so this is the first decision, not the last. Here is who conducts each one and what it unlocks."
        breadcrumb={[{ label: "Home", href: "/" }]}
      />

      <Section>
        <ul className="grid gap-8">
          {exams.map((e) => (
            <li
              key={e.slug}
              id={e.slug}
              className="scroll-mt-32 grid gap-6 border border-rule bg-white p-6 md:grid-cols-[1.1fr_1fr] md:p-7"
            >
              <div>
                <h2 className="text-2xl">{e.name}</h2>
                <p className="mt-1 text-[0.9375rem] text-muted">{e.fullName}</p>
                <p className="measure mt-4 text-[0.9375rem] leading-relaxed text-body">
                  {e.summary}
                </p>
                <dl className="mt-5 text-[0.9375rem]">
                  <div className="border-t border-rule py-3">
                    <dt className="text-muted">Conducted by</dt>
                    <dd className="mt-1 text-ink">{e.conductingBody}</dd>
                  </div>
                  <div className="border-t border-rule py-3">
                    <dt className="text-muted">Relevant to</dt>
                    <dd className="mt-1 text-ink">
                      {e.streams
                        .map((s) => streams.find((x) => x.id === s)?.label ?? s)
                        .join(", ")}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="bg-shell p-5">
                <h3 className="text-[0.9375rem] font-semibold text-ink">Dates</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-body">
                  Registration, exam and result dates for {e.name} are announced by{" "}
                  {e.conductingBody} and change every year. We do not reprint them here, because a
                  date that is one week stale on this page can cost a student the attempt.
                </p>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-body">
                  Check the official notification, or ask us and we will track the windows that
                  apply to your shortlist.
                </p>
                <ButtonLink href="/enquiry" tone="quiet" className="mt-5">
                  Track my deadlines
                </ButtonLink>
              </div>
            </li>
          ))}
        </ul>
        <NeedsInfo>
          Whether you want dates published here. If yes, each entry needs the official notification
          URL and somebody on your side who owns keeping it current through the season. Also:
          do you offer exam preparation in house, through a partner, or not at all?
        </NeedsInfo>
      </Section>

      <CtaBand
        title="Registered for the right exams?"
        lead="Missing a registration window costs a year. We keep the list for every family we work with."
        primary={{ label: "Check my exam list", href: "/enquiry" }}
      />
    </>
  );
}
