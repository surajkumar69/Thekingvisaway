"use client";

import { ArrowUpRight, Instagram, PlayCircle } from "lucide-react";
import { SITE_META } from "@/data/business";

const EMBED_URL = "https://www.instagram.com/reel/DbkOw5pzQxu/embed/";

export function InstagramExpertiseReel() {
  return (
    <div className="mx-auto w-full max-w-[360px]">
      {/* Section Heading Badge */}
      <div className="mb-3 flex items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-sm">
            <Instagram className="h-4 w-4" />
          </span>
          <span className="text-xs font-extrabold uppercase tracking-[0.12em] text-[#062551]">
            Meet The King Visa Way
          </span>
        </div>
        <a
          href={SITE_META.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[11px] font-bold text-[#0B5ED7] hover:underline"
        >
          @the_kingvisaway
        </a>
      </div>

      {/* Crisp White 9:16 Vertical Reel Card */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 border-t-4 border-t-[#C59D4B] bg-white shadow-[0_18px_50px_rgba(6,37,81,0.12)]">
        <div className="relative aspect-[9/16] w-full bg-[#F4F7FB]">
          <iframe
            src={EMBED_URL}
            title="Meet The King Visa Way — Official Instagram Reel"
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />

          {/* Graceful Fallback Hint behind/accessible if embed is blocked by adblockers */}
          <noscript>
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
              <PlayCircle className="h-10 w-10 text-[#0B5ED7]" />
              <p className="text-sm font-semibold text-[#062551]">
                Instagram Reel embed requires JavaScript.
              </p>
              <a
                href={SITE_META.instagramReelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#062551] px-4 py-2 text-xs font-bold text-white"
              >
                Watch Reel on Instagram
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </noscript>
        </div>

        {/* Footer Action Bar & Always-Available Fallback Link */}
        <div className="flex flex-col gap-2.5 border-t border-slate-100 bg-white p-4">
          <p className="text-center text-[11px] leading-snug text-slate-500">
            Having trouble viewing the embed? Open the original Reel directly on Instagram.
          </p>
          <div className="grid grid-cols-2 gap-2">
            <a
              href={SITE_META.instagramReelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#DD2A7B] to-[#8134AF] px-3 py-2.5 text-[11px] font-bold text-white shadow-sm transition-opacity hover:opacity-90"
            >
              <Instagram className="h-3.5 w-3.5 shrink-0" />
              <span>View on Instagram</span>
            </a>
            <a
              href={SITE_META.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-2.5 text-[11px] font-bold text-[#062551] transition-colors hover:border-[#0B5ED7] hover:bg-[#EFF6FF] hover:text-[#0B5ED7]"
            >
              <span>Visit Profile</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
