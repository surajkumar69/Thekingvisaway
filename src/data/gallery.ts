/**
 * REAL, PRIVACY-REDACTED VISA & PPR GALLERY ASSETS
 * Migrated directly from https://thekingvisaway.com/ (2026/09 & 2026/10 uploads).
 * Excludes 2026/10/visa.png (which carried a "SPECIMEN DEMO ONLY" stamp).
 * Names, DOBs, passport numbers, sticker numbers, UCI/app IDs, MRZ lines,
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
