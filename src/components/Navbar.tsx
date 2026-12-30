"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight, Mic } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Logo } from "./Logo";
import { COMPANY } from "@/lib/data";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Founders", href: "#founders" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 sm:px-5 transition-all duration-300 ${
          scrolled
            ? "editorial-nav"
            : "bg-transparent border border-transparent"
        }`}
      >
        <a href="#top" aria-label="MavroNex Solutions Home" className="group">
          <Logo />
        </a>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-inkMuted transition-colors hover:bg-ink/5 hover:text-ink"
            >
              {item.label}
            </a>
          ))}
          <a
            href={COMPANY.siteSasthoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg px-3.5 py-2 text-sm font-medium text-emeraldBrand transition-colors hover:bg-emeraldBrand/10"
          >
            SiteSastho
          </a>
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={COMPANY.voiceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-cobalt/25 bg-cobalt/10 px-3.5 py-2 text-sm font-semibold text-cobalt transition-all hover:bg-cobalt hover:text-white"
          >
            <Mic className="h-3.5 w-3.5" />
            Voice AI
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-xl bg-ink px-4 py-2 text-sm font-semibold text-canvas transition-all hover:bg-cobalt"
          >
            Start a Project
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-hairline bg-white text-ink md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="editorial-nav mx-auto mt-2 max-w-6xl rounded-2xl p-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-ink transition-colors hover:bg-ink/5"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={COMPANY.voiceUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-cobalt/25 bg-cobalt/10 px-4 py-3 text-sm font-semibold text-cobalt"
              >
                <Mic className="h-4 w-4" />
                Try Voice AI (English &amp; Bangla)
              </a>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-cobalt px-4 py-3 text-sm font-semibold text-white"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
