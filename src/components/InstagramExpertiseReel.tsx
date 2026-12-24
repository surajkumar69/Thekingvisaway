"use client";

import Image from "next/image";
import { ArrowUpRight, Instagram, PlayCircle } from "lucide-react";
import { SITE_META } from "@/data/business";

const EMBED_URL = "https://www.instagram.com/reel/DbkOw5pzQxu/embed/";

export function InstagramExpertiseReel() {
  return (
    <div className="mx-auto w-full max-w-[390px]">
      <div className="overflow-hidden rounded-3xl border border-slate-200 border-t-4 border-t-[#C59D4B] bg-white shadow-[0_22px_55px_rgba(6,37,81,0.12)] transition-shadow duration-300 hover:shadow-[0_26px_65px_rgba(6,37,81,0.18)]">
        {/* Official-Style Instagram Profile Header */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-100 bg-white px-4 py-3.5">
          <a
            href={SITE_META.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-w-0 items-center gap-3 group"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] p-[2px]">
              <span className="flex h-full w-full items-center justify-center rounded-full bg-white p-0.5">
                <Image
                  src={SITE_META.logoPath}
                  alt="The King Visa Way"
                  width={32}
                  height={32}
                  className="h-full w-full object-contain"
                />
              </span>
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-extrabold text-[#062551] group-hover:text-[#0B5ED7]">
                the_kingvisaway
              </p>
              <p className="truncate text-[11px] font-medium text-slate-500">
                The King Visa Way · Reel
              </p>
            </div>
          </a>

          <a
            href={SITE_META.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-lg bg-[#0B5ED7] px-3 py-1.5 text-[11px] font-bold text-white shadow-sm transition-colors hover:bg-[#062551]"
          >
            View Profile
          </a>
        </div>

        {/* Actual Playable 9:16 Vertical Instagram Reel Embed */}
        <div className="relative aspect-[9/16] w-full bg-[#F4F7FB]">
          <iframe
            src={EMBED_URL}
            title="The King Visa Way — Official Instagram Reel"
            loading="lazy"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />

          <noscript>
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
              <PlayCircle className="h-12 w-12 text-[#0B5ED7]" />
              <p className="text-sm font-bold text-[#062551]">
                View the official Reel directly on Instagram
              </p>
              <a
                href={SITE_META.instagramReelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#062551] px-4 py-2 text-xs font-bold text-white"
              >
                Open Reel on Instagram
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </noscript>
        </div>

        {/* Footer Links: View More on Instagram + Direct Profile Link */}
        <div className="flex items-center justify-between gap-2 border-t border-slate-100 bg-[#F8FAFC] px-4 py-3">
          <a
            href={SITE_META.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#062551] transition-colors hover:text-[#0B5ED7]"
          >
            <Instagram className="h-3.5 w-3.5 text-[#DD2A7B]" />
            <span>View Profile</span>
          </a>
          <a
            href={SITE_META.instagramReelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg bg-gradient-to-r from-[#DD2A7B] to-[#8134AF] px-3 py-1.5 text-[11px] font-bold text-white shadow-sm transition-opacity hover:opacity-90"
          >
            <span>View More on Instagram</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
