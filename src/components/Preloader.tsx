"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { SITE_META } from "@/data/business";

export function Preloader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const alreadyShown = sessionStorage.getItem("tkvw_preloader_done");
    if (alreadyShown) return;

    setVisible(true);
    const timer = window.setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem("tkvw_preloader_done", "1");
    }, 1150);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-obsidian text-white"
          aria-hidden="true"
        >
          {/* Ambient radial glow */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(200,164,93,0.16),transparent_60%)]" />

          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center gap-5"
          >
            <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-champagne/50 bg-white p-2 shadow-[0_0_60px_rgba(200,164,93,0.32)] sm:h-40 sm:w-40">
              <Image
                src={SITE_META.logoPath}
                alt=""
                width={152}
                height={152}
                className="h-full w-full object-contain"
                priority
              />
              <motion.span
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 1.4, ease: "linear", repeat: Infinity }}
                className="pointer-events-none absolute -inset-2 rounded-full border border-transparent border-t-champagne border-r-champagne/30"
              />
            </div>

            <div className="text-center">
              <p className="font-serif text-2xl tracking-[0.22em] text-champagne-light sm:text-3xl">
                THE KING VISA WAY
              </p>
              <p className="mt-1.5 text-[11px] uppercase tracking-[0.3em] text-white/60">
                Global Visa Advisory
              </p>
            </div>

            <div className="mt-2 h-[1px] w-44 overflow-hidden bg-white/10">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-transparent via-champagne to-champagne-light"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
