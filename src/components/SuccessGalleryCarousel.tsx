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
      className="relative overflow-hidden bg-obsidian py-24 text-white sm:py-28"
    >
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-champagne/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-10 h-80 w-80 rounded-full bg-sapphire/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            theme="dark"
            eyebrow="Anonymized Recent Visa Gallery"
            title="Turning Visa Dreams Into Reality"
            description="Every journey is different. We provide professional guidance and application support throughout the visa process."
          />

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Scroll success stories left"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:border-champagne hover:text-champagne-light"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Scroll success stories right"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:border-champagne hover:text-champagne-light"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <Link
              href="/success-stories"
              className="ml-1 inline-flex h-11 items-center gap-1.5 rounded-full border border-champagne/50 bg-champagne/15 px-5 text-xs font-semibold uppercase tracking-[0.14em] text-champagne-light transition-colors hover:bg-champagne hover:text-obsidian"
            >
              See All
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Boarding-Pass / Grant-Inspired Anonymized Cards */}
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
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex w-[310px] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-white/12 bg-midnight transition-all duration-500 hover:-translate-y-1.5 hover:border-champagne/50 sm:w-[360px]"
            >
              {/* Destination Visual */}
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={story.image}
                  alt={`${story.destination} — ${story.category}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="360px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/40 to-transparent" />

                {/* Top Status Stamp */}
                <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-obsidian/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-300 backdrop-blur-md">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {story.status}
                  </span>
                  <span className="rounded-full border border-white/20 bg-obsidian/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-champagne-light backdrop-blur-md">
                    {story.year}
                  </span>
                </div>

                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-champagne-light">
                      {story.tag}
                    </p>
                    <h3 className="font-serif text-2xl font-medium text-white">
                      {story.destination}
                    </h3>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-champagne/40 bg-obsidian/70 text-xs font-bold text-champagne-light backdrop-blur-sm">
                    {story.countryCode}
                  </span>
                </div>
              </div>

              {/* Perforated boarding-pass divider */}
              <div className="relative flex items-center px-5">
                <span className="h-3 w-3 -ml-6.5 rounded-full bg-obsidian" />
                <div className="h-px flex-1 border-t border-dashed border-white/15" />
                <span className="h-3 w-3 -mr-6.5 rounded-full bg-obsidian" />
              </div>

              {/* Anonymized Details */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-white">{story.category}</span>
                  {story.subclass && (
                    <span className="rounded-md bg-champagne/15 px-2.5 py-0.5 text-[11px] font-medium text-champagne-light">
                      {story.subclass}
                    </span>
                  )}
                </div>

                <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-white/55">
                  <Globe2 className="h-3.5 w-3.5 text-champagne" />
                  {story.applicantOrigin}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-white/70">
                  {story.summary}
                </p>

                <div className="mt-auto pt-5 text-[10px] uppercase tracking-[0.18em] text-white/40">
                  Anonymized Presentation · Private Data Redacted
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Mandatory Visa Grant Disclaimer */}
        <div className="mt-10 flex items-start gap-3 rounded-2xl border border-champagne/25 bg-white/[0.04] px-5 py-4 text-xs leading-relaxed text-white/70 sm:items-center">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-champagne sm:mt-0" />
          <p>{DISCLAIMERS.visaSuccess}</p>
        </div>
      </div>
    </section>
  );
}
