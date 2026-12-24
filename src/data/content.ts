import { DISCLAIMERS } from "./business";

/**
 * MONTHLY VISA-STAMPED STATISTICS & KEY COUNTERS
 * Preserved verbatim from https://thekingvisaway.com/
 */
export const MONTHLY_VISA_STATS = [
  { label: "143 Visa Stamped in September 2026 till now", count: 143, period: "Sep 2026*" },
  { label: "218 Visa Stamped in August 2026", count: 218, period: "Aug 2026" },
  { label: "190 Visa Stamped in July 2026", count: 190, period: "Jul 2026" },
  { label: "224 Visa Stamped in June 2026", count: 224, period: "Jun 2026" },
  { label: "195 Visa Stamped in May 2026", count: 195, period: "May 2026" },
  { label: "216 Visa Stamped in April 2026", count: 216, period: "Apr 2026" },
  { label: "142 Visa Stamped in March 2026", count: 142, period: "Mar 2026" },
  { label: "180 Visa Stamped in February 2026", count: 180, period: "Feb 2026" },
  { label: "203 Visa Stamped in January 2026", count: 203, period: "Jan 2026" },
  { label: "1998 Visas Stamped in 2025", count: 1998, period: "2025 Total", highlight: true },
];

export const KEY_COUNTERS = [
  { value: 500, suffix: "+", label: "Visa Consultations" },
  { value: 1000, suffix: "+", label: "Profiles Assisted" },
  { value: 8, suffix: "+", label: "Years of Experience" },
  { value: 1998, suffix: "", label: "Visas Stamped in 2025" },
];

/**
 * HERO & ABOUT CONTENT
 * Integrates both original live website content and the new brief content.
 */
export const HERO_CONTENT = {
  eyebrow: "YOUR GLOBAL VISA CONSULTANCY PARTNER",
  headline: "Your Global Journey Starts Here.",
  subheadline:
    "Explore the world with confidence. Get professional guidance for your international visa applications, documentation and travel plans.",
  originalTagline: "Honest and Transparent Visa Guidance Services",
  primaryCta: { label: "BOOK A CONSULTATION", href: "/contact#consultation-form" },
  secondaryCta: { label: "EXPLORE DESTINATIONS", href: "/destinations" },
};

export const ABOUT_CONTENT = {
  introShort:
    "The King Visa Way is a professional visa guidance consultancy committed to honest, transparent, and ethical immigration assistance. We assist clients with proper information, documentation support, and application guidance for different visa categories. Our focus is to guide applicants clearly so they can make informed decisions about their visa applications.",
  introFull:
    "The King Visa Way is committed to providing ethical, honest, and client-focused visa guidance. As a growing consultancy, we believe in transparency and clear communication with our clients. We help applicants understand visa requirements, documentation needs, and application processes according to current immigration guidelines.",
  expertiseTitle: "Your Global Ambitions, Our Dedicated Guidance",
  expertiseBody:
    "We bring together international opportunities and personalised visa guidance to make your journey abroad simpler. Whether you’re planning to study, work, or explore new possibilities overseas, our dedicated team is here to guide you through every step with clarity, care, and confidence.",
  expertiseTagline: "Trusted Visa Guidance",
  mission:
    "Our mission is to give the right advice to our clients — far from false promises, and to make the visa process smooth and stress-free.",
  values: [
    {
      title: "Honesty & Transparency",
      description:
        "Clear, realistic eligibility guidance and upfront process information at every stage.",
    },
    {
      title: "Clear Guidance Without False Promises",
      description:
        "We tell applicants honestly what is possible and what is not — no fake guarantees or misleading claims.",
    },
    {
      title: "Client Satisfaction",
      description:
        "Dedicated, responsive communication tailored to each applicant's unique profile and destination.",
    },
    {
      title: "Independent & Ethical Advisory",
      description: DISCLAIMERS.valuesAffiliation,
    },
  ],
  aboutPageSpecialties: [
    "Visitor Visa",
    "Tourist Visa",
    "Study Visa",
    "Spouse Visa",
    "Travel Services",
  ],
};

