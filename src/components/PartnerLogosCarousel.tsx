"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play, ShieldCheck } from "lucide-react";
import { DISCLAIMERS } from "@/data/business";
import { PARTNER_LOGOS } from "@/data/content";
import { SectionHeader } from "./MotionPrimitives";

/**
 * Razor-sharp vector SVG renderings matching the exact 5 logos visible in the
 * live website carousel reference screenshots, preserving original proportions
 * and brand colors:
 * 1. CSP — Canada Specialist Program
 * 2. IDP — Approved Partner
 * 3. ESRA — Volunteering Together for the Community
 * 4. IFCCI — Indo-French Chamber of Commerce & Industry
 * 5. NCTE — National Council of Teachers of English (shown as NCTE in screenshot)
 */
function PartnerLogoMark({ id }: { id: string }) {
  switch (id) {
    case "csp":
      return (
        <svg
          viewBox="0 0 240 120"
          className="h-20 w-auto max-w-[200px]"
          role="img"
          aria-label="CSP — Canada Specialist Program"
        >
          <rect x="44" y="6" width="152" height="72" rx="4" fill="#A6C83A" />
          <text
            x="64"
            y="47"
            fill="#FFFFFF"
            fontFamily="Georgia, serif"
            fontWeight="700"
            fontSize="30"
            letterSpacing="1"
          >
            CSP
          </text>
          {/* Stylized Maple Leaf */}
          <path
            d="M158 20l2.8 7.5 6.8-2.2-3 7.6 5.4 3.8-6.4 1.6.9 5.5-5.6-1.8-1.5 9.2h-2.8l-1.5-9.2-5.6 1.8.9-5.5-6.4-1.6 5.4-3.8-3-7.6 6.8 2.2z"
            fill="#FFFFFF"
          />
          <text
            x="120"
            y="64"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="sans-serif"
            fontWeight="600"
            fontSize="8.5"
            letterSpacing="0.6"
          >
            Canada Specialist Program
          </text>
          <text
            x="120"
            y="94"
            textAnchor="middle"
            fill="#374151"
            fontFamily="sans-serif"
            fontWeight="600"
            fontSize="10.2"
          >
            Canada Specialist Approved From
          </text>
          <text
            x="120"
            y="109"
            textAnchor="middle"
            fill="#374151"
            fontFamily="sans-serif"
            fontWeight="600"
            fontSize="10.2"
          >
            Canada Government
          </text>
        </svg>
      );

    case "idp":
      return (
        <svg
          viewBox="0 0 220 120"
          className="h-20 w-auto max-w-[185px]"
          role="img"
          aria-label="IDP Approved Partner"
        >
          {/* 3-petal ribbon mark */}
          <path d="M108 14c-18-6-26 6-14 20 8 9 18 10 18 10s6-24-4-30z" fill="#F36E21" />
          <path d="M84 44c-12 6-14 19 0 24 10 4 22-8 22-8s-10-22-22-16z" fill="#6BB644" />
          <path d="M134 32c-10-2-20 12-20 12s12 18 24 16c14-2 14-25-4-28z" fill="#0095DA" />
          {/* subtle mesh lines */}
          <path d="M96 18c4 10 10 18 16 26M80 56c10-2 18-4 26-2M126 36c-4 10-8 16-10 20" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.5" fill="none" />
          <text
            x="110"
            y="84"
            textAnchor="middle"
            fill="#6B7280"
            fontFamily="sans-serif"
            fontWeight="800"
            fontSize="31"
            letterSpacing="-1"
          >
            idp
          </text>
          <text
            x="110"
            y="108"
            textAnchor="middle"
            fill="#1F2937"
            fontFamily="sans-serif"
            fontWeight="600"
            fontSize="14"
          >
            approved partner
          </text>
        </svg>
      );

    case "esra":
      return (
        <svg
          viewBox="0 0 250 110"
          className="h-18 w-auto max-w-[215px]"
          role="img"
          aria-label="ESRA — Volunteering together for the community"
        >
          <text
            x="12"
            y="50"
            fill="#374151"
            fontFamily="sans-serif"
            fontWeight="700"
            fontSize="33"
            letterSpacing="1"
          >
            ESRA
          </text>
          <text x="12" y="66" fill="#4B5563" fontFamily="sans-serif" fontSize="9.5" fontWeight="600">
            volunteering together
          </text>
          <text x="12" y="78" fill="#4B5563" fontFamily="sans-serif" fontSize="9.5" fontWeight="600">
            for the community
          </text>
          {/* Three joyful community figures */}
          <g fill="#EA580C">
            <circle cx="118" cy="27" r="5" />
            <path d="M100 29c8 8 28 8 36 0l2 3c-10 9-28 9-40 0z" />
            <path d="M115 35l-4 17 4 1 6-14 7 12 4-2-9-16z" />

            <circle cx="163" cy="27" r="5" />
            <path d="M145 29c8 8 28 8 36 0l2 3c-10 9-28 9-40 0z" />
            <path d="M160 35l-4 17 4 1 6-14 7 12 4-2-9-16z" />

            <circle cx="208" cy="27" r="5" />
            <path d="M190 29c8 8 28 8 36 0l2 3c-10 9-28 9-40 0z" />
            <path d="M205 35l-4 17 4 1 6-14 7 12 4-2-9-16z" />
          </g>
          <text x="200" y="66" textAnchor="middle" fill="#EA580C" fontFamily="sans-serif" fontSize="9" fontWeight="600">
            מתנדבים ביחד
          </text>
          <text x="200" y="78" textAnchor="middle" fill="#EA580C" fontFamily="sans-serif" fontSize="9" fontWeight="600">
            למען הקהילה
          </text>
        </svg>
      );

    case "ifcci":
      return (
        <svg
          viewBox="0 0 250 120"
          className="h-20 w-auto max-w-[215px]"
          role="img"
          aria-label="IFCCI — Indo-French Chamber of Commerce & Industry"
        >
          <text x="24" y="62" fill="#4B5563" fontFamily="sans-serif" fontWeight="400" fontSize="46">
            IF
          </text>
          {/* First colored C (India motif — Gateway of India silhouette inside saffron/green/blue ring) */}
          <path d="M110 24a20 20 0 1 0 0 38" fill="none" stroke="#F97316" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M88 50a20 20 0 0 0 22 12" fill="none" stroke="#16A34A" strokeWidth="5.5" strokeLinecap="round" />
          <rect x="97" y="37" width="16" height="17" fill="#374151" />
          <rect x="102" y="44" width="6" height="10" rx="3" fill="#FFFFFF" />
          <rect x="95" y="34" width="20" height="3" fill="#374151" />
          {/* Second colored C (France motif — Eiffel Tower inside blue/red ring) */}
          <path d="M168 24a20 20 0 0 0-20 20" fill="none" stroke="#2563EB" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M148 44a20 20 0 0 0 20 18" fill="none" stroke="#DC2626" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M165 26l-6 28h3l3-10 3 10h3l-6-28z" fill="#374151" />
          <text x="190" y="62" fill="#4B5563" fontFamily="sans-serif" fontWeight="400" fontSize="46">
            I
          </text>
          <text x="125" y="80" textAnchor="middle" fill="#6B7280" fontFamily="sans-serif" fontSize="8.8" fontWeight="600">
            Indo-French Chamber of Commerce &amp; Industry
          </text>
          <text x="125" y="96" textAnchor="middle" fill="#1F2937" fontFamily="sans-serif" fontSize="11" fontWeight="600">
            Indo-French Chamber of Commerce
          </text>
          <text x="125" y="110" textAnchor="middle" fill="#1F2937" fontFamily="sans-serif" fontSize="11" fontWeight="600">
            &amp; Industry
          </text>
        </svg>
      );

    case "ncte":
    default:
      return (
        <svg
          viewBox="0 0 240 120"
          className="h-20 w-auto max-w-[205px]"
          role="img"
          aria-label="NCTE — National Council of Teachers of English"
        >
          <text
            x="120"
            y="60"
            textAnchor="middle"
            fill="#143264"
            fontFamily="Georgia, serif"
            fontWeight="900"
            fontSize="52"
            letterSpacing="2"
          >
            NCTE
          </text>
          <line x1="18" y1="71" x2="222" y2="71" stroke="#143264" strokeWidth="3.5" />
          <text
            x="120"
            y="90"
            textAnchor="middle"
            fill="#143264"
            fontFamily="Georgia, serif"
            fontWeight="700"
            fontSize="16"
          >
            National Council of
          </text>
          <text
            x="120"
            y="108"
            textAnchor="middle"
            fill="#143264"
            fontFamily="Georgia, serif"
            fontWeight="700"
            fontSize="16"
          >
            Teachers of English
          </text>
        </svg>
      );
  }
}

