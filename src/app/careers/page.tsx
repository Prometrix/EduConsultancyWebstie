import type { Metadata } from "next";
import { NeedsInfo, PageHeader, Section } from "@/components/ui";
import { jobs } from "@/content/people";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Careers",
  description: "Open roles for counsellors and admission coordinators.",
};

export default function CareersPage() {
  return (
    <>
      <PageHeader
        title="Work here"
        lead="Counselling is the job: sitting with a family, understanding the constraints, and being straight about the options."
        breadcrumb={[{ label: "Home", href: "/" }]}
      />

      <Section>
        {jobs.length === 0 ? (
          <div className="border border-dashed border-rule bg-white p-8">
            <h2 className="text-2xl">No openings right now</h2>
            <p className="measure mt-3 text-body">
              Send a CV to{" "}
              <a
                href={`mailto:${site.emails.careers}`}
                className="text-ink underline decoration-rule decoration-2 hover:decoration-ink"
              >
                {site.emails.careers}
              </a>{" "}
              and we will keep it on file for the next season.
            </p>
          </div>
        ) : (
          <ul className="grid gap-8">
            {jobs.map((j) => (
              <li key={j.slug} className="border border-rule bg-white p-6 md:p-7">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h2 className="text-2xl">{j.title}</h2>
                  <p className="text-[0.9375rem] text-muted">
                    {j.type} &middot; {j.location} &middot; {j.team}
                  </p>
                </div>
                <p className="measure mt-4 text-[1.0625rem] leading-relaxed text-body">
                  {j.summary}
                </p>
                <div className="mt-6 grid gap-8 md:grid-cols-2">
                  <div>
                    <h3 className="text-[0.9375rem] font-semibold text-ink">The work</h3>
                    <ul className="mt-3 grid gap-2 text-[0.9375rem] text-body">
                      {j.responsibilities.map((r) => (
                        <li key={r} className="flex gap-2.5 border-b border-rule pb-2">
                          <span aria-hidden className="text-ink">
                            &bull;
                          </span>
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-[0.9375rem] font-semibold text-ink">What we need</h3>
                    <ul className="mt-3 grid gap-2 text-[0.9375rem] text-body">
                      {j.requirements.map((r) => (
                        <li key={r} className="flex gap-2.5 border-b border-rule pb-2">
                          <span aria-hidden className="text-ink">
                            &bull;
                          </span>
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <a
                  href={`mailto:${site.emails.careers}?subject=${encodeURIComponent(j.title)}`}
                  className="mt-7 inline-flex bg-ink px-5 py-3 font-medium text-white hover:bg-graphite"
                >
                  Apply for this role
                </a>
              </li>
            ))}
          </ul>
        )}
        <NeedsInfo>
          Current openings with real descriptions and salary ranges, your careers email, and whether
          applications should go to an email or an ATS
        </NeedsInfo>
      </Section>
    </>
  );
}
