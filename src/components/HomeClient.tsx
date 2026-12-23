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
  Globe2,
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
  KEY_COUNTERS,
  PROCESS_STEPS,
} from "@/data/content";
import { DISCLAIMERS, OFFICES, buildWhatsAppUrl } from "@/data/business";
import { AnimatedCounter, Reveal, SectionHeader, TiltCard } from "./MotionPrimitives";
import { VisaStatsTicker } from "./VisaStatsTicker";
import { PartnerLogosCarousel } from "./PartnerLogosCarousel";
import { SuccessGalleryCarousel } from "./SuccessGalleryCarousel";
import { TestimonialsCarousel } from "./TestimonialsCarousel";
import { YouTubeSection } from "./YouTubeSection";
import { ConsultationForm } from "./ConsultationForm";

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
    { src: "/images/hero/hero-aviation.jpg", alt: "International airport glass terminal at twilight overlooking aircraft wing" },
    { src: "/images/hero/hero-skyline.jpg", alt: "Sydney Harbour skyline at blue hour with glowing city lights" },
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
          1. CINEMATIC FULL-SCREEN HERO
      ============================================================ */}
      <section
        ref={heroRef}
        className="relative flex min-h-[100svh] items-center overflow-hidden bg-obsidian pt-28 text-white"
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
                className="hero-kenburns object-cover object-center"
                sizes="100vw"
              />
            </div>
          ))}
        </motion.div>

        {/* Deep Luxury Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian/92 via-obsidian/70 to-obsidian/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/65" />
        <div className="grain-overlay pointer-events-none absolute inset-0" />

        {/* Decorative subtle floating orbs */}
        <div className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-champagne/10 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-1/4 h-96 w-96 rounded-full bg-sapphire/35 blur-3xl" />

        {/* Foreground Content */}
        <motion.div
          style={{ opacity: contentOpacity }}
          className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-20 pt-10 sm:px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex items-center gap-3 rounded-full border border-champagne/40 bg-obsidian/55 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-champagne-light backdrop-blur-md"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
                {HERO_CONTENT.eyebrow}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 font-serif text-5xl font-medium leading-[1.02] tracking-tight text-white sm:text-7xl lg:text-[5.25rem]"
              >
                Your Global Journey{" "}
                <span className="text-gold-gradient italic">Starts Here.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="mt-6 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg"
              >
                {HERO_CONTENT.subheadline}
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.34 }}
                className="mt-3 text-xs font-medium uppercase tracking-[0.22em] text-champagne-light/90"
              >
                {HERO_CONTENT.originalTagline}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <Link
                  href={HERO_CONTENT.primaryCta.href}
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-champagne to-champagne-light px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] text-obsidian shadow-[0_14px_40px_rgba(200,164,93,0.38)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_46px_rgba(200,164,93,0.52)]"
                >
                  {HERO_CONTENT.primaryCta.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={HERO_CONTENT.secondaryCta.href}
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/8 px-8 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md transition-all duration-300 hover:border-champagne hover:bg-white/15"
                >
                  {HERO_CONTENT.secondaryCta.label}
                  <ArrowUpRight className="h-4 w-4 text-champagne-light" />
                </Link>
              </motion.div>
            </div>

            {/* Floating Glassmorphic Advisory Summary Card */}
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-4"
            >
              <div className="rounded-3xl border border-white/15 bg-obsidian/65 p-6 backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.4)]">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-champagne">
                      Global Advisory Desks
                    </p>
                    <p className="mt-0.5 font-serif text-2xl text-white">Canada &amp; India</p>
                  </div>
                  <Globe2 className="h-7 w-7 text-champagne" />
                </div>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div>
                    <p className="font-serif text-3xl font-semibold text-champagne-light">
                      1,998
                    </p>
                    <p className="text-[11px] uppercase tracking-wider text-white/60">
                      Visas Stamped 2025
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-3xl font-semibold text-white">8+</p>
                    <p className="text-[11px] uppercase tracking-wider text-white/60">
                      Years Experience
                    </p>
                  </div>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                  <span className="text-white/70">Edmonton · Ludhiana · Chandigarh</span>
                  <a
                    href={buildWhatsAppUrl("Hello The King Visa Way, I would like a visa consultation.", "ludhiana")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-emerald-300 hover:underline"
                  >
                    WhatsApp →
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Hero Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2">
          {heroImages.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setHeroSlide(i)}
              aria-label={`Show hero background ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                heroSlide === i ? "w-10 bg-champagne" : "w-3 bg-white/35 hover:bg-white/60"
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
          3. ABOUT US & OUR EXPERTISE
      ============================================================ */}
      <section className="relative bg-ivory py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
            {/* Editorial Visual */}
            <Reveal className="lg:col-span-5">
              <div className="relative">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-[0_28px_70px_rgba(7,12,24,0.16)]">
                  <Image
                    src="/images/lifestyle/consultancy-office.jpg"
                    alt="The King Visa Way advisory office environment"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/55 via-transparent to-transparent" />
                </div>

                {/* Floating Stat Emblem */}
                <div className="absolute -bottom-6 -right-4 rounded-2xl border border-champagne/40 bg-obsidian p-5 text-white shadow-2xl sm:-right-8">
                  <p className="font-serif text-4xl font-semibold text-champagne-light">8+</p>
                  <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75">
                    Years of Experience
                  </p>
                </div>
              </div>
            </Reveal>

            {/* Copy */}
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="About Us · Welcome to The King Visa Way"
                title="Honest, Transparent & Ethical Visa Guidance"
                description={ABOUT_CONTENT.introShort}
              />

              <Reveal delay={0.12} className="mt-7 rounded-2xl border border-champagne/30 bg-white p-6 shadow-sm">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne-dark">
                  Our Expertise · {ABOUT_CONTENT.expertiseTagline}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-medium text-obsidian sm:text-3xl">
                  {ABOUT_CONTENT.expertiseTitle}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-muted sm:text-[15px]">
                  {ABOUT_CONTENT.expertiseBody}
                </p>
              </Reveal>

              {/* Animated Counters Grid */}
              <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {KEY_COUNTERS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-obsidian/10 bg-white/80 p-4 text-center shadow-sm"
                  >
                    <p className="font-serif text-3xl font-semibold text-obsidian sm:text-4xl">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-slate-muted">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-obsidian px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-champagne-light transition-colors hover:bg-sapphire"
                >
                  Discover Our Story
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian underline decoration-champagne underline-offset-8 transition-colors hover:text-champagne-dark"
                >
                  Visit Our 3 Offices
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          4. OUR KEY SERVICES & EXTENDED VISA SOLUTIONS
      ============================================================ */}
      <section className="relative overflow-hidden bg-obsidian py-24 text-white sm:py-32">
        <div className="pointer-events-none absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-sapphire/35 blur-3xl" />
        <div className="grain-overlay pointer-events-none absolute inset-0" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              theme="dark"
              eyebrow="Our Key Services"
              title="We Provide Specialized Visa Guidance"
              description="Clear documentation checklists, honest profile evaluations, and structured support across every major travel, study, visit, and family pathway."
            />
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-champagne/50 bg-champagne/10 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-champagne-light transition-colors hover:bg-champagne hover:text-obsidian"
            >
              Explore Our Visa Services
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* 5 Core Original Services */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CORE_SERVICES.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.06}>
                <TiltCard intensity={5}>
                  <Link
                    href={`/services#${service.id}`}
                    className="card-luxury-border group flex h-full flex-col rounded-3xl border border-white/10 bg-midnight/90 p-7 transition-all duration-300 hover:bg-midnight"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-champagne/35 bg-champagne/12 text-champagne-light transition-all duration-300 group-hover:bg-champagne group-hover:text-obsidian">
                      <ServiceIcon name={service.icon} />
                    </div>
                    <h3 className="mt-6 font-serif text-2xl font-medium text-white group-hover:text-champagne-light">
                      {service.homepageLabel}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/70">
                      {service.description}
                    </p>
                    {service.disclaimer && (
                      <p className="mt-3 text-[11px] font-medium text-champagne-light/85">
                        {service.disclaimer}
                      </p>
                    )}
                    <ul className="mt-5 space-y-1.5 text-xs text-white/60">
                      {service.highlights.map((h) => (
                        <li key={h} className="flex items-center gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-champagne" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto inline-flex items-center gap-1.5 pt-6 text-xs font-semibold uppercase tracking-[0.16em] text-champagne-light">
                      <span>Learn More</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                </TiltCard>
              </Reveal>
            ))}

            {/* 6th card summarizing extended categories */}
            <Reveal delay={0.3}>
              <div className="card-luxury-border flex h-full flex-col justify-between rounded-3xl border border-champagne/30 bg-gradient-to-br from-sapphire/50 via-midnight to-obsidian p-7">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne-light">
                    Additional Categories
                  </p>
                  <h3 className="mt-3 font-serif text-3xl font-medium text-white">
                    Temporary Activity, Work &amp; Documentation
                  </h3>
                  <div className="mt-5 space-y-3">
                    {EXTENDED_SERVICES.map((ext) => (
                      <div key={ext.id} className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                        <p className="text-sm font-semibold text-white">{ext.title}</p>
                        <p className="mt-1 text-xs text-white/65">{ext.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="mt-5 text-[11px] text-white/55">{DISCLAIMERS.services}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================================================
          5. EXPLORE 8 DESTINATIONS
      ============================================================ */}
      <section className="relative bg-ivory py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow="Visa & Immigration Services Across Our Global Network"
              title="Explore Destinations"
              description="Comprehensive guidance across Australia, Canada, the United Kingdom, New Zealand, the 29-country Schengen Area, Dubai, Singapore, and Malaysia."
            />
            <Link
              href="/destinations"
              className="inline-flex items-center gap-2 rounded-full bg-obsidian px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-champagne-light transition-colors hover:bg-sapphire"
            >
              See All Destinations
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DESTINATIONS.map((dest, idx) => (
              <Reveal key={dest.id} delay={idx * 0.05}>
                <TiltCard intensity={6}>
                  <Link
                    href={`/destinations#${dest.id}`}
                    className="group relative flex h-[390px] flex-col justify-end overflow-hidden rounded-3xl bg-obsidian p-6 text-white shadow-[0_18px_45px_rgba(7,12,24,0.12)]"
                  >
                    <Image
                      src={dest.image}
                      alt={dest.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian/95 via-obsidian/35 to-transparent transition-opacity duration-300 group-hover:from-obsidian" />

                    <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-obsidian/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne-light backdrop-blur-md">
                      {dest.regionTag}
                    </span>

                    <div className="relative z-10">
                      <h3 className="font-serif text-3xl font-medium leading-tight text-white group-hover:text-champagne-light">
                        {dest.name.replace(" (Europe)", "").replace(" (UAE)", "")}
                      </h3>
                      <p className="mt-1.5 text-xs text-white/75 line-clamp-2">
                        {dest.categories.slice(0, 3).join(" · ")}
                      </p>
                      <div className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-champagne-light">
                        <span>Explore</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                </TiltCard>
              </Reveal>
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-slate-muted">{DISCLAIMERS.countries}</p>
        </div>
      </section>

      {/* ============================================================
          6. AUSTRALIA LIFESTYLE SPOTLIGHT
      ============================================================ */}
      <section className="relative bg-sand/60 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Featured Lifestyle · Australia"
            title="Experience Life Down Under"
            description="Discover why thousands of visitors and students choose Australia for its effortless blend of coastal beauty, vibrant cities, café culture, and outdoor freedom."
            align="center"
          />

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {AUSTRALIA_LIFESTYLE.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.07}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-obsidian/8 bg-white shadow-[0_12px_36px_rgba(7,12,24,0.06)] transition-transform duration-300 hover:-translate-y-1.5">
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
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
            <div className="pointer-events-none absolute left-10 right-10 top-9 hidden h-px bg-obsidian/10 lg:block">
              <div className="process-line-fill h-full w-full bg-gradient-to-r from-champagne via-champagne-light to-champagne" />
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step, idx) => (
                <Reveal key={step.number} delay={idx * 0.08}>
                  <div className="relative flex h-full flex-col rounded-3xl border border-obsidian/10 bg-ivory/65 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-champagne/60 hover:bg-white hover:shadow-xl">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-champagne/40 bg-obsidian font-serif text-2xl font-semibold text-champagne-light shadow-md">
                      {step.number}
                    </div>
                    <h3 className="mt-6 font-serif text-2xl font-semibold text-obsidian">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-muted">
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
          8. ANONYMIZED VISA SUCCESS GALLERY
      ============================================================ */}
      <SuccessGalleryCarousel />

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
      <section className="relative bg-ivory py-24 sm:py-32">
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
                    className="rounded-2xl border border-obsidian/10 bg-white p-5 shadow-sm transition-colors hover:border-champagne/50"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-champagne-dark">
                      {office.role}
                    </p>
                    <p className="mt-1.5 text-sm text-ink/80">{office.fullAddress}</p>
                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs font-medium">
                      <a href={office.phoneHref} className="text-obsidian hover:text-champagne-dark">
                        {office.phoneDisplay}
                      </a>
                      <a href={office.emailHref} className="text-slate-muted hover:text-champagne-dark">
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
