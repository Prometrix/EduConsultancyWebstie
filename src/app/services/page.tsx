import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { ButtonLink, NeedsInfo, PageHeader, Section } from "@/components/ui";
import { services, processSteps, serviceCommitments, admissionPolicy } from "@/content/services";

export const metadata: Metadata = {
  title: "Our services",
  description:
    "Career counselling, college selection, admission guidance, documentation, scholarships and loans, admission coordination, and our partner network.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="What we do, and what you get for it"
        lead="Each service lists what is included and what it costs. The first counselling session is free, and any fee beyond it is agreed in writing before the work starts."
        breadcrumb={[{ label: "Home", href: "/" }]}
      />

      <Section>
        <ul className="grid gap-16">
          {services.map((s) => (
            <li key={s.slug} id={s.slug} className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
              <div>
                <h2 className="text-[2rem] leading-tight">{s.name}</h2>
                <p className="measure-tight mt-4 text-[1.0625rem] leading-relaxed text-body">
                  {s.promise}
                </p>
                <ButtonLink href={s.cta.href} tone="quiet" className="mt-6">
                  {s.cta.label}
                </ButtonLink>
              </div>
              <div className="border border-rule bg-white p-6 md:p-7">
                <p className="measure text-[0.9375rem] leading-relaxed text-muted">
                  {s.description}
                </p>
                <h3 className="mt-6 text-[0.9375rem] font-semibold text-ink">What is included</h3>
                <ul className="mt-3 grid gap-2 text-[0.9375rem]">
                  {s.included.map((inc) => (
                    <li key={inc} className="flex gap-2.5 border-b border-rule pb-2">
                      <span aria-hidden className="text-signal">
                        &#10003;
                      </span>
                      {inc}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-[0.9375rem] text-muted">
                  <span className="font-medium text-ink">Price:</span> {s.pricing}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <NeedsInfo>
          The actual figures: what each chargeable service costs, when it is payable, and what
          happens to the fee if the admission does not come through. Right now the site can only
          say &ldquo;chargeable depending on scope&rdquo;, which families read as evasive
        </NeedsInfo>
      </Section>

      <Section surface="white">
        <h2 className="text-3xl">The sequence</h2>
        <ol className="mt-10 border-t border-rule">
          {processSteps.map((step) => (
            <li
              key={step.step}
              className="grid gap-4 border-b border-rule py-7 md:grid-cols-[4rem_1fr_1fr] md:gap-8"
            >
              <span className="font-display text-[2rem] leading-none font-semibold text-ink">
                {String(step.step).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-xl">{step.title}</h3>
                <p className="mt-1 text-sm text-muted">{step.duration}</p>
              </div>
              <div>
                <p className="text-[1.0625rem] leading-relaxed text-body">{step.detail}</p>
                <p className="mt-2 text-[0.9375rem] text-muted">You get: {step.deliverable}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* What we commit to, and what we will not promise ------------------ */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-3xl">What we commit to</h2>
            <ul className="mt-6 grid gap-2.5 text-[1.0625rem]">
              {serviceCommitments.map((c) => (
                <li key={c} className="flex gap-3 border-b border-rule pb-2.5">
                  <span aria-hidden className="text-signal">
                    &#10003;
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl">What we will not promise</h2>
            <ul className="mt-6 grid gap-2.5 text-[1.0625rem]">
              {admissionPolicy.map((line) => (
                <li key={line} className="flex gap-3 border-b border-rule pb-2.5">
                  <span aria-hidden className="text-ink">
                    &bull;
                  </span>
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
