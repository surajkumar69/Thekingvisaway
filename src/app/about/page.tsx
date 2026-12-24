import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Compass, ShieldCheck, Target } from "lucide-react";
import { ABOUT_CONTENT, KEY_COUNTERS } from "@/data/content";
import { DISCLAIMERS } from "@/data/business";
import { PageHero } from "@/components/PageHero";
import { AnimatedCounter, Reveal, SectionHeader } from "@/components/MotionPrimitives";
import { PartnerLogosCarousel } from "@/components/PartnerLogosCarousel";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about The King Visa Way's ethical, transparent, and client-focused approach to visa guidance, our mission, our values, and our expertise.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About The King Visa Way"
        title="Ethical, Honest & Client-Focused Visa Guidance"
        description="As a growing international consultancy, we believe in transparency, realistic advice, and clear communication at every stage."
        breadcrumb="About Us"
        ctaLabel="Book a Consultation"
        ctaHref="/contact#consultation-form"
      />

      {/* Introduction & Expertise */}
      <section className="bg-ivory py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl">
                <Image
                  src="/images/lifestyle/consultancy-office.jpg"
                  alt="The King Visa Way consultation office"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="Who We Are"
                title="Built On Transparency & Informed Decisions"
                description={ABOUT_CONTENT.introFull}
              />

              <p className="mt-5 text-[15px] leading-relaxed text-slate-muted">
                {ABOUT_CONTENT.introShort}
              </p>

              {/* About Page Specialty Tags */}
              <div className="mt-7">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne-dark">
                  Our Specialized Focus Areas
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {ABOUT_CONTENT.aboutPageSpecialties.map((spec) => (
                    <span
                      key={spec}
                      className="inline-flex items-center gap-1.5 rounded-full border border-obsidian/15 bg-white px-4 py-2 text-xs font-semibold text-obsidian shadow-sm"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-champagne-dark" />
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Counters */}
          <div className="mt-20 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {KEY_COUNTERS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-3xl border border-obsidian/10 bg-white p-7 text-center shadow-sm"
              >
                <p className="font-serif text-4xl font-semibold text-obsidian sm:text-5xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Mission & Our Expertise */}
      <section className="border-y border-slate-200 bg-[#F8FAFC] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Reveal className="rounded-2xl border border-slate-200 border-t-4 border-t-[#C59D4B] bg-white p-9 shadow-[0_12px_34px_rgba(6,37,81,0.06)]">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FDF8EC] text-[#C59D4B]">
                <Target className="h-6 w-6" />
              </div>
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#9A7426]">
                Our Mission
              </p>
              <h2 className="mt-2.5 text-3xl font-extrabold text-[#062551]">
                The Right Advice, Far From False Promises
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {ABOUT_CONTENT.mission}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="rounded-2xl border border-slate-200 border-t-4 border-t-[#062551] bg-white p-9 shadow-[0_12px_34px_rgba(6,37,81,0.06)]">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0B5ED7]">
                <Compass className="h-6 w-6" />
              </div>
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#0B5ED7]">
                Our Expertise
              </p>
              <h2 className="mt-2.5 text-3xl font-extrabold text-[#062551]">
                {ABOUT_CONTENT.expertiseTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                {ABOUT_CONTENT.expertiseBody}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Values"
            title="Principles That Guide Every Consultation"
            description="Every file we review is anchored in honesty, transparency, and respect for immigration regulations."
            align="center"
          />

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {ABOUT_CONTENT.values.map((val, i) => (
              <Reveal key={val.title} delay={i * 0.06}>
                <div className="flex h-full flex-col rounded-3xl border border-obsidian/10 bg-ivory/60 p-7">
                  <span className="font-serif text-4xl font-semibold text-champagne/80">
                    0{i + 1}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-medium text-obsidian">
                    {val.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-muted">
                    {val.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-2xl border border-champagne/30 bg-ivory p-6 sm:flex-row">
            <p className="flex items-center gap-2.5 text-sm text-obsidian">
              <ShieldCheck className="h-5 w-5 shrink-0 text-champagne-dark" />
              <span>{DISCLAIMERS.valuesAffiliation} {DISCLAIMERS.services}</span>
            </p>
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-obsidian px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-champagne-light hover:bg-sapphire"
            >
              Explore Our Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <PartnerLogosCarousel />
    </>
  );
}
