import type { CalendarEntry } from "./types";

/**
 * The admission year, as Edu Consultancy runs it.
 *
 * Source: "Admission Calendar - 2027" in the client's corporate profile, which
 * carries this caveat and so does the site:
 *
 *   "This is a proposed business operating calendar, not an official university
 *    admission schedule. Actual dates depend on the institution and relevant
 *    admission authority."
 *
 * So this file holds PHASES, not dates. `calendarEntries` below is the dated
 * deadline list, and it stays empty until the client supplies real dates with
 * an official source link for each one. See CLIENT-BRIEF.md section 7.
 */

export type AdmissionPhase = {
  id: string;
  /** Month numbers, 1-12, that this phase covers. */
  months: number[];
  range: string;
  title: string;
  activities: string[];
  /** What a student should be doing during this phase. */
  studentAction: string;
};

export const admissionPhases: AdmissionPhase[] = [
  {
    id: "jan-feb",
    months: [1, 2],
    range: "January to February",
    title: "Enquiries and course selection",
    activities: [
      "Student enquiries and first counselling session",
      "Course and stream shortlisting",
      "Institution longlist against realistic entrance outcomes",
    ],
    studentAction:
      "Come in with your Class 12 subject combination and a rough target. You leave with a shortlist, not a sales pitch.",
  },
  {
    id: "mar-apr",
    months: [3, 4],
    range: "March to April",
    title: "Applications and exam preparation",
    activities: [
      "Entrance exam registrations",
      "Application forms and supporting documents",
      "Final preparation window before the exams",
    ],
    studentAction:
      "Registration windows close in this period and they do not reopen. This is the phase where families lose options by missing a form.",
  },
  {
    id: "may-jun",
    months: [5, 6],
    range: "May to June",
    title: "Examinations and results",
    activities: [
      "Entrance examinations",
      "Results and rank announcements",
      "Application follow-ups with institutions",
    ],
    studentAction:
      "Once your rank is out, the honest conversation about which institutions are realistically open to you happens here.",
  },
  {
    id: "jul-aug",
    months: [7, 8],
    range: "July to August",
    title: "Counselling and seat allocation",
    activities: [
      "KCET, COMEDK and NEET counselling rounds",
      "Option entry and seat allotment",
      "Admission formalities, fee payment and reporting",
    ],
    studentAction:
      "The busiest and most consequential phase. Option-entry order decides your result more than almost anything else you do.",
  },
  {
    id: "sep-oct",
    months: [9, 10],
    range: "September to October",
    title: "Remaining seats",
    activities: [
      "Vacant-seat enquiries",
      "Eligible late admissions where institutions still have capacity",
      "Course changes and corrections",
    ],
    studentAction:
      "If earlier rounds did not work out, there are still options. Fewer of them, and they close fast.",
  },
  {
    id: "nov-dec",
    months: [11, 12],
    range: "November to December",
    title: "Next year's planning",
    activities: [
      "Planning for the next academic year",
      "Early enquiries and registrations",
      "Repeat-attempt and drop-year guidance",
    ],
    studentAction:
      "The best time to start if you are in Class 11, or deciding whether another attempt at NEET or JEE is worth it.",
  },
];

/** Which phase a given month (1-12) falls in. */
export function phaseForMonth(month: number) {
  return admissionPhases.find((p) => p.months.includes(month));
}

/**
 * Dated deadlines. Empty by design.
 *
 * Do not populate this from memory or from a news article. Every entry needs
 * the official notification URL in `href`, and someone on the client's side
 * who owns keeping it current.
 */
export const calendarEntries: CalendarEntry[] = [];

export const kindLabels: Record<CalendarEntry["kind"], string> = {
  exam: "Examination",
  registration: "Registration",
  interview: "Interview",
  result: "Result",
  counselling: "Counselling",
  deadline: "Deadline",
};

export function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

export function formatDayMonth(iso: string) {
  const d = new Date(iso);
  return {
    day: d.toLocaleDateString("en-IN", { day: "2-digit" }),
    month: d.toLocaleDateString("en-IN", { month: "short" }),
  };
}
