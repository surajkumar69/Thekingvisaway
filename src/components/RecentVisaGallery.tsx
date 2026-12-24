"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Expand,
  Lock,
  ShieldAlert,
  X,
} from "lucide-react";
import { RECENT_AUSTRALIA_GRANTS } from "@/data/content";
import {
  REAL_AU_GRANT_LETTERS,
  REAL_EVISA_AND_NZ_GRANTS,
  REAL_VISA_STICKERS,
  type VisaCountry,
} from "@/data/gallery";
import { DISCLAIMERS } from "@/data/business";
import { CountryFlag } from "./CountryFlag";
import { SectionHeader } from "./MotionPrimitives";

interface LightboxSlide {
  src: string;
  country: VisaCountry;
  visaTitle: string;
  visaSubtitle: string;
  dateLabel: string;
  dateValue: string;
  title: string;
  category: string;
}

const FEATURED_STICKERS: LightboxSlide[] = REAL_VISA_STICKERS.slice(0, 3).map((p) => ({
  src: p.src,
  country: p.country,
  visaTitle: p.visaTitle,
  visaSubtitle: p.visaSubtitle,
  dateLabel: p.dateLabel,
  dateValue: p.dateValue,
  title: p.title,
  category: p.category,
}));

const THUMBNAIL_ITEMS: LightboxSlide[] = [
  ...REAL_EVISA_AND_NZ_GRANTS,
  ...REAL_VISA_STICKERS.slice(3),
  ...REAL_AU_GRANT_LETTERS,
]
  .sort((a, b) => b.sortDate.localeCompare(a.sortDate))
  .map((p) => ({
    src: p.src,
    country: p.country,
    visaTitle: p.visaTitle,
    visaSubtitle: p.visaSubtitle,
    dateLabel: p.dateLabel,
    dateValue: p.dateValue,
    title: p.title,
    category: p.category,
  }));

const ALL_PREVIEW_SLIDES: LightboxSlide[] = [
  ...FEATURED_STICKERS,
  ...THUMBNAIL_ITEMS,
  ...RECENT_AUSTRALIA_GRANTS.map((g) => ({
    src: g.documentImage,
    country: "Australia" as const,
    visaTitle: g.applicantName,
    visaSubtitle: `${g.visaCategory} (${g.subclass}) · ${g.stream}`,
    dateLabel: "Grant Date",
    dateValue: g.grantDate,
    title: `${g.applicantName} — Australia ${g.visaCategory} (${g.subclass})`,
    category: `Granted ${g.grantDate} · ${g.stream}`,
  })),
];

