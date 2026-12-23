import type { Metadata } from "next";
import { TERMS_CONDITIONS } from "@/data/legal";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing visa guidance and documentation assistance services by The King Visa Way.",
};

export default function TermsConditionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal Documentation"
        title={TERMS_CONDITIONS.title}
        description={TERMS_CONDITIONS.intro}
        breadcrumb="Terms & Conditions"
      />

      <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6 rounded-3xl border border-obsidian/10 bg-white p-8 shadow-sm sm:p-12">
            {TERMS_CONDITIONS.sections.map((sec) => (
              <div key={sec.number} className="border-b border-obsidian/8 pb-6 last:border-b-0 last:pb-0">
                <h2 className="font-serif text-2xl font-semibold text-obsidian sm:text-3xl">
                  {sec.number}. {sec.heading}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/80">{sec.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
