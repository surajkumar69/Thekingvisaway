"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarCheck2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Lock,
  Plane,
  ShieldAlert,
} from "lucide-react";
import { RECENT_AUSTRALIA_GRANTS } from "@/data/content";
import { DISCLAIMERS } from "@/data/business";
import { SectionHeader, TiltCard } from "./MotionPrimitives";

/**
 * Crisp inline vector Australian Flag (Union Jack, Commonwealth Star, Southern Cross)
 */
function AustraliaFlag({ className = "h-5 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 30"
      className={className}
      role="img"
      aria-label="Flag of Australia"
    >
      {/* Royal Blue field */}
      <rect width="60" height="30" fill="#00247D" />
      {/* Union Jack canton (top-left 30x15) */}
      <clipPath id="au-uj-clip">
        <rect width="30" height="15" />
      </clipPath>
      <g clipPath="url(#au-uj-clip)">
        <path d="M0,0 L30,15 M30,0 L0,15" stroke="#FFFFFF" strokeWidth="3" />
        <path d="M0,0 L30,15 M30,0 L0,15" stroke="#CF142B" strokeWidth="1.5" />
        <path d="M15,0 V15 M0,7.5 H30" stroke="#FFFFFF" strokeWidth="5" />
        <path d="M15,0 V15 M0,7.5 H30" stroke="#CF142B" strokeWidth="3" />
      </g>
      {/* Commonwealth Star (7-pointed style) */}
      <polygon
        fill="#FFFFFF"
        points="15,18.2 15.9,20.7 18.4,19.8 17.1,22 19.3,23.5 16.7,23.7 16.8,26.3 15,24.4 13.2,26.3 13.3,23.7 10.7,23.5 12.9,22 11.6,19.8 14.1,20.7"
      />
      {/* Southern Cross stars */}
      <circle cx="45" cy="5.5" r="1.4" fill="#FFFFFF" />
      <circle cx="52" cy="11.5" r="1.4" fill="#FFFFFF" />
      <circle cx="45" cy="24.5" r="1.5" fill="#FFFFFF" />
      <circle cx="38" cy="13" r="1.35" fill="#FFFFFF" />
      <circle cx="48" cy="16.5" r="0.9" fill="#FFFFFF" />
    </svg>
  );
}

