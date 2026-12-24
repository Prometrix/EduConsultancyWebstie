import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/* ------------------------------------------------------------------ Button */

/*
 * The logo has one colour, so emphasis is carried by inversion rather than by
 * hue: `primary` and `quiet` sit on white, `invert` and `outline` sit on black.
 * Picking the wrong pair makes a button disappear, so the names say which
 * surface they belong to.
 */
type ButtonTone = "primary" | "quiet" | "invert" | "outline";

const buttonBase =
  "inline-flex items-center justify-center gap-2 px-5 py-3 font-display text-[1.0625rem] font-medium uppercase tracking-[0.08em] transition-colors disabled:cursor-not-allowed disabled:opacity-60";

const buttonTones: Record<ButtonTone, string> = {
  // on light
  primary: "bg-ink text-white hover:bg-graphite",
  quiet: "bg-white text-ink ring-1 ring-ink hover:bg-ink hover:text-white",
  // on dark
  invert: "bg-white text-ink hover:bg-shell",
  outline: "text-white ring-1 ring-white/40 hover:bg-white hover:text-ink",
};

export function ButtonLink({
  tone = "primary",
  className = "",
  children,
  ...rest
}: ComponentProps<typeof Link> & { tone?: ButtonTone }) {
  return (
    <Link className={`${buttonBase} ${buttonTones[tone]} ${className}`} {...rest}>
      {children}
    </Link>
  );
}

export function Button({
  tone = "primary",
  className = "",
  children,
  ...rest
}: ComponentProps<"button"> & { tone?: ButtonTone }) {
  return (
    <button className={`${buttonBase} ${buttonTones[tone]} ${className}`} {...rest}>
      {children}
    </button>
  );
}

/* ------------------------------------------------------------------- Badge */

export function Badge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "verified" | "provisional" | "closed" | "solid";
}) {
  const tones = {
    neutral: "bg-white text-ink ring-rule",
    verified: "bg-signal-wash text-signal ring-[#bfe0ce]",
    provisional: "bg-[#fdf8ec] text-flag ring-[#e8d7ae]",
    closed: "bg-[#f7eced] text-alert ring-[#e2c3c7]",
    solid: "bg-ink text-white ring-ink",
  } as const;
  return (
    <span
      className={`micro inline-flex items-center px-2 py-1 ring-1 ring-inset ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

/* ----------------------------------------------------------------- Section */

export function Section({
  children,
  className = "",
  id,
  surface = "paper",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  surface?: "paper" | "white" | "ink";
}) {
  const surfaces = {
    paper: "bg-shell",
    white: "bg-white",
    ink: "bg-ink text-white/90",
  } as const;
  return (
    <section id={id} className={`${surfaces[surface]} ${className}`}>
      <div className="mx-auto w-full max-w-[76rem] px-5 py-16 sm:px-8 md:py-24">{children}</div>
    </section>
  );
}

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[76rem] px-5 sm:px-8 ${className}`}>{children}</div>
  );
}

/* ------------------------------------------------------------ Section head */

export function SectionHead({
  title,
  lead,
  action,
  onInk = false,
  eyebrow,
}: {
  title: string;
  lead?: string;
  action?: ReactNode;
  onInk?: boolean;
  /** Only pass this where it carries information the title does not. */
  eyebrow?: string;
}) {
  return (
    <div className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
      <div>
        {eyebrow ? (
          <p className={`micro mb-4 ${onInk ? "text-white/75" : "text-muted"}`}>{eyebrow}</p>
        ) : null}
        <h2
          className={`text-[1.75rem] md:text-[2.5rem] ${onInk ? "!text-white" : ""}`}
        >
          {title}
        </h2>
        {lead ? (
          <p className={`measure mt-4 text-[1.0625rem] ${onInk ? "text-white/85" : "text-muted"}`}>
            {lead}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

/* ------------------------------------------------------------- Page header */

export function PageHeader({
  title,
  lead,
  breadcrumb,
  children,
}: {
  title: string;
  lead?: string;
  breadcrumb?: { label: string; href: string }[];
  children?: ReactNode;
}) {
  return (
    <header className="bg-ink">
      <Container className="pt-28 pb-14 md:pt-36 md:pb-20">
        {breadcrumb ? (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="micro flex flex-wrap items-center gap-2 text-white/80">
              {breadcrumb.map((b, i) => (
                <li key={b.href} className="flex items-center gap-2">
                  {i > 0 ? <span aria-hidden>/</span> : null}
                  <Link href={b.href} className="hover:text-white hover:underline">
                    {b.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <h1 className="max-w-[24ch] text-[2.5rem] !text-white md:text-[3.5rem]">
          {title}
        </h1>
        {lead ? <p className="measure mt-6 text-lg text-white/85">{lead}</p> : null}
        {children ? <div className="mt-9">{children}</div> : null}
      </Container>
    </header>
  );
}

/* ------------------------------------------------------- Client-input flag */

/**
 * Marks content that is waiting on the client. Visible while
 * NEXT_PUBLIC_SHOW_TODOS is not "false", so the team can see every gap at a
 * glance during review, and silent once it is switched off for launch.
 */
export function NeedsInfo({ children }: { children: ReactNode }) {
  if (process.env.NEXT_PUBLIC_SHOW_TODOS === "false") return null;
  return (
    <span className="my-1 inline-flex items-start gap-2 border border-dashed border-flag/60 bg-[#fdf8ec] px-2 py-1 text-[0.875rem] leading-snug text-flag">
      <span aria-hidden className="font-semibold">
        ?
      </span>
      <span>
        <span className="sr-only">Awaiting client detail: </span>
        {children}
      </span>
    </span>
  );
}

/* ---------------------------------------------------------------- Key/value */

export function DataRow({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-rule py-3 last:border-0">
      <dt className="micro text-muted">{label}</dt>
      <dd className="tnum text-right text-[1rem] font-medium text-ink">{value}</dd>
    </div>
  );
}
