"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Database,
  Layers,
  ShoppingBag,
  Smartphone,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/lib/data";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  fullstack: Code2,
  "ai-data": BrainCircuit,
  mobile: Smartphone,
  commerce: ShoppingBag,
  design: Layers,
  cloud: Database,
};

const ACCENT_STYLES: Record<ServiceItem["accent"], string> = {
  cyan: "from-cyan-500/20 to-cyan-500/0 text-cyan-300 border-cyan-400/20",
  indigo: "from-indigo-500/20 to-indigo-500/0 text-indigo-300 border-indigo-400/20",
  emerald: "from-emerald-500/20 to-emerald-500/0 text-emerald-300 border-emerald-400/20",
  violet: "from-violet-500/20 to-violet-500/0 text-violet-300 border-violet-400/20",
};

export function Services() {
  return (
    <section id="services" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400">
              Capabilities
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              End-to-end engineering for ambitious teams.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
            We combine full-stack precision, AI-ready data engineering, and calm
            product design under one founder-led roof.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.id] ?? Code2;
            const accent = ACCENT_STYLES[service.accent];

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className={`group glass glass-hover relative overflow-hidden rounded-3xl p-7 ${
                  service.span ?? ""
                }`}
              >
                <div
                  className={`pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100 ${accent}`}
                />

                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border bg-gradient-to-br ${accent}`}
                >
                  <Icon className="h-5 w-5" />
                </div>

                <h3 className="mt-6 font-display text-xl font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  {service.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/8 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
