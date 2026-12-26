import Link from "next/link";
import { Hero } from "@/components/hero";
import { Helpline } from "@/components/helpline";
import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { EnquiryForm } from "@/components/enquiry-form";
import { CollegeCard, LogoWall } from "@/components/cards";
import { ButtonLink, Container, NeedsInfo, Section, SectionHead } from "@/components/ui";
import { colleges } from "@/content/colleges";
import { services, processSteps } from "@/content/services";
import { faqs } from "@/content/faqs";
import { guides } from "@/content/guides";
import { partnerPropositions } from "@/content/partners";
import { publishableTestimonials } from "@/content/people";
import { site } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Partner institutions ------------------------------------------- */}
      <Section surface="white">
        <SectionHead
          title="Institutions in our admission network"
          lead="The colleges and universities across Bengaluru that students come to us about. We guide you through eligibility, the admission route and the paperwork for each one."
          action={
            <ButtonLink href="/colleges" tone="quiet">
              All {colleges.length} institutions
            </ButtonLink>
          }
        />
        <LogoWall items={colleges.map((c) => ({ name: c.name, href: `/colleges/${c.slug}` }))} />
        <p className="measure mt-8 border-l-2 border-rule pl-4 text-[1rem] leading-relaxed text-muted">
          This list represents institutions within our admission guidance network. It does not
          confirm that every institution has a formal authorised partnership or direct admission
          arrangement with {site.name}.
        </p>
      </Section>

      {/* Services -------------------------------------------------------- */}
      <Section>
        <SectionHead
          title="What we do"
          lead={`${services.length} services, each with a stated deliverable and a stated price. The first counselling session is free.`}
        />
        <ul className="grid gap-px overflow-hidden bg-rule md:grid-cols-2 md:hairfill-2">
          {services.map((s) => (
            <li key={s.slug} className="bg-white p-6 md:p-7">
              <h3 className="text-xl">
                <Link href={`/services#${s.slug}`} className="hover:underline">
                  {s.name}
                </Link>
              </h3>
              <p className="measure mt-2.5 text-[1.0625rem] leading-relaxed text-body">
                {s.promise}
              </p>
              <ul className="mt-4 grid gap-1.5 text-[1rem] text-muted">
                {s.included.slice(0, 3).map((inc) => (
                  <li key={inc} className="flex gap-2">
                    <span aria-hidden className="text-ink">
                      &bull;
                    </span>
                    {inc}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      {/* Process --------------------------------------------------------- */}
      <Section surface="white">
        <SectionHead
          title="How an admission actually runs"
          lead="Five stages from the first conversation to the day the student reports on campus."
        />
        <ol className="grid gap-px overflow-hidden bg-rule lg:grid-cols-5 lg:hairfill-5">
          {processSteps.map((step) => (
            <li key={step.step} className="flex flex-col bg-white p-6">
              <span className="font-display text-[2.5rem] leading-none font-semibold text-ink">
                {String(step.step).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-[1.0625rem] leading-snug">{step.title}</h3>
              <p className="mt-1 text-[0.9375rem] text-muted">{step.duration}</p>
              <p className="mt-3 flex-1 text-[1rem] leading-relaxed text-body">
                {step.detail}
              </p>
              <p className="mt-4 border-t border-rule pt-3 text-[0.9375rem] text-muted">
                You get: {step.deliverable}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Two-up: popular colleges + channel partners --------------------- */}
      <Section>
        <div className="grid gap-14 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <SectionHead
              title="Most-asked-about colleges"
              action={
                <Link
                  href="/colleges"
                  className="text-[1rem] font-medium text-ink underline decoration-rule decoration-2 hover:decoration-ink"
                >
                  See all
                </Link>
              }
            />
            <ul className="grid gap-5 sm:grid-cols-2">
              {colleges.slice(0, 4).map((c) => (
                <li key={c.slug}>
                  <CollegeCard college={c} />
                </li>
              ))}
            </ul>
          </div>

          <aside>
            <h2 className="text-3xl">For fellow consultants</h2>
            <p className="measure-tight mt-4 text-muted">
              Around 500 sub-consultants refer students through us. If you counsel students and
              need an institution network behind you, this is how that works.
            </p>
            <ul className="mt-6 divide-y divide-rule border-y border-rule">
              {partnerPropositions.map((p) => (
                <li key={p.title} className="py-3.5">
                  <p className="text-[1.0625rem] font-medium text-ink">{p.title}</p>
                  <p className="mt-1 text-[0.9375rem] leading-relaxed text-muted">{p.detail}</p>
                </li>
              ))}
            </ul>
            <ButtonLink href="/partners" tone="primary" className="mt-6">
              Partner with us
            </ButtonLink>
          </aside>
        </div>
      </Section>

      <Helpline />

      {/* Enquiry --------------------------------------------------------- */}
      <Section surface="white" id="enquiry">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <h2 className="text-3xl md:text-[2.5rem] md:leading-[1.1]">
              Ask us what your marks are worth
            </h2>
            <p className="measure mt-5 text-[1.0625rem] leading-relaxed text-body">
              Send the details once and a counsellor calls you back with a shortlist, the admission
              routes open to you, and what each one costs. No fee to ask.
            </p>
            <ul className="mt-8 grid gap-3 text-[1rem]">
              {[
                "The first counselling session is free",
                "Fee and eligibility details confirmed with the institution, not guessed",
                "Every payment made to the institution, in the student's own name",
              ].map((point) => (
                <li key={point} className="flex gap-3 border-b border-rule pb-3">
                  <span aria-hidden className="text-signal">
                    &#10003;
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <NeedsInfo>Where enquiries should be delivered: CRM, email inbox or a sheet</NeedsInfo>
          </div>
          <div className="border border-rule bg-shell p-6 md:p-8">
            <EnquiryForm />
          </div>
        </div>
      </Section>

      {/* Testimonials: only rendered once consent is on file ------------- */}
      {publishableTestimonials.length > 0 ? (
        <Section>
          <SectionHead title="What families say" />
          <ul className="grid gap-6 md:grid-cols-3">
            {publishableTestimonials.map((t) => (
              <li key={t.name} className="border border-rule bg-white p-6">
                <blockquote className="font-display text-xl leading-snug text-ink">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <p className="mt-4 text-[1rem] font-medium text-ink">{t.name}</p>
                <p className="text-[0.9375rem] text-muted">{t.context}</p>
              </li>
            ))}
          </ul>
        </Section>
      ) : (
        <Section>
          <div className="border border-dashed border-rule bg-white p-8">
            <h2 className="text-2xl">Testimonials</h2>
            <p className="measure mt-3 text-body">
              This section stays hidden until real quotes arrive. It renders automatically once a
              testimonial in the content file is marked as consented.
            </p>
            <NeedsInfo>
              Three to six family quotes with written permission to publish, each with the course
              and year
            </NeedsInfo>
          </div>
        </Section>
      )}

      {/* Guides ---------------------------------------------------------- */}
      <Section surface="white">
        <SectionHead
          title="Read before you apply"
          lead="Plain explainers on the things families get caught out by."
          action={
            <ButtonLink href="/guides" tone="quiet">
              All guides
            </ButtonLink>
          }
        />
        <ul className="grid gap-px overflow-hidden bg-rule md:grid-cols-3 md:hairfill-3">
          {guides.slice(0, 3).map((g) => (
            <li key={g.slug} className="bg-white p-6">
              <p className="text-[0.9375rem] text-muted">{g.readingMinutes} min read</p>
              <h3 className="mt-2 text-xl leading-snug">
                <Link href={`/guides/${g.slug}`} className="hover:underline">
                  {g.title}
                </Link>
              </h3>
              <p className="mt-3 text-[1rem] leading-relaxed text-muted">{g.excerpt}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* FAQ ------------------------------------------------------------- */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20">
          <div>
            <h2 className="text-3xl md:text-[2.5rem] md:leading-[1.1]">Questions</h2>
            <p className="measure-tight mt-4 text-muted">
              The ones that come up in nearly every first call.
            </p>
            <Link
              href="/faq"
              className="mt-5 inline-block text-[1rem] font-medium text-ink underline decoration-rule decoration-2 hover:decoration-ink"
            >
              All questions
            </Link>
          </div>
          <FaqAccordion items={faqs.slice(0, 6)} />
        </div>
      </Section>

      <CtaBand />

      {/* Service area ---------------------------------------------------- */}
      <section className="border-t border-rule bg-white">
        <Container className="py-10">
          <p className="text-[0.9375rem] text-muted">
            {site.legalEntity} &mdash; domestic admission guidance for colleges and universities
            across India, from our offices in {site.cities.join(" and ")}.
          </p>
        </Container>
      </section>
    </>
  );
}
