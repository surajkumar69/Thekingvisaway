"use client";

import { useState } from "react";
import { Pause, Play, PlaneTakeoff } from "lucide-react";
import { MONTHLY_VISA_STATS } from "@/data/content";

export function VisaStatsTicker() {
  const [paused, setPaused] = useState(false);
  const items = [...MONTHLY_VISA_STATS, ...MONTHLY_VISA_STATS];

  return (
    <section
      aria-label="Monthly visa stamped statistics"
      className="relative border-y border-slate-200 bg-white text-[#062551] shadow-[0_6px_24px_rgba(6,37,81,0.06)]"
    >
      <div className="flex items-center">
        {/* Sticky Royal Blue Badge */}
        <div className="z-10 flex shrink-0 items-center gap-2.5 bg-[#0B5ED7] px-4 py-3.5 text-white sm:px-6">
          <span className="flex h-2 w-2 rounded-full bg-white motion-safe:animate-pulse" />
          <span className="hidden text-[11px] font-bold uppercase tracking-[0.18em] sm:inline">
            Visa Updates
          </span>
        </div>

        {/* Crisp White Scrolling Track */}
        <div className="relative flex-1 overflow-hidden bg-white py-3.5">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent" />

          <div
            className="marquee-track items-center gap-8"
            data-paused={paused ? "true" : "false"}
            style={{ ["--marquee-duration" as string]: "44s" }}
          >
            {items.map((stat, idx) => (
              <div
                key={`${stat.period}-${idx}`}
                className="flex shrink-0 items-center gap-2.5"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#EFF6FF] text-[#0B5ED7]">
                  <PlaneTakeoff className="h-3.5 w-3.5" />
                </span>
                <span
                  className={`text-sm tracking-tight ${
                    stat.highlight
                      ? "font-bold text-[#0B5ED7]"
                      : "font-semibold text-[#062551]"
                  }`}
                >
                  {stat.label}
                </span>
                <span className="ml-4 h-1.5 w-1.5 rounded-full bg-slate-300" />
              </div>
            ))}
          </div>
        </div>

        {/* Accessible Pause / Play Control (WCAG 2.2.2) */}
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Resume statistics ticker" : "Pause statistics ticker"}
          className="z-10 flex shrink-0 items-center gap-1.5 border-l border-slate-200 bg-white px-4 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-[#062551] transition-colors hover:bg-[#EFF6FF] hover:text-[#0B5ED7]"
        >
          {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          <span className="hidden md:inline">{paused ? "Play" : "Pause"}</span>
        </button>
      </div>
    </section>
  );
}
