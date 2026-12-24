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
    }, 950);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white text-[#062551]"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center gap-4"
          >
            {/* Logo sits directly on full white background — NO circle cutout */}
            <Image
              src={SITE_META.logoPath}
              alt=""
              width={160}
              height={160}
              className="h-36 w-36 object-contain sm:h-40 sm:w-40"
              priority
            />

            <div className="text-center">
              <p className="text-xl font-extrabold tracking-[0.14em] text-[#062551] sm:text-2xl">
                THE KING VISA WAY
              </p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#0B5ED7]">
                Global Visa Consultancy
              </p>
            </div>

            <div className="mt-2 h-1 w-48 overflow-hidden rounded-full bg-slate-100">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#062551] via-[#0B5ED7] to-[#38A1F3]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
