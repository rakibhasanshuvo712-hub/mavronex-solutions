"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { PROJECTS, type ProjectCategory } from "@/lib/data";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Web & SaaS",
  "AI & Data",
  "Mobile & Tools",
];

export function Projects() {
  const [active, setActive] = useState<ProjectCategory>("All");

  const filtered =
    active === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === active);

  return (
    <section id="work" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400">
              Selected Work
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Real products built by our founding team.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Every project below is live or open-source — spanning AgriTech AI,
              NASA climate analytics, SaaS architecture, and community platforms.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-white/8 bg-white/[0.03] p-1.5">
            {CATEGORIES.map((category) => {
              const isSelected = active === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActive(category)}
                  className={`relative rounded-xl px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                    isSelected
                      ? "text-obsidian"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-cyan-400"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="group glass glass-hover relative flex flex-col justify-between overflow-hidden rounded-3xl p-7"
              >
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-60 transition-opacity duration-500 group-hover:opacity-100`}
                />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full border border-white/12 bg-black/35 px-3 py-1 font-mono text-[11px] font-medium text-cyan-200 backdrop-blur-sm">
                      {project.badge}
                    </span>
                    {project.metrics && (
                      <span className="font-mono text-[11px] text-slate-400">
                        {project.metrics}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold text-white transition-colors group-hover:text-cyan-200">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
                    {project.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-white/8 bg-black/25 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="relative z-10 mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-cyan-400 hover:text-obsidian"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Live Demo
                    </a>
                  )}
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-black/20 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-white/25 hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Source Code
                    <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
