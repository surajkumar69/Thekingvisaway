"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  Send,
} from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { OFFICES, buildWhatsAppUrl, type OfficeLocation } from "@/data/business";
import { DESTINATIONS, ALL_SERVICE_CATEGORIES } from "@/data/content";

interface ConsultationFormProps {
  compact?: boolean;
  defaultDestination?: string;
  defaultCategory?: string;
  id?: string;
}

interface FormValues {
  fullName: string;
  mobile: string;
  email: string;
  destination: string;
  visaCategory: string;
  preferredOffice: OfficeLocation["id"];
  message: string;
}

const DESTINATION_OPTIONS = [
  ...DESTINATIONS.map((d) => d.name),
  "Other / Multiple Countries",
];

export function ConsultationForm({
  compact = false,
  defaultDestination = "",
  defaultCategory = "",
  id = "consultation-form",
}: ConsultationFormProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: "",
    mobile: "",
    email: "",
    destination: defaultDestination,
    visaCategory: defaultCategory,
    preferredOffice: "ludhiana",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [status, setStatus] = useState<"idle" | "ready" | "error">("idle");
  const [lastUrl, setLastUrl] = useState<string>("");
  const formRef = useRef<HTMLFormElement>(null);

  function validate(v: FormValues) {
    const e: Partial<Record<keyof FormValues, string>> = {};
    if (!v.fullName.trim() || v.fullName.trim().length < 2) {
      e.fullName = "Please enter your full name.";
    }
    const digits = v.mobile.replace(/\D/g, "");
    if (digits.length < 8 || digits.length > 15) {
      e.mobile = "Please enter a valid mobile or WhatsApp number (including country code if outside India).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) {
      e.email = "Please enter a valid email address.";
    }
    if (!v.destination) {
      e.destination = "Please select your target destination.";
    }
    if (!v.visaCategory) {
      e.visaCategory = "Please select a visa category.";
    }
    if (!v.message.trim() || v.message.trim().length < 10) {
      e.message = "Please briefly describe your travel plans or question (at least 10 characters).";
    }
    return e;
  }

  function handleChange(
    field: keyof FormValues,
    value: string
  ) {
    setValues((prev) => ({ ...prev, [field]: value }));
    // Clear field error on input per Modern Web Guidance
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status === "ready") setStatus("idle");
  }

  function handleBlur(field: keyof FormValues) {
    if (!values[field]) return;
    const allErr = validate(values);
    if (allErr[field]) {
      setErrors((prev) => ({ ...prev, [field]: allErr[field] }));
    }
  }

  function buildMessage(v: FormValues) {
    const office = OFFICES.find((o) => o.id === v.preferredOffice) || OFFICES[1];
    return [
      `Hello The King Visa Way (${office.shortLabel}),`,
      ``,
      `I would like to book a consultation.`,
      `• Full Name: ${v.fullName.trim()}`,
      `• Mobile Number: ${v.mobile.trim()}`,
      `• Email Address: ${v.email.trim()}`,
      `• Destination: ${v.destination}`,
      `• Visa Category: ${v.visaCategory}`,
      `• Preferred Office: ${office.role}`,
      `• Message: ${v.message.trim()}`,
    ].join("\n");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    const firstKey = Object.keys(validationErrors)[0] as keyof FormValues | undefined;
    if (firstKey) {
      setStatus("error");
      const el = formRef.current?.querySelector(`[name="${firstKey}"]`) as HTMLElement | null;
      el?.focus();
      return;
    }

    const waUrl = buildWhatsAppUrl(buildMessage(values), values.preferredOffice);
    setLastUrl(waUrl);

    // Open WhatsApp only after validation succeeds; never show false success if blocked
    const opened = window.open(waUrl, "_blank", "noopener,noreferrer");
    setStatus("ready");
    if (!opened) {
      // Popup blocker prevented auto-tab; link below lets user click directly
    }
  }

  const mailtoUrl = (() => {
    const office = OFFICES.find((o) => o.id === values.preferredOffice) || OFFICES[1];
    return `mailto:${office.email}?subject=${encodeURIComponent(
      `Visa Consultation Enquiry — ${values.destination || "General"}`
    )}&body=${encodeURIComponent(buildMessage(values))}`;
  })();

  return (
    <form
      ref={formRef}
      id={id}
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby={`${id}-heading`}
      className={`rounded-3xl border border-obsidian/10 bg-white shadow-[0_24px_70px_rgba(7,12,24,0.08)] ${
        compact ? "p-6 sm:p-8" : "p-7 sm:p-10"
      }`}
    >
      <div className="mb-7">
        <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-champagne-dark">
          Free Initial Enquiry
        </p>
        <h3
          id={`${id}-heading`}
          className="mt-2 font-serif text-3xl font-medium text-obsidian sm:text-4xl"
        >
          Book a Consultation
        </h3>
        <p className="mt-2 text-sm text-slate-muted">
          Complete the form below to generate a pre-filled WhatsApp enquiry directly
          to our Canada Head Office or India advisory team.
        </p>
      </div>

      {/* Preferred Office Radio Group (<= 5 options per Modern Web Guidance) */}
      <fieldset className="mb-6">
        <legend className="mb-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian">
          Preferred Office Desk <span className="text-red-600">*</span>
        </legend>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {OFFICES.map((office) => {
            const active = values.preferredOffice === office.id;
            return (
              <label
                key={office.id}
                className={`flex cursor-pointer flex-col rounded-xl border px-3.5 py-2.5 text-xs transition-all ${
                  active
                    ? "border-champagne bg-champagne/10 text-obsidian shadow-sm"
                    : "border-obsidian/15 bg-ivory/40 text-slate-muted hover:border-champagne/60"
                }`}
              >
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="preferredOffice"
                    value={office.id}
                    checked={active}
                    onChange={(e) =>
                      handleChange("preferredOffice", e.target.value as OfficeLocation["id"])
                    }
                    className="accent-[#9B7B3C]"
                  />
                  <span className="font-semibold text-obsidian">{office.shortLabel}</span>
                </div>
                <span className="mt-1 pl-5 text-[11px] text-slate-muted">
                  {office.phoneDisplay}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-name`} className="text-xs font-semibold uppercase tracking-[0.1em] text-obsidian">
            Full Name <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <input
            id={`${id}-name`}
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={values.fullName}
            onChange={(e) => handleChange("fullName", e.target.value)}
            onBlur={() => handleBlur("fullName")}
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? `${id}-name-err` : undefined}
            placeholder="e.g., Harpreet Singh"
            className={`field-input w-full rounded-xl border bg-ivory/40 px-4 py-3 text-obsidian placeholder:text-slate-muted/60 focus:border-champagne focus:bg-white focus:outline-none ${
              errors.fullName ? "border-red-500" : "border-obsidian/20"
            }`}
          />
          {errors.fullName && (
            <span id={`${id}-name-err`} className="inline-flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.fullName}
            </span>
          )}
        </div>

        {/* Mobile Number */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-mobile`} className="text-xs font-semibold uppercase tracking-[0.1em] text-obsidian">
            Mobile Number <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <input
            id={`${id}-mobile`}
            name="mobile"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            value={values.mobile}
            onChange={(e) => handleChange("mobile", e.target.value)}
            onBlur={() => handleBlur("mobile")}
            aria-invalid={!!errors.mobile}
            aria-describedby={errors.mobile ? `${id}-mobile-err` : undefined}
            placeholder="+91 98765 43210"
            className={`field-input w-full rounded-xl border bg-ivory/40 px-4 py-3 text-obsidian placeholder:text-slate-muted/60 focus:border-champagne focus:bg-white focus:outline-none ${
              errors.mobile ? "border-red-500" : "border-obsidian/20"
            }`}
          />
          {errors.mobile && (
            <span id={`${id}-mobile-err`} className="inline-flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.mobile}
            </span>
          )}
        </div>

        {/* Email Address */}
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor={`${id}-email`} className="text-xs font-semibold uppercase tracking-[0.1em] text-obsidian">
            Email Address <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            required
            value={values.email}
            onChange={(e) => handleChange("email", e.target.value)}
            onBlur={() => handleBlur("email")}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? `${id}-email-err` : undefined}
            placeholder="you@example.com"
            className={`field-input w-full rounded-xl border bg-ivory/40 px-4 py-3 text-obsidian placeholder:text-slate-muted/60 focus:border-champagne focus:bg-white focus:outline-none ${
              errors.email ? "border-red-500" : "border-obsidian/20"
            }`}
          />
          {errors.email && (
            <span id={`${id}-email-err`} className="inline-flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.email}
            </span>
          )}
        </div>

        {/* Destination */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-destination`} className="text-xs font-semibold uppercase tracking-[0.1em] text-obsidian">
            Destination <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <select
            id={`${id}-destination`}
            name="destination"
            required
            value={values.destination}
            onChange={(e) => handleChange("destination", e.target.value)}
            onBlur={() => handleBlur("destination")}
            aria-invalid={!!errors.destination}
            className={`field-input w-full rounded-xl border bg-ivory/40 px-4 py-3 text-obsidian focus:border-champagne focus:bg-white focus:outline-none ${
              errors.destination ? "border-red-500" : "border-obsidian/20"
            }`}
          >
            <option value="">Select destination...</option>
            {DESTINATION_OPTIONS.map((dest) => (
              <option key={dest} value={dest}>
                {dest}
              </option>
            ))}
          </select>
          {errors.destination && (
            <span className="inline-flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.destination}
            </span>
          )}
        </div>

        {/* Visa Category */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor={`${id}-category`} className="text-xs font-semibold uppercase tracking-[0.1em] text-obsidian">
            Visa Category <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <select
            id={`${id}-category`}
            name="visaCategory"
            required
            value={values.visaCategory}
            onChange={(e) => handleChange("visaCategory", e.target.value)}
            onBlur={() => handleBlur("visaCategory")}
            aria-invalid={!!errors.visaCategory}
            className={`field-input w-full rounded-xl border bg-ivory/40 px-4 py-3 text-obsidian focus:border-champagne focus:bg-white focus:outline-none ${
              errors.visaCategory ? "border-red-500" : "border-obsidian/20"
            }`}
          >
            <option value="">Select visa category...</option>
            {ALL_SERVICE_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          {errors.visaCategory && (
            <span className="inline-flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.visaCategory}
            </span>
          )}
        </div>

        {/* Message */}
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor={`${id}-message`} className="text-xs font-semibold uppercase tracking-[0.1em] text-obsidian">
            Your Message <span aria-hidden="true" className="text-red-600">*</span>
          </label>
          <textarea
            id={`${id}-message`}
            name="message"
            rows={4}
            required
            value={values.message}
            onChange={(e) => handleChange("message", e.target.value)}
            onBlur={() => handleBlur("message")}
            aria-invalid={!!errors.message}
            placeholder="Share your current country of residence, travel timeline, or specific questions..."
            className={`field-input w-full resize-y rounded-xl border bg-ivory/40 px-4 py-3 text-obsidian placeholder:text-slate-muted/60 focus:border-champagne focus:bg-white focus:outline-none ${
              errors.message ? "border-red-500" : "border-obsidian/20"
            }`}
          />
          {errors.message && (
            <span className="inline-flex items-center gap-1 text-xs text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.message}
            </span>
          )}
        </div>
      </div>

      {/* Live Status Feedback */}
      <div aria-live="polite" className="mt-5">
        {status === "error" && (
          <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>Please review the highlighted fields above before opening WhatsApp.</span>
          </div>
        )}

        {status === "ready" && lastUrl && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900">
            <p className="flex items-center gap-2 font-semibold">
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              Your WhatsApp enquiry is ready to send!
            </p>
            <p className="mt-1 text-emerald-800/85">
              If WhatsApp did not open automatically, click the direct link below or send your
              enquiry by email instead.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href={lastUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2 font-semibold text-white hover:bg-[#1FB858]"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                Open WhatsApp Chat
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={mailtoUrl}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-700/30 bg-white px-4 py-2 font-semibold text-emerald-900 hover:bg-emerald-100"
              >
                <Mail className="h-3.5 w-3.5" />
                Send via Email
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Submit Controls */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <motion.button
          type="submit"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-lg bg-[#0B5ED7] px-7 py-4 text-xs font-bold uppercase tracking-[0.14em] text-white shadow-[0_14px_30px_rgba(11,94,215,0.28)] transition-colors hover:bg-[#0948A8]"
        >
          <Send className="h-4 w-4" />
          Send Enquiry on WhatsApp
        </motion.button>
        <a
          href={mailtoUrl}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-obsidian/20 bg-white px-5 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-obsidian transition-colors hover:border-champagne hover:bg-champagne/10"
        >
          <Mail className="h-4 w-4 text-champagne-dark" />
          Email Instead
        </a>
      </div>

      <p className="mt-4 text-center text-[11px] text-slate-muted">
        Zero false promises. Your details are only placed into your WhatsApp / Email message
        to The King Visa Way — never stored or sold to third parties.
      </p>
    </form>
  );
}
