/**
 * REAL, PRIVACY-REDACTED VISA & PPR GALLERY ASSETS
 * Includes authentic visas uploaded by The King Visa Way and migrated from https://thekingvisaway.com/.
 * Excludes 2026/10/visa.png (which carried a "SPECIMEN DEMO ONLY" stamp).
 * Names, DOBs, passport numbers, sticker/registration numbers, UCI/app IDs, MRZ lines,
 * QR codes, and barcodes are softly blurred for client privacy.
 */

export type VisaCountry =
  | "Australia"
  | "Serbia"
  | "France"
  | "Spain"
  | "Italy"
  | "Croatia"
  | "New Zealand"
  | "United Kingdom"
  | "Canada";

export interface RealGalleryPhoto {
  id: string;
  src: string;
  country: VisaCountry;
  visaTitle: string;
  visaSubtitle: string;
  dateLabel: string;
  dateValue: string;
  title: string;
  category: string;
  type: "sticker" | "grant" | "ppr";
}

export const REAL_VISA_STICKERS: RealGalleryPhoto[] = [
  {
    id: "sticker-13",
    src: "/images/gallery/stickers/visa-sticker-13.jpg",
    country: "Serbia",
    visaTitle: "National Visa (Type D)",
    visaSubtitle: "Work / Employment · Multi-Entry (180 Days)",
    dateLabel: "Issue Date",
    dateValue: "08 December 2026",
    title: "Serbia National Visa (Type D) — Approved",
    category: "Multi-Entry Work Visa · 180 Days",
    type: "sticker",
  },
  {
    id: "sticker-16",
    src: "/images/gallery/stickers/visa-sticker-16.jpg",
    country: "France",
    visaTitle: "Schengen Visa (Type C)",
    visaSubtitle: "Tourist · Multi-Entry (30 Days)",
    dateLabel: "Issue Date",
    dateValue: "14 July 2026",
    title: "France Schengen Visa — Approved",
    category: "Multi-Entry Tourist Visa · Jul 2026",
    type: "sticker",
  },
  {
    id: "sticker-15",
    src: "/images/gallery/stickers/visa-sticker-15.jpg",
    country: "Spain",
    visaTitle: "Schengen Visa (Type C)",
    visaSubtitle: "Short-Stay Estancia · Single Entry (15 Days)",
    dateLabel: "Issue Date",
    dateValue: "08 July 2026",
    title: "Spain Schengen Visa — Approved",
    category: "Short-Stay Visa · Jul 2026",
    type: "sticker",
  },
  {
    id: "sticker-14",
    src: "/images/gallery/stickers/visa-sticker-14.jpg",
    country: "France",
    visaTitle: "Schengen Visa (Type C)",
    visaSubtitle: "Tourist · Multi-Entry (30 Days)",
    dateLabel: "Issue Date",
    dateValue: "15 May 2026",
    title: "France Schengen Visa — Approved",
    category: "Multi-Entry Tourist Visa",
    type: "sticker",
  },
  {
    id: "sticker-12",
    src: "/images/gallery/stickers/visa-sticker-12.jpg",
    country: "France",
    visaTitle: "Schengen Visa (Type C)",
    visaSubtitle: "Tourist · Multi-Entry (15 Days)",
    dateLabel: "Issue Date",
    dateValue: "30 April 2026",
    title: "France Schengen Visa — Approved",
    category: "Multi-Entry Tourist Visa",
    type: "sticker",
  },
  {
    id: "sticker-11",
    src: "/images/gallery/stickers/visa-sticker-11.jpg",
    country: "France",
    visaTitle: "Schengen Visa (Type C)",
    visaSubtitle: "Tourist · Multi-Entry (30 Days)",
    dateLabel: "Issue Date",
    dateValue: "05 March 2026",
    title: "France Schengen Visa — Approved",
    category: "Multi-Entry Tourist Visa",
    type: "sticker",
  },
  {
    id: "sticker-03",
    src: "/images/gallery/stickers/visa-sticker-03.jpg",
    country: "Spain",
    visaTitle: "Schengen Visa (Type C)",
    visaSubtitle: "Short-Stay Estancia · Single Entry (15 Days)",
    dateLabel: "Issue Date",
    dateValue: "02 October 2026",
    title: "Spain Schengen Visa — Approved",
    category: "Short-Term Schengen Visa",
    type: "sticker",
  },
  {
    id: "sticker-07",
    src: "/images/gallery/stickers/visa-sticker-07.jpg",
    country: "France",
    visaTitle: "Schengen Visa (Type C)",
    visaSubtitle: "Tourist · Multi-Entry (30 Days)",
    dateLabel: "Issue Date",
    dateValue: "02 October 2026",
    title: "France Schengen Visa — Approved",
    category: "Tourist Visa",
    type: "sticker",
  },
  {
    id: "sticker-04",
    src: "/images/gallery/stickers/visa-sticker-04.jpg",
    country: "France",
    visaTitle: "Schengen Visa (Type C)",
    visaSubtitle: "Tourist · Multi-Entry (30 Days)",
    dateLabel: "Issue Date",
    dateValue: "23 September 2026",
    title: "France Schengen Visa — Approved",
    category: "Short-Term Visa",
    type: "sticker",
  },
  {
    id: "sticker-06",
    src: "/images/gallery/stickers/visa-sticker-06.jpg",
    country: "France",
    visaTitle: "Schengen Visa (Type C)",
    visaSubtitle: "Tourist · Multi-Entry (15 Days)",
    dateLabel: "Issue Date",
    dateValue: "15 September 2026",
    title: "France Schengen Visa — Approved",
    category: "Multi-Entry Tourist Visa",
    type: "sticker",
  },
  {
    id: "sticker-05",
    src: "/images/gallery/stickers/visa-sticker-05.jpg",
    country: "France",
    visaTitle: "Schengen Visa (Type C)",
    visaSubtitle: "Tourist · Multi-Entry (15 Days)",
    dateLabel: "Issued",
    dateValue: "September 2026",
    title: "France Schengen Visa — Approved",
    category: "Tourist Visa",
    type: "sticker",
  },
  {
    id: "sticker-01",
    src: "/images/gallery/stickers/visa-sticker-01.jpg",
    country: "Italy",
    visaTitle: "Schengen Visa (Type C)",
    visaSubtitle: "Short-Stay · Multi-Entry (30 Days)",
    dateLabel: "Issue Date",
    dateValue: "23 August 2026",
    title: "Italy Schengen Visa — Approved",
    category: "Multi-Entry Visa",
    type: "sticker",
  },
  {
    id: "sticker-02",
    src: "/images/gallery/stickers/visa-sticker-02.jpg",
    country: "Italy",
    visaTitle: "Work Visa (Type D)",
    visaSubtitle: "Lavoro Subordinato · Multi-Entry (90 Days)",
    dateLabel: "Quota Year",
    dateValue: "2026 Approved",
    title: "Italy National Work Visa (Type D) — Approved",
    category: "Work Visa · Type D",
    type: "sticker",
  },
  {
    id: "sticker-08",
    src: "/images/gallery/stickers/visa-sticker-08.jpg",
    country: "Croatia",
    visaTitle: "Short-Stay Visa (HRV)",
    visaSubtitle: "Schengen / Croatia Visa · 30 Days",
    dateLabel: "Valid Until",
    dateValue: "17 December 2026",
    title: "Croatia Visa — Approved",
    category: "Short-Stay Tourist Visa",
    type: "sticker",
  },
  {
    id: "sticker-09",
    src: "/images/gallery/stickers/visa-sticker-09.jpg",
    country: "Croatia",
    visaTitle: "Short-Stay Visa (HRV)",
    visaSubtitle: "Single Entry · 30 Days",
    dateLabel: "Valid Until",
    dateValue: "17 December 2026",
    title: "Croatia Visa — Approved",
    category: "Short-Stay Visa",
    type: "sticker",
  },
  {
    id: "sticker-10",
    src: "/images/gallery/stickers/visa-sticker-10.jpg",
    country: "Croatia",
    visaTitle: "Short-Stay Visa (HRV)",
    visaSubtitle: "Single Entry · 30 Days",
    dateLabel: "Valid From",
    dateValue: "27 November 2026",
    title: "Croatia Visa — Approved",
    category: "Tourist Visa",
    type: "sticker",
  },
];

