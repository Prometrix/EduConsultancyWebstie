import type { Metadata } from "next";
import { EnquiryForm } from "@/components/enquiry-form";
import { NeedsInfo, PageHeader, Section } from "@/components/ui";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Phone, WhatsApp, email and our Yelahanka office address. Call a counsellor or ask for a callback.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact us"
        lead="Call either line, walk into the Yelahanka office, or send the form and a counsellor will call you back."
        breadcrumb={[{ label: "Home", href: "/" }]}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <h2 className="text-2xl">Phone</h2>
            <ul className="mt-5 divide-y divide-rule border-y border-rule">
              {site.phones.map((p) => (
                <li key={p.tel} className="py-5">
                  <p className="text-[1.0625rem] font-medium text-ink">{p.label}</p>
                  <p className="mt-1 text-[0.9375rem] text-muted">{p.note}</p>
                  <div className="mt-3 flex flex-wrap gap-4 text-[0.9375rem]">
                    <a href={`tel:${p.tel}`} className="font-medium text-ink hover:underline">
                      {p.display}
                    </a>
                    {p.whatsapp ? (
                      <a
                        href={`https://wa.me/${p.whatsapp}`}
                        target="_blank"
                        rel="noreferrer"
                        className="text-ink underline decoration-rule decoration-2 hover:decoration-ink"
                      >
                        WhatsApp
                      </a>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>

            <h2 className="mt-12 text-2xl">Email</h2>
            <ul className="mt-4 grid gap-2 text-[0.9375rem]">
              <li>
                Enquiries:{" "}
                <a
                  href={`mailto:${site.emails.enquiries}`}
                  className="text-ink underline decoration-rule decoration-2 hover:decoration-ink"
                >
                  {site.emails.enquiries}
                </a>
              </li>
              <li>
                Careers:{" "}
                <a
                  href={`mailto:${site.emails.careers}`}
                  className="text-ink underline decoration-rule decoration-2 hover:decoration-ink"
                >
                  {site.emails.careers}
                </a>
              </li>
              <li>
                Complaints:{" "}
                <a
                  href={`mailto:${site.emails.grievance}`}
                  className="text-ink underline decoration-rule decoration-2 hover:decoration-ink"
                >
                  {site.emails.grievance}
                </a>
              </li>
            </ul>

            <h2 className="mt-12 text-2xl">Office</h2>
            <address className="mt-4 text-[1.0625rem] leading-relaxed text-body not-italic">
              {site.office.line1}
              <br />
              {site.office.line2}
              <br />
              {site.office.line3}
              <br />
              {site.office.city}, {site.office.state} {site.office.pincode}
            </address>
            {site.branches.map((b) => (
              <p key={b.city} className="mt-4 text-[0.9375rem] text-muted">
                We also work out of {b.city}, {b.state}.
              </p>
            ))}
            {site.hours.weekdays ? (
              <p className="mt-4 text-[0.9375rem] text-muted">
                {site.hours.weekdays}
                {site.hours.weekend ? (
                  <>
                    <br />
                    {site.hours.weekend}
                  </>
                ) : null}
              </p>
            ) : null}

            <div className="mt-6 grid aspect-[16/9] w-full place-items-center border border-dashed border-rule bg-white text-sm text-muted">
              Map embed
            </div>
            <NeedsInfo>
              A Google Maps link to the office door, your opening hours, whether a visit needs an
              appointment, and the full Hindupur address and phone
            </NeedsInfo>
          </div>

          <div className="border border-rule bg-white p-6 md:p-8">
            <h2 className="text-2xl">Request a callback</h2>
            <p className="measure mt-3 text-[0.9375rem] text-muted">
              One form for every course and institution we work with.{" "}
              {site.hours.responsePromise}
            </p>
            <div className="mt-7">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
