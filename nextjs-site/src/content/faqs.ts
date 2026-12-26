import type { Faq } from "./types";

/**
 * Questions families actually ask, answered from the client's own stated
 * policy. Where the honest answer is "we have not published that yet", the
 * answer says so rather than filling the gap with something plausible.
 */

export const faqs: Faq[] = [
  {
    category: "general",
    question: "What does Edu Consultancy actually do?",
    answer:
      "We help students and parents choose a course, shortlist colleges and universities, and get through the admission process. That covers counselling, eligibility checks, applications, documentation, scholarship and loan guidance, and coordination with the institution until the student has joined.",
  },
  {
    category: "general",
    question: "Is the first consultation free?",
    answer:
      "Yes. The initial counselling session carries no charge and no obligation. If a later service is chargeable, we tell you the cost before any work starts.",
  },
  {
    category: "fees",
    question: "How does Edu Consultancy make money?",
    answer:
      "Two ways, and we would rather you heard both from us. Colleges and universities may pay us an agreed commission for eligible admissions referred through our network. Separately, some services carry a fee paid by the student. Initial counselling is free, and any paid service is explained in writing before you proceed.",
  },
  {
    category: "fees",
    question: "What will your services cost me?",
    answer:
      "Counselling and college shortlisting are free. Application assistance, documentation support and specialised admission work may be chargeable depending on how much is involved. We agree the scope and the charge in writing before starting.",
  },
  {
    category: "quota",
    question: "Can you guarantee me a seat?",
    answer:
      "No, and you should be wary of anyone who says they can. Admission depends on your eligibility, your entrance result, seat availability and the institution's approval. We do not promise guaranteed seats, fixed ranks or confirmed scholarships without official confirmation from the institution.",
  },
  {
    category: "quota",
    question: "Do you handle management seats?",
    answer:
      "Management seats are seats an institution fills itself, at a fee the institution sets. Eligibility and entrance requirements still apply. We will tell you where that route exists and what it costs, but the decision and the approval sit with the institution.",
  },
  {
    category: "fees",
    question: "Do you collect the college fee from me?",
    answer:
      "TODO(client): the honest answer here is a strong trust signal. If you never handle institutional fees and the family always pays the college directly, say so plainly. If you ever do, that needs stating too, with how receipts work.",
  },
  {
    category: "process",
    question: "When should we come and see you?",
    answer:
      "January and February, if you can. That is when course selection and shortlisting happen, before registration windows open in March. Coming to us in July, during counselling, means working with whatever options are left.",
  },
  {
    category: "process",
    question: "What should I bring to the first session?",
    answer:
      "Class 10 and Class 12 marksheets or your latest results, your entrance exam scorecard or hall ticket if you have sat one, and a rough idea of your budget and how far you are willing to travel.",
  },
  {
    category: "process",
    question: "Do I have to come to the office?",
    answer:
      "TODO(client): do you counsel over phone and video, or in person only? And do office visits need an appointment?",
  },
  {
    category: "exams",
    question: "Which entrance exams do I need to sit?",
    answer:
      "It depends on the course. Engineering in Karnataka usually means KCET and often COMEDK, with JEE Main if you are looking outside the state. Medical means NEET UG. Management means one of CAT, MAT, CMAT, KMAT or PGCET. Some degree programmes take CUET, and many take board marks alone.",
  },
  {
    category: "exams",
    question: "Do you provide entrance exam coaching?",
    answer:
      "TODO(client): do you offer preparation in house, through a partner, or not at all? Families ask this in the first five minutes and the site currently cannot answer it.",
  },
  {
    category: "process",
    question: "Which colleges do you work with?",
    answer:
      "Our admission guidance network covers institutions across Bengaluru, listed on the colleges page. Being in that network means we guide students towards those institutions. It does not by itself mean a formal authorised partnership, and we do not claim one where it does not exist.",
  },
  {
    category: "fees",
    question: "Can you help with a scholarship or an education loan?",
    answer:
      "We guide you through government and state scholarship schemes, merit and category-based schemes, institution fee concessions, and how education loan applications work at the main lenders. Approval is always the scheme's or the lender's decision, never ours, and we do not take a share of either.",
  },
  {
    category: "general",
    question: "Do you handle study abroad?",
    answer:
      "TODO(client): your corporate profile says domestic admissions across India, but your brand notes mention international admissions. Pick one answer. If overseas work is planned but not live yet, the honest version is to say so.",
  },
  {
    category: "general",
    question: "What happens to my documents and personal details?",
    answer:
      "TODO(client): families increasingly ask this, and under India's Digital Personal Data Protection Act you need a real answer: how long marksheets and ID documents are kept, who they are shared with, and who the grievance officer is.",
  },
];

export const faqCategories: { id: Faq["category"]; label: string }[] = [
  { id: "general", label: "General" },
  { id: "process", label: "How it works" },
  { id: "fees", label: "Fees and funding" },
  { id: "quota", label: "Seats and guarantees" },
  { id: "exams", label: "Entrance exams" },
];
