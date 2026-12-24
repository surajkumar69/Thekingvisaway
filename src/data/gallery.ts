/**
 * REAL, PRIVACY-REDACTED VISA & PPR GALLERY ASSETS
 * Migrated directly from https://thekingvisaway.com/ (2026/09 & 2026/10 uploads).
 * Excludes 2026/10/visa.png (which carried a "SPECIMEN DEMO ONLY" stamp).
 * Names, DOBs, passport numbers, sticker/registration numbers, UCI/app IDs, MRZ lines,
 * QR codes, and barcodes are softly blurred for client privacy.
 */

export interface RealGalleryPhoto {
  id: string;
  src: string;
  title: string;
  category: string;
  type: "sticker" | "grant" | "ppr";
}

export const REAL_VISA_STICKERS: RealGalleryPhoto[] = [
  { id: "sticker-13", src: "/images/gallery/stickers/visa-sticker-13.jpg", title: "Serbia National Visa (Type D) — Approved", category: "Multi-Entry Work Visa · 180 Days", type: "sticker" },
  { id: "sticker-16", src: "/images/gallery/stickers/visa-sticker-16.jpg", title: "France Schengen Visa — Approved", category: "Multi-Entry Tourist Visa · Jul 2026", type: "sticker" },
  { id: "sticker-15", src: "/images/gallery/stickers/visa-sticker-15.jpg", title: "Spain Schengen Visa — Approved", category: "Short-Stay Visa · Jul 2026", type: "sticker" },
  { id: "sticker-14", src: "/images/gallery/stickers/visa-sticker-14.jpg", title: "France Schengen Visa — Approved", category: "Multi-Entry Tourist Visa", type: "sticker" },
  { id: "sticker-12", src: "/images/gallery/stickers/visa-sticker-12.jpg", title: "France Schengen Visa — Approved", category: "Multi-Entry Tourist Visa", type: "sticker" },
  { id: "sticker-11", src: "/images/gallery/stickers/visa-sticker-11.jpg", title: "France Schengen Visa — Approved", category: "Multi-Entry Tourist Visa", type: "sticker" },
  { id: "sticker-03", src: "/images/gallery/stickers/visa-sticker-03.jpg", title: "Spain Schengen Visa — Approved", category: "Short-Term Schengen Visa", type: "sticker" },
  { id: "sticker-06", src: "/images/gallery/stickers/visa-sticker-06.jpg", title: "France Schengen Visa — Approved", category: "Multi-Entry Tourist Visa", type: "sticker" },
  { id: "sticker-08", src: "/images/gallery/stickers/visa-sticker-08.jpg", title: "Croatia Schengen Visa — Approved", category: "Short-Stay Tourist Visa", type: "sticker" },
  { id: "sticker-01", src: "/images/gallery/stickers/visa-sticker-01.jpg", title: "Italy Schengen Visa — Approved", category: "Multi-Entry Visa", type: "sticker" },
  { id: "sticker-02", src: "/images/gallery/stickers/visa-sticker-02.jpg", title: "Schengen Visa Stamp — Approved", category: "Visitor / Tourist Visa", type: "sticker" },
  { id: "sticker-04", src: "/images/gallery/stickers/visa-sticker-04.jpg", title: "Schengen Visa Stamp — Approved", category: "Short-Term Visa", type: "sticker" },
  { id: "sticker-05", src: "/images/gallery/stickers/visa-sticker-05.jpg", title: "Schengen Visa Stamp — Approved", category: "Tourist Visa", type: "sticker" },
  { id: "sticker-07", src: "/images/gallery/stickers/visa-sticker-07.jpg", title: "Schengen Visa Stamp — Approved", category: "Tourist Visa", type: "sticker" },
  { id: "sticker-09", src: "/images/gallery/stickers/visa-sticker-09.jpg", title: "Schengen Visa Stamp — Approved", category: "Short-Stay Visa", type: "sticker" },
  { id: "sticker-10", src: "/images/gallery/stickers/visa-sticker-10.jpg", title: "Schengen Visa Stamp — Approved", category: "Tourist Visa", type: "sticker" },
];

export const REAL_EVISA_AND_NZ_GRANTS: RealGalleryPhoto[] = [
  { id: "nz-visa-02", src: "/images/gallery/grants/nz-visa-02.jpg", title: "New Zealand Visitor Visa (General) — Approved", category: "Multiple-Entry Visitor Visa · 17 Dec 2026", type: "grant" },
  { id: "nz-visa-01", src: "/images/gallery/grants/nz-visa-01.jpg", title: "New Zealand Visitor Visa (General) — Approved", category: "Multiple-Entry Visitor Visa · 08 Dec 2026", type: "grant" },
  { id: "uk-evisa-01", src: "/images/gallery/grants/uk-evisa-01.jpg", title: "UK eVisa — Visitor (British-Irish Visa Scheme)", category: "Multiple-Entry Visitor eVisa", type: "grant" },
  { id: "uk-evisa-02", src: "/images/gallery/grants/uk-evisa-02.jpg", title: "UK eVisa — Student Visa", category: "Approved · Valid to 2029", type: "grant" },
];

export const REAL_AU_GRANT_LETTERS: RealGalleryPhoto[] = Array.from({ length: 8 }, (_, i) => {
  const num = String(i + 1).padStart(2, "0");
  return {
    id: `au-grant-${num}`,
    src: `/images/gallery/grants/au-grant-${num}.jpg`,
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
    title: `Canada IRCC Passport Request (PPR) #${i + 1}`,
    category: "Passport Request (PPR)",
    type: "ppr" as const,
  };
});
