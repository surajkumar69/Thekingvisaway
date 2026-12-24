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

  return (
    <>
      <a
        href="#main-content"
        className="visually-hidden focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-md focus:bg-[#0B5ED7] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      {/* Solid Full-White Navbar Header so the logo blends seamlessly with NO circle cutout */}
      <header
        className={`fixed inset-x-0 top-0 z-50 bg-white transition-all duration-300 ${
          scrolled
            ? "shadow-[0_10px_30px_rgba(6,37,81,0.10)] border-b border-slate-200"
            : "border-b border-slate-200/80"
        }`}
      >
        {/* Crisp Royal Navy Top Utility Bar (collapses smoothly on scroll) */}
        <div
          className={`hidden bg-[#062551] text-[11px] text-sky-100/90 transition-all duration-300 lg:block ${
            scrolled ? "h-0 overflow-hidden opacity-0" : "h-9 opacity-100"
          }`}
        >
          <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-6 lg:px-8">
            <div className="flex items-center gap-5">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Clock className="h-3.5 w-3.5 text-[#38BDF8]" />
                {SITE_META.hours}
              </span>
              <span className="h-3 w-px bg-white/20" />
              <a
                href={OFFICES[1].emailHref}
                className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-[#38BDF8]" />
                {OFFICES[1].email}
              </a>
            </div>
            <div className="flex items-center gap-5">
              <a
                href={OFFICES[0].phoneHref}
                className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-[#38BDF8]" />
                Canada: {OFFICES[0].phoneDisplay}
              </a>
              <span className="h-3 w-px bg-white/20" />
              <a
                href={OFFICES[1].phoneHref}
                className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-white"
              >
                <Phone className="h-3.5 w-3.5 text-[#38BDF8]" />
                India: {OFFICES[1].phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        {/* Main White Navigation Row */}
        <div className="mx-auto flex h-[84px] max-w-7xl items-center justify-between bg-white px-4 sm:px-6 lg:px-8">
          {/* Seamless Logo on White Background — NO Circle Border */}
          <Link
            href="/"
            className="group flex items-center gap-3 focus-visible:rounded-lg"
            aria-label="The King Visa Way — Home"
          >
            <Image
              src={SITE_META.logoPath}
              alt="The King Visa Way Logo"
              width={72}
              height={72}
              className="h-14 w-14 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-[66px] sm:w-[66px]"
              priority
            />
            <div className="flex flex-col leading-none">
              <span className="text-base font-extrabold tracking-[0.06em] text-[#062551] sm:text-xl">
                THE KING VISA WAY
              </span>
              <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#0B5ED7]">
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
                      className={`group relative inline-flex items-center gap-1 px-4 py-2.5 text-[14px] font-semibold transition-colors ${
                        active ? "text-[#0B5ED7]" : "text-[#062551] hover:text-[#0B5ED7]"
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          openMenu === item.menu ? "rotate-180 text-[#0B5ED7]" : "text-slate-400"
                        }`}
                      />
                      <span
                        className={`absolute inset-x-4 bottom-1 h-[2px] rounded-full bg-[#0B5ED7] transition-transform duration-200 origin-left ${
                          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                        }`}
                      />
                    </Link>

                    <AnimatePresence>
                      {openMenu === item.menu && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute left-1/2 top-full w-[440px] -translate-x-1/2 pt-3"
                        >
                          {/* Clean Crisp White Corporate Dropdown */}
                          <div className="overflow-hidden rounded-2xl border border-slate-200 border-t-4 border-t-[#0B5ED7] bg-white p-4 shadow-[0_24px_55px_rgba(6,37,81,0.16)]">
                            {item.menu === "destinations" ? (
                              <>
                                <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2.5">
                                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0B5ED7]">
                                    Explore 8 Global Destinations
                                  </span>
                                  <Link
                                    href="/destinations"
                                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#062551] hover:text-[#0B5ED7]"
                                  >
                                    View all <ArrowUpRight className="h-3.5 w-3.5" />
                                  </Link>
                                </div>
                                <div className="grid grid-cols-2 gap-1.5">
                                  {DESTINATIONS.map((d) => (
                                    <Link
                                      key={d.id}
                                      href={`/destinations#${d.id}`}
                                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-[#062551] transition-colors hover:bg-[#EFF6FF] hover:text-[#0B5ED7]"
                                    >
                                      <span>{d.name.replace(" (Europe)", "").replace(" (UAE)", "")}</span>
                                      <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-600">
                                        {d.flag}
                                      </span>
                                    </Link>
                                  ))}
                                </div>
                                <div className="mt-3 flex items-center justify-between rounded-xl bg-[#F4F7FB] px-3.5 py-2.5 text-xs font-semibold">
                                  <Link
                                    href="/destinations#schengen-directory"
                                    className="text-[#0B5ED7] hover:underline"
                                  >
                                    Schengen 29 Countries Directory →
                                  </Link>
                                  <Link
                                    href="/success-stories"
                                    className="text-[#062551] hover:text-[#0B5ED7]"
                                  >
                                    Success Gallery
                                  </Link>
                                </div>
                              </>
                            ) : (
                              <>
                                <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2.5">
                                  <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#0B5ED7]">
                                    Visa &amp; Advisory Services
                                  </span>
                                  <Link
                                    href="/services"
                                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#062551] hover:text-[#0B5ED7]"
                                  >
                                    Overview <ArrowUpRight className="h-3.5 w-3.5" />
                                  </Link>
                                </div>
                                <div className="space-y-1">
                                  {CORE_SERVICES.map((s) => (
                                    <Link
                                      key={s.id}
                                      href={`/services#${s.id}`}
                                      className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#EFF6FF]"
                                    >
                                      <span className="block text-sm font-bold text-[#062551]">
                                        {s.homepageLabel}
                                      </span>
                                      <span className="mt-0.5 block text-xs text-slate-600 line-clamp-1">
                                        {s.description}
                                      </span>
                                    </Link>
                                  ))}
                                </div>
                                <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-[#062551]">
                                  <Link href="/faq" className="hover:text-[#0B5ED7]">
                                    FAQ
                                  </Link>
                                  <Link href="/reviews" className="hover:text-[#0B5ED7]">
                                    23 Client Reviews
                                  </Link>
                                  <Link href="/success-stories" className="hover:text-[#0B5ED7]">
                                    Visa Grants Gallery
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
                  className={`group relative px-4 py-2.5 text-[14px] font-semibold transition-colors ${
                    active ? "text-[#0B5ED7]" : "text-[#062551] hover:text-[#0B5ED7]"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute inset-x-4 bottom-1 h-[2px] rounded-full bg-[#0B5ED7] transition-transform duration-200 origin-left ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}

            <Link
              href="/contact#consultation-form"
              className="ml-4 inline-flex items-center gap-2 rounded-lg bg-[#0B5ED7] px-5 py-2.5 text-[13px] font-bold tracking-[0.04em] text-white shadow-[0_8px_22px_rgba(11,94,215,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0948A8]"
            >
              Free Consultation
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-[#062551] transition-colors hover:border-[#0B5ED7] hover:bg-[#EFF6FF] hover:text-[#0B5ED7] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Crisp Royal Blue + Subtle Gold Scroll Progress Line */}
        <motion.div
          style={{ scaleX }}
          className="h-[3px] origin-left bg-gradient-to-r from-[#062551] via-[#C59D4B] to-[#0B5ED7]"
          aria-hidden="true"
        />
      </header>

      {/* Mobile Fullscreen Clean White Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-white px-6 pb-8 pt-28 text-[#062551] lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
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
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx, duration: 0.25 }}
                >
                  <Link
                    href={link.href}
                    className={`flex items-center justify-between border-b border-slate-100 py-4 text-xl font-bold transition-colors ${
                      pathname === link.href ? "text-[#0B5ED7]" : "text-[#062551] hover:text-[#0B5ED7]"
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-5 w-5 text-[#0B5ED7]" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="mt-8 space-y-4">
              <Link
                href="/contact#consultation-form"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B5ED7] px-6 py-4 text-sm font-bold uppercase tracking-[0.08em] text-white shadow-lg"
              >
                Free Consultation
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <div className="grid grid-cols-1 gap-2 rounded-2xl border border-slate-200 bg-[#F4F7FB] p-4 text-xs font-medium text-[#062551]">
                <a href={OFFICES[0].phoneHref} className="flex items-center gap-2 hover:text-[#0B5ED7]">
                  <Phone className="h-3.5 w-3.5 text-[#0B5ED7]" /> Canada HQ: {OFFICES[0].phoneDisplay}
                </a>
                <a href={OFFICES[1].phoneHref} className="flex items-center gap-2 hover:text-[#0B5ED7]">
                  <Phone className="h-3.5 w-3.5 text-[#0B5ED7]" /> India Offices: {OFFICES[1].phoneDisplay}
                </a>
                <span className="flex items-center gap-2 text-slate-600">
                  <Clock className="h-3.5 w-3.5 text-[#0B5ED7]" /> {SITE_META.hours}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