/**
 * SERVICES — Preserves ALL 5 original /services/ items, ALL 5 homepage categories,
 * AND all 6 additional visa service categories from the redesign brief.
 */
export interface ServiceItem {
  id: string;
  title: string;
  homepageLabel: string;
  description: string;
  extendedDescription: string;
  icon: "plane" | "users" | "graduation-cap" | "briefcase" | "heart" | "file-check" | "clock";
  highlights: string[];
  disclaimer?: string;
  group: "core" | "extended";
}

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: "tourist-visa",
    title: "Tourist Visa",
    homepageLabel: "Tourist Visa Guidance",
    description:
      "Guidance for individuals planning short-term leisure travel abroad, including documentation checklist and application overview.",
    extendedDescription:
      "From itinerary structuring and financial readiness to clear embassy documentation checklists, we help leisure travellers prepare accurate tourist visa applications.",
    icon: "plane",
    highlights: ["Documentation checklist", "Application overview", "Travel itinerary guidance"],
    group: "core",
  },
  {
    id: "visitor-visa",
    title: "Visitor Visa",
    homepageLabel: "Visitor Visa Assistance",
    description:
      "Assistance for personal or family visits, with clear guidance on financial and supporting documents.",
    extendedDescription:
      "Whether visiting family, attending a milestone celebration, or exploring a new country from abroad, we guide applicants step by step on invitation letters, funds, and supporting records.",
    icon: "users",
    highlights: ["Financial document review", "Invitation & host letter guidance", "Profile assessment"],
    group: "core",
  },
  {
    id: "study-visa",
    title: "Study Visa",
    homepageLabel: "Study Visa Guidance",
    description:
      "Student visa guidance including country information, documentation checklist, and application process overview.",
    extendedDescription:
      "Structured advisory for international students planning academic journeys to Australia, Canada, the UK, New Zealand, and Europe with complete clarity on documentation requirements.",
    icon: "graduation-cap",
    highlights: ["Country requirement briefings", "Academic & financial checklist", "Application process overview"],
    group: "core",
  },
  {
    id: "family-visa",
    title: "Family Visa",
    homepageLabel: "Family Visa Guidance",
    description:
      "Guidance for spouse and dependent visas, including relationship documentation support.",
    extendedDescription:
      "Thoughtful, thorough documentation support for spouse, partner, and dependent visa pathways so families can prepare complete, organized evidence files.",
    icon: "heart",
    highlights: ["Spouse & dependent guidance", "Relationship evidence support", "Clear submission checklist"],
    group: "core",
  },
  {
    id: "career-assistance",
    title: "Career Assistance",
    homepageLabel: "Work-Related Career Assistance",
    description:
      "Basic guidance related to work permits and career-oriented visa options.",
    extendedDescription:
      "Honest, realistic orientation on international work permit pathways and career-focused visa documentation requirements across our supported destinations.",
    icon: "briefcase",
    highlights: ["Work visa pathway orientation", "Eligibility & profile overview", "Documentation guidance"],
    disclaimer: DISCLAIMERS.career,
    group: "core",
  },
];

export const EXTENDED_SERVICES: ServiceItem[] = [
  {
    id: "work-visa-guidance",
    title: "Work Visa Guidance",
    homepageLabel: "Work Visa Guidance",
    description:
      "Clear orientation on work visa categories, eligibility criteria, and supporting application paperwork.",
    extendedDescription:
      "We help professionals understand country-specific work permit structures, required credentials, and compliant documentation checklists without making unrealistic job placement claims.",
    icon: "briefcase",
    highlights: ["Eligibility overview", "Document readiness", "Category comparison"],
    disclaimer: DISCLAIMERS.career,
    group: "extended",
  },
  {
    id: "temporary-activity",
    title: "Temporary Activity",
    homepageLabel: "Temporary Activity",
    description:
      "Guidance for short-term cultural, event, training, sports, or specialized temporary activity visa streams.",
    extendedDescription:
      "Structured documentation assistance for applicants participating in eligible short-term international programs, events, or approved temporary activities.",
    icon: "clock",
    highlights: ["Event & activity documentation", "Short-term timeline planning", "Supporting evidence review"],
    group: "extended",
  },
  {
    id: "documentation",
    title: "Documentation",
    homepageLabel: "Documentation",
    description:
      "Comprehensive checklist preparation, file organization, and application review aligned with current guidelines.",
    extendedDescription:
      "Strong applications begin with accurate, consistent documentation. We help you audit financial proofs, cover letters, travel histories, and supporting forms before lodgement.",
    icon: "file-check",
    highlights: ["Tailored document checklists", "Consistency review", "Cover letter structuring"],
    group: "extended",
  },
];

