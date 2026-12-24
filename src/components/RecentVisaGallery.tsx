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
import { REAL_AU_GRANT_LETTERS, REAL_VISA_STICKERS } from "@/data/gallery";
import { DISCLAIMERS } from "@/data/business";
import { SectionHeader } from "./MotionPrimitives";

function AustraliaFlag({ className = "h-3.5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 30" className={className} role="img" aria-label="Flag of Australia">
      <rect width="60" height="30" fill="#00247D" />
      <clipPath id="rv-au-clip">
        <rect width="30" height="15" />
      </clipPath>
      <g clipPath="url(#rv-au-clip)">
        <path d="M0,0 L30,15 M30,0 L0,15" stroke="#FFFFFF" strokeWidth="3" />
        <path d="M0,0 L30,15 M30,0 L0,15" stroke="#CF142B" strokeWidth="1.5" />
        <path d="M15,0 V15 M0,7.5 H30" stroke="#FFFFFF" strokeWidth="5" />
        <path d="M15,0 V15 M0,7.5 H30" stroke="#CF142B" strokeWidth="3" />
      </g>
      <polygon
        fill="#FFFFFF"
        points="15,18.2 15.9,20.7 18.4,19.8 17.1,22 19.3,23.5 16.7,23.7 16.8,26.3 15,24.4 13.2,26.3 13.3,23.7 10.7,23.5 12.9,22 11.6,19.8 14.1,20.7"
      />
      <circle cx="45" cy="5.5" r="1.4" fill="#FFFFFF" />
      <circle cx="52" cy="11.5" r="1.4" fill="#FFFFFF" />
      <circle cx="45" cy="24.5" r="1.5" fill="#FFFFFF" />
      <circle cx="38" cy="13" r="1.35" fill="#FFFFFF" />
      <circle cx="48" cy="16.5" r="0.9" fill="#FFFFFF" />
    </svg>
  );
}

interface LightboxSlide {
  src: string;
  title: string;
  category: string;
}

