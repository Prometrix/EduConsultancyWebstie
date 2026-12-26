import type { Exam } from "./types";

/**
 * Entrance examinations Edu Consultancy advises on.
 * Source: sections 4 and 5 of the client's corporate profile.
 *
 * `keyDates` is deliberately empty for every exam. We will not publish a date
 * on an admissions site without the official notification to cite — a wrong
 * date here costs a family a seat. Dates go in once the client nominates
 * someone to own them; see CLIENT-BRIEF.md section 7.
 */

export const exams: Exam[] = [
  {
    slug: "neet-ug",
    name: "NEET UG",
    fullName: "National Eligibility cum Entrance Test (Undergraduate)",
    level: "ug",
    streams: ["medical"],
    conductingBody: "National Testing Agency",
    keyDates: [],
    summary:
      "The single gateway to MBBS, BDS and most allied medical courses in India. One attempt a year, one rank, and every counselling authority works from it.",
  },
  {
    slug: "kcet",
    name: "KCET",
    fullName: "Karnataka Common Entrance Test",
    level: "ug",
    streams: ["engineering", "pharmacy-nursing", "science"],
    conductingBody: "Karnataka Examinations Authority",
    keyDates: [],
    summary:
      "Karnataka's state entrance test for engineering, pharmacy, agriculture and allied courses. It decides your place in the state counselling rounds at the government-set fee.",
  },
  {
    slug: "comedk-uget",
    name: "COMEDK UGET",
    fullName: "COMEDK Undergraduate Entrance Test",
    level: "ug",
    streams: ["engineering"],
    conductingBody: "Consortium of Medical, Engineering and Dental Colleges of Karnataka",
    keyDates: [],
    summary:
      "The private-college consortium's own test and counselling, run separately from KCET. Many Bengaluru engineering students sit both.",
  },
  {
    slug: "jee-main",
    name: "JEE Main",
    fullName: "Joint Entrance Examination (Main)",
    level: "ug",
    streams: ["engineering"],
    conductingBody: "National Testing Agency",
    keyDates: [],
    summary:
      "The national engineering entrance, used for NITs, IIITs and centrally funded institutions, and as the qualifier for JEE Advanced.",
  },
  {
    slug: "cuet-ug",
    name: "CUET UG",
    fullName: "Common University Entrance Test (Undergraduate)",
    level: "ug",
    streams: ["arts-humanities", "science", "commerce", "management"],
    conductingBody: "National Testing Agency",
    keyDates: [],
    summary:
      "Used by central and a growing number of participating universities for undergraduate degree admission. Check whether your target university actually participates before you plan around it.",
  },
  {
    slug: "cat",
    name: "CAT",
    fullName: "Common Admission Test",
    level: "pg",
    streams: ["management"],
    conductingBody: "Indian Institutes of Management",
    keyDates: [],
    summary:
      "The IIM entrance, also accepted by many other business schools. The most demanding of the management tests and the one with the widest acceptance.",
  },
  {
    slug: "mat",
    name: "MAT",
    fullName: "Management Aptitude Test",
    level: "pg",
    streams: ["management"],
    conductingBody: "All India Management Association",
    keyDates: [],
    summary:
      "Held several times a year, which makes it the practical option if you missed the CAT window or want a second score on file.",
  },
  {
    slug: "cmat",
    name: "CMAT",
    fullName: "Common Management Admission Test",
    level: "pg",
    streams: ["management"],
    conductingBody: "National Testing Agency",
    keyDates: [],
    summary:
      "A national management test accepted by AICTE-approved institutions, including a large number of PGDM programmes.",
  },
  {
    slug: "kmat",
    name: "KMAT",
    fullName: "Karnataka Management Aptitude Test",
    level: "pg",
    streams: ["management"],
    conductingBody: "Karnataka Private Post Graduate Colleges Association",
    keyDates: [],
    summary:
      "The state-level management test for private MBA and PGDM seats in Karnataka. Often the most realistic route into a Bengaluru business school.",
  },
  {
    slug: "pgcet",
    name: "PGCET",
    fullName: "Karnataka Postgraduate Common Entrance Test",
    level: "pg",
    streams: ["management", "engineering", "computer-applications"],
    conductingBody: "Karnataka Examinations Authority",
    keyDates: [],
    summary:
      "Karnataka's postgraduate entrance for MBA, MCA and M.Tech seats, with its own counselling rounds run by KEA.",
  },
];

export function getExam(slug: string) {
  return exams.find((e) => e.slug === slug);
}
