import type { Metadata } from "next";
import { Plus, ShieldCheck } from "lucide-react";
import { FAQS } from "@/data/content";
import { DISCLAIMERS, OFFICES } from "@/data/business";
import { PageHero } from "@/components/PageHero";
import { ConsultationForm } from "@/components/ConsultationForm";
import { SectionHeader } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "FAQ — Frequently Asked Questions",
  description:
    "Clear answers about visa guarantees, government affiliation, documentation support, consultation fees, and applying without travel history.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Frequently Asked Questions"
        title="Do You Have Any Questions?"
        description="Straightforward, transparent answers to the most common questions clients ask before starting their visa journey."
        breadcrumb="FAQ"
      />

      <section className="bg-ivory py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Native Accessible Animated Accordion (Modern Web Guidance) */}
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="Honest Answers"
                title="Feel Free to Contact Us"
                description="Everything we do starts with realistic expectations and clear communication."
              />

              <section aria-label="Visa consultation questions" className="mt-10 space-y-4">
                {FAQS.map((faq, idx) => (
                  <details
                    key={faq.id}
                    open={idx === 0}
                    className="faq-item group rounded-2xl border border-obsidian/12 bg-white shadow-sm transition-colors open:border-champagne/60"
                  >
                    <summary className="flex items-center justify-between gap-4 px-6 py-5 font-serif text-xl font-semibold text-obsidian sm:text-2xl">
                      <span className="flex items-center gap-4">
                        <span className="font-sans text-xs font-bold tracking-[0.18em] text-champagne-dark">
                          0{idx + 1}
                        </span>
                        <span>{faq.question}</span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="faq-plus flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-obsidian/15 bg-ivory text-obsidian"
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </summary>
                    <div className="px-6 pb-6 pl-[3.75rem] text-[15px] leading-relaxed text-slate-muted">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </section>

              <div className="mt-8 flex items-start gap-3 rounded-2xl border border-champagne/35 bg-white p-5 text-xs leading-relaxed text-slate-muted">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-champagne-dark" />
                <div>
                  <p className="font-semibold text-obsidian">Independent Consultancy Notice</p>
                  <p className="mt-1">
                    {DISCLAIMERS.government} {DISCLAIMERS.visaSuccess}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <a
                  href={OFFICES[0].phoneHref}
                  className="rounded-2xl border border-obsidian/10 bg-white p-4 text-sm hover:border-champagne"
                >
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne-dark">
                    Head Office — Canada
                  </span>
                  <span className="mt-1 block font-semibold text-obsidian">
                    {OFFICES[0].phoneDisplay}
                  </span>
                </a>
                <a
                  href={OFFICES[1].phoneHref}
                  className="rounded-2xl border border-obsidian/10 bg-white p-4 text-sm hover:border-champagne"
                >
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne-dark">
                    India Offices (Ludhiana &amp; Chandigarh)
                  </span>
                  <span className="mt-1 block font-semibold text-obsidian">
                    {OFFICES[1].phoneDisplay}
                  </span>
                </a>
              </div>
            </div>

            {/* Quick Contact Form */}
            <div className="lg:col-span-5">
              <ConsultationForm id="faq-quick-contact" compact />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