export const ALL_SERVICE_CATEGORIES = [
  "Visitor Visa",
  "Tourist Visa",
  "Study Visa / Student Visa",
  "Work Visa Guidance / Career Assistance",
  "Temporary Activity",
  "Family / Spouse Visa",
  "Documentation Support",
  "Travel Services",
];

/**
 * HOW WE WORK — 4-Step Consultancy Process
 */
export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Consultation",
    description:
      "Connect with our advisory team by phone, WhatsApp, or in-office to discuss your destination, timeline, and visa goals honestly.",
  },
  {
    number: "02",
    title: "Profile Review",
    description:
      "We carefully assess your background, travel history, education, and financial profile to outline realistic options and requirements.",
  },
  {
    number: "03",
    title: "Documentation",
    description:
      "Receive a tailored checklist and hands-on guidance for preparing accurate, complete, and well-organized supporting documents.",
  },
  {
    number: "04",
    title: "Follow-up",
    description:
      "Stay informed with clear updates, prompt answers to your questions, and dedicated support throughout the application process.",
  },
];

/**
 * DESTINATIONS — Preserves ALL 5 original /countries/ entries verbatim
 * AND adds Dubai, Singapore, Malaysia, and the expanded Schengen Area (29 countries).
 */
export interface DestinationItem {
  id: string;
  name: string;
  subtitle: string;
  originalDescription: string;
  categories: string[];
  image: string;
  regionTag: string;
  flag: string;
  highlights: string[];
  featuredOriginal: boolean;
}

