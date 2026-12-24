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
      className="relative overflow-hidden border-y border-slate-200 bg-white py-24 text-[#062551] sm:py-28"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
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
                className={`rounded-full border px-4 py-2 text-xs font-bold transition-all ${
                  region === r
                    ? "border-[#062551] bg-[#062551] text-white shadow-sm"
                    : "border-slate-200 bg-[#F8FAFC] text-[#062551] hover:border-[#0B5ED7] hover:bg-[#EFF6FF] hover:text-[#0B5ED7]"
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
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0B5ED7]" />
            <input
              id="schengen-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search country or city (e.g., Paris, Rome)..."
              className="w-full rounded-full border border-slate-200 bg-[#F8FAFC] py-2.5 pl-10 pr-4 text-sm text-[#062551] placeholder:text-slate-400 focus:border-[#0B5ED7] focus:bg-white focus:outline-none"
            />
          </search>
        </div>

        <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-[#0B5ED7]">
          Showing {filtered.length} of {SCHENGEN_COUNTRIES.length} Schengen Member Countries
        </p>

        {/* Clean White Country Cards Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((country, idx) => (
            <motion.article
              key={country.code}
              layout
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.02, 0.25) }}
              className="group flex flex-col rounded-2xl border border-slate-200 border-t-4 border-t-[#0B5ED7] bg-white p-5 shadow-[0_6px_20px_rgba(6,37,81,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#C59D4B] hover:shadow-[0_14px_30px_rgba(6,37,81,0.1)]"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-lg font-extrabold text-[#062551] group-hover:text-[#0B5ED7]">
                    {country.name}
                  </h3>
                  <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                    {country.region}
                  </p>
                </div>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[10px] font-extrabold tracking-wider text-[#0B5ED7]">
                  {country.code}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {country.cities.map((city) => (
                  <span
                    key={city}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium ${
                      city === country.capital
                        ? "border border-[#C59D4B]/40 bg-[#FDF8EC] font-semibold text-[#8B6A21]"
                        : "bg-slate-100 text-slate-700"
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
          <div className="mt-10 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-10 text-center text-sm text-slate-600">
            <Globe2 className="mx-auto mb-2 h-6 w-6 text-[#0B5ED7]" />
            No Schengen countries matched “{query}”. Try another country or city name.
          </div>
        )}
      </div>
    </section>
  );
}
