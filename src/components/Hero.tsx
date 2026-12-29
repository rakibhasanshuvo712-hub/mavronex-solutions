"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { COMPANY, STATS, TECH_STACK } from "@/lib/data";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      {/* Ambient aurora gradients */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[560px] w-[960px] -translate-x-1/2 rounded-full bg-cyan-500/15 blur-[130px]" />
        <div className="absolute top-24 right-[-120px] h-[420px] w-[420px] rounded-full bg-indigo-500/15 blur-[120px]" />
        <div className="absolute inset-0 bg-grid-pattern bg-[size:56px_56px] grid-mask opacity-55" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Centered Editorial Intro */}
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-4 py-1.5 text-xs font-medium text-cyan-200 backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            {COMPANY.availability} · Dhaka &amp; Global
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl lg:leading-[1.06]"
          >
            We engineer digital products that{" "}
            <span className="text-gradient">move fast &amp; scale cleanly.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            <strong className="font-semibold text-slate-200">
              MavroNex Solutions
            </strong>{" "}
            is a founder-led software startup building modern web applications,
            AI-powered data platforms, SaaS systems, and mobile apps from concept
            to production launch.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row"
          >
            <a
              href="#contact"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-400 px-6 py-3.5 text-sm font-semibold text-obsidian shadow-[0_0_32px_-6px_rgba(34,211,238,0.55)] transition-all hover:scale-[1.02] hover:shadow-[0_0_40px_-4px_rgba(34,211,238,0.75)] sm:w-auto"
            >
              Launch Your Project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#work"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/5 px-6 py-3.5 text-sm font-medium text-slate-200 backdrop-blur-md transition-all hover:border-white/25 hover:bg-white/10 sm:w-auto"
            >
              Explore Selected Work
              <ArrowUpRight className="h-4 w-4 text-slate-400" />
            </a>
          </motion.div>
        </div>

        {/* Hero Visual Frame */}
        <motion.div
          initial={{ opacity: 0, y: 32, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-14 max-w-5xl"
        >
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-cyan-500/25 via-indigo-500/20 to-violet-500/25 blur-xl opacity-70" />
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#080B14] shadow-2xl">
            <img
              src="/hero-visual.jpg"
              alt="MavroNex Solutions abstract 3D engineering sculpture"
              className="h-[260px] w-full object-cover sm:h-[380px] lg:h-[430px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06080E] via-[#06080E]/20 to-transparent" />

            {/* Floating overlay badge */}
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-3 sm:bottom-6 sm:left-6 sm:right-6">
              <div className="glass inline-flex items-center gap-2.5 rounded-xl px-4 py-2.5">
                <Sparkles className="h-4 w-4 text-cyan-400" />
                <span className="text-xs font-medium text-slate-200 sm:text-sm">
                  Crafted by{" "}
                  <span className="text-white font-semibold">Meherin Jahan</span>{" "}
                  (CEO) &amp;{" "}
                  <span className="text-white font-semibold">Rakib Hasan Shuvo</span>{" "}
                  (CTO)
                </span>
              </div>
              <a
                href={COMPANY.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="glass inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-medium text-cyan-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
              >
                Follow on Facebook
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="glass rounded-2xl p-5 sm:p-6 transition-colors hover:border-white/15"
            >
              <div className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1.5 text-sm font-medium text-slate-200">
                {stat.label}
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-slate-400">
                {stat.detail}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Tech Stack Marquee */}
        <div className="mt-16 overflow-hidden border-y border-white/5 py-5">
          <div className="flex w-max animate-marquee items-center gap-8">
            {[...TECH_STACK, ...TECH_STACK].map((tech, idx) => (
              <span
                key={`${tech}-${idx}`}
                className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-slate-400"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/60" />
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
