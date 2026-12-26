import type { Course } from "./types";

/**
 * Course categories Edu Consultancy places students into.
 * Source: sections 4 and 5 of the client's corporate profile.
 *
 * Eligibility wording below is the general rule the client stated. Exact
 * cut-offs are institution-specific and are checked per application, which is
 * what the eligibility note on each course says.
 */

export const courses: Course[] = [
  {
    slug: "be-btech-engineering",
    name: "BE and B.Tech",
    level: "ug",
    stream: "engineering",
    durationYears: 4,
    eligibility:
      "10+2 with Physics and Mathematics, plus Chemistry, Biology, Electronics or Computer Science as the third subject. Minimum marks vary by institution and category.",
    entranceExams: ["KCET", "COMEDK UGET", "JEE Main"],
    careers: ["Software engineering", "Core engineering", "Data and AI", "Higher study (M.Tech, MS)"],
    summary:
      "The largest share of what we do. Branch choice matters more than most families expect, so we work through rank, branch and campus together rather than chasing a single college name.",
  },
  {
    slug: "mbbs",
    name: "MBBS",
    level: "ug",
    stream: "medical",
    durationYears: 5.5,
    eligibility:
      "10+2 with Physics, Chemistry and Biology, and a qualifying NEET-UG score. Age and minimum-marks rules are set by the National Medical Commission and the admitting authority.",
    entranceExams: ["NEET UG"],
    careers: ["Clinical practice", "PG specialisation", "Public health", "Medical research"],
    summary:
      "Admission is driven almost entirely by your NEET rank and category. We help you read the counselling options honestly, including when the realistic answer is a different course.",
  },
  {
    slug: "bds",
    name: "BDS",
    level: "ug",
    stream: "medical",
    durationYears: 5,
    eligibility: "10+2 with Physics, Chemistry and Biology, and a qualifying NEET-UG score.",
    entranceExams: ["NEET UG"],
    careers: ["Dental practice", "MDS specialisation", "Hospital dentistry"],
    summary:
      "Dental admissions run through the same NEET counselling as MBBS, with a different cut-off profile and a shorter course.",
  },
  {
    slug: "mba",
    name: "MBA and PGDM",
    level: "pg",
    stream: "management",
    durationYears: 2,
    eligibility:
      "A recognised bachelor's degree, usually with a minimum aggregate set by the institution, plus a valid entrance score.",
    entranceExams: ["CAT", "MAT", "CMAT", "KMAT", "PGCET"],
    careers: ["Consulting", "Marketing", "Finance", "Operations", "Human resources"],
    summary:
      "Five different entrance tests feed into Karnataka's MBA seats. Which one you sit changes which institutions are open to you, so the test decision comes first.",
  },
  {
    slug: "bba",
    name: "BBA",
    level: "ug",
    stream: "management",
    durationYears: 3,
    eligibility: "10+2 in any stream. Subject requirements vary by university.",
    entranceExams: ["University entrance", "Merit"],
    careers: ["Business operations", "Sales and marketing", "MBA pathway", "Family business"],
    summary:
      "An undergraduate management degree, mostly admitted on board marks or a university's own test rather than a state entrance exam.",
  },
  {
    slug: "bca",
    name: "BCA",
    level: "ug",
    stream: "computer-applications",
    durationYears: 3,
    eligibility: "10+2, usually with Mathematics or Computer Science. Rules vary by university.",
    entranceExams: ["University entrance", "Merit"],
    careers: ["Software development", "IT support", "MCA pathway", "Data analysis"],
    summary:
      "A computing degree without the engineering entrance exam. Worth a serious look if you want software work and your KCET rank is not where you hoped.",
  },
  {
    slug: "bcom-mcom",
    name: "B.Com and M.Com",
    level: "ug",
    stream: "commerce",
    durationYears: 3,
    eligibility: "10+2 for B.Com; a relevant bachelor's degree for M.Com.",
    entranceExams: ["Merit", "University entrance"],
    careers: ["Accounting", "Audit", "Banking", "CA and CS pathways", "Finance"],
    summary:
      "Admitted on board marks at most institutions. The course choice usually matters less than the professional exam you pair it with.",
  },
  {
    slug: "ba-bsc-ma-msc",
    name: "BA, B.Sc, MA and M.Sc",
    level: "ug",
    stream: "science",
    durationYears: 3,
    eligibility:
      "10+2 for undergraduate entry, with subject combinations set by the programme. A relevant bachelor's degree for postgraduate entry.",
    entranceExams: ["Merit", "CUET UG", "University entrance"],
    careers: ["Research", "Teaching", "Laboratory and analytical work", "Civil services pathway"],
    summary:
      "Degree programmes across arts and science. CUET now matters for some universities and not others, which is the first thing to check.",
  },
  {
    slug: "bsc-nursing-gnm",
    name: "B.Sc Nursing and GNM",
    level: "ug",
    stream: "pharmacy-nursing",
    durationYears: 4,
    eligibility:
      "10+2 with Physics, Chemistry and Biology for B.Sc Nursing. GNM has its own academic criteria set by the state nursing council.",
    entranceExams: ["State or university route"],
    careers: ["Hospital nursing", "Community health", "Nursing education", "Overseas nursing"],
    summary:
      "Steady demand and a clear employment path. Admission rules sit with the state nursing council rather than the engineering or medical authorities.",
  },
  {
    slug: "bpharm-dpharm",
    name: "B.Pharm and D.Pharm",
    level: "ug",
    stream: "pharmacy-nursing",
    durationYears: 4,
    eligibility: "10+2 with Physics and Chemistry, plus Biology or Mathematics.",
    entranceExams: ["KCET", "State or university route"],
    careers: ["Pharmaceutical industry", "Clinical research", "Retail and hospital pharmacy", "Regulatory affairs"],
    summary:
      "Four-year B.Pharm or the shorter D.Pharm diploma. Both are regulated by the Pharmacy Council of India, which sets the approved institution list.",
  },
  {
    slug: "allied-health-bpt-bot",
    name: "BPT, BOT and allied health",
    level: "ug",
    stream: "pharmacy-nursing",
    durationYears: 4,
    eligibility:
      "10+2 with science subjects. Requirements are course-specific and set by the university or health sciences authority.",
    entranceExams: ["University or merit route"],
    careers: ["Physiotherapy practice", "Occupational therapy", "Rehabilitation", "Sports and hospital teams"],
    summary:
      "Physiotherapy, occupational therapy and the other allied health programmes. Often the right answer for a student set on healthcare whose NEET rank will not reach MBBS.",
  },
];

export function getCourse(slug: string) {
  return courses.find((c) => c.slug === slug);
}
