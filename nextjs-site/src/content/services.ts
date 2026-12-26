import type { Service } from "./types";

/**
 * Services Edu Consultancy offers.
 * Source: "Our core services", "Our services" and "Our business model" in the
 * client's corporate profile.
 *
 * Pricing wording follows the profile exactly: initial counselling is free, and
 * other services "may be chargeable depending on the scope of work", with all
 * charges communicated in advance. Exact figures are still outstanding, so no
 * number is quoted anywhere on the site.
 */

export const services: Service[] = [
  {
    slug: "career-counselling",
    name: "Course and career counselling",
    promise: "Work out what to study before you worry about where.",
    description:
      "A structured conversation about marks, aptitude, entrance outcomes, budget and what the student actually wants to do. Most families arrive with a college name and leave with a course decision, which is the right way round.",
    included: [
      "Review of Class 12 subjects, marks and entrance scores",
      "Realistic course options across engineering, medical, management, commerce, science and allied health",
      "What each course leads to, in plain terms",
      "A shortlist to work from, in writing",
    ],
    pricing: "Free. The first counselling session carries no charge.",
    cta: { label: "Book a free session", href: "/enquiry" },
  },
  {
    slug: "college-selection",
    name: "College and university selection",
    promise: "A shortlist built from your rank, not from a brochure.",
    description:
      "We match the student's entrance result and category against the institutions in our network, and say plainly which are realistic, which are a stretch and which are not worth an application fee.",
    included: [
      "Institution shortlist against your actual rank and category",
      "Location, commute and hostel considerations",
      "Which admission route applies at each institution",
      "Course availability confirmed with the institution",
    ],
    pricing: "Included with counselling. No charge.",
    cta: { label: "Get a shortlist", href: "/enquiry" },
  },
  {
    slug: "admission-guidance",
    name: "Undergraduate and postgraduate admission guidance",
    promise: "Someone who has done this admission season before, on your side of the table.",
    description:
      "Guidance through the admission process for BE and B.Tech, MBBS and BDS, MBA and BBA, B.Com, BCA, science and arts degrees, nursing, pharmacy and allied health programmes.",
    included: [
      "Eligibility check against the institution's current rules",
      "Entrance exam and counselling route planning",
      "Option entry strategy for KCET, COMEDK and NEET counselling",
      "Deadline tracking across every institution on your list",
    ],
    pricing:
      "Chargeable depending on the scope of work. The charge is explained and agreed before anything begins.",
    cta: { label: "Talk to an advisor", href: "/enquiry" },
  },
  {
    slug: "application-and-documentation",
    name: "Application and documentation assistance",
    promise: "The paperwork done once, done right, and tracked.",
    description:
      "Admissions are lost on paperwork more often than on marks. We run the document checklist, the attestations and the filings, and keep a record of what has gone where.",
    included: [
      "Document checklist for each institution and route",
      "Form filling and submission",
      "Attestation and verification support",
      "A record of every application filed and its status",
    ],
    pricing:
      "Chargeable depending on the scope of work, communicated in advance with written terms.",
    cta: { label: "Ask about this", href: "/enquiry" },
  },
  {
    slug: "scholarships-and-loans",
    name: "Scholarship and education loan guidance",
    promise: "Find the money before you commit to the fee.",
    description:
      "Guidance on government, merit, need-based and category scholarships, on institution fee concessions, and on how education loan applications work at the main lenders.",
    included: [
      "Government and state scholarship schemes, including the National Scholarship Portal and Karnataka SSP",
      "Merit, need-based, minority and category-based schemes",
      "Institution-specific fee concessions",
      "Education loan process guidance, collateral and non-collateral options",
    ],
    pricing: "Guidance is included. We do not charge a share of any scholarship or loan.",
    cta: { label: "Fees and funding", href: "/fee-structure" },
  },
  {
    slug: "admission-coordination",
    name: "College admission coordination",
    promise: "We stay on it until the student has reported to campus.",
    description:
      "Coordination between the family and the institution through allotment, fee payment, reporting and joining, with status updates along the way rather than silence.",
    included: [
      "Follow-up with the institution's admission office",
      "Allotment and fee receipt tracking",
      "Hostel and reporting-day logistics",
      "Regular status updates to the family",
    ],
    pricing: "Scope and charge agreed in writing at the start.",
    cta: { label: "Start an enquiry", href: "/enquiry" },
  },
  {
    slug: "partner-network",
    name: "Consultant and channel partner development",
    promise: "For consultants who have the students but not the institutional reach.",
    description:
      "Our sub-consultant network covers onboarding, training, student lead sharing and admission coordination, on agreed commission and revenue-sharing terms.",
    included: [
      "Sub-consultant onboarding and training",
      "Access to the institution network",
      "Student lead sharing and admission coordination",
      "Agreed commission and revenue-sharing arrangements",
    ],
    pricing: "Commercial terms agreed per partner.",
    cta: { label: "Partner with us", href: "/partners" },
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

/** How a student admission actually runs, start to finish. */
export const processSteps = [
  {
    step: 1,
    title: "Free counselling session",
    duration: "45-60 minutes",
    detail:
      "We go through marks, entrance scores, budget and location limits, and say plainly which options are realistic. There is no charge for this and no obligation after it.",
    deliverable: "A written shortlist of courses and institutions.",
  },
  {
    step: 2,
    title: "Compare the shortlist",
    duration: "2-3 days",
    detail:
      "Side by side on fees, commute, hostel and admission route, so the choice is made on numbers rather than on a brochure.",
    deliverable: "A comparison the family can decide from.",
  },
  {
    step: 3,
    title: "Seat and fee clarity",
    duration: "Within the institution's response time",
    detail:
      "We confirm with the institution which category the seat falls under and what the total cost is, before anything is paid. If a service fee applies to our own work, you get that in writing too.",
    deliverable: "Written fee position from the institution.",
  },
  {
    step: 4,
    title: "Applications and documents",
    duration: "1-2 weeks",
    detail:
      "Document checklist, attestation, form filing and deadline tracking across every institution on the list.",
    deliverable: "Filed applications and a status you can check.",
  },
  {
    step: 5,
    title: "Allotment and joining",
    duration: "Per the counselling calendar",
    detail:
      "Allotment, fee receipts, hostel and reporting-day logistics, then a check-in once the term has started.",
    deliverable: "Official allotment letter and receipts.",
  },
] as const;

/** Commitments the client's corporate profile makes. Quoted on the site. */
export const serviceCommitments = [
  "Transparent communication and fee information",
  "Genuine college and course information",
  "Application and documentation support",
  "Regular admission status updates",
  "Clear written terms before collecting any service fee",
];

/** The admission policy, stated as plainly as the client's own profile states it. */
export const admissionPolicy = [
  "We do not guarantee admission without official institutional approval.",
  "Admission is subject to academic eligibility and applicable entrance requirements.",
  "Seat availability and selection are determined by the institution or admission authority.",
  "We do not promise guaranteed scholarships, fixed ranks or confirmed seats without official confirmation.",
  "We provide transparent guidance and admission-process support.",
];
