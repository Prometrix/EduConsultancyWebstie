import { Suspense } from "react";
import type { Metadata } from "next";
import { CollegeBrowser } from "@/components/college-browser";
import { CtaBand } from "@/components/cta-band";
import { Container, NeedsInfo, PageHeader, Section } from "@/components/ui";
import { admissionRoutes, colleges } from "@/content/colleges";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Colleges",
  description:
    "The colleges and universities in Bengaluru we guide students into: filter by stream, course and admission route.",
};

export default function CollegesPage() {
  return (
    <>
      <PageHeader
        title="Colleges and universities"
        lead={`${colleges.length} institutions across Bengaluru that students come to us about. Filter by stream, course and admission route, then ask us what is realistic for your marks.`}
        breadcrumb={[{ label: "Home", href: "/" }]}
      />

      <Section>
        <Suspense fallback={<p className="text-muted">Loading filters...</p>}>
          <CollegeBrowser />
        </Suspense>
        <p className="measure mt-10 border-l-2 border-rule pl-4 text-[0.9375rem] leading-relaxed text-muted">
          This list represents institutions within our admission guidance network. It does not
          confirm that every institution has a formal authorised partnership or direct admission
          arrangement with {site.name}.
        </p>
        <NeedsInfo>
          Per institution: which courses you actually file for, the accreditation claims you are
          permitted to repeat and where each came from, and which of these are formal, contracted
          tie-ups as opposed to network listings. Also logos and campus photographs, with
          permission to use them
        </NeedsInfo>
      </Section>

      <Section surface="white">
        <h2 className="text-3xl">The admission routes, in plain terms</h2>
        <p className="measure mt-4 text-muted">
          The same course at the same college can be filled several ways, at different fees. Knowing
          which route you are on is the single most useful thing to establish early.
        </p>
        <dl className="mt-10 grid gap-px overflow-hidden bg-rule md:grid-cols-2 md:hairfill-2">
          {admissionRoutes.map((r) => (
            <div key={r.id} className="bg-white p-6">
              <dt className="text-[1.0625rem] font-semibold text-ink">{r.label}</dt>
              <dd className="measure mt-2 text-[0.9375rem] leading-relaxed text-body">{r.blurb}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Container className="py-10">
        <p className="measure text-sm text-muted">
          Listings are informational and no listing position is for sale. Seat availability,
          eligibility and admission approval rest with the institution or the admission authority.
        </p>
      </Container>

      <CtaBand
        title="Not sure which colleges are realistic for your score?"
        lead="Send us the marks and the budget. We will come back with a shortlist split into safe, target and stretch."
      />
    </>
  );
}
