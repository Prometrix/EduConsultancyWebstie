import { site } from "@/content/site";
import { Container, NeedsInfo } from "./ui";

export function Helpline() {
  return (
    <section className="border-y border-rule bg-white">
      <Container className="py-14 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:items-start">
          <div>
            <h2 className="text-3xl">Reach a counsellor</h2>
            <p className="measure-tight mt-3 text-muted">
              Call either line and you reach someone who can answer, not a queue.
              {site.hours.weekdays ? ` Lines are open ${site.hours.weekdays}.` : ""}
            </p>
            {site.hours.responsePromise ? (
              <p className="mt-4 text-[1rem] text-muted">{site.hours.responsePromise}</p>
            ) : null}
          </div>

          <ul className="grid gap-px overflow-hidden bg-rule sm:grid-cols-2 sm:hairfill-2">
            {site.phones.map((p) => (
              <li key={p.tel} className="bg-white p-5">
                <p className="text-[1rem] font-semibold text-ink">{p.label}</p>
                <p className="mt-1 text-[0.9375rem] leading-snug text-muted">{p.note}</p>
                <a
                  href={`tel:${p.tel}`}
                  className="mt-4 block font-display text-xl font-semibold text-ink hover:underline"
                >
                  {p.display}
                </a>
                <div className="mt-3 flex gap-3 text-[0.9375rem]">
                  <a
                    href={`tel:${p.tel}`}
                    className="bg-ink px-3 py-1.5 text-white hover:bg-graphite"
                  >
                    Call
                  </a>
                  {p.whatsapp ? (
                    <a
                      href={`https://wa.me/${p.whatsapp}`}
                      target="_blank"
                      rel="noreferrer"
                      className="border border-rule px-3 py-1.5 text-ink hover:bg-shell"
                    >
                      WhatsApp
                    </a>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <NeedsInfo>
          Your opening hours, how quickly you call back, and which of these two numbers is on
          WhatsApp. Until the hours arrive, no page on the site states a time
        </NeedsInfo>
      </Container>
    </section>
  );
}
