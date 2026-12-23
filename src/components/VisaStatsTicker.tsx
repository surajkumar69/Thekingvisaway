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
      className="relative border-y border-champagne/20 bg-midnight text-white"
    >
      <div className="flex items-center">
        {/* Sticky Left Badge */}
        <div className="z-10 flex shrink-0 items-center gap-2 border-r border-champagne/20 bg-obsidian px-4 py-3.5 sm:px-6">
          <span className="flex h-2 w-2 rounded-full bg-champagne motion-safe:animate-pulse" />
          <span className="hidden text-[11px] font-semibold uppercase tracking-[0.22em] text-champagne-light sm:inline">
            Visa Updates
          </span>
        </div>

        {/* Scrolling Track */}
        <div className="relative flex-1 overflow-hidden py-3">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-midnight to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-midnight to-transparent" />

          <div
            className="marquee-track items-center gap-8"
            data-paused={paused ? "true" : "false"}
            style={{ ["--marquee-duration" as string]: "44s" }}
          >
            {items.map((stat, idx) => (
              <div
                key={`${stat.period}-${idx}`}
                className="flex shrink-0 items-center gap-3"
              >
                <PlaneTakeoff className="h-4 w-4 text-champagne" />
                <span
                  className={`text-sm tracking-wide ${
                    stat.highlight
                      ? "font-semibold text-champagne-light"
                      : "font-medium text-white/90"
                  }`}
                >
                  {stat.label}
                </span>
                <span className="ml-4 h-1 w-1 rounded-full bg-champagne/50" />
              </div>
            ))}
          </div>
        </div>

        {/* Accessible Pause / Play Control (WCAG 2.2.2) */}
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Resume statistics ticker" : "Pause statistics ticker"}
          className="z-10 flex shrink-0 items-center gap-1.5 border-l border-champagne/20 bg-obsidian px-4 py-3.5 text-[11px] font-medium uppercase tracking-wider text-champagne-light transition-colors hover:bg-champagne/15"
        >
          {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          <span className="hidden md:inline">{paused ? "Play" : "Pause"}</span>
        </button>
      </div>
    </section>
  );
}
