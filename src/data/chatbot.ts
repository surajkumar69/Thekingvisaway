/**
 * 100% STATIC DECISION-TREE CHATBOT DATA — NO AI, NO API, NO BACKEND
 * Uses real centralized business data from src/data/business.ts and content.ts.
 */
import { DISCLAIMERS, OFFICES, SITE_META, buildWhatsAppUrl, type OfficeLocation } from "./business";
import { CORE_SERVICES, DESTINATIONS, EXTENDED_SERVICES, FAQS } from "./content";

export interface ChatOption {
  label: string;
  action: "node" | "country" | "category" | "whatsapp" | "route";
  value: string;
  variant?: "default" | "whatsapp" | "primary";
}

export interface ChatNode {
  id: string;
  text: string;
  bullets?: string[];
  disclaimer?: string;
  options: ChatOption[];
  whatsappOffice?: OfficeLocation["id"];
  whatsappPrefill?: string;
}

export const SUGGESTED_QUESTIONS: { label: string; nodeId: string }[] = [
  { label: "Which visa services do you provide?", nodeId: "services" },
  { label: "Do you assist with Australia visas?", nodeId: "australia" },
  { label: "Do you provide Canada visa guidance?", nodeId: "canada" },
  { label: "What documents are required?", nodeId: "documents" },
  { label: "How can I book a consultation?", nodeId: "booking" },
  { label: "Where are your offices located?", nodeId: "offices" },
];

