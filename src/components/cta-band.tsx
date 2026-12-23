import { ButtonLink, Container } from "./ui";
import { site } from "@/content/site";

export function CtaBand({
  title = "Start with a conversation, not a form filled in a panic.",
  lead = "Tell us the marks, the budget and the cities you can live in. We will tell you what is realistic.",
  primary = { label: "Book a counselling session", href: "/enquiry" },
}: {
  title?: string;
  lead?: string;
  primary?: { label: string; href: string };
}) {
  return (
    <section className="bg-ink">
      <Container className="py-16 md:py-20">
        <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <h2 className="max-w-[26ch] text-3xl !text-white md:text-[2.5rem] md:leading-[1.1]">
              {title}
            </h2>
            <p className="measure mt-5 text-white/70">{lead}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <ButtonLink href={primary.href} tone="invert">
              {primary.label}
            </ButtonLink>
            <a
              href={`tel:${site.phones[0].tel}`}
              className="inline-flex items-center px-5 py-3 text-[0.9375rem] font-medium text-white ring-1 ring-white/35 hover:bg-white/10"
            >
              Call {site.phones[0].display}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
