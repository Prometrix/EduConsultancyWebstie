# What we still need from Edu Consultancy

**Updated 22 December 2026**, after reading the corporate profile, the Karnataka
labour registration, the MSME certificate and the brand identity notes.

The earlier version of this file had 76 open items. Most are now answered. What
follows is only what is still outstanding, in the order it blocks work.

Everything lands in `nextjs-site/src/content/`. Open items are marked `TODO(client)` in the
code and show as a dashed amber note on the page itself — 27 of them, down from
94. Run `npm run dev` from `nextjs-site/` with `NEXT_PUBLIC_SHOW_TODOS=false` to hide them for a demo.

---

## Already answered — no need to ask again

| From the documents | What it gave us |
| --- | --- |
| Corporate Profile 2027 | Brand name, tagline, promise, description, vision, mission, values, the four headline stats, the three verticals, the revenue model, the seven services, the five service commitments, the five-point admission policy, the 24 Bengaluru institutions, course categories, the ten entrance exams, the six-period admission calendar, the five loan banks, the three scholarship portals, website and email |
| Labour registration (Form 'C') | Legal entity, proprietor name, registration number `24/YH-/S/0115/2025`, nature of business, validity to 31 Dec 2029, door numbers, registered email, three employees, registered 7 July 2025 |
| Your message | Both phone numbers, the office landmark and locality |
| Brand identity notes | Positioning, the sub-consultant network, target audience, operating markets |

---

## 1. Blockers — the site should not go live without these

1. **Udyam (MSME) registration number, typed out.** The certificate you sent is
   a scanned image with no text layer, so we cannot read the number off it. It
   appears on `/about` and `/legal/disclosures`.
2. **GST number**, or written confirmation that the business is below the
   registration threshold. Either answer is fine; an empty field is not.
3. **Named grievance officer** — name, direct email, phone. India's DPDP Act
   requires a Data Fiduciary to publish one, and you collect marksheets, ID
   documents and phone numbers. Currently a `TODO` on `/legal/grievance` and
   `/legal/privacy`.
4. **Data retention period.** How long do you keep an enquiry that goes nowhere,
   and a completed admission file? The Act expects a stated period.
5. **Limitation of liability clause** for `/legal/terms`. This one needs a
   lawyer, not us.
6. **Refund terms.** For chargeable services: refundable or not, within what
   window, and what happens if no admission results. Families read this page
   more carefully than any other.
7. **Where enquiries should be delivered.** The form validates and returns a
   reference number, and then the lead stops. Pick one: an email inbox, a CRM
   (tell us which), a Google Sheet, or WhatsApp Business. **Do not run any paid
   traffic at the forms until this is wired up — the leads are not being
   stored.**
8. **Domain confirmation.** The profile says `www.educonsultancy.co.in`. Do you
   own it, and is it the launch domain? The sitemap, canonical URLs and the
   email sending domain all depend on it.

## 2. Contradictions only you can settle

9. **Domestic only, or international too?** The corporate profile describes the
   business as domestic-only ("Domestic education admissions across India") and
   the brand notes mention international admissions and "a trusted education and
   career solutions brand across India and globally". We built the site
   domestic-only and deleted the study-abroad section. If overseas work is
   planned but not live, the honest version is to say so. Affects the FAQ, the
   homepage, `/about` and the metadata.
10. **Which vision statement is real?** The profile says "one of India's trusted
    domestic education admission and career guidance organisations"; the brand
    notes say "across Karnataka, Andhra Pradesh and India" in one place and
    "India and globally" in another. `/about` currently uses the profile's.
11. **Formal tie-ups vs. network listings.** The profile is explicit that the
    100+ figure is relationships, not contracts, and that only formally
    contracted institutions should be called partners. Send the list of
    institutions you hold a **signed agreement** with. Those get marked as
    formal tie-ups; everything else stays a network listing behind your own
    caveat, which is reproduced on three places on the site.

## 3. Contact and office

12. **Opening hours**, exactly: weekday hours, Saturday, and whether Sunday is
    closed or by appointment. Until these arrive, no page on the site states an
    opening time — six pages are written to degrade without one.
13. **Response promise** — "we call back within X". It appears on the forms and
    on `/contact`. Only promise what the team can actually hit.