export const REAL_EVISA_AND_NZ_GRANTS: RealGalleryPhoto[] = [
  {
    id: "nz-visa-02",
    src: "/images/gallery/grants/nz-visa-02.jpg",
    country: "New Zealand",
    visaTitle: "Visitor Visa — General",
    visaSubtitle: "Multiple Entry · Up to 6 Months Stay",
    dateLabel: "Grant Date",
    dateValue: "17 December 2026",
    title: "New Zealand Visitor Visa (General) — Approved",
    category: "Multiple-Entry Visitor Visa · 17 Dec 2026",
    type: "grant",
  },
  {
    id: "nz-visa-01",
    src: "/images/gallery/grants/nz-visa-01.jpg",
    country: "New Zealand",
    visaTitle: "Visitor Visa — General",
    visaSubtitle: "Multiple Entry · Up to 6 Months Stay",
    dateLabel: "Grant Date",
    dateValue: "08 December 2026",
    title: "New Zealand Visitor Visa (General) — Approved",
    category: "Multiple-Entry Visitor Visa · 08 Dec 2026",
    type: "grant",
  },
  {
    id: "uk-evisa-01",
    src: "/images/gallery/grants/uk-evisa-01.jpg",
    country: "United Kingdom",
    visaTitle: "Visitor eVisa (UK)",
    visaSubtitle: "British-Irish Visa Scheme · Multiple Entry",
    dateLabel: "Valid From",
    dateValue: "27 April 2026",
    title: "UK eVisa — Visitor (British-Irish Visa Scheme)",
    category: "Multiple-Entry Visitor eVisa",
    type: "grant",
  },
  {
    id: "uk-evisa-02",
    src: "/images/gallery/grants/uk-evisa-02.jpg",
    country: "United Kingdom",
    visaTitle: "Student eVisa (UK)",
    visaSubtitle: "UK Student Route · Valid to Sep 2029",
    dateLabel: "Valid From",
    dateValue: "20 April 2026",
    title: "UK eVisa — Student Visa",
    category: "Approved · Valid to 2029",
    type: "grant",
  },
];

