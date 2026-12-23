import type { Metadata } from "next";
import { PRIVACY_POLICY } from "@/data/legal";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How The King Visa Way collects, uses, protects, and safeguards your personal information.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal Documentation"
        title={PRIVACY_POLICY.title}
        description={PRIVACY_POLICY.intro}
        breadcrumb="Privacy Policy"
      />

      <section className="bg-ivory py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6 rounded-3xl border border-obsidian/10 bg-white p-8 shadow-sm sm:p-12">
            {PRIVACY_POLICY.sections.map((sec) => (
              <div key={sec.number} className="border-b border-obsidian/8 pb-6 last:border-b-0 last:pb-0">
                <h2 className="font-serif text-2xl font-semibold text-obsidian sm:text-3xl">
                  {sec.number}. {sec.heading}
                </h2>
                {sec.body.map((p, i) => (
                  <p key={i} className="mt-3 text-[15px] leading-relaxed text-ink/80">
                    {p}
                  </p>
                ))}
                {sec.list && (
                  <ul className="mt-3 list-disc space-y-1.5 pl-6 text-[15px] text-ink/80">
                    {sec.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {sec.after && (
                  <p className="mt-3 text-[15px] leading-relaxed text-ink/80">{sec.after}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
