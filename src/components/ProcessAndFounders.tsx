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
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cobalt">
              03 / How We Work
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              From raw idea to production in clear sprints.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="editorial-card rounded-3xl p-6"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-cobalt/10 font-mono text-xs font-bold text-cobalt">
                  {step.number}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-inkMuted">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Founding Leadership */}
      <section id="founders" className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cobalt">
              04 / Leadership
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              Meet the founders behind MavroNex.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-inkMuted sm:text-base">
              No layers of account managers. Every product is architected and
              guided directly by our CEO and CTO.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {FOUNDERS.map((founder, idx) => (
              <motion.article
                key={founder.name}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="editorial-card relative overflow-hidden rounded-3xl p-7 sm:p-8"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-hairline bg-canvasAlt shadow-sm">
                    <img
                      src={founder.avatar}
                      alt={founder.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <span
                      className={`inline-block rounded-full border px-3 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider ${
                        founder.accent === "cyan"
                          ? "border-cobalt/25 bg-cobalt/10 text-cobalt"
                          : "border-ink bg-ink text-white"
                      }`}
                    >
                      {founder.shortRole}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold text-ink">
                      {founder.name}
                    </h3>
                    <p className="text-sm text-inkMuted">{founder.role}</p>
                  </div>
                </div>

                <p className="mt-6 text-sm leading-relaxed text-inkMuted">
                  {founder.bio}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {founder.specialties.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-hairline bg-canvas px-2.5 py-1 font-mono text-[11px] font-medium text-inkMuted"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-hairline pt-5">
                  <a
                    href={founder.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-ink px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-cobalt"
                  >
                    <Globe className="h-3.5 w-3.5" />
                    Portfolio
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={founder.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-hairline bg-white px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-ink"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                  {"linkedin" in founder && founder.linkedin && (
                    <a
                      href={founder.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-hairline bg-white px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-ink"
                    >
                      <Linkedin className="h-3.5 w-3.5" />
                      LinkedIn
                    </a>
                  )}
                  {"email" in founder && founder.email && (
                    <a
                      href={founder.email}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-hairline bg-white px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-ink"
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