export const REAL_AU_GRANT_LETTERS: RealGalleryPhoto[] = Array.from({ length: 8 }, (_, i) => {
  const num = String(i + 1).padStart(2, "0");
  return {
    id: `au-grant-${num}`,
    src: `/images/gallery/grants/au-grant-${num}.jpg`,
    country: "Australia" as const,
    visaTitle: "Visitor Visa (Subclass 600)",
    visaSubtitle: "Tourist Stream · Granted Letter",
    dateLabel: "Status",
    dateValue: "Visa Granted",
    title: `Australia Visitor Visa (Subclass 600) — Grant #${i + 1}`,
    category: "Granted · Tourist Stream",
    type: "grant" as const,
  };
});

export const REAL_PPR_LETTERS: RealGalleryPhoto[] = Array.from({ length: 16 }, (_, i) => {
  const num = String(i + 1).padStart(2, "0");
  return {
    id: `ppr-${num}`,
    src: `/images/gallery/ppr/ppr-letter-${num}.jpg`,
    country: "Canada" as const,
    visaTitle: "Passport Request (PPR)",
    visaSubtitle: "Canada IRCC Approval Letter",
    dateLabel: "Status",
    dateValue: "PPR Received",
    title: `Canada IRCC Passport Request (PPR) #${i + 1}`,
    category: "Passport Request (PPR)",
    type: "ppr" as const,
  };
});
