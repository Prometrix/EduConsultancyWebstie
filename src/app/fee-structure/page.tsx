import type { Metadata } from "next";
import { EnquiryForm } from "@/components/enquiry-form";
import { NeedsInfo, PageHeader, Section, SectionHead } from "@/components/ui";
import {
  feeComponents,
  scholarshipGuidance,
  scholarshipPortals,
  loanLenders,
  loanPapers,
} from "@/content/funding";

export const metadata: Metadata = {
  title: "Fees and funding",
  description:
    "What a course actually costs, the scholarship schemes worth applying for, and how an education loan application runs.",
};

export default function FeeStructurePage() {
  return (
    <>
      <PageHeader
        title="Fees and funding"
        lead="Tuition is rarely the whole number. Here is what a fee schedule contains, what help exists, and what a bank will ask you for."
        breadcrumb={[{ label: "Home", href: "/" }]}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            {/* Fee components ------------------------------------------- */}
            <h2 className="text-3xl">What appears on a fee schedule</h2>
            <ul className="mt-6 divide-y divide-rule border-y border-rule">
              {feeComponents.map((item) => (
                <li
                  key={item.title}
                  className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-4"
                >
                  <span className="text-[1.0625rem] font-medium text-ink">{item.title}</span>
                  <span className="text-[0.9375rem] text-muted">{item.detail}</span>
                </li>
              ))}
            </ul>
            <p className="measure mt-6 border-l-2 border-rule pl-4 text-[0.9375rem] leading-relaxed text-muted">
              We do not publish fee figures. Every institution sets its own, they change each
              admission year, and they differ by admission route. Name the course and institution
              and we will get you the current schedule, with the one-time items separated from the
              annual ones.
            </p>
            <NeedsInfo>
              Confirm this is the right call. The alternative is publishing indicative fee bands per
              course, which brings in more search traffic but needs a source and a review date for
              every band
            </NeedsInfo>

            {/* Scholarships --------------------------------------------- */}
            <h2 id="scholarships" className="mt-16 scroll-mt-32 text-3xl">
              Scholarships and concessions
            </h2>
            <p className="measure mt-5 text-[1.0625rem] leading-relaxed text-body">
              Most families leave money on the table because nobody told them a scheme existed until
              after the window shut. We walk you through the three places help comes from.
            </p>
            <ul className="mt-6 divide-y divide-rule border-y border-rule">
              {scholarshipGuidance.map((s) => (
                <li key={s.title} className="py-4">
                  <h3 className="text-[1.0625rem] font-medium text-ink">{s.title}</h3>
                  <p className="measure mt-1.5 text-[0.9375rem] leading-relaxed text-body">
                    {s.detail}
                  </p>
                </li>
              ))}
            </ul>
            <h3 className="mt-10 text-xl">Portals worth registering on</h3>
            <ul className="mt-4 grid gap-px overflow-hidden bg-rule">
              {scholarshipPortals.map((p) => (
                <li key={p.name} className="bg-white px-5 py-4">
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[1.0625rem] font-medium text-ink underline decoration-rule decoration-2 hover:decoration-ink"
                  >
                    {p.name}
                  </a>
                  <p className="mt-1 text-[0.9375rem] text-muted">{p.detail}</p>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[0.9375rem] text-muted">
              Approval is the scheme&apos;s decision, never ours, and we take no share of a
              scholarship or a waiver.
            </p>

            {/* Loans ----------------------------------------------------- */}
            <h2 id="loans" className="mt-16 scroll-mt-32 text-3xl">
              Education loans
            </h2>
            <p className="measure mt-5 text-[1.0625rem] leading-relaxed text-body">
              We guide students and parents through the application process and the general
              requirements at the main lenders. The loan amount, interest rate, collateral
              requirement and repayment terms are each lender&apos;s decision, not ours.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {loanLenders.map((l) => (
                <li key={l} className="border border-rule bg-white px-3 py-1.5 text-[0.9375rem]">
                  {l}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-muted">
              Listed because we have taken families through their processes. This is not a
              representation or referral arrangement with any bank.
            </p>
            <h3 className="mt-10 text-xl">What the bank will ask you for</h3>
            <ul className="mt-4 grid gap-2 text-[1.0625rem]">
              {loanPapers.map((d) => (
                <li key={d} className="flex gap-2.5 border-b border-rule pb-2">
                  <span aria-hidden className="text-ink">
                    &bull;
                  </span>
                  {d}
                </li>
              ))}
            </ul>
            <NeedsInfo>
              Whether you have a named contact at any of these banks, and whether you charge
              anything for loan documentation help
            </NeedsInfo>
          </div>

          <aside className="lg:sticky lg:top-32 lg:self-start">
            <div className="border border-rule bg-white p-6">
              <h2 className="text-xl">Ask for a fee schedule</h2>
              <p className="mt-2 text-[0.9375rem] text-muted">
                Name the course and institution. We will send the current schedule and flag
                anything that is one-time rather than annual.
              </p>
              <div className="mt-5">
                <EnquiryForm compact />
              </div>
            </div>
          </aside>
        </div>
      </Section>

      <Section surface="white">
        <SectionHead
          title="Before you sign anything"
          lead="Three rules that have saved families more money than any concession."
        />
        <ol className="grid gap-px overflow-hidden bg-rule md:grid-cols-3 md:hairfill-3">
          {[
            {
              t: "Ask for the schedule in writing",
              d: "A number spoken over the phone is not a fee schedule. Ask for the institution's own document, covering the whole course and not just year one.",
            },
            {
              t: "Pay the institution, not an agent",
              d: "Institutional fees are paid by you, to the institution, in the student's name, against a receipt. We never hold an institution's fee.",
            },
            {
              t: "Count all the years",
              d: "A fee that rises each year, plus hostel, plus exam charges, is a different number from the one on the brochure. Work out the total before you commit.",
            },
          ].map((r) => (
            <li key={r.t} className="bg-white p-6">
              <h3 className="text-xl leading-snug">{r.t}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-body">{r.d}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
