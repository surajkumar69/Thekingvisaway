"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Pause,
  Play,
  Quote,
  Star,
} from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";
import { SectionHeader } from "./MotionPrimitives";

export function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = TESTIMONIALS.length;
  const visibleCount = 3;

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, 5200);
    return () => window.clearInterval(id);
  }, [paused, total]);

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  const currentItems = Array.from({ length: visibleCount }, (_, offset) => {
    return TESTIMONIALS[(index + offset) % total];
  });

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Client testimonials"
      className="relative overflow-hidden bg-ivory py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Client Voices · 23 Verified Reviews"
            title="Trusted Across Continents"
            description="Authentic, unedited feedback from clients who contacted The King Visa Way from New Zealand, Cyprus, Finland, Malta, Bangladesh, Romania, Germany, Portugal, the UK, Singapore, Saudi Arabia, and across India."
          />

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonials"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-obsidian/15 bg-white text-obsidian transition-colors hover:border-champagne hover:bg-champagne/10"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play testimonial carousel" : "Pause testimonial carousel"}
              className="flex h-11 items-center gap-1.5 rounded-full border border-obsidian/15 bg-white px-4 text-xs font-medium text-obsidian transition-colors hover:border-champagne hover:bg-champagne/10"
            >
              {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              <span>{paused ? "Play" : "Pause"}</span>
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonials"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-obsidian/15 bg-white text-obsidian transition-colors hover:border-champagne hover:bg-champagne/10"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <Link
              href="/reviews"
              className="ml-1 inline-flex h-11 items-center gap-1.5 rounded-full bg-obsidian px-5 text-xs font-semibold uppercase tracking-[0.14em] text-champagne-light transition-colors hover:bg-sapphire"
            >
              All 23 Reviews
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Polite status announcement */}
        <p className="visually-hidden" role="status" aria-live="polite">
          Showing testimonial {index + 1} of {total}: {TESTIMONIALS[index].name}
        </p>

        {/* Animated 3-Card Showcase */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {currentItems.map((item, slot) => (
              <motion.article
                key={`${item.id}-${index}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${((index + slot) % total) + 1} of ${total}`}
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -14, scale: 0.98 }}
                transition={{
                  duration: 0.45,
                  delay: slot * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`flex h-full flex-col justify-between rounded-3xl border bg-white p-7 shadow-[0_14px_40px_rgba(7,12,24,0.06)] transition-shadow hover:shadow-[0_20px_50px_rgba(7,12,24,0.1)] ${
                  slot === 0 ? "border-champagne/60" : "border-obsidian/8"
                } ${slot === 2 ? "hidden lg:flex" : slot === 1 ? "hidden md:flex" : "flex"}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-champagne" aria-hidden="true">
                      {Array.from({ length: 5 }).map((_, s) => (
                        <Star key={s} className="h-4 w-4 fill-champagne" />
                      ))}
                    </div>
                    <Quote className="h-7 w-7 text-champagne/30" />
                  </div>

                  <p className="mt-5 text-[15px] leading-relaxed text-ink/85">
                    “{item.quote}”
                  </p>
                </div>

                <div className="mt-7 flex items-center gap-3.5 border-t border-obsidian/8 pt-5">
                  {item.image ? (
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-champagne/40">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover object-top"
                        sizes="48px"
                      />
                    </div>
                  ) : (
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-obsidian to-sapphire font-serif text-lg font-semibold text-champagne-light ring-2 ring-champagne/30">
                      {item.name
                        .split(" ")
                        .map((w) => w[0])
                        .slice(0, 2)
                        .join("")}
                    </div>
                  )}
                  <div>
                    <h3 className="font-serif text-xl font-semibold leading-tight text-obsidian">
                      {item.name}
                    </h3>
                    <p className="mt-0.5 inline-flex items-center gap-1 text-xs font-medium text-slate-muted">
                      <MapPin className="h-3 w-3 text-champagne-dark" />
                      {item.location}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* Counter & Quick Progress Dots */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-muted">
            Review <span className="text-obsidian">{String(index + 1).padStart(2, "0")}</span> /{" "}
            {total}
          </p>
          <div className="flex flex-wrap items-center gap-1.5">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.id}
                type="button"
                aria-label={`View review by ${t.name}`}
                aria-current={i === index ? "true" : undefined}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index
                    ? "w-7 bg-champagne"
                    : "w-2 bg-obsidian/15 hover:bg-champagne/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
