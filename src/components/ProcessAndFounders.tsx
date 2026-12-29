"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Globe, Linkedin, Mail } from "lucide-react";
import { FOUNDERS, PROCESS_STEPS } from "@/lib/data";

export function ProcessAndFounders() {
  return (
    <>
      {/* How We Build */}
      <section id="process" className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400">
              How We Work
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              From raw idea to production in clear sprints.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass relative rounded-3xl p-6 transition-colors hover:border-cyan-400/25"
              >
                <span className="font-mono text-xs font-semibold text-cyan-400">
                  {step.number}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Founding Leadership */}
      <section id="founders" className="relative py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/4 top-1/2 h-[360px] w-[520px] -translate-y-1/2 rounded-full bg-indigo-500/10 blur-[120px]" />
        </div>

        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400">
              Leadership
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Meet the founders behind MavroNex.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              No layers of account managers. Every product is architected and
              guided directly by our CEO and CTO.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {FOUNDERS.map((founder, idx) => (
              <motion.article
                key={founder.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="group glass glass-hover relative overflow-hidden rounded-3xl p-7 sm:p-8"
              >
                <div
                  className={`pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full blur-3xl opacity-25 transition-opacity duration-500 group-hover:opacity-45 ${
                    founder.accent === "cyan" ? "bg-cyan-400" : "bg-indigo-400"
                  }`}
                />

                <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-lg">
                    <img
                      src={founder.avatar}
                      alt={founder.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <span
                      className={`inline-block rounded-full border px-3 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider ${
                        founder.accent === "cyan"
                          ? "border-cyan-400/30 bg-cyan-400/10 text-cyan-300"
                          : "border-indigo-400/30 bg-indigo-400/10 text-indigo-300"
                      }`}
                    >
                      {founder.shortRole}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold text-white">
                      {founder.name}
                    </h3>
                    <p className="text-sm text-slate-400">{founder.role}</p>
                  </div>
                </div>

                <p className="relative z-10 mt-6 text-sm leading-relaxed text-slate-300">
                  {founder.bio}
                </p>

                <div className="relative z-10 mt-5 flex flex-wrap gap-2">
                  {founder.specialties.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/8 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="relative z-10 mt-7 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-5">
                  <a
                    href={founder.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-cyan-400 hover:text-obsidian"
                  >
                    <Globe className="h-3.5 w-3.5" />
                    Portfolio
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={founder.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-black/20 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-white/25 hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                  {"linkedin" in founder && founder.linkedin && (
                    <a
                      href={founder.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-black/20 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-white/25 hover:text-white"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                      LinkedIn
                    </a>
                  )}
                  {"email" in founder && founder.email && (
                    <a
                      href={founder.email}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-black/20 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-white/25 hover:text-white"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Email
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
