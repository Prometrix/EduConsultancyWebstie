import type { Guide } from "./types";

/**
 * Evergreen explainers. These are the main source of organic search traffic
 * for an admissions consultancy.
 *
 * Written from the client's corporate profile plus the admission structure it
 * describes. Deliberately free of dates, cut-off marks, fee figures and
 * percentages: those change every season, and a stale number on an admissions
 * site is worse than no number. The client should read these before launch and
 * correct anything that does not match how they actually work.
 */

const AUTHOR = "Edu Consultancy";
const UPDATED = "2026-12-22";

export const guides: Guide[] = [
  {
    slug: "which-entrance-exams-you-need",
    title: "KCET, COMEDK, JEE Main: which ones do you actually need to sit?",
    category: "exams",
    excerpt:
      "Three engineering entrance exams, three different sets of colleges. Sitting the wrong one, or missing one, quietly removes options you will want in July.",
    readingMinutes: 6,
    updated: UPDATED,
    author: AUTHOR,
    body: [
      "Every year we meet families in June who have one entrance score and three colleges in mind, and the score does not open any of them. The problem is almost never the student's preparation. It is that nobody explained, in January, which exam leads where.",
      "KCET is Karnataka's own entrance test, run by the Karnataka Examinations Authority. Your KCET rank places you in the state's centralised counselling rounds, which allot seats at government-set fees across government and private colleges in the state. If you are a Karnataka student aiming at a Karnataka college, this is the one you cannot skip.",
      "COMEDK UGET is run by the consortium of private colleges, and it has its own rank list and its own counselling. It covers private engineering colleges that participate in the consortium. Many of the better-known Bengaluru private colleges fill a meaningful share of their seats this way. A good KCET rank does not help you here, and vice versa, which is why a large number of Bengaluru students sit both.",
      "JEE Main is the national test. It matters if you are looking outside Karnataka at the NITs, IIITs and other centrally funded institutions, and it is the qualifier for JEE Advanced and the IITs. If your plan is entirely within Bengaluru, JEE Main is optional. If you would consider leaving the state, it is not.",
      "Private and deemed universities are a separate matter again. REVA, Presidency, PES, Jain, Alliance, Dayananda Sagar University and others admit directly, against their own entrance test or your board marks, outside both KCET and COMEDK. A student with modest entrance ranks but strong board marks often has more options here than they expect.",
      "The practical answer for most Bengaluru engineering aspirants is: sit KCET and COMEDK, add JEE Main if you would move out of state, and apply separately to two or three private universities as a parallel track. Decide this in January, because the registration windows close in March and they do not reopen.",
    ],
  },
  {
    slug: "how-karnataka-engineering-admission-works",
    title: "How Karnataka engineering admission works, round by round",
    category: "admissions",
    excerpt:
      "Option entry decides your result more than almost anything else you do in July, and most families fill it in badly.",
    readingMinutes: 7,
    updated: UPDATED,
    author: AUTHOR,
    body: [
      "Once results are out, Karnataka engineering admission becomes a sequence of counselling rounds. Each round offers you a seat based on your rank, your category and the order in which you listed your preferences. Understanding that last part is where most families gain or lose a year.",
      "Option entry is the list of course-and-college combinations you submit, in priority order. The system works down your list and gives you the highest option still available at your rank. It does not negotiate and it does not know what you meant. If you put a branch you do not want above one you do, you will get the one you do not want.",
      "The two mistakes we see most often are listing too few options, and listing them by college reputation rather than by what the student actually wants to study. A student who would genuinely prefer computer science at a mid-tier college to mechanical at a well-known one should list it that way. Reputation fades within two years of graduating. The branch does not.",
      "Between rounds, seats move. Students who got a better option elsewhere give theirs up, and those seats re-enter the pool. This is why a rank that looks hopeless in round one is sometimes comfortable by round three, and why giving up after the first allotment is usually premature.",
      "Running alongside all of this are management seats: seats an institution fills itself, at a fee the institution sets. Eligibility rules and entrance requirements still apply. What changes is the fee and who makes the decision. Anyone who tells you a management seat is guaranteed, before the institution has confirmed it in writing, is telling you something they cannot know.",
      "Our part in this is unglamorous: making sure the option list reflects what the student actually wants, that the deadlines are met, and that you know the total cost of any seat before you accept it. There is no clever trick to admissions. There is just doing the ordinary things on time.",
    ],
  },
  {
    slug: "what-a-degree-really-costs",
    title: "What a degree really costs, beyond the tuition fee",
    category: "fees",
    excerpt:
      "The number in the brochure is rarely the number you pay. Here is the full list to ask about before you commit.",
    readingMinutes: 5,
    updated: UPDATED,
    author: AUTHOR,
    body: [
      "Families budget for tuition and get caught by everything else. Before you accept a seat anywhere, ask the institution for the total cost of the first year in writing, and then ask whether it changes in later years.",
      "Tuition is the headline figure, and it varies by admission route at the same college for the same course. A seat allotted through state counselling, a COMEDK seat and a management seat can carry three different tuition fees. Know which one you are being quoted.",
      "Then there are the one-time charges: admission fee, registration, caution deposit, university enrolment, identity cards, laboratory and library deposits. Some are refundable at the end of the course and some are not, and institutions are not always clear about which is which.",
      "Recurring costs run every year: examination fees, laboratory fees, and in many institutions a separate charge for skill or certification programmes bundled into the course. Hostel and mess are usually billed separately from tuition and quoted per year. Transport, if the student commutes by college bus, is its own annual figure.",
      "Finally, the things nobody puts on a fee sheet: a laptop for most engineering and computing courses, instruments or equipment for medical and allied health, project and internship costs in the final years, and the simple cost of living away from home if the campus is in Devanahalli and the family is in Jayanagar.",
      "Add it up before you decide, not after. A college that looks two lakh cheaper on tuition is sometimes not cheaper at all once hostel, transport and deposits are counted, and the reverse is also true. This is the single most useful hour a family can spend during admission season.",
    ],
  },
  {
    slug: "education-loans-what-the-bank-asks-for",
    title: "Education loans: what the bank will actually ask for",
    category: "fees",
    excerpt:
      "Loan applications stall on paperwork, not on eligibility. Knowing the list in advance saves weeks during the one month you do not have them.",
    readingMinutes: 5,
    updated: UPDATED,
    author: AUTHOR,
    body: [
      "Education loans in India are offered by most public and private sector banks, including State Bank of India, Canara Bank, Bank of Baroda, HDFC Bank and ICICI Bank. Terms differ, but the shape of the application is broadly the same everywhere.",
      "The first question is collateral. Below a threshold that each bank sets, loans are typically unsecured and need only a co-applicant, usually a parent. Above it, banks ask for security, commonly property or a fixed deposit. Knowing which side of that line your loan falls on changes the paperwork completely, so ask it first.",
      "The documents the bank will want are predictable: the admission or allotment letter from the institution, the institution's fee schedule, the student's academic records, identity and address proof for student and co-applicant, the co-applicant's income proof and bank statements, and photographs. If collateral is involved, add the property documents and a valuation.",
      "The admission letter is the bottleneck. Most banks will not process the application without it, and it arrives during counselling, which is also when the fee deadline falls. That compressed window is why so many families end up paying the first instalment themselves and claiming it back later. Start the bank conversation before the allotment, so that only the letter is missing when it comes.",
      "Vidya Lakshmi is the central government portal that lets you apply to multiple participating banks through one form. It is worth using as a starting point, though for most families the local branch where the parent already banks moves faster.",
      "One thing to be clear about: approval, the interest rate, the collateral requirement and the repayment terms are the lender's decision. We can tell you what to prepare and how the process runs. We cannot influence the outcome, and we do not take any share of a loan.",
    ],
  },
  {
    slug: "if-your-neet-rank-will-not-reach-mbbs",
    title: "If your NEET rank will not reach MBBS",
    category: "admissions",
    excerpt:
      "The hardest conversation in admissions counselling, and the one worth having in June rather than September.",
    readingMinutes: 6,
    updated: UPDATED,
    author: AUTHOR,
    body: [
      "Every year, far more students qualify NEET than there are MBBS seats. That arithmetic is not a reflection on the student, but it is a fact that has to be faced early, because the good alternatives have their own deadlines and they do not wait.",
      "The first honest step is to understand what your rank and category realistically reach, across state counselling, the all India quota and private institutions. A consultant who shows you only the optimistic version of that picture is not helping you. Ask for the realistic one.",
      "BDS is the closest neighbour: same NEET score, same counselling, a shorter course, and a different cut-off profile. For a student committed to clinical practice it deserves serious thought rather than being treated as a consolation.",
      "Beyond dentistry, the allied health group is larger than most families realise. Physiotherapy, occupational therapy, nursing, pharmacy, and the laboratory and imaging sciences all lead to genuine clinical careers with real demand. Several admit on board marks or a university route rather than on NEET rank, which means the application is still open when NEET counselling has closed.",
      "Then there is the repeat-attempt question. Another year is a reasonable decision for a student whose score was close and whose preparation had a specific, fixable gap. It is a poor decision taken out of disappointment, or taken because a relative said so. If you are considering it, decide by November, not in March.",
      "What we will not do is encourage a family towards an expensive seat that stretches their finances for a course the student is lukewarm about. That is how a five-year commitment turns into a dropped course in year two.",
    ],
  },
  {
    slug: "scholarship-portals-worth-your-time",
    title: "Scholarship portals worth your time",
    category: "fees",
    excerpt:
      "Most scholarship money in India goes unclaimed because nobody applied. Three portals cover the majority of what a Karnataka student is eligible for.",
    readingMinutes: 4,
    updated: UPDATED,
    author: AUTHOR,
    body: [
      "Scholarship schemes in India are not short of money. They are short of applicants, largely because the schemes are scattered, the windows are short, and nobody tells a Class 12 student that they exist.",
      "The National Scholarship Portal is the central government's single window. It carries central schemes and several state ones, including merit, need-based, minority and category-based support. One registration covers applications to multiple schemes, and the portal tells you which ones you are eligible for.",
      "The Karnataka State Scholarship Portal, usually called SSP, handles state-level schemes for students studying in Karnataka. If you are a Karnataka domicile student at a Karnataka institution, this is where most of your realistic options sit.",
      "Vidya Lakshmi is the education loan portal rather than a scholarship one, but it belongs in the same conversation because the two are often used together: a scholarship covers part of the fee and a loan covers the rest.",
      "Separately from all three, institutions run their own concessions. Merit scholarships for high entrance ranks, sibling concessions, staff concessions, and trust or management waivers all exist, and they are frequently not advertised. They are also frequently negotiable at the point of admission, which is a conversation worth having before you pay.",
      "The practical advice is simple: register on the portals in the same month you register for your entrance exams, keep your income and caste certificates current, and ask every institution on your shortlist what concessions they offer. Approval is always the scheme's or the institution's decision, but the application costs you nothing but an afternoon.",
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}

export const guideCategories: { id: Guide["category"]; label: string }[] = [
  { id: "admissions", label: "Admissions" },
  { id: "exams", label: "Entrance exams" },
  { id: "fees", label: "Fees and funding" },
];