export const DESTINATIONS: DestinationItem[] = [
  {
    id: "australia",
    name: "Australia",
    subtitle: "Coastal cities, education & vibrant lifestyle",
    originalDescription:
      "Student and visitor visa information with application process overview.",
    categories: ["Student Visa", "Work Visa", "Tourist Visa", "Visitor Visa (Subclass 600)"],
    image: "/images/destinations/australia.jpg",
    regionTag: "Oceania",
    flag: "AU",
    highlights: ["Sydney, Melbourne, Brisbane & Perth", "Subclass 600 Visitor Visa guidance", "Student & Tourist pathways"],
    featuredOriginal: true,
  },
  {
    id: "canada",
    name: "Canada",
    subtitle: "Home to our Edmonton Head Office",
    originalDescription:
      "Basic guidance on study and visitor visas, eligibility overview, and documentation requirements.",
    categories: ["Student Visa", "Work Visa", "Tourist Visa", "Visitor Visa"],
    image: "/images/destinations/canada.jpg",
    regionTag: "North America",
    flag: "CA",
    highlights: ["Edmonton, Toronto & Vancouver", "Head Office support in Alberta", "Study & Visitor guidance"],
    featuredOriginal: true,
  },
  {
    id: "united-kingdom",
    name: "United Kingdom",
    subtitle: "Historic culture & global universities",
    originalDescription:
      "Information on study, tourist, and visitor visa requirements and documentation.",
    categories: ["Study Visa", "Tourist Visa", "Visitor Visa"],
    image: "/images/destinations/uk.jpg",
    regionTag: "Europe",
    flag: "GB",
    highlights: ["London, Manchester & Edinburgh", "Standard Visitor & Study guidance", "Financial documentation review"],
    featuredOriginal: true,
  },
  {
    id: "new-zealand",
    name: "New Zealand",
    subtitle: "Alpine landscapes & welcoming communities",
    originalDescription:
      "Information on study and visitor visas, including general eligibility guidance.",
    categories: ["Student Visa", "Work Visa", "Tourist Visa", "Visitor Visa"],
    image: "/images/destinations/new-zealand.jpg",
    regionTag: "Oceania",
    flag: "NZ",
    highlights: ["Auckland, Wellington & Queenstown", "Visitor & Study eligibility overview", "Step-by-step documentation"],
    featuredOriginal: true,
  },
  {
    id: "schengen-area",
    name: "Schengen Area (Europe)",
    subtitle: "29 European countries on a single journey",
    originalDescription:
      "Tourist, visitor, and short-term visa information for European countries.",
    categories: ["Tourist Visa", "Visitor Visa", "Short-Term Schengen Visa"],
    image: "/images/destinations/schengen.jpg",
    regionTag: "29 Countries",
    flag: "EU",
    highlights: ["All 29 Schengen member nations", "Itinerary & insurance checklists", "Short-stay Type C overview"],
    featuredOriginal: true,
  },
  {
    id: "dubai",
    name: "Dubai (UAE)",
    subtitle: "Global hub for business & luxury travel",
    originalDescription:
      "Short-term tourist and visitor visa guidance for travel to Dubai and the United Arab Emirates.",
    categories: ["Tourist Visa", "Visitor Visa"],
    image: "/images/destinations/dubai.jpg",
    regionTag: "Middle East",
    flag: "AE",
    highlights: ["30 & 60-day tourist visa guidance", "Family & leisure travel plans", "Clear document checklist"],
    featuredOriginal: false,
  },
  {
    id: "singapore",
    name: "Singapore",
    subtitle: "Modern garden city & Asia's premier gateway",
    originalDescription:
      "Tourist and visitor visa documentation support and application guidance for Singapore.",
    categories: ["Tourist Visa", "Visitor Visa"],
    image: "/images/destinations/singapore.jpg",
    regionTag: "Southeast Asia",
    flag: "SG",
    highlights: ["Short-term leisure & family visits", "Clean application documentation", "Fast advisory turnaround"],
    featuredOriginal: false,
  },
  {
    id: "malaysia",
    name: "Malaysia",
    subtitle: "Vibrant heritage, towers & tropical escapes",
    originalDescription:
      "Tourist and visitor visa guidance including entry requirements and travel documentation checklists.",
    categories: ["Tourist Visa", "Visitor Visa"],
    image: "/images/destinations/malaysia.jpg",
    regionTag: "Southeast Asia",
    flag: "MY",
    highlights: ["Kuala Lumpur, Penang & Langkawi", "Entry & eVisa requirement overview", "Complete checklist guidance"],
    featuredOriginal: false,
  },
];

/**
 * AUSTRALIA LIFESTYLE SECTION
 */
export const AUSTRALIA_LIFESTYLE = [
  {
    title: "City & Coastal Living",
    description:
      "Seamless balance between world-class skylines like Sydney Harbour and sun-drenched coastal boardwalks moments away.",
    image: "/images/lifestyle/australia-coast.jpg",
  },
  {
    title: "Outdoor Lifestyle",
    description:
      "From the Great Ocean Road and surf beaches to national parks, outdoor living is woven into every season.",
    image: "/images/lifestyle/australia-outdoor.jpg",
  },
  {
    title: "Multicultural Cities",
    description:
      "Diverse, welcoming communities, global cuisine, renowned universities, and thriving arts districts across every state.",
    image: "/images/lifestyle/australia-city.jpg",
  },
];

/**
 * FAQS — VERBATIM FROM https://thekingvisaway.com/faq/
 */
