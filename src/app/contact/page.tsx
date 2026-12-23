import type { Metadata } from "next";
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { OFFICES, SITE_META, buildWhatsAppUrl } from "@/data/business";
import { PageHero } from "@/components/PageHero";
import { ConsultationForm } from "@/components/ConsultationForm";
import { SectionHeader } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Contact Us — Canada, Ludhiana & Chandigarh Offices",
  description:
    "Contact The King Visa Way at our Head Office in Edmonton, Canada, or our branch offices in Ludhiana and Chandigarh, India. Book a free consultation.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Let's Talk · Get In Touch"
        title="Three Offices. One Transparent Standard."
        description={`Reach our advisory team in Edmonton (Canada), Ludhiana, or Chandigarh. Business Hours: ${SITE_META.hours}.`}
        breadcrumb="Contact"
      />

      {/* Office Cards */}
      <section className="bg-ivory pb-16 pt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {OFFICES.map((office) => (
              <article
                key={office.id}
                className="flex h-full flex-col rounded-3xl border border-obsidian/10 bg-white p-8 shadow-[0_14px_40px_rgba(7,12,24,0.06)] transition-all hover:-translate-y-1 hover:border-champagne/60"
              >
                <span className="inline-flex w-fit rounded-full bg-champagne/15 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-champagne-dark">
                  {office.country}
                </span>
                <h2 className="mt-4 font-serif text-3xl font-medium text-obsidian">
                  {office.role}
                </h2>

                <div className="mt-5 flex items-start gap-3 text-sm leading-relaxed text-ink/80">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-champagne-dark" />
                  <p>
                    {office.addressLines.map((ln, i) => (
                      <span key={i} className="block">
                        {ln}
                      </span>
                    ))}
                  </p>
                </div>

                <div className="mt-5 space-y-2.5 border-t border-obsidian/8 pt-5 text-sm">
                  <a
                    href={office.phoneHref}
                    className="flex items-center gap-2.5 font-semibold text-obsidian hover:text-champagne-dark"
                  >
                    <Phone className="h-4 w-4 text-champagne-dark" />
                    <span>{office.phoneDisplay}</span>
                  </a>
                  <a
                    href={office.emailHref}
                    className="flex items-start gap-2.5 break-all text-slate-muted hover:text-champagne-dark"
                  >
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-champagne-dark" />
                    <span>{office.email}</span>
                  </a>
                  <p className="flex items-center gap-2.5 text-xs text-slate-muted">
                    <Clock className="h-4 w-4 text-champagne-dark" />
                    <span>{office.hours}</span>
                  </p>
                </div>

                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello The King Visa Way (${office.shortLabel}), I would like to book a consultation.`,
                      office.id
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1FB858]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    WhatsApp
                  </a>
                  <a
                    href={office.mapLinkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-obsidian/20 px-4 py-2.5 text-xs font-semibold text-obsidian transition-colors hover:border-champagne"
                  >
                    Directions
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section className="bg-ivory py-16 pb-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ConsultationForm id="consultation-form" />
        </div>
      </section>

      {/* Google Maps Integration for All 3 Offices */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Locate Us"
            title="Find Our Advisory Offices on the Map"
            description="Visit us during business hours Monday – Saturday, 10:00 AM – 6:00 PM."
            align="center"
          />

          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {OFFICES.map((office) => (
              <div
                key={office.id}
                className="overflow-hidden rounded-3xl border border-obsidian/10 bg-ivory shadow-sm"
              >
                <div className="aspect-[4/3] w-full bg-sand">
                  <iframe
                    src={office.mapEmbedUrl}
                    title={`Google Map for ${office.role}`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-xl font-semibold text-obsidian">
                    {office.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-muted">{office.fullAddress}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
