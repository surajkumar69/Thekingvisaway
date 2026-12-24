"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight } from "lucide-react";

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
  ctaLabel,
  ctaHref,
}: {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#062551] via-[#0A3A7E] to-[#0B5ED7] pb-20 pt-36 text-white sm:pb-24 sm:pt-44">
      <div className="visa-grid-pattern pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#38A1F3]/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-[#38A1F3] via-white/70 to-[#0B5ED7]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-medium text-sky-100/80">
          <Link href="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-sky-300" />
          <span className="text-white">{breadcrumb}</span>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-sky-100 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
            {eyebrow}
          </p>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-sky-100/90 sm:text-lg">
            {description}
          </p>

          {ctaLabel && ctaHref && (
            <div className="mt-8">
              <Link
                href={ctaHref}
                className="inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#062551] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-sky-50"
              >
                {ctaLabel}
                <ArrowRight className="h-4 w-4 text-[#0B5ED7]" />
              </Link>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