export const FAQS = [
  {
    id: "guarantee",
    question: "Do you guarantee visa approval?",
    answer:
      "No. Visa approval or refusal is decided by the respective embassy only.",
  },
  {
    id: "government",
    question: "Are you government approved?",
    answer:
      "We are an independent consultancy and are not affiliated with any government authority.",
  },
  {
    id: "documentation",
    question: "Do you help with documentation?",
    answer:
      "Yes, we guide clients regarding required documents and application procedures.",
  },
  {
    id: "fees",
    question: "Do you charge consultation fees?",
    answer:
      "Any applicable fees are discussed clearly before proceeding.",
  },
  {
    id: "travel-history",
    question: "Can I apply without travel history?",
    answer:
      "Eligibility depends on individual profile and visa category.",
  },
];

/**
 * REAL YOUTUBE VIDEOS FROM https://www.youtube.com/@ThekingVisaway
 * Embedded directly on https://thekingvisaway.com/
 */
export const YOUTUBE_VIDEOS = [
  {
    id: "_A1NYs6oS3M",
    title: "Another dream turned into reality! Huge congratulations to Trivneet Kaur",
    tag: "Success Story",
    url: "https://www.youtube.com/watch?v=_A1NYs6oS3M",
  },
  {
    id: "r_6UeWBPhzc",
    title: "Malta to Australia Visa Success Story — Congratulations to our client!",
    tag: "Malta to Australia",
    url: "https://www.youtube.com/watch?v=r_6UeWBPhzc",
  },
  {
    id: "u-i8DT6lL5o",
    title: "DREAM BIG, ACHIEVE BIGGER! Another success story has arrived!",
    tag: "Client Journey",
    url: "https://www.youtube.com/watch?v=u-i8DT6lL5o",
  },
];

/**
 * ANONYMIZED VISA SUCCESS STORIES — "Turning Visa Dreams Into Reality"
 * ZERO personal information: no passport numbers, DOBs, grant numbers,
 * application IDs, MRZ lines, QR codes, or transaction references.
 */
export interface SuccessStory {
  id: string;
  destination: string;
  countryCode: string;
  category: string;
  subclass?: string;
  applicantOrigin: string;
  status: "Visa Granted" | "Approved";
  summary: string;
  year: string;
  image: string;
  tag: string;
}

export interface AustraliaGrantCase {
  id: string;
  caseLabel: string;
  applicantName: string;
  country: "Australia";
  visaCategory: string;
  subclass: string;
  stream: string;
  status: "VISA GRANTED";
  grantDate: string;
  image: string;
  documentImage: string;
  locationCaption: string;
  documentRedactedNotice: string;
}

/**
 * 3 NEW RECENT AUSTRALIA VISITOR VISA (SUBCLASS 600) GRANTS
 * Added in addition to all existing ANONYMIZED_SUCCESS_STORIES.
 * Client names included per explicit user instruction.
 * ZERO DOBs, passport numbers, application IDs, visa grant numbers,
 * or transaction reference numbers are published.
 */
export const RECENT_AUSTRALIA_GRANTS: AustraliaGrantCase[] = [
  {
    id: "au-600-grant-case-3",
    caseLabel: "Case 01",
    applicantName: "Jivenjot KAUR",
    country: "Australia",
    visaCategory: "Visitor Visa",
    subclass: "Subclass 600",
    stream: "Tourist Stream",
    status: "VISA GRANTED",
    grantDate: "23 December 2026",
    image: "/images/lifestyle/australia-outdoor.jpg",
    documentImage: "/images/gallery/latest-au/jivenjot-kaur.jpg",
    locationCaption: "Great Ocean Road, Victoria",
    documentRedactedNotice:
      "DOB, passport number, application ID, transaction reference & grant number redacted for privacy.",
  },
  {
    id: "au-600-grant-case-1",
    caseLabel: "Case 02",
    applicantName: "Hardeep Singh MAND",
    country: "Australia",
    visaCategory: "Visitor Visa",
    subclass: "Subclass 600",
    stream: "Tourist Stream",
    status: "VISA GRANTED",
    grantDate: "20 December 2026",
    image: "/images/destinations/australia.jpg",
    documentImage: "/images/gallery/latest-au/hardeep-singh-mand.jpg",
    locationCaption: "Sydney Harbour, Australia",
    documentRedactedNotice:
      "DOB, passport number, application ID, transaction reference & grant number redacted for privacy.",
  },
  {
    id: "au-600-grant-case-2",
    caseLabel: "Case 03",
    applicantName: "Gurleen KAUR",
    country: "Australia",
    visaCategory: "Visitor Visa",
    subclass: "Subclass 600",
    stream: "Tourist Stream",
    status: "VISA GRANTED",
    grantDate: "20 December 2026",
    image: "/images/lifestyle/australia-coast.jpg",
    documentImage: "/images/gallery/latest-au/gurleen-kaur.jpg",
    locationCaption: "Australian Coastline",
    documentRedactedNotice:
      "DOB, passport number, application ID, transaction reference & grant number redacted for privacy.",
  },
];

