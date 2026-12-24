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
  Phone,
  Youtube,
} from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { DISCLAIMERS, OFFICES, SITE_META, buildWhatsAppUrl } from "@/data/business";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#062551] text-white">
      <div className="h-1.5 w-full bg-gradient-to-r from-[#0B5ED7] via-[#C59D4B] to-[#0B5ED7]" />
      <div className="visa-grid-pattern pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-20 sm:px-6 lg:px-8">
        {/* Authoritative Corporate CTA Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 flex flex-col items-start justify-between gap-8 rounded-2xl border border-[#C59D4B]/35 bg-gradient-to-r from-[#0A3470] via-[#0B5ED7] to-[#0948A8] p-8 shadow-[0_20px_50px_rgba(0,0,0,0.28)] sm:p-10 lg:flex-row lg:items-center"
        >
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-100">
              Begin With Clarity
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Honest Advice For Every International Journey.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-sky-100/90 sm:text-base">
              Speak directly with our advisory team in Canada or India:{" "}
              <span className="font-semibold text-white">{SITE_META.hours}</span>.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/contact#consultation-form"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#062551] shadow-md transition-transform duration-200 hover:-translate-y-0.5 hover:bg-sky-50"
            >
              Book a Consultation
              <ArrowUpRight className="h-4 w-4 text-[#0B5ED7]" />
            </Link>
            <a
              href={buildWhatsAppUrl("Hello The King Visa Way, I would like to book a visa consultation.", "ludhiana")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-md transition-colors hover:bg-[#1EB958]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp Us
            </a>
          </div>
        </motion.div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column — Clean White Plate for Logo (no circle!) */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3.5 rounded-2xl bg-white px-5 py-3 shadow-lg"
            >
              <Image
                src={SITE_META.logoPath}
                alt="The King Visa Way Logo"
                width={72}
                height={72}
                className="h-14 w-14 shrink-0 object-contain"
              />
              <div>
                <p className="text-base font-extrabold tracking-[0.06em] text-[#062551]">
                  THE KING VISA WAY
                </p>
                <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0B5ED7]">
                  Global Visa Consultancy
                </p>
              </div>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-relaxed text-sky-100/80">
              The King Visa Way is committed to providing ethical, honest, and
              client-focused visa guidance. As a growing consultancy, we believe
              in transparency and clear communication with our clients.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-medium text-white">
              <Clock className="h-3.5 w-3.5 text-[#38BDF8]" />
              {SITE_META.hours}
            </div>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={SITE_META.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="The King Visa Way on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-all hover:border-white hover:bg-white hover:text-[#062551]"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SITE_META.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="The King Visa Way on YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white transition-all hover:border-white hover:bg-white hover:text-red-600"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href={buildWhatsAppUrl("Hello The King Visa Way, I have a visa enquiry.", "ludhiana")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp The King Visa Way"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-400/40 bg-emerald-500/20 text-emerald-300 transition-all hover:bg-[#25D366] hover:text-white"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#38BDF8]">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-sky-100/85">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Destinations", href: "/destinations" },
                { label: "Success Stories", href: "/success-stories" },
                { label: "Client Reviews", href: "/reviews" },
                { label: "FAQ", href: "/faq" },
                { label: "Contact", href: "/contact" },
                { label: "Privacy Policy", href: "/privacy-policy" },
                { label: "Terms & Conditions", href: "/terms-conditions" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1 transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ALL 3 Offices Column */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:col-span-6">
            {OFFICES.map((office) => (
              <div
                key={office.id}
                className="flex flex-col rounded-2xl border border-white/15 bg-white/[0.06] p-5 transition-colors hover:border-[#38BDF8]/60 hover:bg-white/[0.09]"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#38BDF8]">
                  {office.title}
                </p>
                <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-sky-100/85">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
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
                    className="flex items-start gap-2 break-all text-white/90 transition-colors hover:text-white"
                  >
                    <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
                    <span>{office.email}</span>
                  </a>
                  <a
                    href={office.phoneHref}
                    className="flex items-center gap-2 font-semibold text-white transition-colors hover:text-[#38BDF8]"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]" />
                    <span>{office.phoneDisplay}</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello The King Visa Way (${office.shortLabel}), I would like visa guidance.`,
                      office.id
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 font-semibold text-emerald-300 transition-colors hover:text-emerald-200"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                    <span>WhatsApp: {office.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Independent Consultancy Disclaimer */}
        <div className="mt-14 rounded-xl border border-white/15 bg-white/[0.05] px-5 py-4 text-center text-xs leading-relaxed text-sky-100/80">
          {DISCLAIMERS.valuesAffiliation} {DISCLAIMERS.visaSuccess} {DISCLAIMERS.services}
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-sky-100/65 sm:flex-row">
          <p>{SITE_META.copyright}</p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms-conditions" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
            <span className="text-sky-100/45">{SITE_META.originalCredit}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
