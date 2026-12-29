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
  cyan: "bg-cobalt/10 text-cobalt border-cobalt/20",
  indigo: "bg-ink text-white border-ink",
  emerald: "bg-emeraldBrand/10 text-emeraldBrand border-emeraldBrand/20",
  violet: "bg-vermilion/10 text-vermilion border-vermilion/20",
};

export function Services() {
  return (
    <section id="services" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-hairline pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cobalt">
              01 / Capabilities
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              End-to-end engineering for ambitious teams.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-inkMuted sm:text-base">
            We combine full-stack precision, AI-ready data engineering, and calm
            product design under one founder-led roof.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.id] ?? Code2;
            const accent = ACCENT_STYLES[service.accent];

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className={`editorial-card relative flex flex-col justify-between rounded-3xl p-7 ${
                  service.span ?? ""
                }`}
              >
                <div>
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border ${accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-inkMuted">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-hairline bg-canvas px-2.5 py-1 font-mono text-[11px] font-medium text-inkMuted"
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
