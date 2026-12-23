import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { FaqAccordion } from "@/components/faq-accordion";
import { NeedsInfo, PageHeader, Section } from "@/components/ui";
import { faqs, faqCategories } from "@/content/faqs";

export const metadata: Metadata = {
  title: "Questions",
  description:
    "Straight answers on counselling, admission routes, fees, documents and entrance exams.",
};

export default function FaqPage() {
  return (
    <>
      <PageHeader
        title="Questions"
        lead="The things families ask on the first call, answered without hedging."
        breadcrumb={[{ label: "Home", href: "/" }]}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[14rem_1fr] lg:gap-16">
          <nav aria-label="Question categories" className="lg:sticky lg:top-32 lg:self-start">
            <ul className="grid gap-1">
              {faqCategories.map((c) => (
                <li key={c.id}>
                  <a
                    href={`#${c.id}`}
                    className="block px-3 py-2 text-[0.9375rem] text-body hover:bg-white hover:text-ink"
                  >
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            {faqCategories.map((c) => {
              const items = faqs.filter((f) => f.category === c.id);
              if (items.length === 0) return null;
              return (
                <section key={c.id} id={c.id} className="mb-14 last:mb-0">
                  <h2 className="text-2xl">{c.label}</h2>
                  <div className="mt-5">
                    <FaqAccordion items={items} />
                  </div>
                </section>
              );
            })}
            <NeedsInfo>
              Your review of every answer, especially the fee, management-seat and guarantee ones.
              Several answers are still written as questions back to you &mdash; those are the ones
              only you can answer
            </NeedsInfo>
          </div>
        </div>
      </Section>

      <CtaBand
        title="Question not here?"
        lead="Ask it directly. If the answer is no, we will tell you that too."
        primary={{ label: "Ask a counsellor", href: "/enquiry" }}
      />
    </>
  );
}
