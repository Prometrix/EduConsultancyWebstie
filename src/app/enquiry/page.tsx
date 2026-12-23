import type { Metadata } from "next";
import { EnquiryForm } from "@/components/enquiry-form";
import { NeedsInfo, PageHeader, Section } from "@/components/ui";
import { site } from "@/content/site";
import { processSteps } from "@/content/services";

export const metadata: Metadata = {
  title: "Talk to a counsellor",
  description:
    "Send your details once and a named counsellor calls back with a shortlist, the routes open to you and what each costs.",
};

export default function EnquiryPage() {
  return (
    <>
      <PageHeader
        title="Talk to a counsellor"
        lead="Tell us the marks, the budget and where you can study. A counsellor calls back with a shortlist and the admission routes open to you."
        breadcrumb={[{ label: "Home", href: "/" }]}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <div className="border border-rule bg-white p-6 md:p-8">
            <EnquiryForm />
          </div>

          <aside>
            <h2 className="text-2xl">What happens next</h2>
            <ol className="mt-5 divide-y divide-rule border-y border-rule">
              {[
                {
                  t: "We call you back",
                  d: site.hours.weekdays
                    ? `During office hours, ${site.hours.weekdays}. ${site.hours.responsePromise}`
                    : "A counsellor calls you back on the number you give us. No charge, and nothing to sign.",
                },
                {
                  t: "A 45-minute counselling session",
                  d: "Marks, entrance scores, budget and location, then a shortlist with the reasoning written down.",
                },
                {
                  t: "You decide, in your own time",
                  d: "Nothing is payable to reach this point, and nothing is filed without your say-so.",
                },
              ].map((item, i) => (
                <li key={item.t} className="flex gap-4 py-5">
                  <span className="font-display text-xl font-semibold text-ink">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-[1.0625rem] font-medium text-ink">{item.t}</p>
                    <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted">{item.d}</p>
                  </div>
                </li>
              ))}
            </ol>

            <h2 className="mt-12 text-2xl">Documents to have ready</h2>
            <ul className="mt-4 grid gap-2 text-[0.9375rem] text-body">
              {[
                "Class 10 and Class 12 marksheets",
                "Entrance exam scorecard, if you have one",
                "Transfer certificate from the current institution",
                "Photo ID",
                "Category or NRI documents, where they apply",
              ].map((d) => (
                <li key={d} className="flex gap-2.5 border-b border-rule pb-2">
                  <span aria-hidden className="text-ink">
                    &bull;
                  </span>
                  {d}
                </li>
              ))}
            </ul>
            <NeedsInfo>
              Your real document checklist per admission route, and confirmation of the callback
              promise above
            </NeedsInfo>

            <p className="mt-10 text-sm leading-relaxed text-muted">
              We use these details to respond to this enquiry and, with your instruction, to file
              applications. {processSteps.length} stages, one counsellor.
            </p>
          </aside>
        </div>
      </Section>
    </>
  );
}
