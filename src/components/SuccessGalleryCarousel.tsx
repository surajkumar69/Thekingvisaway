"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Globe2,
  ShieldAlert,
} from "lucide-react";
import { ANONYMIZED_SUCCESS_STORIES } from "@/data/content";
import { DISCLAIMERS } from "@/data/business";
import { SectionHeader } from "./MotionPrimitives";

export function SuccessGalleryCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(320, el.clientWidth * 0.72), behavior: "smooth" });
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Turning Visa Dreams Into Reality"
      className="relative overflow-hidden border-y border-slate-200 bg-white py-24 text-[#062551] sm:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Anonymized Recent Visa Gallery"
            title="Turning Visa Dreams Into Reality"
            description="Every journey is different. We provide professional guidance and application support throughout the visa process."
          />

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Scroll success stories left"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#062551] transition-colors hover:border-[#0B5ED7] hover:bg-[#EFF6FF] hover:text-[#0B5ED7]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Scroll success stories right"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#062551] transition-colors hover:border-[#0B5ED7] hover:bg-[#EFF6FF] hover:text-[#0B5ED7]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <Link
              href="/success-stories"
              className="ml-1 inline-flex h-11 items-center gap-1.5 rounded-lg bg-[#062551] px-5 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#0B5ED7]"
            >
              See All
              <ArrowUpRight className="h-3.5 w-3.5 text-[#D4AF37]" />
            </Link>
          </div>
        </div>

        {/* Crisp White Boarding-Pass Inspired Anonymized Cards */}
        <div
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label="Success story slides"
          className="snap-track -mx-4 mt-14 gap-6 px-4 pb-4 sm:mx-0 sm:px-0"
        >
          {ANONYMIZED_SUCCESS_STORIES.map((story, idx) => (
            <motion.article
              key={story.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex w-[310px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-slate-200 border-t-4 border-t-[#C59D4B] bg-white shadow-[0_12px_34px_rgba(6,37,81,0.07)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C59D4B] hover:shadow-[0_20px_48px_rgba(6,37,81,0.12)] sm:w-[360px]"
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={story.image}
                  alt={`${story.destination} — ${story.category}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="360px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#062551]/85 via-[#062551]/25 to-transparent" />

                <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {story.status}
                  </span>
                  <span className="rounded-md bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-[#062551]">
                    {story.year}
                  </span>
                </div>

                <div className="absolute bottom-3.5 left-5 right-5 flex items-end justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#F0D58A]">
                      {story.tag}
                    </p>
                    <h3 className="text-xl font-extrabold text-white">
                      {story.destination}
                    </h3>
                  </div>
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/30 bg-[#062551]/80 text-[11px] font-bold text-white backdrop-blur-sm">
                    {story.countryCode}
                  </span>
                </div>
              </div>

              {/* Subtle dashed ticket divider */}
              <div className="relative flex items-center px-5">
                <div className="h-px flex-1 border-t border-dashed border-slate-200" />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-[#062551]">{story.category}</span>
                  {story.subclass && (
                    <span className="rounded-md border border-[#C59D4B]/35 bg-[#FDF8EC] px-2.5 py-0.5 text-[11px] font-bold text-[#8B6A21]">
                      {story.subclass}
                    </span>
                  )}
                </div>

                <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                  <Globe2 className="h-3.5 w-3.5 text-[#0B5ED7]" />
                  {story.applicantOrigin}
                </p>

                <p className="mt-3.5 text-sm leading-relaxed text-slate-600">
                  {story.summary}
                </p>

                <div className="mt-auto pt-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                  Anonymized Record · Private Data Redacted
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Mandatory Visa Grant Disclaimer */}
        <div className="mt-10 flex items-start gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] px-5 py-4 text-xs leading-relaxed text-slate-600 sm:items-center">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#C59D4B] sm:mt-0" />
          <p>{DISCLAIMERS.visaSuccess}</p>
        </div>
      </div>
    </section>
  );
}
