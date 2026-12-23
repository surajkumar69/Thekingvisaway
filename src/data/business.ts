/**
 * CENTRALIZED BUSINESS CONFIGURATION — THE KING VISA WAY
 * Single source of truth for ALL contact details, office locations,
 * phone numbers, WhatsApp integrations, emails, hours, and social links.
 * DO NOT alter any digit, email, or address.
 */

export interface OfficeLocation {
  id: "canada" | "ludhiana" | "chandigarh";
  role: string;
  title: string;
  shortLabel: string;
  country: string;
  addressLines: string[];
  fullAddress: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappNumber: string; // digits only for wa.me
  email: string;
  emailHref: string;
  mapEmbedUrl: string;
  mapLinkUrl: string;
  hours: string;
}

export const SITE_META = {
  businessName: "THE KING VISA WAY",
  displayName: "The King Visa Way",
  domain: "https://thekingvisaway.com",
  tagline: "YOUR GLOBAL VISA CONSULTANCY PARTNER",
  hours: "Monday – Saturday | 10:00 AM – 6:00 PM",
  hoursDays: "Monday – Saturday",
  hoursTime: "10:00 AM – 6:00 PM",
  combinedPhonesDisplay: "+1 825-773-2513, +91 86997 37035",
  primaryWhatsappNumber: "918699737035", // Matches live site Click-to-Chat widget
  canadaWhatsappNumber: "18257732513",
  instagramUrl: "https://www.instagram.com/the_kingvisaway",
  instagramReelUrl: "https://www.instagram.com/reel/DbkOw5pzQxu/",
  youtubeChannelUrl: "https://www.youtube.com/@ThekingVisaway",
  logoPath: "/images/brand/logo.png",
  copyright: "© 2023–2026 The King Visa Way. All Rights Reserved.",
  originalCredit: "Originally Designed by ASWEBWORKS LLP",
} as const;

export const OFFICES: OfficeLocation[] = [
  {
    id: "canada",
    role: "Head Office – Canada",
    title: "Head Office",
    shortLabel: "Edmonton, Canada",
    country: "Canada",
    addressLines: [
      "6742 75 Street NW,",
      "Edmonton, AB T6E 6T9,",
      "Canada",
    ],
    fullAddress: "6742 75 Street NW, Edmonton, AB T6E 6T9, Canada",
    phoneDisplay: "+1 825-773-2513",
    phoneHref: "tel:+18257732513",
    whatsappNumber: "18257732513",
    email: "info@thekingvisawaycanada.com",
    emailHref: "mailto:info@thekingvisawaycanada.com",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=6742%2075%20Street%20NW%2C%20Edmonton%2C%20AB%20T6E%206T9%2C%20Canada&t=m&z=13&output=embed&iwloc=near",
    mapLinkUrl:
      "https://www.google.com/maps/search/?api=1&query=6742+75+Street+NW+Edmonton+AB+T6E+6T9+Canada",
    hours: "Monday – Saturday | 10:00 AM – 6:00 PM",
  },
  {
    id: "ludhiana",
    role: "Branch Office – Ludhiana, India",
    title: "Branch Office — Ludhiana",
    shortLabel: "Ludhiana, India",
    country: "India",
    addressLines: [
      "Chandan Tower, 1st Floor, B-20,",
      "Near Imperial Hotel, Pakhowal Road,",
      "Ludhiana, Punjab, India.",
    ],
    fullAddress:
      "Chandan Tower, 1st Floor, B-20, Near Imperial Hotel, Pakhowal Road, Ludhiana, Punjab, India.",
    phoneDisplay: "+91 86997 37035",
    phoneHref: "tel:+918699737035",
    whatsappNumber: "918699737035",
    email: "info@thekingvisaway.com",
    emailHref: "mailto:info@thekingvisaway.com",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Chandan%20Tower%2C%20Pakhowal%20Road%2C%20Ludhiana%2C%20Punjab%2C%20India&t=m&z=14&output=embed&iwloc=near",
    mapLinkUrl:
      "https://www.google.com/maps/search/?api=1&query=Chandan+Tower+Pakhowal+Road+Ludhiana+Punjab+India",
    hours: "Monday – Saturday | 10:00 AM – 6:00 PM",
  },
  {
    id: "chandigarh",
    role: "Branch Office – Chandigarh, India",
    title: "Branch Office — Chandigarh",
    shortLabel: "Chandigarh, India",
    country: "India",
    addressLines: [
      "SCO 364-365-366,",
      "Workaholics Workzone,",
      "4th Floor, Chandigarh 34 Sector A.",
    ],
    fullAddress:
      "SCO 364-365-366, Workaholics Workzone, 4th Floor, Chandigarh 34 Sector A.",
    phoneDisplay: "+91 86997 37035",
    phoneHref: "tel:+918699737035",
    whatsappNumber: "918699737035",
    email: "info@thekingvisaway.com",
    emailHref: "mailto:info@thekingvisaway.com",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=SCO%20364-365-366%2C%20Sector%2034A%2C%20Chandigarh%2C%20India&t=m&z=14&output=embed&iwloc=near",
    mapLinkUrl:
      "https://www.google.com/maps/search/?api=1&query=SCO+364-365-366+Sector+34A+Chandigarh+India",
    hours: "Monday – Saturday | 10:00 AM – 6:00 PM",
  },
];

export function buildWhatsAppUrl(
  message: string,
  officeId: OfficeLocation["id"] = "ludhiana"
): string {
  const number =
    officeId === "canada"
      ? SITE_META.canadaWhatsappNumber
      : SITE_META.primaryWhatsappNumber;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export const DISCLAIMERS = {
  services: "Disclaimer:- We provide guidance and documentation assistance only.",
  career: "We do not provide job guarantees or placements.",
  countries:
    "All country information is for general awareness only and may change as per immigration rules.",
  government:
    "We are an independent consultancy and are not affiliated with any government authority.",
  valuesAffiliation:
    "We do not claim affiliation with any embassy or government authority.",
  visaSuccess:
    "Visa decisions are made solely by the relevant immigration authorities. Previous visa grants do not guarantee future approvals.",
} as const;
