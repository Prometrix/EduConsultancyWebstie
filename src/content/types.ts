export type Accreditation = string;

export type College = {
  slug: string;
  name: string;
  shortName?: string;
  city: string;
  locality: string;
  /** What kind of institution it is. Drives the label shown on the card. */
  kind: "college" | "university" | "deemed" | "government";
  streams: StreamId[];
  /** TODO(client): confirm each badge with the institution's own published record. */
  accreditations: Accreditation[];
  established?: string;
  campusSize?: string;
  intakeRoutes: RouteId[];
  courses: string[];
  /**
   * Indicative annual fee band, in rupees. Left unset on every institution:
   * we do not publish a fee figure we cannot source from the institution.
   */
  feeBand?: { min: number; max: number };
  logo?: string;
  image?: string;
  summary: string;
  /** Does the client have a working relationship, or is this listed for reference only? */
  relationship: "partner" | "listed" | "unconfirmed";
};

export type StreamId =
  | "engineering"
  | "commerce"
  | "medical"
  | "management"
  | "law"
  | "design"
  | "science"
  | "computer-applications"
  | "pharmacy-nursing"
  | "arts-humanities";

export type RouteId =
  | "merit"
  | "state-counselling"
  | "management-quota"
  | "nri"
  | "institutional"
  | "lateral-entry"
  | "all-india";

export type Course = {
  slug: string;
  name: string;
  level: "ug" | "pg" | "diploma" | "certificate";
  stream: StreamId;
  durationYears: number;
  eligibility: string;
  entranceExams: string[];
  careers: string[];
  summary: string;
};

export type Exam = {
  slug: string;
  name: string;
  fullName: string;
  level: "ug" | "pg" | "both";
  streams: StreamId[];
  conductingBody: string;
  /** TODO(client): verify every date against the official notification before launch. */
  keyDates: { label: string; date: string; status: DateStatus }[];
  summary: string;
};

export type DateStatus = "confirmed" | "provisional" | "closed" | "announced";

export type CalendarEntry = {
  id: string;
  date: string; // ISO
  title: string;
  kind: "exam" | "registration" | "interview" | "result" | "counselling" | "deadline";
  org: string;
  status: DateStatus;
  href?: string;
};

export type Service = {
  slug: string;
  name: string;
  promise: string;
  description: string;
  included: string[];
  /** TODO(client): is this service free, fixed-fee, or percentage-based? */
  pricing: string;
  cta: { label: string; href: string };
};

export type Guide = {
  slug: string;
  title: string;
  category: "admissions" | "exams" | "fees" | "careers";
  excerpt: string;
  readingMinutes: number;
  updated: string;
  author: string;
  body: string[];
};

export type Faq = {
  question: string;
  answer: string;
  category: "general" | "quota" | "fees" | "process" | "exams";
};

export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  focus: string;
  bio: string;
  photo?: string;
  languages: string[];
};

export type Job = {
  slug: string;
  title: string;
  location: string;
  type: "Full time" | "Part time" | "Internship" | "Contract";
  team: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
};

export type Testimonial = {
  quote: string;
  name: string;
  context: string;
  outcome: string;
  /** Written consent on file? Do not publish without it. */
  consent: boolean;
};
