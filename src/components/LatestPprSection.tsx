"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  ShieldCheck,
  X,
} from "lucide-react";
import { REAL_PPR_LETTERS } from "@/data/gallery";
import { SectionHeader } from "./MotionPrimitives";

export function LatestPprSection({ showSeeAll = true }: { showSeeAll?: boolean }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightboxIdx === null) return;
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight")
        setLightboxIdx((i) => ((i ?? 0) + 1) % REAL_PPR_LETTERS.length);
      if (e.key === "ArrowLeft")
        setLightboxIdx((i) => ((i ?? 0) - 1 + REAL_PPR_LETTERS.length) % REAL_PPR_LETTERS.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx]);

  const scrollTrack = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(280, el.clientWidth * 0.78), behavior: "smooth" });
  };

  return (
    <section
      id="latest-ppr"
      aria-label="Latest PPR — Passport Request Gallery"
      className="relative overflow-hidden border-b border-slate-200 bg-[#F4F7FB] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Latest PPR · Authentic Passport Request Letters"
            title="Latest PPR"
            description="Strictly separated from Visitor Visa grants. Real, privacy-redacted Passport Request (PPR) letters from The King Visa Way archive — click any document to view larger."
          />

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Scroll Latest PPR left"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-[#062551] shadow-sm transition-colors hover:border-[#0B5ED7] hover:bg-[#EFF6FF] hover:text-[#0B5ED7]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Scroll Latest PPR right"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-[#062551] shadow-sm transition-colors hover:border-[#0B5ED7] hover:bg-[#EFF6FF] hover:text-[#0B5ED7]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* 4 LARGE REAL DOCUMENT PREVIEW CARDS ON DESKTOP (Horizontal Carousel) */}
        <div
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label="Latest PPR real document carousel"
          className="snap-track -mx-4 mt-12 gap-5 px-4 pb-3 lg:mx-0 lg:px-0"
        >
          {REAL_PPR_LETTERS.map((doc, idx) => (
            <motion.button
              key={doc.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: Math.min(idx * 0.04, 0.25) }}
              aria-label={`Enlarge ${doc.title}`}
              className="group flex w-[265px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-[0_12px_30px_rgba(6,37,81,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0B5ED7] hover:shadow-[0_20px_46px_rgba(6,37,81,0.14)] sm:w-[290px] lg:w-[calc(25%-15px)]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-slate-100 bg-slate-50">
                <Image
                  src={doc.src}
                  alt={doc.title}
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 265px, (max-width: 1024px) 290px, 25vw"
                />
                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#062551]/80 text-white shadow backdrop-blur-sm transition-colors group-hover:bg-[#0B5ED7]">
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-xs font-extrabold text-[#062551] group-hover:text-[#0B5ED7]">
                    {doc.title}
                  </p>
                  <p className="truncate text-[10.5px] font-medium text-slate-500">
                    {doc.category}
                  </p>
                </div>
                <span className="shrink-0 rounded bg-[#EFF6FF] px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-[#0B5ED7]">
                  PPR
                </span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Privacy Notice */}
        <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-xs text-slate-600 sm:items-center">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0B5ED7] sm:mt-0" />
          <p>
            Showing <strong className="text-[#062551]">{REAL_PPR_LETTERS.length}</strong> real,
            privacy-redacted IRCC Passport Request (PPR) letters from The King Visa Way&apos;s own
            live archive. Client names, UCI/application IDs, and barcodes have been blurred for privacy.
          </p>
        </div>

        {/* Centered SEE ALL Button */}
        {showSeeAll && (
          <div className="mt-8 text-center">
            <Link
              href="/success-stories#latest-ppr"
              className="inline-flex items-center gap-2 rounded-lg bg-[#062551] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#0B5ED7]"
            >
              SEE ALL
              <ArrowRight className="h-4 w-4 text-[#D4AF37]" />
            </Link>
          </div>
        )}
      </div>

      {/* Click-to-Preview Lightbox Modal */}
      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            role="dialog"
            aria-modal="true"
            aria-label={REAL_PPR_LETTERS[lightboxIdx].title}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-[#062551]/90 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx - 1 + REAL_PPR_LETTERS.length) % REAL_PPR_LETTERS.length);
              }}
              aria-label="Previous PPR document"
              className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#062551] shadow-lg hover:bg-[#0B5ED7] hover:text-white sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <motion.div
              key={REAL_PPR_LETTERS[lightboxIdx].src}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
                <div className="min-w-0">
                  <p className="truncate text-sm font-extrabold text-[#062551]">
                    {REAL_PPR_LETTERS[lightboxIdx].title}
                  </p>
                  <p className="text-[11px] font-medium text-[#0B5ED7]">
                    {REAL_PPR_LETTERS[lightboxIdx].category} · {lightboxIdx + 1} /{" "}
                    {REAL_PPR_LETTERS.length}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Close PPR preview"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-[#062551] hover:bg-[#062551] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex-1 overflow-auto bg-[#F4F7FB] p-3 text-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={REAL_PPR_LETTERS[lightboxIdx].src}
                  alt={REAL_PPR_LETTERS[lightboxIdx].title}
                  className="mx-auto max-h-[75vh] w-auto rounded-lg object-contain shadow-sm"
                />
              </div>
            </motion.div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx((lightboxIdx + 1) % REAL_PPR_LETTERS.length);
              }}
              aria-label="Next PPR document"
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
