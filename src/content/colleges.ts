import type { College, RouteId, StreamId } from "./types";

/**
 * Institutions in Edu Consultancy's admission guidance network.
 *
 * Source: "Colleges and Institutions Associated With Our Admission Network",
 * Edu_Consultancy_Company_Profile_2027.pdf. The client's own document carries
 * this caveat, and the site repeats it rather than hiding it:
 *
 *   "This list represents institutions within the admission guidance network.
 *    It does not confirm that every institution has a formal authorised
 *    partnership or direct admission arrangement with Edu Consultancy."
 *
 * So every entry below is `relationship: "listed"`. Promote one to "partner"
 * only when the client confirms a signed tie-up for that institution.
 *
 * Deliberately NOT filled in: accreditations, fees, seat counts, campus facts.
 * The client supplied names and localities only. Publishing invented NAAC
 * grades or fee bands next to a real college's name is the one mistake on this
 * project that could actually cause the client legal trouble.
 *
 * `intakeRoutes` below is classified by institution type (affiliated college
 * vs. private/deemed university), not supplied by the client. Needs sign-off.
 */

export const streams: { id: StreamId; label: string }[] = [
  { id: "engineering", label: "Engineering and technology" },
  { id: "medical", label: "Medical and health sciences" },
  { id: "management", label: "Management and MBA" },
  { id: "commerce", label: "Commerce and finance" },
  { id: "science", label: "Science and biotechnology" },
  { id: "computer-applications", label: "Computer applications and IT" },
  { id: "pharmacy-nursing", label: "Pharmacy and nursing" },
  { id: "arts-humanities", label: "Arts and humanities" },
  { id: "law", label: "Law" },
  { id: "design", label: "Architecture and design" },
];

export const admissionRoutes: { id: RouteId; label: string; blurb: string }[] = [
  {
    id: "state-counselling",
    label: "KCET counselling",
    blurb:
      "Karnataka's centralised rounds. Your KCET rank and category decide what you are offered, at the government-set fee.",
  },
  {
    id: "merit",
    label: "COMEDK and merit seats",
    blurb:
      "The private-college consortium runs its own rank list and counselling, separate from KCET.",
  },
  {
    id: "institutional",
    label: "University's own admission",
    blurb:
      "Private and deemed universities admit directly, against their own entrance test or board marks.",
  },
  {
    id: "management-quota",
    label: "Management seats",
    blurb:
      "Seats an institution fills itself, at a fee the institution sets. Eligibility rules still apply, and so does the entrance requirement.",
  },
  {
    id: "all-india",
    label: "All India quota",
    blurb: "Seats pooled nationally, allotted through central counselling on your NEET or JEE rank.",
  },
  {
    id: "nri",
    label: "NRI and foreign national",
    blurb: "A separate category with its own documents and fee schedule.",
  },
  {
    id: "lateral-entry",
    label: "Lateral entry",
    blurb: "Second-year entry for diploma holders, through the state's lateral entry route.",
  },
];

/** Routes we expect by institution type. Flagged for client confirmation. */
const AFFILIATED: RouteId[] = ["state-counselling", "merit", "management-quota"];
const UNIVERSITY: RouteId[] = ["institutional", "merit"];
const GOVERNMENT: RouteId[] = ["state-counselling"];

type Seed = {
  slug: string;
  name: string;
  shortName?: string;
  locality: string;
  streams: StreamId[];
  routes: RouteId[];
  kind: "college" | "university" | "deemed" | "government";
};

