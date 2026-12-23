import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { ButtonLink, DataRow, NeedsInfo, PageHeader, Section, SectionHead } from "@/components/ui";
import { site } from "@/content/site";
import { team } from "@/content/people";
import { admissionPolicy, serviceCommitments } from "@/content/services";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Who we are, where we work, how we are paid, and what we will not promise about an admission.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title={site.promise}
        lead={site.description}
        breadcrumb={[{ label: "Home", href: "/" }]}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div className="measure text-[1.0625rem] leading-relaxed text-body">
            <h2 className="text-3xl">What we do</h2>
            <p className="mt-5">
              We support students and parents in identifying suitable courses, colleges and
              universities, and in getting through the admission process that follows: course and
              career counselling, application support, documentation, admission coordination with
              the institution, and the partner relationships that make all of it possible.
            </p>
            <p className="mt-4">
              Our objective is to simplify the admission journey through transparent guidance,
              reliable information and continuous support &mdash; so that a family makes the
              decision on what the options actually are, not on what someone told them at a seminar.
            </p>

            <h2 className="mt-14 text-3xl">How we are paid</h2>
            <p className="mt-5">
              You are entitled to know where our money comes from before you take our advice. It
              comes from two places: commissions paid by institutions for eligible admissions, and
              service fees paid by students for selected paid services.
            </p>
            <p className="mt-4">
              The first counselling session is free, and we agree any service fee in writing before
              the work starts. We do not collect an institution&apos;s own fees. Those are paid by
              the family, to the institution, in the student&apos;s name.
            </p>

            <h2 className="mt-14 text-3xl">What we will not promise</h2>
            <ul className="mt-5 grid gap-2.5">
              {admissionPolicy.map((line) => (
                <li key={line} className="flex gap-3 border-b border-rule pb-2.5">
                  <span aria-hidden className="text-ink">
                    &bull;
                  </span>
                  {line}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-[0.9375rem] text-muted">
              If anyone &mdash; including a partner referring you to us &mdash; tells you a seat is
              guaranteed before the institution has confirmed it, that promise is not ours.
            </p>
          </div>

          <aside className="border border-rule bg-white p-6 lg:sticky lg:top-32 lg:self-start">
            <h2 className="text-xl">The firm</h2>
            <dl className="mt-5">
              <DataRow label="Registered as" value={site.legalEntity} />
              <DataRow label="Proprietor" value={site.proprietor} />
              <DataRow label="Registration no." value={site.registration.number} />
              <DataRow label="Registered under" value={site.registration.authority} />
              <DataRow label="Nature of business" value={site.registration.natureOfBusiness} />
              <DataRow label="Operating since" value={site.foundedYear} />
              <DataRow label="Offices" value={site.cities.join(" and ")} />
            </dl>
            <NeedsInfo>
              The Udyam (MSME) registration number typed out &mdash; the certificate you sent is a
              scanned image we cannot read &mdash; and the GST number, or confirmation that the
              business is below the threshold
            </NeedsInfo>
          </aside>
        </div>
      </Section>

      {/* Vision, mission, values ------------------------------------------ */}
      <Section surface="white">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <h2 className="text-3xl md:text-[2.5rem] md:leading-[1.1]">Where we are going</h2>
            <p className="measure-tight mt-5 font-display text-[1.375rem] leading-snug text-ink">
              {site.brand.vision}
            </p>
            <ul className="mt-7 flex flex-wrap gap-2">
              {site.brand.values.map((v) => (
                <li key={v} className="border border-rule bg-shell px-3 py-1.5 text-[0.9375rem]">
                  {v}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl">How we get there</h3>
            <p className="measure mt-4 text-[1.0625rem] leading-relaxed text-body">
              {site.brand.mission}
            </p>
            <ul className="mt-6 divide-y divide-rule border-y border-rule">
              {site.brand.missionPoints.map((m) => (
                <li key={m} className="py-3.5 text-[1.0625rem] text-body">
                  {m}
                </li>
              ))}
            </ul>
            <h3 className="mt-10 text-xl">What we commit to, on every admission</h3>
            <ul className="mt-5 grid gap-2 text-[0.9375rem]">
              {serviceCommitments.map((c) => (
                <li key={c} className="flex gap-2.5 border-b border-rule pb-2">
                  <span aria-hidden className="text-signal">
                    &#10003;
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* The three verticals ---------------------------------------------- */}
      <Section>
        <SectionHead
          title="Three sides of the same business"
          lead="Students, institutions and the consultants who refer to us. Each one depends on the other two working honestly."
        />
        <ul className="grid gap-px overflow-hidden bg-rule md:grid-cols-3 md:hairfill-3">
          {site.verticals.map((v, i) => (
            <li key={v} className="bg-white p-6">
              <span className="font-display text-[2.5rem] leading-none font-semibold text-ink">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-xl leading-snug">{v}</h3>
            </li>
          ))}
        </ul>
        <ButtonLink href="/partners" tone="quiet" className="mt-8">
          Partner with us
        </ButtonLink>
      </Section>

      {/* People ------------------------------------------------------------ */}
      <Section surface="white">
        <SectionHead
          title="The people you will actually speak to"
          lead="Every enquiry is handled by a named counsellor, from the first call to the day the student joins."
        />
        <ul className="grid gap-px overflow-hidden bg-rule md:grid-cols-3 md:hairfill-3">
          {team.map((m) => (
            <li key={m.slug} className="bg-white p-6">
              <div
                aria-hidden
                className="mb-5 aspect-[4/5] w-full bg-shell"
                title="Photograph goes here"
              />
              <h3 className="text-xl">{m.name}</h3>
              <p className="mt-1 text-[0.9375rem] text-muted">{m.role}</p>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{m.bio}</p>
            </li>
          ))}
        </ul>
        <NeedsInfo>
          The rest of the team: for each counsellor, their name, role, qualification, years in
          admissions, the languages they counsel in, and a photograph. Three employees are on the
          labour registration, so at least two names are missing here
        </NeedsInfo>
      </Section>

      <CtaBand
        title="Come in with a question, leave with a shortlist."
        lead="The first conversation is about what is realistic. There is no charge for it and nothing to sign."
      />
    </>
  );
}
