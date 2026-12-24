import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";
import { AUSTRALIA_LIFESTYLE, DESTINATIONS } from "@/data/content";
import { DISCLAIMERS, buildWhatsAppUrl } from "@/data/business";
import { PageHero } from "@/components/PageHero";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";
import { SchengenDirectory } from "@/components/SchengenDirectory";

export const metadata: Metadata = {
  title: "Destinations & Schengen 29 Countries",
  description:
    "Explore visa guidance for Australia, Canada, United Kingdom, New Zealand, Schengen Area (all 29 European countries), Dubai, Singapore, and Malaysia.",
};

export default function DestinationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Global Network · 8 Destinations"
        title="Explore Destinations Worldwide"
        description="Structured visa guidance and documentation support for Australia, Canada, the United Kingdom, New Zealand, all 29 Schengen countries, Dubai, Singapore, and Malaysia."
        breadcrumb="Destinations"
        ctaLabel="Book a Consultation"
        ctaHref="/contact#consultation-form"
      />

      {/* All 8 Destinations Detail Grid */}
      <section className="bg-ivory py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Destination Guides"
            title="Clear Pathways Across Four Continents"
            description={DISCLAIMERS.countries}
          />

          <div className="mt-14 space-y-10">
            {DESTINATIONS.map((dest, idx) => (
              <Reveal key={dest.id} delay={idx * 0.03}>
                <article
                  id={dest.id}
                  className="scroll-mt-28 overflow-hidden rounded-3xl border border-obsidian/10 bg-white shadow-[0_18px_48px_rgba(7,12,24,0.06)]"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div
                      className={`relative min-h-[280px] lg:col-span-5 ${
                        idx % 2 === 1 ? "lg:order-2" : ""
                      }`}
                    >
                      <Image
                        src={dest.image}
                        alt={dest.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 42vw"
                      />
                      <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-obsidian/70 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-champagne-light backdrop-blur-md">
                        {dest.regionTag}
                      </span>
                    </div>

                    <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-7">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-champagne-dark">
                        {dest.subtitle}
                      </p>
                      <h2 className="mt-2 font-serif text-3xl font-medium text-obsidian sm:text-4xl">
                        {dest.name}
                      </h2>
                      <p className="mt-4 text-base leading-relaxed text-ink/85">
                        {dest.originalDescription}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {dest.categories.map((cat) => (
                          <span
                            key={cat}
                            className="rounded-full border border-champagne/35 bg-champagne/10 px-3.5 py-1 text-xs font-semibold text-obsidian"
                          >
                            {cat}
                          </span>
                        ))}
                      </div>

                      <ul className="mt-6 grid grid-cols-1 gap-2 text-sm text-slate-muted sm:grid-cols-2">
                        {dest.highlights.map((h) => (
                          <li key={h} className="flex items-center gap-2">
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-champagne-dark" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-7 flex flex-wrap gap-3">
                        <a
                          href={buildWhatsAppUrl(
                            `Hello The King Visa Way, I would like visa guidance for ${dest.name}.`,
                            dest.id === "canada" ? "canada" : "ludhiana"
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-obsidian px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-champagne-light transition-colors hover:bg-sapphire"
                        >
                          Enquire for {dest.name.replace(" (Europe)", "").replace(" (UAE)", "")}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                        {dest.id === "schengen-area" && (
                          <a
                            href="#schengen-directory"
                            className="inline-flex items-center gap-2 rounded-full border border-obsidian/20 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-obsidian hover:border-champagne"
                          >
                            Browse All 29 Countries ↓
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 flex items-center gap-3 rounded-2xl border border-champagne/40 bg-white px-6 py-4 text-xs text-slate-muted">
            <ShieldAlert className="h-4 w-4 shrink-0 text-champagne-dark" />
            <span>{DISCLAIMERS.countries}</span>
          </div>
        </div>
      </section>

      {/* Complete 29-Country Schengen Directory */}
      <SchengenDirectory />

      {/* Australia Lifestyle Section */}
      <section id="australia-lifestyle" className="bg-sand/60 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Spotlight · Australia Lifestyle"
            title="City & Coastal Living, Outdoor Freedom & Multicultural Cities"
            description="Discover the three signature pillars that draw visitors, students, and families to Australia each year."
            align="center"
          />

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {AUSTRALIA_LIFESTYLE.map((item) => (
              <article
                key={item.title}
                className="overflow-hidden rounded-3xl border border-obsidian/10 bg-white shadow-sm"
              >
                <div className="relative h-52">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl font-medium text-obsidian">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-muted">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/contact#consultation-form"
              className="inline-flex items-center gap-2 rounded-full bg-obsidian px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-champagne-light hover:bg-sapphire"
            >
              Plan Your Journey With Us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
