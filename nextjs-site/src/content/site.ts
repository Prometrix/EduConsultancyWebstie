/**
 * SINGLE SOURCE OF TRUTH for every client-supplied business detail.
 *
 * Sources for the facts below:
 *   - Edu_Consultancy_Company_Profile_2027.pdf (client-supplied corporate profile)
 *   - Karnataka Shops & Commercial Establishments registration (Safari.pdf)
 *   - Address and second phone number supplied directly by the client
 *
 * Anything still marked TODO(client) is genuinely outstanding.
 * See CLIENT-BRIEF.md in the project root for the remaining questions.
 */

export const site = {
  // --- Identity -------------------------------------------------------
  name: "Edu Consultancy",
  shortName: "Edu Consultancy",
  /** As registered under the Karnataka Shops and Commercial Establishments Act, 1961. */
  legalEntity: "EDU Consultancy",
  proprietor: "B N Mohammed Shahid Nawaz",
  /** Registration no. and validity from the Department of Labour certificate. */
  registration: {
    authority: "Karnataka Shops and Commercial Establishments Act, 1961",
    number: "24/YH-/S/0115/2025",
    registeredOn: "7 July 2025",
    validUntil: "31 December 2029",
    natureOfBusiness: "Education, Job and Other Consultancy Service",
    /** The client supplied an MSME/Udyam certificate but it is a scanned image we could not read. */
    udyam: "TODO(client): Udyam registration number, typed out",
    gst: "TODO(client): GST number, or confirm the business is below the threshold",
  },
  tagline: "Your partner in education and career success",
  promise: "Right guidance. Right institution. Better future.",
  description:
    "Edu Consultancy is a domestic education admissions and career guidance organisation in Bengaluru. We help students and parents identify suitable courses, colleges and universities across India, and support them through counselling, applications, documentation and admission coordination.",
  foundedYear: "2025",
  url: "https://www.educonsultancy.co.in",
  logo: {
    onLight: "/brand/logo-on-light.svg", // TODO(client): supply SVG or PNG at 1000px+
    onDark: "/brand/logo-on-dark.svg", // TODO(client)
  },

  // --- Contact --------------------------------------------------------
  phones: [
    {
      label: "Admissions helpline",
      note: "Course and college guidance, applications, documentation",
      display: "+91 90309 75889",
      tel: "+919030975889",
      whatsapp: "919030975889", // TODO(client): confirm this number is on WhatsApp
    },
    {
      label: "Additional line",
      note: "Use if the helpline is engaged",
      display: "+91 77959 72335",
      tel: "+917795972335",
      whatsapp: "", // TODO(client): is this number on WhatsApp?
    },
  ],
  emails: {
    enquiries: "info@educonsultancy.co.in",
    /** The address on the Shops & Establishments registration. Kept for reference. */
    registered: "educonsultants37@gmail.com",
    careers: "info@educonsultancy.co.in", // TODO(client): separate careers inbox?
    grievance: "info@educonsultancy.co.in", // TODO(client): DPDP requires a named grievance officer
  },
  office: {
    line1: "3rd Floor, No. 1295 & 1296, 16th B Main",
    line2: "Opposite Pre Cure Dental Hospital, near Chikka Bommasandra",
    line3: "Yelahanka Satellite Town, Yelahanka New Town",
    city: "Bengaluru",
    state: "Karnataka",
    pincode: "560064",
    country: "India",
    mapsUrl: "", // TODO(client): Google Maps link to the exact office door
    mapsEmbed: "", // TODO(client): optional iframe src
  },
  /** Second operating location named in the corporate profile. */
  branches: [
    {
      city: "Hindupur",
      state: "Andhra Pradesh",
      address: "TODO(client): full Hindupur address, phone and whether it is walk-in",
    },
  ],
  /**
   * Left blank on purpose. Every page that mentions hours degrades to wording
   * that does not state a time, because sending a family to a shut door is
   * worse than saying nothing. TODO(client): fill all three in.
   */
  hours: {
    weekdays: "", // e.g. "Mon-Sat, 9:30 am - 6:30 pm"
    weekend: "", // e.g. "Sunday closed" or "Sunday by appointment"
    responsePromise: "", // e.g. "We call back the same working day."
  },

  // --- Social ---------------------------------------------------------
  social: [
    { label: "Instagram", href: "" }, // TODO(client)
    { label: "Facebook", href: "" }, // TODO(client)
    { label: "YouTube", href: "" }, // TODO(client)
    { label: "LinkedIn", href: "" }, // TODO(client)
  ],

  // --- Headline claims ------------------------------------------------
  /**
   * All four are company-reported figures from the corporate profile.
   * The profile itself notes the 100+ figure is institutional *relationships*,
   * not formal tie-ups. The site wording reflects that distinction.
   */
  stats: [
    { value: "5,000+", label: "students counselled" },
    { value: "2,000+", label: "admissions supported" },
    { value: "100+", label: "college relationships" },
    { value: "500+", label: "channel partners" },
  ],

  /**
   * Vision, mission and values.
   *
   * The wording below is the corporate profile's (section 9), which is the
   * formal document. The brand identity notes carry looser variants, including
   * one global vision ("across India and globally") that contradicts the
   * profile's domestic-only description of the business.
   * TODO(client): confirm domestic-only, or international too.
   */
  brand: {
    vision:
      "To become one of India's trusted domestic education admission and career guidance organisations.",
    mission:
      "To make quality education accessible by connecting students with suitable educational institutions through transparent counselling, professional admission assistance and strong institutional partnerships.",
    /** The mission broken into the five commitments the brand notes list. */
    missionPoints: [
      "Provide transparent admission guidance.",
      "Connect students with suitable colleges.",
      "Build trusted college partnerships.",
      "Support students throughout the admission process.",
      "Create opportunities through a strong partner network.",
    ],
    values: [
      "Trust",
      "Transparency",
      "Commitment",
      "Student satisfaction",
      "Professionalism",
      "Long-term relationships",
    ],
  },

  // --- Operational ----------------------------------------------------
  admissionSession: "2027",
  cities: ["Bengaluru", "Hindupur"],
  /** Three revenue-bearing verticals, from the corporate profile. */
  verticals: [
    "Student counselling and admissions",
    "College and university relationships",
    "Channel partner and sub-consultant network",
  ],
  /**
   * How the business is paid. This is stated plainly on the site because the
   * client's own profile commits to disclosing it.
   */
  revenueModel: {
    summary:
      "Institutional commissions for eligible admissions, plus service fees for selected paid services.",
    firstConsultFree: true,
  },
  partnerPortal: {
    enabled: false, // TODO(client): is there a sub-consultant login portal?
    name: "",
    href: "",
  },

  // --- Integrations (keys go in .env.local, never in this file) -------
  integrations: {
    enquiryWebhook: "process.env.ENQUIRY_WEBHOOK_URL", // TODO(client): CRM, sheet or email relay
    analyticsId: "process.env.NEXT_PUBLIC_ANALYTICS_ID", // TODO(client): GA4 property
    whatsappBusiness: false, // TODO(client): official WhatsApp Business API?
  },
} as const;

