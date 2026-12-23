import { site } from "@/content/site";
import { AdmissionsBoard } from "./admissions-board";
import { ButtonLink, Container, NeedsInfo } from "./ui";
import { Finder } from "./finder";
import { LogoMark } from "./logo";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink pt-28 pb-0 md:pt-40">
      {/*
        The page's one piece of ornament, and it is the mark itself at display
        size rather than a shape invented for the occasion. Kept at 5% so it
        never competes with the headline sitting over it.
      */}
      <LogoMark
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-28 h-[38rem] w-auto text-white/[0.055]"
      />
      <Container className="relative">
        <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="pb-4">
            <h1 className="measure-tight text-[2.5rem] !text-white sm:text-[3.25rem] md:text-[4rem]">
              The seat, the fee and the deadline, in writing before you pay anything.
            </h1>
            <p className="measure mt-7 text-lg text-white/70">
              Admission guidance for colleges and universities across India, from our offices in{" "}
              {site.cities.join(" and ")} &mdash; course selection, eligibility, applications,
              documentation and coordination with the institution until the seat is confirmed.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="/enquiry" tone="invert">
                Book a counselling session
              </ButtonLink>
              <ButtonLink href="/colleges" tone="outline">
                Browse colleges
              </ButtonLink>
            </div>

            <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-white/12 pt-8 sm:grid-cols-4 lg:max-w-xl">
              {site.stats.map((s) => (
                <div key={s.label}>
                  <dt className="tnum font-display text-[2.75rem] leading-none font-bold !text-white">
                    {s.value.startsWith("TODO") ? "—" : s.value}
                  </dt>
                  <dd className="micro-tight mt-2 text-white/55">{s.label}</dd>
                </div>
              ))}
            </dl>
            <NeedsInfo>
              These four numbers are your own reported figures. Confirm you can evidence each one
              &mdash; they are the first thing a sceptical parent checks, and the site states them
              in your name
            </NeedsInfo>
          </div>

          <div className="lg:pt-2">
            <AdmissionsBoard heading={`The ${site.admissionSession} admission year`} />
          </div>
        </div>

        <div className="mt-14 md:mt-20">
          <Finder />
        </div>
      </Container>
    </section>
  );
}