export const CHAT_NODES: Record<string, ChatNode> = {
  welcome: {
    id: "welcome",
    text: "Welcome to The King Visa Way! I am your quick guide for visa services, destinations, documents, and office details. Choose a question or option below:",
    options: [
      { label: "Which visa services do you provide?", action: "node", value: "services" },
      { label: "Do you assist with Australia visas?", action: "node", value: "australia" },
      { label: "Do you provide Canada visa guidance?", action: "node", value: "canada" },
      { label: "What documents are required?", action: "node", value: "documents" },
      { label: "How can I book a consultation?", action: "node", value: "booking" },
      { label: "Where are your offices located?", action: "node", value: "offices" },
      { label: "Explore Countries", action: "node", value: "pick-country", variant: "primary" },
      { label: "Select Visa Category", action: "node", value: "pick-category", variant: "primary" },
    ],
  },

  services: {
    id: "services",
    text: "We provide honest, transparent visa guidance and documentation assistance across these core and extended streams:",
    bullets: [
      ...CORE_SERVICES.map((s) => `${s.homepageLabel}`),
      ...EXTENDED_SERVICES.map((s) => `${s.title}`),
    ],
    disclaimer: `${DISCLAIMERS.services} ${DISCLAIMERS.career}`,
    options: [
      { label: "Select a Visa Category", action: "node", value: "pick-category", variant: "primary" },
      { label: "Explore Countries", action: "node", value: "pick-country" },
      { label: "View Services Page", action: "route", value: "/services" },
      { label: "Talk on WhatsApp", action: "whatsapp", value: "general", variant: "whatsapp" },
    ],
  },

  australia: {
    id: "australia",
    text: "Yes! We provide dedicated Australia visa guidance — including Student Visa, Work Visa orientation, Tourist Visa, and Visitor Visa (Subclass 600 — Tourist Stream) documentation checklists and application support.",
    bullets: [
      "Student Visa & Visitor Visa (Subclass 600) guidance",
      "Recent December 2026 Subclass 600 grants (20 Dec & 23 Dec 2026)",
      "Financial, travel itinerary & supporting document review",
    ],
    disclaimer: DISCLAIMERS.visaSuccess,
    whatsappOffice: "ludhiana",
    whatsappPrefill: "Hello The King Visa Way, I would like guidance for an Australia Visa (Subclass 600 / Study / Tourist).",
    options: [
      { label: "Enquire for Australia on WhatsApp", action: "whatsapp", value: "australia", variant: "whatsapp" },
      { label: "View Success Stories", action: "route", value: "/success-stories" },
      { label: "What documents are required?", action: "node", value: "documents" },
      { label: "Main Menu", action: "node", value: "welcome" },
    ],
  },

  canada: {
    id: "canada",
    text: "Yes! Our Head Office is located in Edmonton, Alberta, Canada. We provide clear guidance on Canada study and visitor visas, eligibility overviews, and documentation checklists.",
    bullets: [
      "Head Office: 6742 75 Street NW, Edmonton, AB T6E 6T9, Canada",
      "Canada Direct Phone / WhatsApp: +1 825-773-2513",
      "Email: info@thekingvisawaycanada.com",
    ],
    disclaimer: DISCLAIMERS.countries,
    whatsappOffice: "canada",
    whatsappPrefill: "Hello The King Visa Way Canada Head Office, I would like guidance for a Canada visa application.",
    options: [
      { label: "WhatsApp Canada Head Office", action: "whatsapp", value: "canada", variant: "whatsapp" },
      { label: "WhatsApp India Desk", action: "whatsapp", value: "general", variant: "whatsapp" },
      { label: "What documents are required?", action: "node", value: "documents" },
      { label: "Main Menu", action: "node", value: "welcome" },
    ],
  },

  documents: {
    id: "documents",
    text: "Exact documents vary by destination and visa category, but most applications commonly require:",
    bullets: [
      "Valid passport & passport-size photographs",
      "Financial proof (bank statements, funds, income tax records)",
      "Purpose of travel (itinerary, invitation letter, or admission letter)",
      "Employment, business, or student enrollment documents",
      "Previous travel history records (if available)",
    ],
    disclaimer: "Applying without travel history depends on your individual profile and visa category.",
    whatsappPrefill: "Hello The King Visa Way, please share the document checklist for my target country and visa category.",
    options: [
      { label: "Get Tailored Checklist on WhatsApp", action: "whatsapp", value: "documents", variant: "whatsapp" },
      { label: "Select Country", action: "node", value: "pick-country" },
      { label: "Select Visa Category", action: "node", value: "pick-category" },
      { label: "Main Menu", action: "node", value: "welcome" },
    ],
  },

  booking: {
    id: "booking",
    text: "You can book a consultation in under a minute! Choose any option below:",
    bullets: [
      `Business Hours: ${SITE_META.hours}`,
      `Canada HQ: ${OFFICES[0].phoneDisplay} · ${OFFICES[0].email}`,
      `India (Ludhiana & Chandigarh): ${OFFICES[1].phoneDisplay} · ${OFFICES[1].email}`,
      "Online Consultation Form with pre-filled WhatsApp & Email dispatch",
    ],
    whatsappPrefill: "Hello The King Visa Way, I would like to book a visa consultation.",
    options: [
      { label: "Book via WhatsApp (India)", action: "whatsapp", value: "general", variant: "whatsapp" },
      { label: "Book via WhatsApp (Canada)", action: "whatsapp", value: "canada", variant: "whatsapp" },
      { label: "Open Consultation Form", action: "route", value: "/contact#consultation-form", variant: "primary" },
      { label: "Main Menu", action: "node", value: "welcome" },
    ],
  },

  offices: {
    id: "offices",
    text: `We operate across 3 offices (${SITE_META.hours}):`,
    bullets: OFFICES.map(
      (o) => `${o.role}: ${o.fullAddress} | ${o.phoneDisplay} | ${o.email}`
    ),
    options: [
      { label: "WhatsApp India (LDH / CHD)", action: "whatsapp", value: "general", variant: "whatsapp" },
      { label: "WhatsApp Canada HQ", action: "whatsapp", value: "canada", variant: "whatsapp" },
      { label: "View Maps & Contact Page", action: "route", value: "/contact" },
      { label: "Main Menu", action: "node", value: "welcome" },
    ],
  },

  "pick-country": {
    id: "pick-country",
    text: "Which destination are you planning to visit, study in, or enquire about?",
    options: [
      ...DESTINATIONS.map((d) => ({
        label: d.name.replace(" (Europe)", "").replace(" (UAE)", ""),
        action: "country" as const,
        value: d.id,
      })),
      { label: "← Back to Menu", action: "node", value: "welcome" },
    ],
  },

  "pick-category": {
    id: "pick-category",
    text: "Select a visa category to view our guidance scope:",
    options: [
      ...CORE_SERVICES.map((s) => ({
        label: s.title,
        action: "category" as const,
        value: s.id,
      })),
      ...EXTENDED_SERVICES.map((s) => ({
        label: s.title,
        action: "category" as const,
        value: s.id,
      })),
      { label: "← Back to Menu", action: "node", value: "welcome" },
    ],
  },

  fees: {
    id: "fees",
    text: FAQS.find((f) => f.id === "fees")?.answer || "Any applicable fees are discussed clearly before proceeding.",
    disclaimer: FAQS.find((f) => f.id === "guarantee")?.answer,
    options: [
      { label: "Ask on WhatsApp", action: "whatsapp", value: "general", variant: "whatsapp" },
      { label: "Read All FAQs", action: "route", value: "/faq" },
      { label: "Main Menu", action: "node", value: "welcome" },
    ],
  },

  guarantee: {
    id: "guarantee",
    text: "No. Visa approval or refusal is decided solely by the respective embassy or immigration authority. We are an independent consultancy and do not make false promises.",
    disclaimer: DISCLAIMERS.government,
    options: [
      { label: "Read All FAQs", action: "route", value: "/faq" },
      { label: "Book Honest Consultation", action: "node", value: "booking" },
      { label: "Main Menu", action: "node", value: "welcome" },
    ],
  },
};

