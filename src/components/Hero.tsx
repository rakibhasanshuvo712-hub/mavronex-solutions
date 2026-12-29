"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Mic, Sparkles } from "lucide-react";
import { COMPANY, STATS, TECH_STACK } from "@/lib/data";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-14 sm:pt-36 sm:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Centered Editorial Intro */}
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-hairline bg-white px-4 py-1.5 text-xs font-medium text-ink shadow-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cobalt opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cobalt" />
            </span>
            {COMPANY.availability} · Dhaka &amp; Global
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="font-display text-4xl font-bold tracking-tight text-ink sm:text-6xl lg:text-[4.5rem] lg:leading-[1.03]"
          >
            We engineer digital products that{" "}
            <span className="relative inline-block text-cobalt">
              move fast
              <span className="absolute -bottom-1 left-0 right-0 h-[3px] rounded-full bg-cobalt/25" />
            </span>{" "}
            &amp; scale cleanly.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-inkMuted sm:text-lg"
          >
            <strong className="font-semibold text-ink">
              MavroNex Solutions
            </strong>{" "}
            is a founder-led software studio building modern web applications,
            AI-powered data platforms, SaaS systems, and mobile apps from concept
            to production launch.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row"
          >
            <a
              href="#contact"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cobalt px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(27,77,255,0.65)] transition-all hover:bg-cobaltDark sm:w-auto"
            >
              Launch Your Project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#work"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-hairline bg-white px-6 py-3.5 text-sm font-semibold text-ink transition-all hover:border-ink/40 hover:bg-canvasAlt sm:w-auto"
            >
              Explore Selected Work
              <ArrowUpRight className="h-4 w-4 text-inkMuted" />
            </a>
          </motion.div>
        </div>

        {/* High-contrast Gallery Frame for the 3D sculpture */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-14 max-w-5xl"
        >
          <div className="rounded-[2rem] border border-hairline bg-white p-2.5 shadow-[0_32px_70px_-34px_rgba(17,19,21,0.38)] sm:p-3.5">
            <div className="relative overflow-hidden rounded-[1.5rem] bg-[#0B0D12]">
              <img
                src="/hero-visual.jpg"
                alt="MavroNex Solutions abstract 3D engineering sculpture"
                className="h-[250px] w-full object-cover sm:h-[370px] lg:h-[420px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 sm:bottom-6 sm:left-6 sm:right-6">
                <div className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-black/55 px-4 py-2.5 backdrop-blur-md">
                  <Sparkles className="h-4 w-4 text-cyan-300" />
                  <span className="text-xs font-medium text-slate-200 sm:text-sm">
                    Crafted by{" "}
                    <span className="font-semibold text-white">
                      Meherin Jahan
                    </span>{" "}
                    (CEO) &amp;{" "}
                    <span className="font-semibold text-white">
                      Rakib Hasan Shuvo
                    </span>{" "}
                    (CTO)
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={COMPANY.voiceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-cobalt px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-cobaltDark"
                  >
                    <Mic className="h-3.5 w-3.5" />
                    Talk to Voice AI
                  </a>
                  <a
                    href={COMPANY.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-cobalt hover:text-white"
                  >
                    Follow on Facebook
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="editorial-card rounded-2xl p-5 sm:p-6"
            >
              <div className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1.5 text-sm font-semibold text-ink">
                {stat.label}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-inkMuted">
                {stat.detail}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Tech Stack Marquee */}
        <div className="mt-14 overflow-hidden border-y border-hairline bg-canvasAlt/60 py-4">
          <div className="flex w-max animate-marquee items-center gap-8">
            {[...TECH_STACK, ...TECH_STACK].map((tech, idx) => (
              <span
                key={`${tech}-${idx}`}
                className="inline-flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-inkMuted"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cobalt" />
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