const seeds: Seed[] = [
  // --- Affiliated / autonomous engineering colleges ------------------
  {
    slug: "rv-college-of-engineering",
    name: "R. V. College of Engineering",
    shortName: "RVCE",
    locality: "Mysore Road",
    streams: ["engineering"],
    routes: AFFILIATED,
    kind: "college",
  },
  {
    slug: "bms-college-of-engineering",
    name: "BMS College of Engineering",
    shortName: "BMSCE",
    locality: "Basavanagudi",
    streams: ["engineering"],
    routes: AFFILIATED,
    kind: "college",
  },
  {
    slug: "ramaiah-institute-of-technology",
    name: "Ramaiah Institute of Technology",
    shortName: "MSRIT",
    locality: "Mathikere",
    streams: ["engineering"],
    routes: AFFILIATED,
    kind: "college",
  },
  {
    slug: "university-visvesvaraya-college-of-engineering",
    name: "University Visvesvaraya College of Engineering",
    shortName: "UVCE",
    locality: "K. R. Circle",
    streams: ["engineering"],
    routes: GOVERNMENT,
    kind: "government",
  },
  {
    slug: "bangalore-institute-of-technology",
    name: "Bangalore Institute of Technology",
    shortName: "BIT",
    locality: "V. V. Puram",
    streams: ["engineering"],
    routes: AFFILIATED,
    kind: "college",
  },
  {
    slug: "dayananda-sagar-college-of-engineering",
    name: "Dayananda Sagar College of Engineering",
    shortName: "DSCE",
    locality: "Kumaraswamy Layout",
    streams: ["engineering"],
    routes: AFFILIATED,
    kind: "college",
  },
  {
    slug: "bms-institute-of-technology-and-management",
    name: "BMS Institute of Technology and Management",
    shortName: "BMSIT&M",
    locality: "Yelahanka",
    streams: ["engineering"],
    routes: AFFILIATED,
    kind: "college",
  },
  {
    slug: "nitte-meenakshi-institute-of-technology",
    name: "Nitte Meenakshi Institute of Technology",
    shortName: "NMIT",
    locality: "Yelahanka",
    streams: ["engineering"],
    routes: AFFILIATED,
    kind: "college",
  },
  {
    slug: "sir-m-visvesvaraya-institute-of-technology",
    name: "Sir M. Visvesvaraya Institute of Technology",
    shortName: "Sir MVIT",
    locality: "Yelahanka",
    streams: ["engineering"],
    routes: AFFILIATED,
    kind: "college",
  },
  {
    slug: "new-horizon-college-of-engineering",
    name: "New Horizon College of Engineering",
    shortName: "NHCE",
    locality: "Marathahalli",
    streams: ["engineering"],
    routes: AFFILIATED,
    kind: "college",
  },
  {
    slug: "cmr-institute-of-technology",
    name: "CMR Institute of Technology",
    shortName: "CMRIT",
    locality: "Whitefield",
    streams: ["engineering"],
    routes: AFFILIATED,
    kind: "college",
  },

  // --- Universities and deemed universities --------------------------
  {
    slug: "pes-university",
    name: "PES University",
    locality: "Banashankari and Electronic City",
    streams: ["engineering", "management", "science"],
    routes: UNIVERSITY,
    kind: "university",
  },
  {
    slug: "christ-university-faculty-of-engineering",
    name: "Christ University, Faculty of Engineering",
    shortName: "Christ",
    locality: "Kengeri",
    streams: ["engineering"],
    routes: UNIVERSITY,
    kind: "deemed",
  },
  {
    slug: "jain-university-school-of-engineering",
    name: "Jain (Deemed-to-be University), School of Engineering",
    shortName: "Jain",
    locality: "Kanakapura Road",
    streams: ["engineering", "management", "science"],
    routes: UNIVERSITY,
    kind: "deemed",
  },
  {
    slug: "ms-ramaiah-university-of-applied-sciences",
    name: "M. S. Ramaiah University of Applied Sciences",
    shortName: "MSRUAS",
    locality: "Mathikere and Peenya",
    streams: ["engineering", "management", "pharmacy-nursing", "design"],
    routes: UNIVERSITY,
    kind: "university",
  },
  {
    slug: "reva-university",
    name: "REVA University",
    locality: "Yelahanka",
    streams: ["engineering", "management", "science", "commerce"],
    routes: UNIVERSITY,
    kind: "university",
  },
  {
    slug: "presidency-university",
    name: "Presidency University",
    locality: "Yelahanka",
    streams: ["engineering", "management", "commerce"],
    routes: UNIVERSITY,
    kind: "university",
  },
  {
    slug: "dayananda-sagar-university",
    name: "Dayananda Sagar University",
    shortName: "DSU",
    locality: "Harohalli and Kudlu Gate",
    streams: ["engineering", "management", "pharmacy-nursing"],
    routes: UNIVERSITY,
    kind: "university",
  },
  {
    slug: "alliance-university",
    name: "Alliance University",
    locality: "Anekal",
    streams: ["engineering", "management", "law"],
    routes: UNIVERSITY,
    kind: "university",
  },
  {
    slug: "cmr-university",
    name: "CMR University",
    locality: "Bagalur and Chagalahatti",
    streams: ["engineering", "management", "design", "law"],
    routes: UNIVERSITY,
    kind: "university",
  },
  {
    slug: "chanakya-university",
    name: "Chanakya University",
    locality: "Devanahalli",
    streams: ["engineering", "science", "management"],
    routes: UNIVERSITY,
    kind: "university",
  },
  {
    slug: "garden-city-university",
    name: "Garden City University",
    locality: "Old Madras Road",
    streams: ["engineering", "management", "pharmacy-nursing", "science"],
    routes: UNIVERSITY,
    kind: "university",
  },
  {
    slug: "s-vyasa-university",
    name: "S-VYASA (Deemed-to-be University)",
    shortName: "S-VYASA",
    locality: "Jigani and Sattva Global City",
    streams: ["medical", "science", "management"],
    routes: UNIVERSITY,
    kind: "deemed",
  },
  {
    slug: "sapthagiri-nps-university",
    name: "Sapthagiri NPS University",
    shortName: "SNPSU",
    locality: "Hesaraghatta Main Road, Chikkasandra",
    streams: ["engineering", "medical", "management"],
    routes: UNIVERSITY,
    kind: "university",
  },
];

const kindLabel: Record<Seed["kind"], string> = {
  college: "Autonomous engineering college",
  university: "Private university",
  deemed: "Deemed-to-be university",
  government: "Government engineering college",
};

export const colleges: College[] = seeds.map((s) => ({
  slug: s.slug,
  name: s.name,
  shortName: s.shortName,
  city: "Bengaluru",
  locality: s.locality,
  kind: s.kind,
  streams: s.streams,
  // Left empty on purpose. See the file header.
  accreditations: [],
  intakeRoutes: s.routes,
  courses: [],
  summary: `${kindLabel[s.kind]} in ${s.locality}, Bengaluru. We guide students through eligibility, applications and admission coordination here. Course availability, current fees and seat position are confirmed with the institution before you apply.`,
  relationship: "listed",
}));

export const collegeKindLabel = kindLabel;

export function getCollege(slug: string) {
  return colleges.find((c) => c.slug === slug);
}
