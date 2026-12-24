"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Play, Youtube } from "lucide-react";
import { YOUTUBE_VIDEOS } from "@/data/content";
import { SITE_META } from "@/data/business";
import { SectionHeader } from "./MotionPrimitives";

export function YouTubeSection() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <section className="relative overflow-hidden border-t border-slate-200 bg-[#F8FAFC] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            eyebrow="Video Stories & Shorts"
            title="Watch Real Client Journeys"
            description="Authentic updates and client celebration videos straight from The King Visa Way YouTube channel."
          />
          <a
            href={SITE_META.youtubeChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-obsidian/15 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian transition-colors hover:border-champagne hover:bg-obsidian hover:text-champagne-light"
          >
            <Youtube className="h-4 w-4 text-red-600" />
            Visit Channel
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3">
          {YOUTUBE_VIDEOS.map((vid, idx) => {
            const isPlaying = activeId === vid.id;
            return (
              <motion.article
                key={vid.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group overflow-hidden rounded-3xl border border-obsidian/10 bg-white shadow-[0_14px_40px_rgba(7,12,24,0.06)]"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-obsidian">
                  {isPlaying ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${vid.id}?autoplay=1&rel=0`}
                      title={vid.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveId(vid.id)}
                      aria-label={`Play video: ${vid.title}`}
                      className="relative h-full w-full text-left"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`https://img.youtube.com/vi/${vid.id}/hqdefault.jpg`}
                        alt={vid.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-obsidian/20 to-transparent" />
                      <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-champagne/60 bg-obsidian/80 text-champagne-light shadow-xl backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-champagne group-hover:text-obsidian">
                        <Play className="ml-0.5 h-6 w-6 fill-current" />
                      </span>
                      <span className="absolute left-4 top-4 rounded-full bg-obsidian/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne-light backdrop-blur-sm">
                        {vid.tag}
                      </span>
                    </button>
                  )}
                </div>

                <div className="p-6">
                  <h3 className="font-serif text-xl font-semibold leading-snug text-obsidian line-clamp-2">
                    {vid.title}
                  </h3>
                  <div className="mt-4 flex items-center justify-between text-xs text-slate-muted">
                    <span>The King Visa Way</span>
                    <a
                      href={vid.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-champagne-dark hover:underline"
                    >
                      YouTube <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
