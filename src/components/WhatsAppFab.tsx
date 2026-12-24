"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X, ArrowUpRight } from "lucide-react";
import { OFFICES, buildWhatsAppUrl } from "@/data/business";

export function WhatsAppFab() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-7 sm:right-7">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="Choose WhatsApp office desk"
            className="w-72 overflow-hidden rounded-2xl border border-slate-200 border-t-4 border-t-[#25D366] bg-white p-4 text-[#062551] shadow-[0_20px_50px_rgba(6,37,81,0.2)]"
          >
            <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2.5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0B5ED7]">
                  WhatsApp Advisory
                </p>
                <p className="text-[11px] text-slate-500">Select your preferred office</p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close WhatsApp options"
                className="flex h-7 w-7 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-[#062551]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2">
              <a
                href={buildWhatsAppUrl(
                  "Hello The King Visa Way India team, I would like guidance regarding my visa application.",
                  "ludhiana"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F4F7FB] px-3.5 py-3 transition-colors hover:border-[#25D366] hover:bg-emerald-50"
              >
                <div>
                  <p className="text-xs font-bold text-[#062551]">India Offices (LDH / CHD)</p>
                  <p className="text-[11px] font-semibold text-emerald-700">{OFFICES[1].phoneDisplay}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-emerald-600" />
              </a>

              <a
                href={buildWhatsAppUrl(
                  "Hello The King Visa Way Canada Head Office, I would like guidance regarding my visa application.",
                  "canada"
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F4F7FB] px-3.5 py-3 transition-colors hover:border-[#25D366] hover:bg-emerald-50"
              >
                <div>
                  <p className="text-xs font-bold text-[#062551]">Canada Head Office</p>
                  <p className="text-[11px] font-semibold text-emerald-700">{OFFICES[0].phoneDisplay}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-emerald-600" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.96 }}
        aria-expanded={open}
        aria-label="Chat with The King Visa Way on WhatsApp"
        className="group relative flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(37,211,102,0.4)] transition-colors hover:bg-[#1FB858]"
      >
        <span className="pointer-events-none absolute -inset-1 rounded-full border border-[#25D366]/50 opacity-75 motion-safe:animate-ping [animation-duration:2.6s]" />
        <MessageCircle className="h-5 w-5 fill-white/15" />
        <span className="hidden pr-1 text-xs uppercase tracking-[0.12em] sm:inline">
          WhatsApp Us
        </span>
      </motion.button>
    </div>
  );
}
