import Link from "next/link";
import { ButtonLink, Container } from "@/components/ui";
import { primaryNav } from "@/content/site";

export default function NotFound() {
  return (
    <div className="bg-ink">
      <Container className="pt-40 pb-28">
        <p className="font-display text-[8rem] leading-none font-bold text-white/20">404</p>
        <h1 className="mt-6 max-w-[24ch] text-4xl !text-white md:text-5xl">
          That page has moved, or never existed.
        </h1>
        <p className="measure mt-5 text-white/70">
          Here are the pages families use most. If you were looking for a specific college or course,
          the search on the colleges page will find it faster.
        </p>
        <ul className="mt-10 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {primaryNav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block border-b border-white/15 py-2.5 text-white/80 hover:text-white"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <ButtonLink href="/" tone="invert" className="mt-10">
          Back to the homepage
        </ButtonLink>
      </Container>
    </div>
  );
}