/**
 * LATEST PPR (PASSPORT REQUEST) ARCHIVE METADATA
 * Strictly SEPARATE from Visitor Visa grants.
 * Live audit verified 148 items on https://thekingvisaway.com/recent-ppr/.
 * Raw unredacted scans are intentionally withheld from public git/web hosting
 * until client-permitted, redacted copies are supplied (zero fake documents).
 */
export interface PprRecord {
  id: string;
  label: string;
  documentType: string;
  destination: string;
  monthLabel: string;
  archiveRef: string;
  note: string;
  image?: string; // Set when redacted client-approved scan is uploaded to public/images/ppr/
}

export const LATEST_PPR_ARCHIVE_STATS = {
  totalLiveItems: 148,
  homepageRecentVisaItems: 25,
  sourceUrl: "https://thekingvisaway.com/recent-ppr/",
};

export const LATEST_PPR_RECORDS: PprRecord[] = [
  {
    id: "ppr-slot-1",
    label: "PPR Archive Batch — September 2026",
    documentType: "Passport Request (PPR)",
    destination: "Schengen & International Desk",
    monthLabel: "Sep 2026",
    archiveRef: "Live Archive · Redaction Pending",
    note: "Verified entry in the original recent-ppr archive. Public scan withheld until personal data (passport number, DOB, application ID & MRZ) is redacted.",
  },
  {
    id: "ppr-slot-2",
    label: "PPR Archive Batch — August 2026",
    documentType: "Passport Request (PPR)",
    destination: "Europe & Global Travel",
    monthLabel: "Aug 2026",
    archiveRef: "Live Archive · Redaction Pending",
    note: "Verified entry in the original recent-ppr archive. Upload client-approved redacted scan to public/images/ppr/ to display directly.",
  },
  {
    id: "ppr-slot-3",
    label: "PPR Archive Batch — July 2026",
    documentType: "Passport Request (PPR)",
    destination: "Canada & International Desk",
    monthLabel: "Jul 2026",
    archiveRef: "Live Archive · Redaction Pending",
    note: "Separate from Visitor Visa grants. Kept strictly as Passport Request archive records per immigration documentation rules.",
  },
  {
    id: "ppr-slot-4",
    label: "PPR Archive Batch — June 2026",
    documentType: "Passport Request (PPR)",
    destination: "Global Advisory Network",
    monthLabel: "Jun 2026",
    archiveRef: "Live Archive · Redaction Pending",
    note: "Verified entry from the original website archive (148 total files audited). No fake documents or unredacted PII published.",
  },
  {
    id: "ppr-slot-5",
    label: "PPR Archive Batch — May 2026",
    documentType: "Passport Request (PPR)",
    destination: "International Travel Stream",
    monthLabel: "May 2026",
    archiveRef: "Live Archive · Redaction Pending",
    note: "Redacted upload slot ready for client-approved Passport Request letter.",
  },
];