14. **Which of the two numbers is on WhatsApp?** WhatsApp links only render for
    numbers you confirm. Right now neither is confirmed, so no link renders.
15. **Google Maps link** to the office door, for `/contact`.
16. **Full Hindupur address and phone**, and whether it is a walk-in office or
    an operating base. The profile names it as a second location; the site
    currently says only "we also work out of Hindupur".
17. **Careers inbox** — separate address, or keep using the main enquiries one?

## 4. Brand assets

18. **The designer's original logo vector** — the `.ai`, `.eps` or `.svg` the
    logo was drawn in. What the site carries today was traced off the JPEG you
    sent, and it matches to about a 1% area difference, which no one will see
    on screen. But it is a tracing: if the logo ever goes on a printed banner,
    an embroidered shirt or a sign, the original is what the printer needs.
    Not urgent, and nothing is blocked on it.
19. ~~Brand colours~~ — answered by the logo. The site is now black, white and
    hairline grey, which is what the logo is, with a single dark green used
    only for live or confirmed states (the "Happening now" marker, a verified
    badge) because a strictly two-colour system has no way to say "this one is
    different". If you want a second colour in the brand, now is the moment to
    say so.
20. **Social profile links** — Instagram, Facebook, YouTube, LinkedIn. Any you
    do not run, tell us to drop; the footer currently strikes through all four.

## 5. The team

21. **The other counsellors.** The labour registration lists three employees;
    `/about` currently shows one person. For each: name, role,
    qualification, years in admissions, the languages they counsel in, and a
    photograph.
22. **The founder's own bio and focus** — two or three sentences. Currently a
    `TODO` next to the name.

## 6. Pricing

23. **What each chargeable service actually costs**, when it is payable, and
    what is excluded. `/services` can presently only say "chargeable depending
    on scope", which families read as evasive. You do not have to publish
    figures, but we need to know what the site is allowed to say.
24. **Do you ever collect an institution's own fees?** The site states, in four
    places, that you never do and that fees are paid by the family directly to
    the institution in the student's name. Confirm that is correct — it is the
    single strongest trust signal on the site, and it has to be true.

## 7. The partner network

A prospective sub-consultant will ask all five of these on the first call, and
`/partners` currently cannot answer any of them:

25. **Commission percentage or slab, and when it is paid.**
26. **Any joining fee or minimum referral commitment.**
27. **Which institutions a partner may file for.**
28. **Whether a partner login portal exists** (and if so, its URL).
29. **The partner agreement itself**, for review.

## 8. Decisions about what the site publishes

30. **Dates.** We publish none — not exam dates, not counselling rounds. Every
    one belongs to a conducting body that can change it, and a stale date on an
    admissions site can cost a student an attempt. If you want a dated calendar,
    it needs an official source link per entry and somebody on your side who
    owns keeping it current through the season. Say the word and we will size
    it.
31. **Fee bands.** Same question. Publishing indicative bands per course brings
    in more search traffic but needs a source and a review date for every band,
    and the institution's permission.
32. **Accreditations.** Which NAAC/NBA/NIRF claims are you permitted to repeat
    for which institution, and where did each come from? Nothing is published
    without a source.
33. **Course lists per institution.** Which specific courses at which
    institutions do you actually file admissions for? The institution pages
    currently describe streams, not named programmes.
34. **Testimonials.** Three to six family quotes with written permission to
    publish, each with the course and the year. The section renders itself as
    soon as a quote is marked consented; until then it stays hidden.
35. **Guides.** Six are written. Do you want a maintained library? It is the
    main source of organic traffic for a consultancy, but it needs an author.
36. **Exam preparation** — do you offer it in house, through a partner, or not
    at all? The FAQ currently asks you this question back.
37. **Campus and placement facts** — only for institutions you know first-hand,
    plus any photographs you are licensed to use.

## 9. Before launch

38. **Review every FAQ answer**, especially the fee, management-seat and
    guarantee ones. Several are deliberately written as questions back to you.
39. **Review the admission policy wording** on `/about` and `/services`. It is
    quoted from your own profile; confirm it is how you want it said.
40. **GA4 property ID**, if you want analytics. Adding it changes the cookie
    notice and the site will then need a consent banner.
41. **Flip the search-engine block.** `nextjs-site/src/app/robots.ts` and the layout
    metadata both block indexing today. They flip once content is signed off.
