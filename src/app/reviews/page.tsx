import type { Metadata } from "next";
import Image from "next/image";
import { MapPin, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Client Reviews — All 23 Testimonials",
  description:
    "Read all 23 authentic client reviews of The King Visa Way from New Zealand, Cyprus, Finland, Malta, Bangladesh, Romania, Germany, Portugal, UK, Singapore, Saudi Arabia, and India.",
};

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Verified Feedback · 23 Client Reviews"
        title="What Our Clients Say"
        description="Every original review from The King Visa Way preserved verbatim — unedited, authentic feedback from applicants across the globe."
        breadcrumb="Reviews"
        ctaLabel="Book a Consultation"
        ctaHref="/contact#consultation-form"
      />

      <section className="bg-ivory py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((item, idx) => (
              <Reveal key={item.id} delay={Math.min(idx * 0.03, 0.25)}>
                <article className="flex h-full flex-col justify-between rounded-3xl border border-obsidian/10 bg-white p-7 shadow-[0_12px_36px_rgba(7,12,24,0.05)]">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-0.5 text-champagne" aria-hidden="true">
                        {Array.from({ length: 5 }).map((_, s) => (
                          <Star key={s} className="h-4 w-4 fill-champagne" />
                        ))}
                      </div>
                      <Quote className="h-6 w-6 text-champagne/35" />
                    </div>
                    <p className="mt-5 text-[15px] leading-relaxed text-ink/85">
                      “{item.quote}”
                    </p>
                  </div>

                  <div className="mt-7 flex items-center gap-3.5 border-t border-obsidian/8 pt-5">
                    {item.image ? (
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-champagne/40">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover object-top"
                          sizes="48px"
                        />
                      </div>
                    ) : (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-obsidian font-serif text-lg font-semibold text-champagne-light">
                        {item.name
                          .split(" ")
                          .map((w) => w[0])
                          .slice(0, 2)
                          .join("")}
                      </div>
                    )}
                    <div>
                      <h2 className="font-serif text-xl font-semibold text-obsidian">
                        {item.name}
                      </h2>
                      <p className="mt-0.5 inline-flex items-center gap-1 text-xs text-slate-muted">
                        <MapPin className="h-3 w-3 text-champagne-dark" />
                        {item.location}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