export function getCountryReply(countryId: string): ChatNode {
  const dest = DESTINATIONS.find((d) => d.id === countryId);
  if (!dest) return CHAT_NODES["pick-country"];
  const isCanada = dest.id === "canada";
  return {
    id: `country-${dest.id}`,
    text: `${dest.name}: ${dest.originalDescription}`,
    bullets: [
      `Categories: ${dest.categories.join(", ")}`,
      ...dest.highlights,
    ],
    disclaimer: DISCLAIMERS.countries,
    whatsappOffice: isCanada ? "canada" : "ludhiana",
    whatsappPrefill: `Hello The King Visa Way, I would like visa guidance for ${dest.name}.`,
    options: [
      {
        label: `WhatsApp for ${dest.name.replace(" (Europe)", "").replace(" (UAE)", "")}`,
        action: "whatsapp",
        value: isCanada ? "canada" : `country:${dest.name}`,
        variant: "whatsapp",
      },
      { label: "View Destination Guide", action: "route", value: `/destinations#${dest.id}` },
      { label: "Choose Another Country", action: "node", value: "pick-country" },
      { label: "Main Menu", action: "node", value: "welcome" },
    ],
  };
}

export function getCategoryReply(serviceId: string): ChatNode {
  const all = [...CORE_SERVICES, ...EXTENDED_SERVICES];
  const service = all.find((s) => s.id === serviceId);
  if (!service) return CHAT_NODES["pick-category"];
  return {
    id: `cat-${service.id}`,
    text: `${service.homepageLabel}: ${service.description}`,
    bullets: service.highlights,
    disclaimer: service.disclaimer || DISCLAIMERS.services,
    whatsappOffice: "ludhiana",
    whatsappPrefill: `Hello The King Visa Way, I would like guidance regarding ${service.title}.`,
    options: [
      {
        label: `Enquire: ${service.title}`,
        action: "whatsapp",
        value: `category:${service.title}`,
        variant: "whatsapp",
      },
      { label: "Pick a Destination", action: "node", value: "pick-country" },
      { label: "View Services Page", action: "route", value: "/services" },
      { label: "Main Menu", action: "node", value: "welcome" },
    ],
  };
}

