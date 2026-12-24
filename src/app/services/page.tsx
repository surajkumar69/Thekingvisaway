import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Clock,
  FileCheck2,
  GraduationCap,
  Heart,
  Plane,
  ShieldAlert,
  Users,
} from "lucide-react";
import { CORE_SERVICES, EXTENDED_SERVICES, PROCESS_STEPS } from "@/data/content";
import { DISCLAIMERS, OFFICES, buildWhatsAppUrl } from "@/data/business";
import { PageHero } from "@/components/PageHero";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";
import { ConsultationForm } from "@/components/ConsultationForm";

export const metadata: Metadata = {
  title: "Visa Services",
  description:
    "Explore visa guidance services from The King Visa Way: Family Visa, Study Visa, Career Assistance, Tourist Visa, Visitor Visa, Work Visa Guidance, Temporary Activity, and Documentation.",
};

function IconFor({ name }: { name: string }) {
  const cls = "h-6 w-6";
  switch (name) {
    case "plane": return <Plane className={cls} />;
    case "users": return <Users className={cls} />;
    case "graduation-cap": return <GraduationCap className={cls} />;
    case "heart": return <Heart className={cls} />;
    case "briefcase": return <Briefcase className={cls} />;
    case "clock": return <Clock className={cls} />;
    default: return <FileCheck2 className={cls} />;
  }
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Specialized Visa Guidance & Documentation Support"
        description="Honest eligibility assessments, tailored documentation checklists, and step-by-step application guidance across every major visa category."
        breadcrumb="Services"
        ctaLabel="Request a Callback"
        ctaHref="#services-enquiry"
      />

      {/* Core 5 Services */}
      <section className="bg-ivory py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Core Visa Services"
            title="Five Signature Advisory Streams"
            description="All original service offerings from The King Visa Way, presented with clear scope and documentation expectations."
          />

          <div className="mt-14 space-y-6">
            {CORE_SERVICES.map((service, idx) => (
              <Reveal key={service.id} delay={idx * 0.04}>
                <article
                  id={service.id}
                  className="scroll-mt-32 rounded-2xl border border-slate-200 border-t-4 border-t-[#0B5ED7] bg-white p-7 shadow-[0_12px_34px_rgba(6,37,81,0.06)] transition-shadow hover:shadow-[0_18px_46px_rgba(6,37,81,0.1)] sm:p-9"
                >
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-8">
                      <div className="flex items-center gap-4">
                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#0B5ED7]">
                          <IconFor name={service.icon} />
                        </div>
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0B5ED7]">
                            {service.homepageLabel}
                          </p>
                          <h2 className="text-2xl font-extrabold text-[#062551] sm:text-3xl">
                            {service.title}
                          </h2>
                        </div>
                      </div>
                      <p className="mt-5 text-base font-medium leading-relaxed text-ink/90">
                        {service.description}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-muted">
                        {service.extendedDescription}
                      </p>
                      {service.disclaimer && (
                        <p className="mt-3 inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-900">
                          <ShieldAlert className="h-4 w-4 shrink-0 text-amber-600" />
                          {service.disclaimer}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col justify-between gap-5 rounded-2xl border border-obsidian/8 bg-ivory/65 p-6 lg:col-span-4">
                      <ul className="space-y-2 text-sm text-obsidian">
                        {service.highlights.map((h) => (
                          <li key={h} className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-champagne-dark" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                      <a
                        href={buildWhatsAppUrl(
                          `Hello The King Visa Way, I would like guidance regarding ${service.title}.`,
                          "ludhiana"
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0B5ED7] px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-sm transition-colors hover:bg-[#0948A8]"
                      >
                        Enquire About {service.title}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Mandatory Services Disclaimer */}
          <div className="mt-10 flex items-center gap-3 rounded-2xl border border-champagne/40 bg-champagne/10 px-6 py-4 text-sm font-medium text-obsidian">
            <ShieldAlert className="h-5 w-5 shrink-0 text-champagne-dark" />
            <p>{DISCLAIMERS.services} {DISCLAIMERS.government}</p>
          </div>
        </div>
      </section>

      {/* Extended Categories */}
      <section className="border-y border-slate-200 bg-[#F8FAFC] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Additional Visa Services"
            title="Expanded Advisory & Documentation Support"
            description="Complementary support categories designed for travelers, professionals, and short-term international participants."
          />

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {EXTENDED_SERVICES.map((service) => (
              <div
                key={service.id}
                id={service.id}
                className="flex flex-col rounded-2xl border border-slate-200 border-t-4 border-t-[#C59D4B] bg-white p-8 shadow-[0_10px_28px_rgba(6,37,81,0.06)] transition-all hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(6,37,81,0.1)]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FDF8EC] text-[#C59D4B]">
                  <IconFor name={service.icon} />
                </div>
                <h3 className="mt-5 text-2xl font-extrabold text-[#062551]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {service.description}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-500">
                  {service.extendedDescription}
                </p>
                {service.disclaimer && (
                  <p className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-800">
                    {service.disclaimer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((s) => (
              <div key={s.number} className="rounded-2xl border border-obsidian/10 bg-ivory/60 p-6">
                <p className="font-serif text-3xl font-semibold text-champagne-dark">{s.number}</p>
                <h3 className="mt-2 font-serif text-2xl font-medium text-obsidian">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-muted">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Have any query / Hire Us */}
      <section id="services-enquiry" className="bg-ivory py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Have Any Query?"
                title="Our Experts Are Ready to Guide You"
                description="Let's talk about your profile and visa requirements. No false promises — only transparent, realistic advice."
              />
              <div className="mt-8 space-y-3 text-sm">
                <a
                  href={OFFICES[1].phoneHref}
                  className="block font-semibold text-obsidian hover:text-champagne-dark"
                >
                  India Desk: {OFFICES[1].phoneDisplay}
                </a>
                <a
                  href={OFFICES[0].phoneHref}
                  className="block font-semibold text-obsidian hover:text-champagne-dark"
                >
                  Canada Head Office: {OFFICES[0].phoneDisplay}
                </a>
                <Link
                  href="/faq"
                  className="inline-flex items-center gap-1.5 pt-2 text-xs font-semibold uppercase tracking-[0.16em] text-champagne-dark hover:underline"
                >
                  Read Frequently Asked Questions →
                </Link>
              </div>
            </div>
            <div className="lg:col-span-7">
              <ConsultationForm id="services-form" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
