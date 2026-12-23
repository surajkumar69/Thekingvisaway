import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, Globe2, ShieldAlert } from "lucide-react";
import { ANONYMIZED_SUCCESS_STORIES, MONTHLY_VISA_STATS } from "@/data/content";
import { DISCLAIMERS } from "@/data/business";
import { PageHero } from "@/components/PageHero";
import { YouTubeSection } from "@/components/YouTubeSection";
import { SectionHeader } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Success Stories & Visa Statistics",
  description:
    "Turning Visa Dreams Into Reality. Explore anonymized visa success highlights, monthly visa-stamped updates, and real client YouTube journeys.",
};

export default function SuccessStoriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Recent Visa Gallery & Statistics"
        title="Turning Visa Dreams Into Reality"
        description="Every journey is different. We provide professional guidance and application support throughout the visa process."
        breadcrumb="Success Stories"
        ctaLabel="Start Your Consultation"
        ctaHref="/contact#consultation-form"
      />

      {/* Monthly Statistics Grid */}
      <section className="bg-obsidian py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            theme="dark"
            eyebrow="Reported Visa Milestones"
            title="Monthly Visa-Stamped Highlights"
            description="Complete historical snapshot migrated from the live website ticker."
          />

          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {MONTHLY_VISA_STATS.map((stat) => (
              <div
                key={stat.period}
                className={`rounded-2xl border p-5 ${
                  stat.highlight
                    ? "border-champagne bg-gradient-to-br from-champagne/25 to-midnight"
                    : "border-white/12 bg-midnight"
                }`}
              >
                <p className="font-serif text-3xl font-semibold text-champagne-light sm:text-4xl">
                  {stat.count.toLocaleString()}
                </p>
                <p className="mt-1.5 text-xs leading-snug text-white/75">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Anonymized Gallery */}
      <section className="bg-ivory py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Privacy-First Presentation"
            title="Anonymized Visa Success Highlights"
            description="For client confidentiality, zero passport numbers, dates of birth, grant numbers, application IDs, or personal document scans are published here."
          />

          <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {ANONYMIZED_SUCCESS_STORIES.map((story) => (
              <article
                key={story.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-obsidian/10 bg-white shadow-[0_14px_40px_rgba(7,12,24,0.06)]"
              >
                <div className="relative h-56">
                  <Image
                    src={story.image}
                    alt={`${story.destination} — ${story.category}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/20 to-transparent" />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-obsidian/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-emerald-300 backdrop-blur-md">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {story.status}
                  </span>
                  <div className="absolute bottom-4 left-5 right-5 text-white">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne-light">
                      {story.tag} · {story.year}
                    </p>
                    <h2 className="font-serif text-2xl font-medium">{story.destination}</h2>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between text-xs font-semibold text-obsidian">
                    <span>{story.category}</span>
                    {story.subclass && (
                      <span className="rounded bg-champagne/15 px-2 py-0.5 text-champagne-dark">
                        {story.subclass}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-slate-muted">
                    <Globe2 className="h-3.5 w-3.5 text-champagne-dark" />
                    {story.applicantOrigin}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-ink/80">{story.summary}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex items-start gap-3 rounded-2xl border border-champagne/40 bg-white px-6 py-4 text-xs leading-relaxed text-slate-muted sm:items-center">
            <ShieldAlert className="h-4 w-4 shrink-0 text-champagne-dark" />
            <p>{DISCLAIMERS.visaSuccess}</p>
          </div>
        </div>
      </section>

      <YouTubeSection />
    </>
  );
}
