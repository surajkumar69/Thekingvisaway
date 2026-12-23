"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ChevronDown,
  Clock,
  Mail,
  Menu,
  Phone,
  X,
  ArrowUpRight,
} from "lucide-react";
import { OFFICES, SITE_META } from "@/data/business";
import { DESTINATIONS, CORE_SERVICES } from "@/data/content";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<"destinations" | "services" | null>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Destinations", href: "/destinations", menu: "destinations" as const },
    { label: "Services", href: "/services", menu: "services" as const },
    { label: "Contact", href: "/contact" },
  ];

  const isDarkHero = pathname === "/";

  return (
    <>
      <a
        href="#main-content"
        className="visually-hidden focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-md focus:bg-champagne focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-obsidian"
      >
        Skip to main content
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-obsidian/92 shadow-[0_12px_40px_rgba(0,0,0,0.28)] backdrop-blur-xl"
            : isDarkHero
            ? "bg-gradient-to-b from-obsidian/85 via-obsidian/45 to-transparent"
            : "bg-obsidian/95"
        }`}
      >
        {/* Top Utility Bar (collapses smoothly on scroll) */}
        <div
          className={`hidden border-b border-white/10 text-[11px] text-white/75 transition-all duration-300 lg:block ${
            scrolled ? "h-0 overflow-hidden opacity-0 border-b-0" : "h-9 opacity-100"
          }`}
        >
          <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-6">
            <div className="flex items-center gap-5">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3 w-3 text-champagne" />
                {SITE_META.hours}
              </span>
              <a
                href={OFFICES[1].emailHref}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-champagne-light"
              >
                <Mail className="h-3 w-3 text-champagne" />
                {OFFICES[1].email}
              </a>
            </div>
            <div className="flex items-center gap-5">
              <a
                href={OFFICES[0].phoneHref}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-champagne-light"
              >
                <Phone className="h-3 w-3 text-champagne" />
                CA: {OFFICES[0].phoneDisplay}
              </a>
              <span className="h-3 w-px bg-white/15" />
              <a
                href={OFFICES[1].phoneHref}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-champagne-light"
              >
                <Phone className="h-3 w-3 text-champagne" />
                IN: {OFFICES[1].phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Main Navigation Row */}
        <div className="mx-auto flex h-[86px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Crest */}
          <Link
            href="/"
            className="group flex items-center gap-3.5 focus-visible:rounded-lg"
            aria-label="The King Visa Way — Home"
          >
            <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-champagne/50 bg-white p-1 shadow-[0_6px_22px_rgba(200,164,93,0.22)] transition-transform duration-300 group-hover:scale-105 sm:h-16 sm:w-16">
              <Image
                src={SITE_META.logoPath}
                alt="The King Visa Way Logo"
                width={64}
                height={64}
                className="h-full w-full object-contain"
                priority
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-serif text-lg font-semibold tracking-[0.14em] text-white sm:text-xl">
                THE KING VISA WAY
              </span>
              <span className="mt-1 text-[10px] uppercase tracking-[0.26em] text-champagne-light/85">
                Global Visa Consultancy
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href) ||
                    (item.href === "/destinations" && pathname.startsWith("/countries"));

              if (item.menu) {
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setOpenMenu(item.menu!)}
                    onMouseLeave={() => setOpenMenu(null)}
                  >
                    <Link
                      href={item.href}
                      className={`group relative inline-flex items-center gap-1 px-4 py-2.5 text-[13px] font-medium tracking-[0.04em] transition-colors ${
                        active ? "text-champagne-light" : "text-white/85 hover:text-white"
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          openMenu === item.menu ? "rotate-180 text-champagne" : ""
                        }`}
                      />
                      <span
                        className={`absolute inset-x-4 bottom-1 h-[1.5px] bg-champagne transition-transform duration-300 origin-left ${
                          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </Link>

                    <AnimatePresence>
                      {openMenu === item.menu && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.98 }}
                          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-1/2 top-full w-[420px] -translate-x-1/2 pt-3"
                        >
                          <div className="overflow-hidden rounded-2xl border border-champagne/25 bg-midnight/98 p-4 shadow-[0_24px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl">
                            {item.menu === "destinations" ? (
                              <>
                                <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
                                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-champagne">
                                    Explore 8 Global Destinations
                                  </span>
                                  <Link
                                    href="/destinations"
                                    className="inline-flex items-center gap-1 text-xs text-white/70 hover:text-champagne-light"
                                  >
                                    View all <ArrowUpRight className="h-3 w-3" />
                                  </Link>
                                </div>
                                <div className="grid grid-cols-2 gap-1.5">
                                  {DESTINATIONS.map((d) => (
                                    <Link
                                      key={d.id}
                                      href={`/destinations#${d.id}`}
                                      className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-white/85 transition-colors hover:bg-white/8 hover:text-champagne-light"
                                    >
                                      <span>{d.name.replace(" (Europe)", "").replace(" (UAE)", "")}</span>
                                      <span className="text-[10px] font-medium uppercase tracking-wider text-white/40">
                                        {d.flag}
                                      </span>
                                    </Link>
                                  ))}
                                </div>
                                <div className="mt-3 flex items-center justify-between rounded-xl bg-white/5 px-3 py-2.5 text-xs">
                                  <Link
                                    href="/destinations#schengen-directory"
                                    className="text-champagne-light hover:underline"
                                  >
                                    Schengen 29 Countries Directory →
                                  </Link>
                                  <Link
                                    href="/success-stories"
                                    className="text-white/70 hover:text-white"
                                  >
                                    Success Gallery
                                  </Link>
                                </div>
                              </>
                            ) : (
                              <>
                                <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2">
                                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-champagne">
                                    Visa & Advisory Services
                                  </span>
                                  <Link
                                    href="/services"
                                    className="inline-flex items-center gap-1 text-xs text-white/70 hover:text-champagne-light"
                                  >
                                    Overview <ArrowUpRight className="h-3 w-3" />
                                  </Link>
                                </div>
                                <div className="space-y-1">
                                  {CORE_SERVICES.map((s) => (
                                    <Link
                                      key={s.id}
                                      href={`/services#${s.id}`}
                                      className="block rounded-lg px-3 py-2 transition-colors hover:bg-white/8"
                                    >
                                      <span className="block text-sm font-medium text-white">
                                        {s.homepageLabel}
                                      </span>
                                      <span className="block text-xs text-white/55 line-clamp-1">
                                        {s.description}
                                      </span>
                                    </Link>
                                  ))}
                                </div>
                                <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2.5 text-xs text-white/70">
                                  <Link href="/faq" className="hover:text-champagne-light">
                                    FAQ
                                  </Link>
                                  <Link href="/reviews" className="hover:text-champagne-light">
                                    23 Client Reviews
                                  </Link>
                                  <Link href="/success-stories" className="hover:text-champagne-light">
                                    Visa Gallery
                                  </Link>
                                </div>
                              </>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative px-4 py-2.5 text-[13px] font-medium tracking-[0.04em] transition-colors ${
                    active ? "text-champagne-light" : "text-white/85 hover:text-white"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-4 bottom-1 h-[1.5px] bg-champagne transition-transform duration-300 origin-left ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}

            <Link
              href="/contact#consultation-form"
              className="ml-4 inline-flex items-center gap-2 rounded-full border border-champagne/70 bg-gradient-to-r from-champagne to-champagne-light px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-obsidian shadow-[0_6px_24px_rgba(200,164,93,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(200,164,93,0.45)]"
            >
              Free Consultation
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:border-champagne hover:text-champagne-light lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Scroll Progress Hairline */}
        <motion.div
          style={{ scaleX }}
          className="h-[2px] origin-left bg-gradient-to-r from-champagne-dark via-champagne to-champagne-light"
          aria-hidden="true"
        />
      </header>

      {/* Mobile Fullscreen Animated Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-obsidian px-6 pb-8 pt-28 text-white lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Destinations", href: "/destinations" },
                { label: "Services", href: "/services" },
                { label: "Success Stories", href: "/success-stories" },
                { label: "Client Reviews", href: "/reviews" },
                { label: "FAQ", href: "/faq" },
                { label: "Contact", href: "/contact" },
              ].map((link, idx) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35 }}
                >
                  <Link
                    href={link.href}
                    className={`flex items-center justify-between border-b border-white/10 py-3.5 font-serif text-3xl tracking-wide transition-colors ${
                      pathname === link.href ? "text-champagne-light" : "text-white/90 hover:text-champagne-light"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-5 w-5 text-champagne/70" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="mt-8 space-y-4">
              <Link
                href="/contact#consultation-form"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-champagne to-champagne-light px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-obsidian"
              >
                Free Consultation
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <div className="grid grid-cols-1 gap-2 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-white/80">
                <a href={OFFICES[0].phoneHref} className="flex items-center gap-2 hover:text-champagne-light">
                  <Phone className="h-3.5 w-3.5 text-champagne" /> Canada HQ: {OFFICES[0].phoneDisplay}
                </a>
                <a href={OFFICES[1].phoneHref} className="flex items-center gap-2 hover:text-champagne-light">
                  <Phone className="h-3.5 w-3.5 text-champagne" /> India Offices: {OFFICES[1].phoneDisplay}
                </a>
                <span className="flex items-center gap-2 text-white/60">
                  <Clock className="h-3.5 w-3.5 text-champagne" /> {SITE_META.hours}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
