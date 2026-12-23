# Edu Consultancy — website

Marketing and admissions site for **Edu Consultancy** (registered as EDU
Consultancy, Yelahanka New Town, Bengaluru), a domestic education admissions and
career guidance business.

**Status: structure complete, real identity and policy in place, specific figures
still outstanding.** The client's corporate profile, labour registration and
brand notes have been read and loaded into `src/content/`. What is still missing
is listed in [CLIENT-BRIEF.md](CLIENT-BRIEF.md).

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # every page prerendered; 21 routes
npx tsc --noEmit
npx eslint src --ext .ts,.tsx
```

## How content works

No copy is hardcoded in a page. Everything lives in `src/content/` as typed data,
so a real detail replaces a placeholder in one file and updates every page that
uses it.

| File | Holds |
| --- | --- |
| `site.ts` | Identity, registration, phones, emails, addresses, hours, social, headline stats, vision/mission/values, navigation |
| `colleges.ts` | The 24 Bengaluru institutions, streams, admission routes |
| `courses.ts` | 11 courses with eligibility and entrance exams |
| `exams.ts` | The 10 entrance exams and their conducting bodies |
| `calendar.ts` | The six-period admission-year calendar (`admissionPhases`) |
| `services.ts` | The seven services, their inclusions, pricing, commitments and the admission policy |
| `funding.ts` | Fee components, scholarship guidance, portals, lenders, loan paperwork |
| `partners.ts` | The channel-partner / sub-consultant proposition |
| `guides.ts` | Six long-form guides |
| `faqs.ts` | 16 questions and answers, by category |
| `people.ts` | The team, testimonials (render only when `consent: true`), job openings |
| `legal.ts` | The seven legal pages |
| `types.ts` | Shared types |

Outstanding items are marked `TODO(client)`. Grep for it.

## The amber notes on the page

Open questions are rendered on the page itself, as a dashed amber note next to
the content they block (`NeedsInfo` in `src/components/ui.tsx`). There are 27 of
them, down from 94 before the client's documents arrived. They make a review
session fast — walk the pages and answer the notes.

Hide them for a demo:

```bash
NEXT_PUBLIC_SHOW_TODOS=false npm run dev
```

## Deliberate decisions

These look like gaps. They are not.

- **The 24 institutions are real and named, but carry no accreditation, fee or
  seat data.** The client supplied the list themselves, with their own caveat,
  and that caveat is reproduced on the home page, the colleges index and every
  institution page: a listing does not confirm a formal partnership. Publishing
  invented NAAC grades or fee bands next to a real college's name is the one
  mistake on this project that could cause real trouble.
- **No dates anywhere.** `calendarEntries` is empty and every exam's `keyDates`
  is empty. `/calendar` renders the client's own six-period operating calendar
  instead, with an explicit note that it is not an official schedule. A date
  needs an official notification to cite and an owner to keep it current.
- **No fee figures.** `/fee-structure` explains what a fee schedule contains and
  routes the reader to ask. Institutions revise fees every session.
- **No management-quota or direct-admission page.** Both contradict the client's
  own written admission policy, which is reproduced on `/about` and `/services`.
- **Opening hours are empty strings**, and every page that mentions hours
  degrades to wording that states no time. Sending a family to a shut door is
  worse than saying nothing.
- **No invented testimonials.** A testimonial renders only when `consent: true`.
- **Search engines are blocked** in `src/app/robots.ts` and in the layout
  metadata. Both flip at launch, once content is signed off.
- **The enquiry forms do not deliver anything.** They validate, reject bot
  submissions, and return a reference number. Lead delivery is still outstanding
  — do not run paid traffic at the forms before it is wired up.
- **The footer copyright year and the sitemap's `lastModified` are constants**,
  not `new Date()`. Cache Components rejects a clock read during prerender.
  Bump `COPYRIGHT_YEAR` in `src/components/site-footer.tsx` and `LAST_MODIFIED`
  in `src/app/sitemap.ts`.
- **The current-phase marker is client-only** (`src/lib/current-month.ts`, via
  `useSyncExternalStore`), so static HTML never bakes in the build month.
- **`export const instant = false`** on the three `[slug]` routes. Partial
  Prefetching wants URL-specific reads inside `<Suspense>`; these pages are
  entirely URL-specific, so there is no useful shared shell to extract. They
  stay fully static via `generateStaticParams`.

## Routes

```
/                 /about           /services        /partners
/colleges         /colleges/[slug] /courses         /exams
/calendar         /fee-structure   /guides          /guides/[slug]
/faq              /careers         /contact         /enquiry
/legal/[slug]     /robots.txt      /sitemap.xml     /not-found
```

Removed on business grounds: `/schools` (no K-12 vertical), `/study-abroad`
(the corporate profile says domestic-only), `/compare` (no comparable data),
`/management-quota` and `/direct-admission` (contradict the admission policy).

## The logo, and the theme that came out of it

The client's logo is a hairline shield — two uprights joining in a U, a
pointy-top hexagon inside it split into an E and a D — over `EDU` in heavy
condensed caps, over `CONSULTANCY` in light widely-tracked caps. Strictly
black and white. No curves except the U. No rounded corners anywhere. The
whole design system is read off that:

| In the logo | On the site |
| --- | --- |
| Two colours only | Black `#000` on white; emphasis by inversion, never by tint |
| Zero corner radius | `--radius-panel: 0px`; no `rounded-*` anywhere in `src` |
| Flat, no depth | No shadows; separation is a 1px `rule` hairline |
| Heavy condensed caps (`EDU`) | `Big Shoulders` for h1/h2, uppercase, and for every button |
| Light tracked caps (`CONSULTANCY`) | `.micro` — eyebrows, labels, badges, the utility bar |
| The inner hexagon | `.hex` clip-path, used for the live-phase marker |

`IBM Plex Sans` carries body text — the one thing the logo does not supply.

One colour survives the monochrome: `--color-signal` `#1a6b4a`, used *only*
for live or confirmed state (the "Happening now" marker, a verified badge).
Two colours cannot say "this one is different"; a third would start a palette.

### Logo files

`src/components/logo.tsx` holds the artwork inline as React components —
`LogoMark`, `LogoWordmark`, `Logo` (horizontal, for the nav), `LogoStacked`
(vertical, as the client supplied it). They paint in `currentColor`, so the
same definition serves the black header and the white footer, and they stay
sharp from the 32px favicon to a 600px display mark.

The paths were traced from the client's 2250px JPEG with OpenCV and validated
by rasterising them back: 0.99 intersection-over-union against the source. If
the designer's original vector ever arrives, replacing the two `d` strings in
that file is the entire job. Standalone copies live in `public/brand/`
(`logo.svg`, `logo-mark.svg`, `logo-wordmark.svg`, `logo-on-light.svg`,
`logo-on-dark.svg`) for anyone who needs a file rather than a component.
`src/app/icon.svg` is the favicon: the mark knocked out of a black tile.

## Stack

Next.js 16.5 App Router (Cache Components, Partial Prefetching), React 19.3,
TypeScript, Tailwind CSS 4.3. Design tokens live in `@theme` in
`src/app/globals.css` — there is no `tailwind.config.js`.

`next build` warns "Failed to find font override values for font `Big
Shoulders`". Harmless: Next ships capsize metrics for a fixed font list and
neither Big Shoulders nor IBM Plex Sans is on it, so it skips generating a
fallback-font size adjustment. It did the same for the previous pairing.
