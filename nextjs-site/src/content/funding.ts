/**
 * Scholarships, fees and education loans.
 *
 * Source: section 8 of the client's corporate profile. The lender list and the
 * portal list are the client's own. No interest rate, loan limit, scholarship
 * amount or eligibility cut-off appears here: those belong to the lender and the
 * scheme, they change every year, and a wrong figure on this page is the kind of
 * mistake a family would act on.
 */

export const feeComponents = [
  { title: "Tuition", detail: "Annual, and it differs by admission route." },
  { title: "Admission and registration", detail: "Usually one-time, charged at joining." },
  { title: "Examination and university charges", detail: "Per semester or per year." },
  { title: "Hostel and mess", detail: "Annual, quoted per occupancy." },
  { title: "Transport", detail: "By route and distance." },
  { title: "Caution deposit", detail: "Refundable at the end of the course, usually." },
];

export const scholarshipGuidance = [
  {
    title: "Government and state schemes",
    detail:
      "Central and state scholarship schemes you may be eligible for, and what each one needs from you before the window closes.",
  },
  {
    title: "Merit and college-specific scholarships",
    detail:
      "Concessions the institution itself offers on marks or entrance rank. These are the institution's to award, and they vary every year.",
  },
  {
    title: "Category-based schemes",
    detail:
      "Schemes tied to category, income or other eligibility, and the certificates each one asks for.",
  },
];

/** Portals the client names in their profile. */
export const scholarshipPortals = [
  {
    name: "National Scholarship Portal",
    detail: "Central government scholarship schemes.",
    href: "https://scholarships.gov.in/",
  },
  {
    name: "Karnataka SSP",
    detail: "State Scholarship Portal for Karnataka schemes.",
    href: "https://ssp.postmatric.karnataka.gov.in/",
  },
  {
    name: "Vidya Lakshmi",
    detail: "Single window for education loan applications to participating banks.",
    href: "https://www.vidyalakshmi.co.in/",
  },
];

/** Lenders the client guides families through. Not representation or tie-ups. */
export const loanLenders = [
  "State Bank of India",
  "Canara Bank",
  "Bank of Baroda",
  "HDFC Bank",
  "ICICI Bank",
];

export const loanPapers = [
  "Admission or allotment letter from the institution",
  "The institution's fee schedule for the full course",
  "Student and co-applicant KYC and address proof",
  "Co-applicant income proof and bank statements",
  "Academic records and entrance exam scorecard",
  "Collateral documents, where the loan amount requires them",
];
