import type { Metadata } from "next";
import { Building2, Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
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

      {/* Upgraded Corporate Office Cards */}
      <section className="bg-[#F4F7FB] pb-16 pt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
            {OFFICES.map((office) => {
              const isHQ = office.id === "canada";
              return (
                <article
                  key={office.id}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_14px_40px_rgba(6,37,81,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#0B5ED7] hover:shadow-[0_22px_50px_rgba(6,37,81,0.14)]"
                >
                  {/* Colored Corporate Header Strip */}
                  <div
                    className={`flex items-center justify-between px-6 py-5 text-white ${
                      isHQ
                        ? "bg-gradient-to-r from-[#062551] to-[#0B3570]"
                        : "bg-gradient-to-r from-[#0B5ED7] to-[#0948A8]"
                    }`}
                  >
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-sky-100">
                        <Building2 className="h-3 w-3" />
                        {isHQ ? "Head Office · Canada" : "Branch Office · India"}
                      </span>
                      <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-white">
                        {office.shortLabel}
                      </h2>
                    </div>
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-xs font-extrabold tracking-wider text-white">
                      {isHQ ? "CA" : "IN"}
                    </span>
                  </div>

                  {/* Body Details */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="space-y-4 text-sm">
                      <div className="flex items-start gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#0B5ED7]">
                          <MapPin className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                            Office Address
                          </p>
                          <p className="mt-0.5 leading-relaxed font-medium text-[#062551]">
                            {office.addressLines.map((ln, i) => (
                              <span key={i} className="block">
                                {ln}
                              </span>
                            ))}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#0B5ED7]">
                          <Phone className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                            Phone &amp; WhatsApp
                          </p>
                          <a
                            href={office.phoneHref}
                            className="font-bold text-[#062551] transition-colors hover:text-[#0B5ED7]"
                          >
                            {office.phoneDisplay}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#0B5ED7]">
                          <Mail className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                            Email Address
                          </p>
                          <a
                            href={office.emailHref}
                            className="break-all font-semibold text-[#062551] transition-colors hover:text-[#0B5ED7]"
                          >
                            {office.email}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#0B5ED7]">
                          <Clock className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                            Business Hours
                          </p>
                          <p className="text-xs font-semibold text-slate-700">{office.hours}</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-auto grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-6">
                      <a
                        href={buildWhatsAppUrl(
                          `Hello The King Visa Way (${office.shortLabel}), I would like to book a consultation.`,
                          office.id
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#25D366] px-4 py-3 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#1EB958]"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        WhatsApp
                      </a>
                      <a
                        href={office.mapLinkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#062551]/20 bg-white px-4 py-3 text-xs font-bold text-[#062551] transition-colors hover:border-[#0B5ED7] hover:bg-[#EFF6FF] hover:text-[#0B5ED7]"
                      >
                        Directions
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section className="bg-[#F4F7FB] py-12 pb-24">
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

          <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-3">
            {OFFICES.map((office) => (
              <div
                key={office.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_10px_30px_rgba(6,37,81,0.06)]"
              >
                <div className="aspect-[4/3] w-full bg-slate-100">
                  <iframe
                    src={office.mapEmbedUrl}
                    title={`Google Map for ${office.role}`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
                <div className="border-t border-slate-100 p-5">
                  <h3 className="text-lg font-bold text-[#062551]">
                    {office.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">{office.fullAddress}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