export const ANONYMIZED_SUCCESS_STORIES: SuccessStory[] = [
  {
    id: "au-visitor-cyprus-1",
    destination: "Australia",
    countryCode: "AU",
    category: "Visitor Visa",
    subclass: "Subclass 600",
    applicantOrigin: "International Student in Cyprus",
    status: "Visa Granted",
    summary:
      "Structured documentation checklist and transparent guidance for an Australian Visitor Visa (Subclass 600) application filed from abroad.",
    year: "2026",
    image: "/images/destinations/australia.jpg",
    tag: "Tourist Stream",
  },
  {
    id: "au-visitor-nz",
    destination: "Australia",
    countryCode: "AU",
    category: "Visitor Visa",
    subclass: "Subclass 600",
    applicantOrigin: "Applicant Based in New Zealand",
    status: "Visa Granted",
    summary:
      "End-to-end profile review and clear application guidance supporting a smooth trans-Tasman visit to Australia.",
    year: "2026",
    image: "/images/lifestyle/australia-coast.jpg",
    tag: "Short-Term Visit",
  },
  {
    id: "schengen-italy-cyprus",
    destination: "Italy (Schengen Area)",
    countryCode: "IT",
    category: "Short-Term Schengen Visa",
    subclass: "Type C — Multi-Entry",
    applicantOrigin: "Applicant in Cyprus",
    status: "Approved",
    summary:
      "Anonymized reference celebrating a completed Schengen travel itinerary, supporting document review, and short-term multi-entry approval.",
    year: "2026",
    image: "/images/destinations/schengen.jpg",
    tag: "Europe Travel",
  },
  {
    id: "schengen-croatia-india",
    destination: "Croatia (Schengen Area)",
    countryCode: "HR",
    category: "Tourist Visa",
    subclass: "Type C — Short Stay",
    applicantOrigin: "Applicant from South Asia",
    status: "Approved",
    summary:
      "Guided travel documentation, accommodation verification checklist, and embassy submission preparation for Croatia.",
    year: "2026",
    image: "/images/destinations/uk.jpg",
    tag: "Schengen Tourism",
  },
  {
    id: "au-visitor-malta",
    destination: "Australia",
    countryCode: "AU",
    category: "Visitor Visa",
    subclass: "Subclass 600",
    applicantOrigin: "Student Applicant in Malta",
    status: "Visa Granted",
    summary:
      "Clear communication and step-by-step financial and supporting paperwork guidance for an applicant applying from Malta.",
    year: "2026",
    image: "/images/lifestyle/australia-city.jpg",
    tag: "Malta → Australia",
  },
  {
    id: "canada-visitor-global",
    destination: "Canada",
    countryCode: "CA",
    category: "Visitor Visa",
    applicantOrigin: "International Client Profile",
    status: "Approved",
    summary:
      "Comprehensive eligibility assessment and documentation organization coordinated with our international advisory standards.",
    year: "2025",
    image: "/images/destinations/canada.jpg",
    tag: "North America",
  },
];

/**
 * PARTNER & ASSOCIATION LOGOS
 * Exact 5 logos visible in the live website carousel screenshots:
 * - CSP (Canada Specialist Program)
 * - IDP (approved partner)
 * - ESRA (volunteering together for the community)
 * - IFCCI (Indo-French Chamber of Commerce & Industry)
 * - NCTE (National Council of Teachers of English)
 *   Note: Prompt text wrote "NCHE", while both uploaded screenshots clearly show "NCTE".
 */
export const PARTNER_LOGOS = [
  {
    id: "csp",
    name: "CSP",
    subtitle: "Canada Specialist Program",
    caption: "Canada Specialist Approved From Canada Government",
  },
  {
    id: "idp",
    name: "IDP",
    subtitle: "Approved Partner",
    caption: "idp approved partner",
  },
  {
    id: "esra",
    name: "ESRA",
    subtitle: "Community Volunteering",
    caption: "Volunteering together for the community",
  },
  {
    id: "ifcci",
    name: "IFCCI",
    subtitle: "Indo-French Chamber of Commerce & Industry",
    caption: "Indo-French Chamber of Commerce & Industry",
  },
  {
    id: "ncte",
    name: "NCTE",
    subtitle: "National Council of Teachers of English",
    caption: "National Council of Teachers of English",
  },
];
