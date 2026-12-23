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
    <section className="relative overflow-hidden bg-obsidian pb-20 pt-36 text-white sm:pb-24 sm:pt-44">
      {/* Cinematic gradients */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(22,48,94,0.65),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(200,164,93,0.12),transparent_55%)]" />
      <div className="grain-overlay pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-champagne/40 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-white/55">
          <Link href="/" className="transition-colors hover:text-champagne-light">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-champagne/60" />
          <span className="text-champagne-light">{breadcrumb}</span>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <p className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-champagne-light">
            <span className="h-px w-8 bg-champagne" />
            {eyebrow}
          </p>
          <h1 className="mt-4 font-serif text-4xl font-medium leading-[1.06] tracking-tight text-white sm:text-6xl">
            {title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-white/75 sm:text-lg">
            {description}
          </p>

          {ctaLabel && ctaHref && (
            <div className="mt-8">
              <Link
                href={ctaHref}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-champagne to-champagne-light px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian shadow-[0_10px_28px_rgba(200,164,93,0.3)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                {ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
