"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Youtube,
} from "lucide-react";
import { DISCLAIMERS, OFFICES, SITE_META, buildWhatsAppUrl } from "@/data/business";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-obsidian text-white">
      {/* Subtle decorative top border glow */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-champagne/60 to-transparent" />
      <div className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-sapphire/25 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-champagne/8 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-20 sm:px-6 lg:px-8">
        {/* Top CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 flex flex-col items-start justify-between gap-8 rounded-3xl border border-champagne/25 bg-gradient-to-br from-midnight via-midnight to-sapphire/40 p-8 sm:p-10 lg:flex-row lg:items-center"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-champagne">
              Begin With Clarity
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-5xl">
              Honest Advice For Every International Journey.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">
              Speak directly with our advisory team in Canada or India during business hours:{" "}
              <span className="text-champagne-light">{SITE_META.hours}</span>.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact#consultation-form"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-champagne to-champagne-light px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian shadow-[0_10px_30px_rgba(200,164,93,0.3)] transition-transform duration-300 hover:-translate-y-0.5"
            >
              Book a Consultation
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={buildWhatsAppUrl("Hello The King Visa Way, I would like to book a visa consultation.", "ludhiana")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/10 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-300 transition-colors hover:bg-emerald-500/20"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </a>
          </div>
        </motion.div>

        {/* Main Footer Grid: Brand + Navigation + All 3 Offices */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-4">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-champagne/50 bg-white p-1.5 shadow-[0_8px_28px_rgba(200,164,93,0.22)]">
                <Image
                  src={SITE_META.logoPath}
                  alt="The King Visa Way Logo"
                  width={80}
                  height={80}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-serif text-xl font-semibold tracking-[0.14em] text-white">
                  THE KING VISA WAY
                </p>
                <p className="text-[10px] uppercase tracking-[0.26em] text-champagne">
                  {SITE_META.tagline}
                </p>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/65">
              The King Visa Way is committed to providing ethical, honest, and
              client-focused visa guidance. As a growing consultancy, we believe
              in transparency and clear communication with our clients.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/80">
              <Clock className="h-3.5 w-3.5 text-champagne" />
              {SITE_META.hours}
            </div>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={SITE_META.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="The King Visa Way on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-all hover:border-champagne hover:bg-champagne/10 hover:text-champagne-light"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SITE_META.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="The King Visa Way on YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-all hover:border-champagne hover:bg-champagne/10 hover:text-champagne-light"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href={buildWhatsAppUrl("Hello The King Visa Way, I have a visa enquiry.", "ludhiana")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp The King Visa Way"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-all hover:border-emerald-400 hover:bg-emerald-500/15 hover:text-emerald-300"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-champagne">
              Navigation
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-white/75">
              {[
                { label: "Home", href: "/" },
                { label: "About", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Destinations", href: "/destinations" },
                { label: "Success Stories", href: "/success-stories" },
                { label: "Reviews", href: "/reviews" },
                { label: "FAQ", href: "/faq" },
                { label: "Contact", href: "/contact" },
                { label: "Privacy Policy", href: "/privacy-policy" },
                { label: "Terms & Conditions", href: "/terms-conditions" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1 transition-colors hover:text-champagne-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ALL 3 Offices Column */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:col-span-6 lg:grid-cols-3">
            {OFFICES.map((office) => (
              <div
                key={office.id}
                className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-champagne/35"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne">
                  {office.title}
                </p>
                <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-white/75">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne/80" />
                  <span>
                    {office.addressLines.map((ln, i) => (
                      <span key={i} className="block">
                        {ln}
                      </span>
                    ))}
                  </span>
                </p>
                <div className="mt-auto space-y-2 pt-4 text-xs">
                  <a
                    href={office.emailHref}
                    className="flex items-start gap-2 break-all text-white/80 transition-colors hover:text-champagne-light"
                  >
                    <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-champagne/80" />
                    <span>{office.email}</span>
                  </a>
                  <a
                    href={office.phoneHref}
                    className="flex items-center gap-2 text-white/85 transition-colors hover:text-champagne-light"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-champagne/80" />
                    <span>{office.phoneDisplay}</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello The King Visa Way (${office.shortLabel}), I would like visa guidance.`,
                      office.id
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-emerald-300 transition-colors hover:text-emerald-200"
                  >
                    <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>WhatsApp: {office.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Independent Consultancy Disclaimer */}
        <div className="mt-14 rounded-2xl border border-white/10 bg-white/[0.025] px-5 py-4 text-center text-xs leading-relaxed text-white/60">
          {DISCLAIMERS.valuesAffiliation} {DISCLAIMERS.visaSuccess} {DISCLAIMERS.services}
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>{SITE_META.copyright}</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-champagne-light">
              Privacy Policy
            </Link>
            <Link href="/terms-conditions" className="hover:text-champagne-light">
              Terms & Conditions
            </Link>
            <span className="text-white/35">{SITE_META.originalCredit}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