export type Site = typeof site;

/** Primary navigation. Labels are user-facing; keep them short and plain. */
export const primaryNav = [
  {
    label: "Colleges",
    href: "/colleges",
    children: [
      { label: "All institutions", href: "/colleges" },
      { label: "Engineering", href: "/colleges?stream=engineering" },
      { label: "Medical and health sciences", href: "/colleges?stream=medical" },
      { label: "Management and MBA", href: "/colleges?stream=management" },
      { label: "Science and commerce", href: "/colleges?stream=science" },
    ],
  },
  {
    label: "Courses",
    href: "/courses",
  },
  {
    label: "Entrance exams",
    href: "/exams",
  },
  {
    label: "Admission year",
    href: "/calendar",
  },
  {
    label: "Fees and funding",
    href: "/fee-structure",
    children: [
      { label: "What college costs", href: "/fee-structure" },
      { label: "Scholarships", href: "/fee-structure#scholarships" },
      { label: "Education loans", href: "/fee-structure#loans" },
    ],
  },
  {
    label: "Partner with us",
    href: "/partners",
  },
  {
    label: "Guides",
    href: "/guides",
  },
] as const;

export const secondaryNav = [
  { label: "About us", href: "/about" },
  { label: "Our services", href: "/services" },
  { label: "Questions", href: "/faq" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
] as const;

export const legalNav = [
  { label: "Privacy notice", href: "/legal/privacy" },
  { label: "Terms of use", href: "/legal/terms" },
  { label: "Cookies", href: "/legal/cookies" },
  { label: "Refund policy", href: "/legal/refunds" },
  { label: "Complaints and grievances", href: "/legal/grievance" },
  { label: "How we list institutions", href: "/legal/methodology" },
  { label: "Disclosures", href: "/legal/disclosures" },
] as const;