function VisaGrantCard({
  item,
  aspectClass,
  sizes,
  compact = false,
  onClick,
}: {
  item: LightboxSlide;
  aspectClass: string;
  sizes: string;
  compact?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Enlarge ${item.country} ${item.visaTitle}`}
      className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-slate-200 border-t-4 border-t-[#C59D4B] bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0B5ED7] hover:shadow-lg"
    >
      <div className={`relative ${aspectClass} w-full overflow-hidden border-b border-slate-100 bg-slate-50`}>
        <Image
          src={item.src}
          alt={item.title}
          fill
          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          sizes={sizes}
        />
        <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-md bg-white/95 px-2.5 py-1 text-[10px] font-bold text-[#062551] shadow-sm ring-1 ring-slate-200/70">
          <CountryFlag country={item.country} className="h-3.5 w-5 shrink-0 rounded-[2px]" />
          {item.country}
        </span>
        <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow">
          <CheckCircle2 className="h-3 w-3 shrink-0" />
          VISA GRANTED
        </span>
      </div>

      <div className={compact ? "flex flex-1 flex-col p-3.5" : "flex flex-1 flex-col p-4"}>
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3
              className={`truncate font-extrabold text-[#062551] group-hover:text-[#0B5ED7] ${
                compact ? "text-sm" : "text-base"
              }`}
            >
              {item.visaTitle}
            </h3>
            <p className="mt-0.5 truncate text-xs font-semibold text-[#0B5ED7]">
              {item.visaSubtitle}
            </p>
          </div>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[#0B5ED7] transition-colors group-hover:bg-[#0B5ED7] group-hover:text-white">
            <Expand className="h-3.5 w-3.5" />
          </span>
        </div>

        <div className="mt-auto pt-3">
          <div className="flex items-center justify-between gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-900">
            <span className="inline-flex shrink-0 items-center gap-1.5 font-semibold">
              <CalendarCheck2 className="h-3.5 w-3.5 text-emerald-600" />
              {item.dateLabel}
            </span>
            <span className="truncate font-bold">{item.dateValue}</span>
          </div>
        </div>
      </div>
    </button>
  );
}

export function RecentVisaGallery({ showSeeAll = true }: { showSeeAll?: boolean }) {
  const thumbTrackRef = useRef<HTMLDivElement>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightboxIdx === null) return;
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight")
        setLightboxIdx((i) => ((i ?? 0) + 1) % ALL_PREVIEW_SLIDES.length);
      if (e.key === "ArrowLeft")
        setLightboxIdx((i) => ((i ?? 0) - 1 + ALL_PREVIEW_SLIDES.length) % ALL_PREVIEW_SLIDES.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx]);

  const scrollThumbs = (dir: -1 | 1) => {
    const el = thumbTrackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(290, el.clientWidth * 0.72), behavior: "smooth" });
  };

  return (
    <section
      id="recent-visa"
      aria-label="Recent Visa Gallery"
      className="relative overflow-hidden border-y border-slate-200 bg-white py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          align="center"
          eyebrow="Recent Visa · Stamped Visas, eVisas & Approval Letters"
          title="Recent Visa"
          description="Authentic, privacy-redacted visa photographs and grant letters from The King Visa Way. Click any card to enlarge."
        />

        {/* Light-Blue Gallery Container */}
        <div className="mt-12 rounded-3xl border border-slate-200 bg-[#F2F6FC] p-5 sm:p-8">
          {/* ROW 1 — 3 LARGE FEATURED VISA GRANT CARDS */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#062551]">
              Featured Stamped Visas · Europe &amp; Schengen
            </p>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
              <Lock className="h-3 w-3 text-[#C59D4B]" />
              Names, passport numbers, MRZ &amp; QR codes redacted
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {FEATURED_STICKERS.map((sticker, idx) => (
              <motion.div
                key={sticker.src}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <VisaGrantCard
                  item={sticker}
                  aspectClass="aspect-[15/10]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  onClick={() => setLightboxIdx(idx)}
                />
              </motion.div>
            ))}
          </div>

          {/* ROW 2 — HORIZONTAL CAROUSEL OF ALL REMAINING VISA & APPROVAL CARDS */}
          <div className="mt-9 border-t border-slate-200/80 pt-7">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#062551]">
                More Stamped Visas, eVisas &amp; Approval Letters ({THUMBNAIL_ITEMS.length})
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollThumbs(-1)}
                  aria-label="Scroll visa cards left"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-[#062551] transition-colors hover:border-[#0B5ED7] hover:bg-[#EFF6FF] hover:text-[#0B5ED7]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollThumbs(1)}
                  aria-label="Scroll visa cards right"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-[#062551] transition-colors hover:border-[#0B5ED7] hover:bg-[#EFF6FF] hover:text-[#0B5ED7]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              ref={thumbTrackRef}
              className="snap-track gap-4 pb-2"
              tabIndex={0}
              role="group"
              aria-label="Visa document cards carousel"
            >
              {THUMBNAIL_ITEMS.map((item, idx) => (
                <div key={item.src} className="w-[265px] shrink-0 snap-start sm:w-[285px]">
                  <VisaGrantCard
                    item={item}
                    aspectClass="aspect-[4/5]"
                    sizes="285px"
                    compact
                    onClick={() => setLightboxIdx(FEATURED_STICKERS.length + idx)}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* ROW 3 — 3 NEW DECEMBER 2026 AUSTRALIA SUBCLASS 600 GRANTS */}
          <div className="mt-9 border-t border-slate-200/80 pt-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#062551]">
                December 2026 · Australia Visitor Visa (Subclass 600) Grants
              </p>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                <Lock className="h-3 w-3 text-[#C59D4B]" />
                Grant numbers, passport numbers &amp; DOBs withheld
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {RECENT_AUSTRALIA_GRANTS.map((grant, gIdx) => (
                <VisaGrantCard
                  key={grant.id}
                  item={{
                    src: grant.documentImage,
                    country: "Australia",
                    visaTitle: grant.applicantName,
                    visaSubtitle: `${grant.visaCategory} (${grant.subclass}) · ${grant.stream}`,
                    dateLabel: "Grant Date",
                    dateValue: grant.grantDate,
                    title: `${grant.applicantName} — Australia ${grant.visaCategory} (${grant.subclass})`,
                    category: `Granted ${grant.grantDate} · ${grant.stream}`,
                  }}
                  aspectClass="aspect-[3/4]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  onClick={() =>
                    setLightboxIdx(FEATURED_STICKERS.length + THUMBNAIL_ITEMS.length + gIdx)
                  }
                />
              ))}
            </div>
          </div>

          {/* Centered SEE ALL Button */}
          {showSeeAll && (
            <div className="mt-8 text-center">
              <Link
                href="/success-stories#recent-visa"
                className="inline-flex items-center gap-2 rounded-lg bg-[#062551] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#0B5ED7]"
              >
                SEE ALL
                <ArrowRight className="h-4 w-4 text-[#D4AF37]" />
              </Link>
            </div>
          )}
        </div>

        {/* Mandatory Disclaimer */}
        <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-5 py-3.5 text-xs text-slate-600 sm:items-center">
          <ShieldAlert className="h-4 w-4 shrink-0 text-[#C59D4B]" />
          <p>{DISCLAIMERS.visaSuccess}</p>
        </div>
      </div>

      {/* High-Resolution Click-to-Enlarge Lightbox Modal */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label={ALL_PREVIEW_SLIDES[lightboxIdx].title}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#062551]/90 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx - 1 + ALL_PREVIEW_SLIDES.length) % ALL_PREVIEW_SLIDES.length);
              }}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#062551] shadow-lg hover:bg-[#0B5ED7] hover:text-white sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <motion.div
              key={ALL_PREVIEW_SLIDES[lightboxIdx].src}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
                <div className="flex min-w-0 items-center gap-3">
                  <CountryFlag
                    country={ALL_PREVIEW_SLIDES[lightboxIdx].country}
                    className="h-5 w-7 shrink-0 rounded-[3px] shadow-sm ring-1 ring-slate-200"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-extrabold text-[#062551]">
                      {ALL_PREVIEW_SLIDES[lightboxIdx].title}
                    </p>
                    <p className="truncate text-[11px] font-medium text-[#0B5ED7]">
                      {ALL_PREVIEW_SLIDES[lightboxIdx].category} · {lightboxIdx + 1} /{" "}
                      {ALL_PREVIEW_SLIDES.length}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close preview"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#062551] hover:bg-[#062551] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="relative flex-1 overflow-auto bg-[#F4F7FB] p-3 text-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={ALL_PREVIEW_SLIDES[lightboxIdx].src}
                  alt={ALL_PREVIEW_SLIDES[lightboxIdx].title}
                  className="mx-auto max-h-[75vh] w-auto rounded-lg object-contain shadow-sm"
                />
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx + 1) % ALL_PREVIEW_SLIDES.length);
              }}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#062551] shadow-lg hover:bg-[#0B5ED7] hover:text-white sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