export function RecentAustraliaGrants({
  showViewMore = true,
  theme = "light",
}: {
  showViewMore?: boolean;
  theme?: "light" | "dark";
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const total = RECENT_AUSTRALIA_GRANTS.length;
  const isDark = theme === "dark";

  const scrollToCase = (nextIdx: number) => {
    const wrapped = (nextIdx + total) % total;
    setActiveIndex(wrapped);
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[wrapped] as HTMLElement | undefined;
    if (card) {
      track.scrollTo({
        left: card.offsetLeft - track.offsetLeft,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="recent-australia-grants"
      aria-roledescription="carousel"
      aria-label="Recent Australia Visitor Visa Grants"
      className={`relative overflow-hidden border-t border-slate-200 py-24 sm:py-28 ${
        isDark ? "bg-midnight text-white" : "bg-[#F8FAFC] text-[#062551]"
      }`}
    >
      {/* Subtle decorative glow */}
      <div
        className={`pointer-events-none absolute -left-32 top-16 h-80 w-80 rounded-full blur-3xl ${
          isDark ? "bg-emerald-500/10" : "bg-emerald-500/8"
        }`}
      />
      <div
        className={`pointer-events-none absolute -right-32 bottom-10 h-96 w-96 rounded-full blur-3xl ${
          isDark ? "bg-champagne/10" : "bg-champagne/12"
        }`}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            theme={theme}
            eyebrow="Recent Visa Grants · December 2026"
            title="Another Successful Journey Begins"
            description="Celebrating successful Australian Visitor Visa grants. Thank you to our clients for trusting The King Visa Way."
          />

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollToCase(activeIndex - 1)}
              aria-label="Previous Australia grant case"
              className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${
                isDark
                  ? "border-white/20 bg-white/5 text-white hover:border-champagne hover:text-champagne-light"
                  : "border-obsidian/15 bg-white text-obsidian hover:border-champagne hover:bg-champagne/10"
              }`}
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToCase(activeIndex + 1)}
              aria-label="Next Australia grant case"
              className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${
                isDark
                  ? "border-white/20 bg-white/5 text-white hover:border-champagne hover:text-champagne-light"
                  : "border-obsidian/15 bg-white text-obsidian hover:border-champagne hover:bg-champagne/10"
              }`}
            >
              <ChevronRight className="h-4 w-4" />
            </button>

            {showViewMore && (
              <Link
                href="/success-stories"
                className="ml-1 inline-flex h-11 items-center gap-2 rounded-lg bg-[#0B5ED7] px-6 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-[0_10px_26px_rgba(11,94,215,0.26)] transition-all hover:-translate-y-0.5 hover:bg-[#0948A8]"
              >
                View More
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            )}
          </div>
        </div>

        {/* Screen reader status */}
        <p className="visually-hidden" role="status" aria-live="polite">
          Highlighting {RECENT_AUSTRALIA_GRANTS[activeIndex].caseLabel} of {total}: Australia Visitor Visa Subclass 600 granted {RECENT_AUSTRALIA_GRANTS[activeIndex].grantDate}.
        </p>

        {/* 3 Premium Cards — Scroll-Snap Carousel on Mobile, Balanced 3-Col Showcase on Desktop */}
        <div
          ref={trackRef}
          tabIndex={0}
          role="group"
          aria-label="Australia Visitor Visa grant cases"
          className="snap-track -mx-4 mt-14 gap-6 px-4 pb-4 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {RECENT_AUSTRALIA_GRANTS.map((grant, idx) => {
            const isActive = idx === activeIndex;
            return (
              <motion.article
                key={grant.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${idx + 1} of ${total}`}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => setActiveIndex(idx)}
                className="w-[310px] shrink-0 snap-start sm:w-[360px] lg:w-auto"
              >
                <TiltCard intensity={5}>
                  <div
                    className={`group flex h-full flex-col overflow-hidden rounded-3xl border transition-all duration-500 ${
                      isDark
                        ? isActive
                          ? "border-emerald-400/60 bg-obsidian shadow-[0_24px_60px_rgba(16,185,129,0.14)]"
                          : "border-white/12 bg-obsidian/90 hover:border-champagne/50"
                        : isActive
                        ? "border-emerald-600/45 bg-white shadow-[0_24px_60px_rgba(7,12,24,0.12)]"
                        : "border-obsidian/10 bg-white shadow-[0_14px_40px_rgba(7,12,24,0.06)] hover:border-champagne/60"
                    }`}
                  >
                    {/* Top Destination Image */}
                    <div className="relative h-56 overflow-hidden">
                      <Image
                        src={grant.image}
                        alt={`${grant.locationCaption} — ${grant.visaCategory} ${grant.subclass}`}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 1024px) 360px, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/30 to-obsidian/20" />

                      {/* Top Row: Flag + Green VISA GRANTED Badge */}
                      <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-obsidian/75 px-3 py-1.5 text-[11px] font-semibold tracking-wider text-white backdrop-blur-md">
                          <AustraliaFlag className="h-3.5 w-5 rounded-[2px] shadow-sm" />
                          <span>{grant.country}</span>
                        </span>

                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/60 bg-emerald-600 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white shadow-[0_6px_20px_rgba(5,150,105,0.45)]">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {grant.status}
                        </span>
                      </div>

                      {/* Bottom Image Title */}
                      <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-white">
                        <div>
                          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-champagne-light">
                            {grant.caseLabel} · {grant.locationCaption}
                          </p>
                          <h3 className="mt-0.5 font-serif text-2xl font-medium sm:text-[1.7rem]">
                            {grant.visaCategory}
                          </h3>
                        </div>
                        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-obsidian/65 text-champagne-light backdrop-blur-sm">
                          <Plane className="h-4 w-4" />
                        </span>
                      </div>
                    </div>

                    {/* Details Body */}
                    <div className="flex flex-1 flex-col p-6">
                      <div className="grid grid-cols-2 gap-3">
                        <div
                          className={`rounded-2xl border px-3.5 py-3 ${
                            isDark
                              ? "border-white/10 bg-white/[0.04]"
                              : "border-obsidian/8 bg-ivory/75"
                          }`}
                        >
                          <p
                            className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${
                              isDark ? "text-white/50" : "text-slate-muted"
                            }`}
                          >
                            Subclass
                          </p>
                          <p
                            className={`mt-1 text-sm font-bold ${
                              isDark ? "text-champagne-light" : "text-obsidian"
                            }`}
                          >
                            {grant.subclass}
                          </p>
                        </div>
                        <div
                          className={`rounded-2xl border px-3.5 py-3 ${
                            isDark
                              ? "border-white/10 bg-white/[0.04]"
                              : "border-obsidian/8 bg-ivory/75"
                          }`}
                        >
                          <p
                            className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${
                              isDark ? "text-white/50" : "text-slate-muted"
                            }`}
                          >
                            Stream
                          </p>
                          <p
                            className={`mt-1 text-sm font-bold ${
                              isDark ? "text-white" : "text-obsidian"
                            }`}
                          >
                            {grant.stream}
                          </p>
                        </div>
                      </div>

                      {/* Grant Date Row */}
                      <div
                        className={`mt-4 flex items-center justify-between rounded-2xl border px-4 py-3 ${
                          isDark
                            ? "border-emerald-400/25 bg-emerald-500/10 text-emerald-200"
                            : "border-emerald-600/20 bg-emerald-50 text-emerald-900"
                        }`}
                      >
                        <span className="inline-flex items-center gap-2 text-xs font-medium">
                          <CalendarCheck2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                          Grant Date
                        </span>
                        <span className="text-xs font-bold tracking-wide">
                          {grant.grantDate}
                        </span>
                      </div>

                      {/* Anonymized Privacy Footer */}
                      <div
                        className={`mt-auto flex items-center gap-2 pt-5 text-[11px] ${
                          isDark ? "text-white/45" : "text-slate-muted"
                        }`}
                      >
                        <Lock className="h-3.5 w-3.5 shrink-0 text-champagne-dark" />
                        <span>Anonymized grant record · Private details withheld</span>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.article>
            );
          })}
        </div>

        {/* Carousel Dot Indicators */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label="Select Australia grant case">
            {RECENT_AUSTRALIA_GRANTS.map((grant, idx) => (
              <button
                key={grant.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`View ${grant.caseLabel} (${grant.grantDate})`}
                onClick={() => scrollToCase(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? "w-8 bg-emerald-600"
                    : isDark
                    ? "w-2.5 bg-white/20 hover:bg-emerald-400/60"
                    : "w-2.5 bg-obsidian/15 hover:bg-emerald-600/50"
                }`}
              />
            ))}
          </div>

          <p
            className={`inline-flex items-center gap-2 text-xs ${
              isDark ? "text-white/60" : "text-slate-muted"
            }`}
          >
            <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-champagne-dark" />
            <span>{DISCLAIMERS.visaSuccess}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