/**
 * Pure static keyword matcher — zero AI/API calls.
 */
export function matchStaticQuery(raw: string): ChatNode {
  const q = raw.toLowerCase();
  if (/australia|subclass|600|sydney|melbourne/.test(q)) return CHAT_NODES.australia;
  if (/canada|edmonton|alberta|toronto|vancouver/.test(q)) return CHAT_NODES.canada;
  if (/schengen|europe|france|italy|germany|croatia|malta|spain|portugal/.test(q)) {
    return getCountryReply("schengen-area");
  }
  if (/uk|united kingdom|london|britain/.test(q)) return getCountryReply("united-kingdom");
  if (/new zealand|nz|auckland|queenstown/.test(q)) return getCountryReply("new-zealand");
  if (/dubai|uae/.test(q)) return getCountryReply("dubai");
  if (/singapore/.test(q)) return getCountryReply("singapore");
  if (/malaysia|kuala lumpur/.test(q)) return getCountryReply("malaysia");
  if (/document|checklist|paper|file|bank|travel history/.test(q)) return CHAT_NODES.documents;
  if (/office|address|location|ludhiana|chandigarh|where/.test(q)) return CHAT_NODES.offices;
  if (/book|consult|call|phone|whatsapp|contact|appoint/.test(q)) return CHAT_NODES.booking;
  if (/fee|charge|price|cost|money/.test(q)) return CHAT_NODES.fees;
  if (/guarantee|sure|confirm|government|approved/.test(q)) return CHAT_NODES.guarantee;
  if (/study|student/.test(q)) return getCategoryReply("study-visa");
  if (/tourist/.test(q)) return getCategoryReply("tourist-visa");
  if (/visitor/.test(q)) return getCategoryReply("visitor-visa");
  if (/family|spouse|dependent/.test(q)) return getCategoryReply("family-visa");
  if (/work|job|career/.test(q)) return getCategoryReply("career-assistance");
  if (/service|offer|help/.test(q)) return CHAT_NODES.services;

  return {
    id: "fallback",
    text: "Thanks for your question! This is a quick static guide — for personal assistance tailored to your profile, please connect with our advisory team directly on WhatsApp or pick an option below.",
    options: [
      { label: "Chat on WhatsApp (India)", action: "whatsapp", value: "general", variant: "whatsapp" },
      { label: "Chat on WhatsApp (Canada)", action: "whatsapp", value: "canada", variant: "whatsapp" },
      { label: "Explore Countries", action: "node", value: "pick-country" },
      { label: "Main Menu", action: "node", value: "welcome" },
    ],
  };
}

export function resolveWhatsAppLink(value: string): string {
  if (value === "canada") {
    return buildWhatsAppUrl(
      "Hello The King Visa Way Canada Head Office, I need personal visa assistance.",
      "canada"
    );
  }
  if (value === "australia") {
    return buildWhatsAppUrl(
      "Hello The King Visa Way, I would like guidance for an Australia Visitor / Study / Tourist Visa.",
      "ludhiana"
    );
  }
  if (value === "documents") {
    return buildWhatsAppUrl(
      "Hello The King Visa Way, please share the required document checklist for my visa application.",
      "ludhiana"
    );
  }
  if (value.startsWith("country:")) {
    const name = value.replace("country:", "");
    return buildWhatsAppUrl(
      `Hello The King Visa Way, I would like visa guidance for ${name}.`,
      "ludhiana"
    );
  }
  if (value.startsWith("category:")) {
    const cat = value.replace("category:", "");
    return buildWhatsAppUrl(
      `Hello The King Visa Way, I would like personal assistance regarding ${cat}.`,
      "ludhiana"
    );
  }
  return buildWhatsAppUrl(
    "Hello The King Visa Way, I would like personal assistance with my visa enquiry.",
    "ludhiana"
  );
}
