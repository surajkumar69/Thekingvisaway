"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Clock,
  FileCheck2,
  GraduationCap,
  Heart,
  Plane,
  ShieldCheck,
  Users,
} from "lucide-react";
import {
  ABOUT_CONTENT,
  AUSTRALIA_LIFESTYLE,
  CORE_SERVICES,
  DESTINATIONS,
  EXTENDED_SERVICES,
  HERO_CONTENT,
  PROCESS_STEPS,
} from "@/data/content";
import { DISCLAIMERS, OFFICES } from "@/data/business";
import { AnimatedCounter, Reveal, SectionHeader, TiltCard } from "./MotionPrimitives";
import { VisaStatsTicker } from "./VisaStatsTicker";
import { PartnerLogosCarousel } from "./PartnerLogosCarousel";
import { RecentVisaGallery } from "./RecentVisaGallery";
import { LatestPprSection } from "./LatestPprSection";
import { TestimonialsCarousel } from "./TestimonialsCarousel";
import { YouTubeSection } from "./YouTubeSection";
import { ConsultationForm } from "./ConsultationForm";
import { InstagramExpertiseReel } from "./InstagramExpertiseReel";

gsap.registerPlugin(ScrollTrigger);

function ServiceIcon({ name }: { name: string }) {
  const cls = "h-6 w-6";
  switch (name) {
    case "plane":
      return <Plane className={cls} />;
    case "users":
      return <Users className={cls} />;
    case "graduation-cap":
      return <GraduationCap className={cls} />;
    case "heart":
      return <Heart className={cls} />;
    case "briefcase":
      return <Briefcase className={cls} />;
    case "clock":
      return <Clock className={cls} />;
    default:
      return <FileCheck2 className={cls} />;
  }
}