const FEATURED_STICKERS = REAL_VISA_STICKERS.slice(0, 3);
const THUMBNAIL_ITEMS: LightboxSlide[] = [
  ...REAL_VISA_STICKERS.slice(3).map((p) => ({
    src: p.src,
    title: p.title,
    category: p.category,
  })),
  ...REAL_AU_GRANT_LETTERS.map((p) => ({
    src: p.src,
    title: p.title,
    category: p.category,
  })),
];
const ALL_PREVIEW_SLIDES: LightboxSlide[] = [
  ...FEATURED_STICKERS.map((p) => ({
    src: p.src,
    title: p.title,
    category: p.category,
  })),
  ...THUMBNAIL_ITEMS,
  ...RECENT_AUSTRALIA_GRANTS.map((g) => ({
    src: g.documentImage,
    title: `${g.applicantName} — Australia ${g.visaCategory} (${g.subclass})`,
    category: `Granted ${g.grantDate} · ${g.stream}`,
  })),
];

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
    el.scrollBy({ left: dir * Math.max(260, el.clientWidth * 0.72), behavior: "smooth" });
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
          eyebrow="Recent Visa · Real Stamped Visas & Subclass 600 Grants"
          title="Recent Visa"
          description="Authentic, privacy-redacted visa photographs and grant letters from The King Visa Way. Click any photo to enlarge."
        />

        {/* Light-Blue Gallery Container matching Easy Visa reference structure */}
        <div className="mt-12 rounded-3xl border border-slate-200 bg-[#F2F6FC] p-5 sm:p-8">
          {/* ROW 1 — 3 LARGE REAL PASSPORT VISA PHOTOGRAPH CARDS */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {FEATURED_STICKERS.map((sticker, idx) => (
              <motion.button
                key={sticker.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden rounded-2xl border-2 border-white bg-white text-left shadow-[0_14px_34px_rgba(6,37,81,0.12)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0B5ED7] hover:shadow-[0_22px_50px_rgba(6,37,81,0.18)]"
                aria-label={`Enlarge ${sticker.title}`}
              >
                <div className="relative aspect-[15/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={sticker.src}
                    alt={sticker.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#062551]/80 text-white opacity-90 shadow backdrop-blur-sm transition-colors group-hover:bg-[#0B5ED7]">
                    <Expand className="h-4 w-4" />
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-slate-100 bg-white px-4 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-extrabold text-[#062551]">
                      {sticker.title}
                    </p>
                    <p className="truncate text-[11px] font-medium text-slate-500">
                      {sticker.category}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-emerald-600 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    Approved
                  </span>
                </div>
              </motion.button>
            ))}
          </div>

          {/* ROW 2 — HORIZONTAL CAROUSEL OF ALL REMAINING REAL VISA & GRANT LETTER THUMBNAILS */}
          <div className="mt-8 border-t border-slate-200/80 pt-7">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#062551]">
                More Stamped Visas &amp; Subclass 600 Grant Letters ({THUMBNAIL_ITEMS.length})
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollThumbs(-1)}
                  aria-label="Scroll visa thumbnails left"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-[#062551] transition-colors hover:border-[#0B5ED7] hover:bg-[#EFF6FF] hover:text-[#0B5ED7]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollThumbs(1)}
                  aria-label="Scroll visa thumbnails right"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 bg-white text-[#062551] transition-colors hover:border-[#0B5ED7] hover:bg-[#EFF6FF] hover:text-[#0B5ED7]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              ref={thumbTrackRef}
              className="snap-track gap-3.5 pb-2"
              tabIndex={0}
              role="group"
              aria-label="Visa document thumbnails carousel"
            >
              {THUMBNAIL_ITEMS.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setLightboxIdx(FEATURED_STICKERS.length + idx)}
                  aria-label={`Enlarge ${item.title}`}
                  className="group relative flex w-[165px] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0B5ED7] hover:shadow-md sm:w-[190px]"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-slate-100">
                    <Image
                      src={item.src}
                      alt={item.title}
                      fill
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      sizes="190px"
                    />
                  </div>
                  <div className="p-2.5">
                    <p className="truncate text-[11px] font-bold text-[#062551] group-hover:text-[#0B5ED7]">
                      {item.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 3 NEW DECEMBER 2026 AUSTRALIA SUBCLASS 600 GRANT HIGHLIGHTS */}
          <div className="mt-8 border-t border-slate-200/80 pt-7">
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
                <button
                  key={grant.id}
                  type="button"
                  onClick={() =>
                    setLightboxIdx(FEATURED_STICKERS.length + THUMBNAIL_ITEMS.length + gIdx)
                  }
                  aria-label={`Enlarge Australia Subclass 600 grant letter for ${grant.applicantName}`}
                  className="group overflow-hidden rounded-2xl border border-slate-200 border-t-4 border-t-[#C59D4B] bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0B5ED7] hover:shadow-lg"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden border-b border-slate-100 bg-slate-50">
                    <Image
                      src={grant.documentImage}
                      alt={`${grant.applicantName} — Australia Visitor Visa Subclass 600 Granted ${grant.grantDate}`}
                      fill
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-md bg-white/95 px-2.5 py-1 text-[10px] font-bold text-[#062551] shadow-sm">
                      <AustraliaFlag className="h-3.5 w-5 rounded-[2px]" />
                      {grant.country}
                    </span>
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow">
                      <CheckCircle2 className="h-3 w-3" />
                      {grant.status}
                    </span>
                  </div>
                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-base font-extrabold text-[#062551] group-hover:text-[#0B5ED7]">
                          {grant.applicantName}
                        </h3>
                        <p className="mt-0.5 text-xs font-semibold text-[#0B5ED7]">
                          {grant.visaCategory} ({grant.subclass}) · {grant.stream}
                        </p>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EFF6FF] text-[#0B5ED7] group-hover:bg-[#0B5ED7] group-hover:text-white">
                        <Expand className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <div className="mt-3 flex items-center justify-between rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-900">
                      <span className="inline-flex items-center gap-1.5 font-semibold">
                        <CalendarCheck2 className="h-3.5 w-3.5 text-emerald-600" />
                        Grant Date
                      </span>
                      <span className="font-bold">{grant.grantDate}</span>
                    </div>
                  </div>
                </button>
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
                <div className="min-w-0">
                  <p className="truncate text-sm font-extrabold text-[#062551]">
                    {ALL_PREVIEW_SLIDES[lightboxIdx].title}
                  </p>
                  <p className="text-[11px] font-medium text-[#0B5ED7]">
                    {ALL_PREVIEW_SLIDES[lightboxIdx].category} · {lightboxIdx + 1} /{" "}
                    {ALL_PREVIEW_SLIDES.length}
                  </p>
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
