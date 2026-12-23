"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Globe2, MapPin, Search } from "lucide-react";
import { SCHENGEN_COUNTRIES, type SchengenCountry } from "@/data/schengen";
import { SectionHeader } from "./MotionPrimitives";

const REGIONS: ("All" | SchengenCountry["region"])[] = [
  "All",
  "Western Europe",
  "Southern Europe",
  "Northern Europe",
  "Central & Eastern Europe",
];

export function SchengenDirectory() {
  const [region, setRegion] = useState<"All" | SchengenCountry["region"]>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SCHENGEN_COUNTRIES.filter((c) => {
      const regionMatch = region === "All" || c.region === region;
      if (!regionMatch) return false;
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.capital.toLowerCase().includes(q) ||
        c.cities.some((city) => city.toLowerCase().includes(q))
      );
    });
  }, [region, query]);

  return (
    <section
      id="schengen-directory"
      aria-label="Schengen Area 29 Member Countries"
      className="relative overflow-hidden bg-obsidian py-24 text-white sm:py-28"
    >
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-sapphire/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          theme="dark"
          eyebrow="29 European Member Countries"
          title="Complete Schengen Area Directory"
          description="Explore all 29 Schengen member nations and their major cities covered under short-stay European tourist and visitor visa guidance."
        />

        {/* Filter Controls */}
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by European region">
            {REGIONS.map((r) => (
              <button
                key={r}
                type="button"
                role="tab"
                aria-selected={region === r}
                onClick={() => setRegion(r)}
                className={`rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                  region === r
                    ? "border-champagne bg-champagne text-obsidian"
                    : "border-white/15 bg-white/5 text-white/75 hover:border-champagne/50 hover:text-white"
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <search className="relative w-full lg:w-80">
            <label htmlFor="schengen-search" className="visually-hidden">
              Search Schengen country or city
            </label>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-champagne" />
            <input
              id="schengen-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search country or city (e.g., Paris, Rome)..."
              className="w-full rounded-full border border-white/15 bg-white/5 py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-white/45 focus:border-champagne focus:bg-white/10 focus:outline-none"
            />
          </search>
        </div>

        <p className="mt-5 text-xs uppercase tracking-[0.2em] text-champagne-light/80">
          Showing {filtered.length} of {SCHENGEN_COUNTRIES.length} Schengen Member Countries
        </p>

        {/* Country Cards Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((country, idx) => (
            <motion.article
              key={country.code}
              layout
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.02, 0.25) }}
              className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-champagne/50 hover:bg-white/[0.07]"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-serif text-xl font-medium text-white group-hover:text-champagne-light">
                    {country.name}
                  </h3>
                  <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-white/45">
                    {country.region}
                  </p>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-champagne/30 bg-champagne/10 text-[10px] font-bold tracking-wider text-champagne-light">
                  {country.code}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {country.cities.map((city) => (
                  <span
                    key={city}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] ${
                      city === country.capital
                        ? "border border-champagne/35 bg-champagne/15 text-champagne-light"
                        : "bg-white/6 text-white/75"
                    }`}
                  >
                    <MapPin className="h-2.5 w-2.5 opacity-70" />
                    {city}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-10 text-center text-sm text-white/65">
            <Globe2 className="mx-auto mb-2 h-6 w-6 text-champagne" />
            No Schengen countries matched “{query}”. Try another country or city name.
          </div>
        )}
      </div>
    </section>
  );
}