export function HomeClient() {
  const heroRef = useRef<HTMLElement>(null);
  const processRef = useRef<HTMLDivElement>(null);
  const [heroSlide, setHeroSlide] = useState(0);

  const heroImages = [
    {
      src: "/images/hero/hero-traveler.jpg",
      alt: "Smiling young woman traveler holding a navy passport and boarding pass at a sunlit international airport",
    },
    {
      src: "/images/hero/hero-passport.jpg",
      alt: "Traveler holding navy passport and visa travel documents at a bright international airport",
    },
    {
      src: "/images/hero/hero-skyline.jpg",
      alt: "Sydney Harbour skyline at blue hour with glowing city lights",
    },
  ];

  // Parallax hero background bound cleanly to hero scroll progress
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(heroScroll, [0, 1], ["0%", "18%"]);
  const contentOpacity = useTransform(heroScroll, [0, 0.8], [1, 0.15]);

  // Ambient crossfade between hero backgrounds
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setHeroSlide((s) => (s + 1) % heroImages.length), 7500);
    return () => window.clearInterval(t);
  }, [heroImages.length]);

  // GSAP ScrollTrigger staggered entrance for process timeline
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !processRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".process-line-fill", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: processRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, processRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="overflow-x-clip">
      {/* ============================================================
          1. AUTHORITATIVE IMMIGRATION HERO (Logo-Matched Royal Navy & Blue)
      ============================================================ */}
      <section
        ref={heroRef}
        className="relative flex min-h-[86svh] items-center overflow-hidden bg-[#062551] pt-[124px] text-white"
      >
        {/* Parallax Multi-layer Background */}
        <motion.div style={{ y: bgY }} className="absolute inset-0">
          {heroImages.map((img, i) => (
            <div
              key={img.src}
              className={`absolute inset-0 transition-opacity duration-[1600ms] ease-out ${
                i === heroSlide ? "opacity-100" : "opacity-0"
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                priority={i === 0}
                fetchPriority={i === 0 ? "high" : "low"}
                className={`hero-kenburns object-cover ${
                  i === 0 ? "object-[72%_18%] md:object-[65%_22%]" : "object-center"
                }`}
                sizes="100vw"
              />
            </div>
          ))}
        </motion.div>

        {/* Crisp Left-Side Royal Navy Gradient — Keeps Passport & Airport Brightly Visible on Right */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#062551]/92 via-[#062551]/72 to-[#062551]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#062551]/70 via-transparent to-[#062551]/20" />

        {/* Foreground Content */}
        <motion.div
          style={{ opacity: contentOpacity }}
          className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8"
        >
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/50 bg-[#062551]/75 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5DE98] backdrop-blur-sm"
            >
              <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
              {HERO_CONTENT.eyebrow}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]"
            >
              Your Global Journey{" "}
              <span className="text-[#F5DE98]">Starts Here.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg"
            >
              {HERO_CONTENT.subheadline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.65, delay: 0.28 }}
              className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-sky-200"
            >
              <ShieldCheck className="h-4 w-4 text-[#D4AF37]" />
              {HERO_CONTENT.originalTagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Link
                href={HERO_CONTENT.primaryCta.href}
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#0B5ED7] px-7 py-4 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-[0_14px_34px_rgba(11,94,215,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1971E8]"
              >
                {HERO_CONTENT.primaryCta.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={HERO_CONTENT.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-lg border-2 border-white bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#062551] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-50"
              >
                {HERO_CONTENT.secondaryCta.label}
                <ArrowUpRight className="h-4 w-4 text-[#0B5ED7]" />
              </Link>
            </motion.div>

            {/* Compact White Trust Metrics Bar (leaves right-hand passport & aircraft clear!) */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.44, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 grid max-w-xl grid-cols-3 divide-x divide-slate-200 overflow-hidden rounded-xl border border-white/60 bg-white/95 text-[#062551] shadow-[0_18px_40px_rgba(0,0,0,0.22)] backdrop-blur-md"
            >
              <div className="px-4 py-3.5 sm:px-5">
                <p className="text-xl font-extrabold text-[#062551] sm:text-2xl">1,998</p>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Visas 2025
                </p>
              </div>
              <div className="px-4 py-3.5 sm:px-5">
                <p className="text-xl font-extrabold text-[#0B5ED7] sm:text-2xl">8+</p>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Years Exp.
                </p>
              </div>
              <div className="px-4 py-3.5 sm:px-5">
                <p className="text-xl font-extrabold text-[#062551] sm:text-2xl">3</p>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Offices CA/IN
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Hero Slide Indicators */}
        <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2">
          {heroImages.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setHeroSlide(i)}
              aria-label={`Show hero background ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                heroSlide === i ? "w-10 bg-[#38BDF8]" : "w-3 bg-white/40 hover:bg-white/75"
              }`}
            />
          ))}
        </div>
      </section>

      {/* ============================================================
          2. MONTHLY VISA-STAMPED STATISTICS MARQUEE
      ============================================================ */}
      <VisaStatsTicker />

      {/* ============================================================
          3. ABOUT US & TWO-COLUMN INSTAGRAM REEL + NAVY EXPERTISE PANEL
      ============================================================ */}
      <section className="relative bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Original About Us Intro Preserved Cleanly */}
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <SectionHeader
              align="center"
              eyebrow="About Us · Welcome to The King Visa Way"
              title="Honest, Transparent & Ethical Visa Guidance"
              description={ABOUT_CONTENT.introShort}
            />
          </div>

          {/* Two-Column Showcase: Left Instagram Reel (9:16) | Right Navy Expertise Panel */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* LEFT SIDE — Real Playable Instagram Reel (centered on mobile above expertise) */}
            <Reveal className="lg:col-span-5">
              <InstagramExpertiseReel />
            </Reveal>

            {/* RIGHT SIDE — Premium Navy-Blue Our Expertise Panel */}
            <Reveal delay={0.12} className="lg:col-span-7">
              <div className="relative overflow-hidden rounded-3xl border-t-4 border-t-[#C59D4B] bg-gradient-to-br from-[#062551] via-[#08306B] to-[#0B3570] p-8 text-white shadow-[0_26px_65px_rgba(6,37,81,0.22)] sm:p-10 lg:p-12">
                <div className="visa-grid-pattern pointer-events-none absolute inset-0 opacity-35" />
                <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#C59D4B]/12 blur-3xl" />

                <div className="relative">
                  <p className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-white/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-[#F5DE98]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
                    OUR EXPERTISE
                  </p>

                  <h3 className="mt-5 text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-4xl">
                    {ABOUT_CONTENT.expertiseTitle}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-sky-100/90 sm:text-base">
                    {ABOUT_CONTENT.expertiseBody}
                  </p>

                  {/* Exact 4 Statistics Grid requested */}
                  <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="group rounded-2xl border border-white/15 bg-white/[0.08] p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/70 hover:bg-white/[0.12]">
                      <p className="text-3xl font-extrabold text-[#F5DE98] sm:text-4xl">
                        <AnimatedCounter value={500} suffix="+" />
                      </p>
                      <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.18em] text-white/85">
                        Visa Consultations
                      </p>
                    </div>

                    <div className="group rounded-2xl border border-white/15 bg-white/[0.08] p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/70 hover:bg-white/[0.12]">
                      <p className="text-3xl font-extrabold text-white sm:text-4xl">
                        <AnimatedCounter value={1000} suffix="+" />
                      </p>
                      <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.18em] text-white/85">
                        Profiles Assisted
                      </p>
                    </div>

                    <div className="group rounded-2xl border border-white/15 bg-white/[0.08] p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/70 hover:bg-white/[0.12]">
                      <p className="text-2xl font-extrabold uppercase tracking-[0.06em] text-[#7DD3FC] sm:text-3xl">
                        Trusted
                      </p>
                      <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.18em] text-white/85">
                        Visa Guidance
                      </p>
                    </div>

                    <div className="group rounded-2xl border border-white/15 bg-white/[0.08] p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/70 hover:bg-white/[0.12]">
                      <p className="text-3xl font-extrabold text-[#F5DE98] sm:text-4xl">
                        <AnimatedCounter value={8} suffix="+" />
                      </p>
                      <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.18em] text-white/85">
                        Years of Experience
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/15 pt-7">
                    <Link
                      href="/contact#consultation-form"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#C59D4B] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-[#062551] shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#D4AF37]"
                    >
                      Book a Consultation
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/about"
                      className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-white hover:text-[#062551]"
                    >
                      Discover Our Story
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================================================
          4. OUR KEY SERVICES — CRISP WHITE CORPORATE IMMIGRATION CARDS
      ============================================================ */}
      <section className="relative overflow-hidden border-y border-slate-200 bg-[#F4F7FB] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow="Our Key Services"
              title="We Provide Specialized Visa Guidance"
              description="Clear documentation checklists, honest profile evaluations, and structured support across every major travel, study, visit, and family pathway."
            />
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B5ED7] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-[0_10px_26px_rgba(11,94,215,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#0948A8]"
            >
              Explore Our Visa Services
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* 5 Core Original Services + 1 Extended Card — Crisp White w/ Blue Top Bar */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CORE_SERVICES.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.05}>
                <TiltCard intensity={4}>
                  <Link
                    href={`/services#${service.id}`}
                    className="group flex h-full flex-col rounded-2xl border border-slate-200 border-t-4 border-t-[#0B5ED7] bg-white p-7 shadow-[0_10px_30px_rgba(6,37,81,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0B5ED7] hover:shadow-[0_18px_45px_rgba(6,37,81,0.12)]"
                  >
                    <div className="flex h-13 w-13 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0B5ED7] transition-all duration-300 group-hover:bg-[#0B5ED7] group-hover:text-white">
                      <ServiceIcon name={service.icon} />
                    </div>
                    <h3 className="mt-5 text-xl font-extrabold text-[#062551] group-hover:text-[#0B5ED7]">
                      {service.homepageLabel}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>
                    {service.disclaimer && (
                      <p className="mt-3 rounded-lg bg-amber-50 px-3 py-1.5 text-[11px] font-semibold text-amber-800 border border-amber-200">
                        {service.disclaimer}
                      </p>
                    )}
                    <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs font-medium text-slate-700">
                      {service.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0B5ED7]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto inline-flex items-center gap-1.5 pt-6 text-xs font-bold uppercase tracking-[0.14em] text-[#0B5ED7]">
                      <span>Learn More</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                </TiltCard>
              </Reveal>
            ))}

            {/* 6th card — Royal Navy highlight summarizing extended categories */}
            <Reveal delay={0.28}>
              <div className="flex h-full flex-col justify-between rounded-2xl border-t-4 border-t-[#38BDF8] bg-gradient-to-br from-[#062551] to-[#0B3570] p-7 text-white shadow-[0_14px_38px_rgba(6,37,81,0.18)]">
                <div>
                  <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-sky-100">
                    Additional Categories
                  </span>
                  <h3 className="mt-4 text-2xl font-extrabold leading-snug text-white">
                    Temporary Activity, Work &amp; Documentation
                  </h3>
                  <div className="mt-5 space-y-3">
                    {EXTENDED_SERVICES.map((ext) => (
                      <div key={ext.id} className="rounded-xl border border-white/15 bg-white/10 p-3.5">
                        <p className="text-sm font-bold text-white">{ext.title}</p>
                        <p className="mt-1 text-xs leading-relaxed text-sky-100/85">{ext.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="mt-5 text-[11px] font-medium text-sky-100/75">{DISCLAIMERS.services}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================================================
          5. EXPLORE 8 DESTINATIONS — PREMIUM WHITE CARDS
      ============================================================ */}
      <section className="relative bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow="Visa & Immigration Services Across Our Global Network"
              title="Explore Destinations"
              description="Comprehensive guidance across Australia, Canada, the United Kingdom, New Zealand, the 29-country Schengen Area, Dubai, Singapore, and Malaysia."
            />
            <Link
              href="/destinations"
              className="inline-flex items-center gap-2 rounded-lg bg-[#062551] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#0B5ED7]"
            >
              See All Destinations
              <ArrowUpRight className="h-4 w-4 text-[#D4AF37]" />
            </Link>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DESTINATIONS.map((dest, idx) => (
              <Reveal key={dest.id} delay={idx * 0.05}>
                <TiltCard intensity={4}>
                  <Link
                    href={`/destinations#${dest.id}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_10px_30px_rgba(6,37,81,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C59D4B]/60 hover:shadow-[0_20px_46px_rgba(6,37,81,0.12)]"
                  >
                    <div className="relative h-52 overflow-hidden">
                      <Image
                        src={dest.image}
                        alt={dest.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                      <span className="absolute left-3.5 top-3.5 rounded-md bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#062551] shadow-sm backdrop-blur-sm">
                        {dest.regionTag}
                      </span>
                      <span className="absolute right-3.5 top-3.5 flex h-7 w-7 items-center justify-center rounded-md bg-[#062551]/90 text-[10px] font-bold text-[#F0D58A]">
                        {dest.flag}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="text-xl font-extrabold text-[#062551] group-hover:text-[#0B5ED7]">
                        {dest.name.replace(" (Europe)", "").replace(" (UAE)", "")}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600 line-clamp-2">
                        {dest.categories.slice(0, 3).join(" · ")}
                      </p>
                      <div className="mt-auto inline-flex items-center gap-1.5 border-t border-slate-100 pt-4 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0B5ED7]">
                        <span>Explore Guide</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                </TiltCard>
              </Reveal>
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-slate-500">{DISCLAIMERS.countries}</p>
        </div>
      </section>

      {/* ============================================================
          6. AUSTRALIA LIFESTYLE SPOTLIGHT
      ============================================================ */}
      <section className="relative border-t border-slate-200 bg-[#F8FAFC] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Featured Lifestyle · Australia"
            title="Experience Life Down Under"
            description="Discover why thousands of visitors and students choose Australia for its effortless blend of coastal beauty, vibrant cities, and outdoor freedom."
            align="center"
          />

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {AUSTRALIA_LIFESTYLE.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.07}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-obsidian/8 bg-white shadow-[0_12px_36px_rgba(7,12,24,0.06)] transition-transform duration-300 hover:-translate-y-1.5">
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-serif text-2xl font-medium text-obsidian">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-muted">
                      {item.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================
          7. HOW WE WORK — 01 TO 04 PROCESS
      ============================================================ */}
      <section className="relative bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Advisory Process"
            title="How We Work"
            description="A transparent, four-stage journey built around clarity, realistic advice, and thorough documentation."
            align="center"
          />

          <div ref={processRef} className="relative mt-16">
            {/* Connecting progress line on desktop */}
            <div className="pointer-events-none absolute left-10 right-10 top-9 hidden h-[2px] bg-slate-200 lg:block">
              <div className="process-line-fill h-full w-full bg-gradient-to-r from-[#062551] via-[#C59D4B] to-[#0B5ED7]" />
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step, idx) => (
                <Reveal key={step.number} delay={idx * 0.08}>
                  <div className="relative flex h-full flex-col rounded-2xl border border-slate-200 border-t-4 border-t-[#0B5ED7] bg-white p-7 shadow-[0_8px_28px_rgba(6,37,81,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(6,37,81,0.12)]">
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-[#062551] to-[#0B5ED7] text-xl font-extrabold text-white shadow-md">
                      {step.number}
                    </div>
                    <h3 className="mt-6 text-xl font-extrabold text-[#062551]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          8. RECENT VISA GALLERY (3 Large Cards + Thumbnail Carousel)
      ============================================================ */}
      <RecentVisaGallery showSeeAll={true} />

      {/* ============================================================
          9. LATEST PPR GALLERY (Separate Passport Request Section)
      ============================================================ */}
      <LatestPprSection showSeeAll={true} />

      {/* ============================================================
          9. PARTNER & ACCREDITATION LOGOS
      ============================================================ */}
      <PartnerLogosCarousel />

      {/* ============================================================
          10. CLIENT TESTIMONIALS (ALL 23 REVIEWS)
      ============================================================ */}
      <TestimonialsCarousel />

      {/* ============================================================
          11. YOUTUBE SUCCESS VIDEOS & SHORTS
      ============================================================ */}
      <YouTubeSection />

      {/* ============================================================
          12. BOOK A CONSULTATION SECTION
      ============================================================ */}
      <section className="relative border-t border-slate-200 bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Contact Us Today"
                title="Start Your Application With Honest Guidance"
                description="Reach out to our Edmonton Head Office or our Punjab & Chandigarh advisory branches. Every enquiry is answered directly by our team."
              />

              <div className="mt-9 space-y-4">
                {OFFICES.map((office) => (
                  <div
                    key={office.id}
                    className="rounded-2xl border border-slate-200 border-l-4 border-l-[#0B5ED7] bg-white p-5 shadow-[0_8px_24px_rgba(6,37,81,0.05)] transition-all hover:shadow-[0_12px_30px_rgba(6,37,81,0.1)]"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0B5ED7]">
                      {office.role}
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-[#062551]">{office.fullAddress}</p>
                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs font-semibold">
                      <a href={office.phoneHref} className="text-[#062551] hover:text-[#0B5ED7]">
                        {office.phoneDisplay}
                      </a>
                      <a href={office.emailHref} className="text-slate-600 hover:text-[#0B5ED7]">
                        {office.email}
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-2.5 rounded-2xl border border-champagne/30 bg-champagne/10 px-4 py-3 text-xs text-obsidian">
                <ShieldCheck className="h-4 w-4 shrink-0 text-champagne-dark" />
                <span>{DISCLAIMERS.government}</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ConsultationForm id="home-consultation-form" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