export function PartnerLogosCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<number | null>(null);

  const count = PARTNER_LOGOS.length;

  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timerRef.current = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 3600);
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, [isPaused, count]);

  // Duplicate list twice for seamless marquee loop
  const marqueeItems = [...PARTNER_LOGOS, ...PARTNER_LOGOS, ...PARTNER_LOGOS];

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + count) % count);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % count);

  return (
    <section
      aria-label="Partner and association logos"
      className="relative overflow-hidden border-y border-obsidian/8 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Affiliations & Network"
            title="Industry Recognition & Partner Network"
            description="Reference logos featured in our advisory carousel. The King Visa Way remains an independent visa guidance consultancy."
          />

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous partner logo"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-obsidian/15 text-obsidian transition-colors hover:border-champagne hover:bg-champagne/10"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? "Play partner logo carousel" : "Pause partner logo carousel"}
              className="flex h-10 items-center gap-1.5 rounded-full border border-obsidian/15 px-3.5 text-xs font-medium text-obsidian transition-colors hover:border-champagne hover:bg-champagne/10"
            >
              {isPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              <span>{isPaused ? "Play" : "Pause"}</span>
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next partner logo"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-obsidian/15 text-obsidian transition-colors hover:border-champagne hover:bg-champagne/10"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Infinite Smooth Scrolling Strip */}
      <div className="relative mt-12 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-32" />

        <div
          className="marquee-track gap-6 px-4 py-2"
          data-paused={isPaused ? "true" : "false"}
          style={{ ["--marquee-duration" as string]: "34s" }}
        >
          {marqueeItems.map((partner, idx) => {
            const isHighlighted = idx % count === activeIndex;
            return (
              <div
                key={`${partner.id}-${idx}`}
                className={`group flex h-36 w-64 shrink-0 flex-col items-center justify-center rounded-2xl border bg-white px-5 py-4 transition-all duration-500 sm:w-72 ${
                  isHighlighted
                    ? "border-champagne shadow-[0_12px_34px_rgba(200,164,93,0.18)] -translate-y-1"
                    : "border-obsidian/10 shadow-[0_4px_16px_rgba(7,12,24,0.04)] hover:border-champagne/60 hover:-translate-y-1"
                }`}
              >
                <div className="transition-transform duration-300 group-hover:scale-105">
                  <PartnerLogoMark id={partner.id} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pagination Indicators */}
      <div className="mx-auto mt-8 flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2" role="tablist" aria-label="Select partner logo">
          {PARTNER_LOGOS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Highlight ${p.name}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                idx === activeIndex
                  ? "w-8 bg-champagne"
                  : "w-2.5 bg-obsidian/15 hover:bg-champagne/50"
              }`}
            />
          ))}
        </div>

        <p className="inline-flex items-center gap-2 text-center text-xs text-slate-muted sm:text-right">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-champagne-dark" />
          <span>{DISCLAIMERS.government}</span>
        </p>
      </div>
    </section>
  );
}
