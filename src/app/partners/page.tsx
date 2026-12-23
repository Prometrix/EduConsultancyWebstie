import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { ButtonLink, NeedsInfo, PageHeader, Section, SectionHead } from "@/components/ui";
import { partnerPropositions, partnerSteps, partnerOpenQuestions } from "@/content/partners";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Partner with us",
  description:
    "For education consultants and counsellors who want an institution network, onboarding and admission coordination behind their own practice.",
};

export default function PartnersPage() {
  return (
    <>
      <PageHeader
        title="Partner with us"
        lead="We work with a network of sub-consultants and counsellors who refer students to institutions in our admission network. You keep your own practice; we handle the institution side."
        breadcrumb={[{ label: "Home", href: "/" }]}
      />

      {/* The claim, stated as a company figure ---------------------------- */}
      <Section surface="white">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div>
            <p className="font-display text-[4rem] leading-none font-semibold text-ink">
              500+
            </p>
            <p className="mt-3 text-[1.0625rem] text-ink">
              channel partners and sub-consultants in the network
            </p>
            <p className="mt-4 text-sm text-muted">
              A company-reported figure. Ask us for the detail behind it before you sign anything.
            </p>
          </div>
          <div>
            <h2 className="text-3xl">Why consultants work through us</h2>
            <ul className="mt-6 divide-y divide-rule border-y border-rule">
              {partnerPropositions.map((p) => (
                <li key={p.title} className="py-4">
                  <h3 className="text-[1.0625rem] font-medium text-ink">{p.title}</h3>
                  <p className="measure mt-1.5 text-[0.9375rem] leading-relaxed text-body">
                    {p.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* How it starts ---------------------------------------------------- */}
      <Section>
        <SectionHead
          title="How a partnership starts"
          lead="Four steps from the first call to your first referral. Nothing is referred before terms are in writing."
        />
        <ol className="grid gap-px overflow-hidden bg-rule md:grid-cols-2 lg:grid-cols-4">
          {partnerSteps.map((s) => (
            <li key={s.step} className="flex flex-col bg-white p-6">
              <span className="font-display text-[2.5rem] leading-none font-semibold text-ink">
                {String(s.step).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-[1.0625rem] leading-snug">{s.title}</h3>
              <p className="mt-3 flex-1 text-[0.9375rem] leading-relaxed text-body">{s.detail}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* What a partner should ask ---------------------------------------- */}
      <Section surface="white">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.3fr] lg:gap-16">
          <div>
            <h2 className="text-3xl md:text-[2.5rem] md:leading-[1.1]">
              What to ask us on the first call
            </h2>
            <p className="measure-tight mt-5 text-[1.0625rem] leading-relaxed text-body">
              These are the terms that decide whether a partnership is worth your time. We answer
              all of them before you refer a student, not after.
            </p>
            <ButtonLink href="/contact" tone="primary" className="mt-7">
              Start a partner conversation
            </ButtonLink>
          </div>
          <ul className="grid gap-2.5 self-start">
            {partnerOpenQuestions.map((q) => (
              <li
                key={q}
                className="flex gap-3 border-b border-rule pb-2.5 text-[1.0625rem] text-ink"
              >
                <span aria-hidden className="text-ink">
                  &bull;
                </span>
                {q}
              </li>
            ))}
          </ul>
        </div>
        <NeedsInfo>
          The commission structure, payment timing, any joining fee or minimum referral commitment,
          which institutions a partner may file for, and the partner agreement itself. Until these
          are supplied the page can only promise that the terms are agreed in writing.
        </NeedsInfo>
      </Section>

      {/* Partner portal --------------------------------------------------- */}
      {site.partnerPortal.enabled ? (
        <Section>
          <div className="border border-rule bg-white p-8">
            <h2 className="text-2xl">{site.partnerPortal.name}</h2>
            <ButtonLink href={site.partnerPortal.href} tone="quiet" className="mt-5">
              Partner login
            </ButtonLink>
          </div>
        </Section>
      ) : null}

      <CtaBand />
    </>
  );
}
