import Link from "next/link";
import { legalNav, primaryNav, secondaryNav, site } from "@/content/site";
import { streams } from "@/content/colleges";
import { courses } from "@/content/courses";
import { guides } from "@/content/guides";
import { NeedsInfo } from "./ui";
import { Logo } from "./logo";

const COPYRIGHT_YEAR = 2026; // TODO: bump each January, or render client-side.

function FooterColumn({
  title,
  links,
  className,
  columns,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
  className?: string;
  columns?: boolean;
}) {
  return (
    <div className={className}>
      <h3 className="micro mb-4 !text-white/70">{title}</h3>
      <ul className={`grid gap-2.5${columns ? " lg:grid-cols-2 lg:gap-x-10" : ""}`}>
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link href={l.href} className="text-[1rem] text-white/80 hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  // A literal, not new Date(): the page is prerendered, so a build-time clock
  // read would bake in whatever year the build ran.
  const year = COPYRIGHT_YEAR;

  return (
    <footer className="bg-ink text-white/85">
      <div className="mx-auto max-w-[76rem] px-5 py-16 sm:px-8 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_2fr]">
          {/* Brand and contact */}
          <div>
            <Logo title={site.name} className="text-white" />
            <p className="measure-tight mt-5 text-[1rem] text-white/80">{site.tagline}</p>

            <dl className="mt-8 grid gap-5 text-[1rem]">
              <div>
                <dt className="micro text-white/70">Office</dt>
                <dd className="mt-1 text-white/90">
                  {site.office.line1}
                  <br />
                  {site.office.line2}
                  <br />
                  {site.office.city} {site.office.pincode}
                  <br />
                  <NeedsInfo>Full postal address and a Google Maps link</NeedsInfo>
                </dd>
              </div>
              <div>
                <dt className="micro text-white/70">Helplines</dt>
                <dd className="mt-1 grid gap-1">
                  {site.phones.map((p) => (
                    <span key={p.tel} className="block">
                      <a href={`tel:${p.tel}`} className="text-white/90 hover:text-white">
                        {p.display}
                      </a>
                      <span className="text-white/70"> &middot; {p.label}</span>
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="micro text-white/70">Email</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${site.emails.enquiries}`}
                    className="text-white/90 hover:text-white"
                  >
                    {site.emails.enquiries}
                  </a>
                </dd>
              </div>
              {site.hours.weekdays ? (
                <div>
                  <dt className="micro text-white/70">Hours</dt>
                  <dd className="mt-1 text-white/90">
                    {site.hours.weekdays}
                    {site.hours.weekend ? (
                      <>
                        <br />
                        {site.hours.weekend}
                      </>
                    ) : null}
                  </dd>
                </div>
              ) : null}
            </dl>

            <div className="mt-8">
              <p className="micro text-white/70">Follow</p>
              <ul className="mt-2 flex flex-wrap gap-3">
                {site.social.map((s) => (
                  <li key={s.label}>
                    {s.href ? (
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[1rem] text-white/90 hover:text-white"
                      >
                        {s.label}
                      </a>
                    ) : (
                      <span className="text-[1rem] text-white/60 line-through">
                        {s.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
              {site.social.every((s) => !s.href) ? (
                <NeedsInfo>Social profile links, or tell us which ones to drop</NeedsInfo>
              ) : null}
            </div>
          </div>

          {/* Sitemap */}
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <FooterColumn title="Find a place" links={primaryNav.map((n) => ({ label: n.label, href: n.href }))} />
            <FooterColumn title="The firm" links={secondaryNav} />
            <FooterColumn
              title="By stream"
              links={streams.slice(0, 7).map((s) => ({
                label: s.label,
                href: `/colleges?stream=${s.id}`,
              }))}
            />
            <FooterColumn
              title="By course"
              links={courses.slice(0, 7).map((c) => ({ label: c.name, href: `/courses#${c.slug}` }))}
            />
            <FooterColumn
              title="Guides"
              className="lg:col-span-2"
              links={guides.slice(0, 6).map((g) => ({
                label: g.title,
                href: `/guides/${g.slug}`,
              }))}
              columns
            />
            <FooterColumn title="Policies" links={legalNav} />
          </div>
        </div>

        <div className="mt-14 border-t border-white/12 pt-7">
          <p className="measure text-[0.875rem] leading-relaxed text-white/70">
            Admission decisions are made by institutions, not by us. Fees, seat availability and
            dates on this site are indicative and change without notice; the institution&apos;s own
            published schedule prevails.{" "}
            <NeedsInfo>
              Legal to approve this disclaimer, and confirm whether institutions pay referral
              commission (if so it must be disclosed here)
            </NeedsInfo>
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-[0.875rem] text-white/70">
            <p>
              &copy; {year} {site.legalEntity.startsWith("TODO") ? site.name : site.legalEntity}. All
              rights reserved.
            </p>
            <p>
              GST / registration number <NeedsInfo>required on the footer in India</NeedsInfo>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
