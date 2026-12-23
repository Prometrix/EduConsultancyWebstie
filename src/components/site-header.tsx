"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { primaryNav, secondaryNav, site } from "@/content/site";
import { Logo } from "./logo";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  // Close the menus when the route changes. Adjusted during render rather than
  // in an effect, which is React's documented pattern for resetting state in
  // response to a changed value and avoids a second render pass.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
    setOpenGroup(null);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const primaryPhone = site.phones[0];

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Utility bar: the one place the session year and the phone number always live */}
      <div className="hidden bg-ink text-white/70 md:block">
        <div className="micro mx-auto flex max-w-[76rem] items-center justify-between px-8 py-2.5">
          <p>
            Admissions {site.admissionSession} are open. Counselling by appointment
            {site.hours.weekdays ? `, ${site.hours.weekdays}` : ""}.
          </p>
          <div className="flex items-center gap-5">
            <a href={`tel:${primaryPhone.tel}`} className="hover:text-white">
              {primaryPhone.display}
            </a>
            <a href={`mailto:${site.emails.enquiries}`} className="hover:text-white">
              {site.emails.enquiries}
            </a>
          </div>
        </div>
      </div>

      <div className="border-b border-ink bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[76rem] items-center gap-6 px-5 py-3.5 sm:px-8">
          <Link href="/" aria-label={`${site.name} home`} className="text-ink">
            <Logo title={site.name} />
          </Link>

          <nav aria-label="Main" className="ml-auto hidden xl:block">
            <ul className="flex items-center gap-1">
              {primaryNav.map((item) => {
                const active = pathname.startsWith(item.href);
                const hasChildren = "children" in item && item.children;
                return (
                  <li key={item.href} className="group relative">
                    <Link
                      href={item.href}
                      className={`flex items-center gap-1 px-2.5 py-2 font-display text-[0.9375rem] font-medium whitespace-nowrap uppercase tracking-[0.045em] transition-colors ${
                        active ? "text-ink" : "text-muted hover:text-ink"
                      }`}
                    >
                      <span
                        className={
                          active
                            ? "border-b-2 border-ink pb-0.5 font-medium"
                            : "border-b-2 border-transparent pb-0.5"
                        }
                      >
                        {item.label}
                      </span>
                      {hasChildren ? (
                        <svg
                          aria-hidden
                          viewBox="0 0 10 6"
                          className="h-1.5 w-2.5 fill-current opacity-50"
                        >
                          <path d="M0 0h10L5 6z" />
                        </svg>
                      ) : null}
                    </Link>
                    {hasChildren ? (
                      <div className="invisible absolute left-0 top-full w-64 pt-2 opacity-0 transition-opacity group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                        <ul className="border border-ink bg-white py-2">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                className="block px-4 py-2 text-[0.9375rem] text-body hover:bg-ink hover:text-white"
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </nav>

          <Link
            href="/enquiry"
            className="ml-auto hidden bg-ink px-3.5 py-2.5 font-display text-[0.9375rem] font-medium whitespace-nowrap tracking-[0.06em] text-white uppercase hover:bg-graphite xl:ml-0 xl:block"
          >
            Talk to a counsellor
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="micro ml-auto flex items-center gap-2 border border-ink px-3 py-2.5 text-ink xl:hidden"
          >
            <span className="flex flex-col gap-[3px]" aria-hidden>
              <span className="block h-[2px] w-4 bg-ink" />
              <span className="block h-[2px] w-4 bg-ink" />
              <span className="block h-[2px] w-4 bg-ink" />
            </span>
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open ? (
        <div
          id="mobile-nav"
          className="h-[calc(100vh-3.75rem)] overflow-y-auto border-b border-rule bg-white px-5 pb-16 xl:hidden"
        >
          <nav aria-label="Main (mobile)" className="divide-y divide-rule">
            {primaryNav.map((item) => {
              const hasChildren = "children" in item && item.children;
              const groupOpen = openGroup === item.href;
              return (
                <div key={item.href} className="py-1">
                  <div className="flex items-center">
                    <Link href={item.href} className="flex-1 py-3 text-[1.0625rem] text-ink">
                      {item.label}
                    </Link>
                    {hasChildren ? (
                      <button
                        type="button"
                        aria-expanded={groupOpen}
                        aria-label={`${groupOpen ? "Hide" : "Show"} ${item.label} links`}
                        onClick={() => setOpenGroup(groupOpen ? null : item.href)}
                        className="px-3 py-3 text-muted"
                      >
                        {groupOpen ? "-" : "+"}
                      </button>
                    ) : null}
                  </div>
                  {hasChildren && groupOpen ? (
                    <ul className="mb-2 ml-1 border-l border-rule pl-4">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link href={child.href} className="block py-2 text-body">
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              );
            })}
          </nav>

          <ul className="mt-6 grid gap-1">
            {secondaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block py-2 text-body">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-3">
            <Link
              href="/enquiry"
              className="bg-ink px-4 py-3 text-center font-display text-[1.0625rem] font-medium tracking-[0.08em] text-white uppercase"
            >
              Talk to a counsellor
            </Link>
            <a
              href={`tel:${primaryPhone.tel}`}
              className="border border-ink px-4 py-3 text-center font-display text-[1.0625rem] font-medium tracking-[0.08em] text-ink uppercase"
            >
              Call {primaryPhone.display}
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
