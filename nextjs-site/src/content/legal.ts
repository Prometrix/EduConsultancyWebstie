/**
 * Legal pages.
 *
 * These are now written from facts we can evidence: the Shops & Establishments
 * registration, the client's stated admission policy and revenue model, and what
 * this website actually does (one enquiry form, no analytics, no advertising
 * pixels, no third-party chat).
 *
 * TODO(client): every page here still needs sign-off from someone qualified
 * before launch. An education consultancy that collects student phone numbers,
 * marksheets and ID documents is a Data Fiduciary under India's Digital Personal
 * Data Protection Act, 2023, and the Act requires a named contact, a stated
 * retention period and a working deletion route. Those three are the gaps below.
 */

export type LegalPage = {
  slug: string;
  title: string;
  intro: string;
  sections: { heading: string; points: string[] }[];
};

export const legalPages: LegalPage[] = [
  {
    slug: "privacy",
    title: "Privacy notice",
    intro:
      "What we collect when you enquire, why we collect it, who sees it and how to have it removed. Edu Consultancy is the Data Fiduciary for the information described here.",
    sections: [
      {
        heading: "What we collect",
        points: [
          "From the enquiry form: the student's name, a phone number, an email address if you give one, the level and course you are asking about, the institution you have in mind, and anything you type into the message box.",
          "During an application, where you ask us to file one: academic records, entrance exam scorecards, identity documents, and category or income certificates where a scheme requires them.",
          "Nothing else. This site sets no analytics, advertising or tracking cookies today. TODO(client): if analytics or an ad pixel is added later, this section and the cookie notice both change.",
        ],
      },
      {
        heading: "Why we collect it",
        points: [
          "To call you back about the enquiry you sent us.",
          "To advise on courses, eligibility and admission routes.",
          "To file applications and documentation with the institutions you ask us to apply to, and to follow those applications up.",
        ],
      },
      {
        heading: "Who we share it with",
        points: [
          "The institutions you ask us to apply to, and only those. We do not pass enquiry details to institutions you have not named.",
          "Where a referral came to us through a channel partner, that partner may be told the status of the admission they referred.",
          "We do not sell enquiry data, and we do not share it for anyone else's marketing.",
          "TODO(client): name every tool that holds enquiry data once the form is wired up — CRM, mail provider, sheet or WhatsApp Business.",
        ],
      },
      {
        heading: "How long we keep it",
        points: [
          "TODO(client): the retention period for enquiries that go nowhere, and for completed admissions. The Act expects a stated period and deletion once the purpose is served.",
        ],
      },
      {
        heading: "Your rights",
        points: [
          "You can ask what we hold about you, ask us to correct it, and ask us to delete it.",
          "You can withdraw consent to being contacted at any time, and we will stop.",
          "TODO(client): the named grievance officer who answers these requests, their email, and the timeline you commit to.",
        ],
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms of use",
    intro:
      "The terms on which this website and our admission guidance service are offered. Using the site or sending an enquiry means you accept them.",
    sections: [
      {
        heading: "What we provide",
        points: [
          "Counselling, course and college recommendations, application and documentation support, and coordination with the institution.",
          "We do not guarantee admission, a particular seat, a particular rank or a scholarship. Admission is subject to eligibility, merit, entrance requirements, seat availability and the institution's own approval.",
          "Any promise of a guaranteed seat, made by anyone, is not a promise of ours and we are not bound by it.",
        ],
      },
      {
        heading: "What we charge",
        points: [
          "The first counselling session carries no charge.",
          "Where a service is chargeable, the scope and the fee are agreed in writing before the work starts.",
          "We do not collect an institution's own fees. Tuition and all institutional charges are paid by you, to the institution, in the student's name, against the institution's receipt.",
          "TODO(client): the actual fee schedule, when each fee is payable, and what is excluded.",
        ],
      },
      {
        heading: "Accuracy of what is published here",
        points: [
          "Course availability, eligibility, fees, seat position and dates are set by institutions and conducting bodies, and they change. Where this site and an institution's own published information differ, the institution's prevails.",
          "We deliberately do not publish fee figures, entrance dates or accreditation claims we cannot source. Ask us and we will get the current position in writing from the institution.",
        ],
      },
      {
        heading: "Limitation of liability",
        points: [
          "TODO(client): needs drafting by a lawyer. Do not launch with this section empty.",
        ],
      },
    ],
  },
  {
    slug: "cookies",
    title: "Cookies",
    intro:
      "This site currently sets no analytics, advertising or tracking cookies. If that changes, this page changes with it.",
    sections: [
      {
        heading: "Cookies we use today",
        points: [
          "Strictly necessary only: the cookies the website platform needs to serve pages and process a form submission. These carry no advertising identifier.",
          "No Google Analytics, no advertising or remarketing pixel, no third-party chat widget.",
        ],
      },
      {
        heading: "If that changes",
        points: [
          "TODO(client): if you add GA4, a Meta pixel or a chat widget, this page must list each one, what it stores and for how long, and the site will need a consent banner.",
        ],
      },
      {
        heading: "Managing cookies",
        points: [
          "Every browser lets you see, block and delete cookies from its settings. Blocking strictly necessary cookies may stop the enquiry form from working.",
        ],
      },
    ],
  },
  {
    slug: "refunds",
    title: "Refund policy",
    intro:
      "Families read this page more closely than any other. It needs to carry your exact terms, not a template.",
    sections: [
      {
        heading: "Consultancy fees",
        points: [
          "The first counselling session is free, so there is nothing to refund on it.",
          "TODO(client): for chargeable services — is the fee refundable, within what window, and in full or in part?",
          "TODO(client): what happens to the fee if no admission results.",
        ],
      },
      {
        heading: "Institutional fees",
        points: [
          "We do not collect or hold an institution's fees. Any refund of tuition, hostel or other institutional charges is between you and the institution, under that institution's own refund rules.",
          "Keep every institutional receipt. It is the only document that will support a refund claim.",
        ],
      },
      {
        heading: "How to request a refund",
        points: ["TODO(client): who to write to, what to include, and the timeline you commit to."],
      },
    ],
  },
  {
    slug: "grievance",
    title: "Complaints and grievances",
    intro:
      "If something we did was wrong, or someone acting in our name promised you something we would not, we want to hear it directly.",
    sections: [
      {
        heading: "Raising a complaint",
        points: [
          "Write to us with the student's name, the enquiry reference if you have one, and what happened. A phone call works too, but put it in writing as well so there is a record.",
          "Complaints about a channel partner or sub-consultant who referred you to us come to us, not to them.",
          "TODO(client): the named grievance officer, their direct email and phone. This is required of a Data Fiduciary under the DPDP Act and is also simply the right thing to publish.",
        ],
      },
      {
        heading: "What happens next",
        points: [
          "TODO(client): your acknowledgement timeline and your resolution timeline. Only publish what you can actually hit.",
        ],
      },
      {
        heading: "Escalation",
        points: [
          `Unresolved complaints escalate internally to the proprietor. TODO(client): confirm whether you want that named on this page.`,
        ],
      },
    ],
  },
  {
    slug: "methodology",
    title: "How we list institutions",
    intro:
      "Why a college appears on this site, what a listing does and does not mean, and how to get something corrected.",
    sections: [
      {
        heading: "What a listing means",
        points: [
          "An institution is listed because it is within our admission guidance network: students ask us about it, and we can guide them through eligibility, the admission route and the documentation.",
          "A listing does not confirm that the institution has a formal authorised partnership or a direct admission arrangement with Edu Consultancy. Where a formal, contracted tie-up exists, the institution's page says so in those words and nowhere else.",
          "No listing position is for sale, and no institution pays to appear higher on this site.",
          "TODO(client): give us the list of institutions you hold a signed agreement with, so those can be marked as formal tie-ups and the rest left as network listings.",
        ],
      },
      {
        heading: "What we deliberately do not publish",
        points: [
          "Accreditation grades, rankings, fee figures, seat counts and cut-off marks, unless we hold the institution's own current published source for them. An invented NAAC grade or fee band next to a real institution's name is both dishonest and actionable.",
          "Entrance exam and counselling dates. Those belong to the conducting body, they move, and a stale date here could cost a student an attempt.",
        ],
      },
      {
        heading: "Corrections",
        points: [
          "If you represent an institution and something here is wrong or out of date, write to us and we will correct it or remove it. We would rather carry less information than wrong information.",
        ],
      },
    ],
  },
  {
    slug: "disclosures",
    title: "Disclosures",
    intro:
      "Commercial relationships a family is entitled to know about before they take our advice.",
    sections: [
      {
        heading: "How we are paid",
        points: [
          "Institutions pay us commission on eligible admissions. Students pay us service fees for selected paid services. Those two are the whole of it.",
          "The first counselling session is free, and any service fee is agreed in writing before the work starts.",
          "We do not take a share of a scholarship, a fee concession or an education loan.",
          "A commission does not change what we recommend, and an institution paying commission is not a reason to shortlist it. If you want to know whether we earn anything on a particular institution, ask and we will tell you.",
        ],
      },
      {
        heading: "Other interests",
        points: [
          "TODO(client): confirm there is no ownership interest in any listed institution, coaching centre or test-prep product. If there is one, it must be named here.",
        ],
      },
      {
        heading: "Registrations",
        points: [
          "Registered as EDU Consultancy under the Karnataka Shops and Commercial Establishments Act, 1961, registration no. 24/YH-/S/0115/2025, valid to 31 December 2029. Nature of business: Education, Job and Other Consultancy Service. Proprietor: B N Mohammed Shahid Nawaz.",
          "TODO(client): the Udyam (MSME) registration number, typed out — the certificate supplied is a scanned image we could not read — and the GST number, or confirmation that the business is below the registration threshold.",
        ],
      },
    ],
  },
];

export function getLegalPage(slug: string) {
  return legalPages.find((p) => p.slug === slug);
}
