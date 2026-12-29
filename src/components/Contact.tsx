"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Send,
  Share2,
} from "lucide-react";
import { COMPANY } from "@/lib/data";

const SERVICE_OPTIONS = [
  "Web App / SaaS",
  "AI & Data Platform",
  "Mobile App",
  "E-Commerce / Booking",
  "UI/UX Design",
];

export function Contact() {
  const [selectedService, setSelectedService] = useState(SERVICE_OPTIONS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${COMPANY.email}?subject=${encodeURIComponent(
    `[MavroNex Inquiry] ${selectedService} — ${name || "New Project"}`
  )}&body=${encodeURIComponent(
    `Hi MavroNex Solutions team,\n\nName: ${name}\nEmail: ${email}\nService: ${selectedService}\n\nProject Details:\n${details}\n`
  )}`;

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="glass relative overflow-hidden rounded-[2rem] border-white/10 p-6 sm:p-10 lg:p-14">
          <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-cyan-500/15 blur-[100px]" />
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-indigo-500/15 blur-[100px]" />

          <div className="relative z-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Info */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400">
                Start a Conversation
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ready to build something remarkable?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
                Tell us about your idea, MVP, or platform challenge. You&apos;ll
                hear directly back from Meherin or Rakib within 24 hours.
              </p>

              <div className="mt-8 space-y-4">
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.03] p-4 transition-colors hover:border-cyan-400/30"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Direct Email</div>
                    <div className="text-sm font-medium text-white">
                      {COMPANY.email}
                    </div>
                  </div>
                </a>

                <a
                  href={COMPANY.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-white/8 bg-white/[0.03] p-4 transition-colors hover:border-indigo-400/40"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-400/10 text-indigo-300">
                      <Share2 className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">
                        Official Community
                      </div>
                      <div className="text-sm font-medium text-white">
                        MavroNex Solutions on Facebook
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-400" />
                </a>

                <div className="flex items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.03] p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-300">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Headquarters</div>
                    <div className="text-sm font-medium text-white">
                      {COMPANY.location} · Remote Worldwide
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex h-full flex-col items-center justify-center rounded-3xl border border-cyan-400/25 bg-cyan-400/[0.06] p-8 text-center"
                >
                  <CheckCircle2 className="h-12 w-12 text-cyan-400" />
                  <h3 className="mt-4 font-display text-2xl font-bold text-white">
                    Brief Ready to Send
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-slate-300">
                    Thanks, <span className="font-semibold text-white">{name}</span>
                    ! Your inquiry for{" "}
                    <span className="text-cyan-300">{selectedService}</span> is
                    prepared. Click below to send it directly to our inbox or
                    reach us on Facebook.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-obsidian transition-transform hover:scale-[1.02]"
                    >
                      <Mail className="h-4 w-4" />
                      Open Email Client
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setEmail("");
                        setDetails("");
                      }}
                      className="rounded-xl border border-white/15 px-5 py-3 text-sm font-medium text-slate-200 hover:bg-white/5"
                    >
                      Send Another Brief
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-3xl border border-white/8 bg-black/25 p-6 sm:p-8 space-y-5"
                >
                  <div>
                    <label className="mb-2.5 block text-xs font-medium uppercase tracking-wider text-slate-400">
                      What are we building?
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {SERVICE_OPTIONS.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSelectedService(option)}
                          className={`rounded-xl px-3.5 py-2 text-xs font-medium transition-all ${
                            selectedService === option
                              ? "bg-cyan-400 text-obsidian shadow-[0_0_20px_-6px_rgba(34,211,238,0.8)]"
                              : "border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-medium text-slate-300"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Rahman"
                        className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-400/60 focus:bg-white/[0.06]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-medium text-slate-300"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-400/60 focus:bg-white/[0.06]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-details"
                      className="mb-1.5 block text-xs font-medium text-slate-300"
                    >
                      Project Overview &amp; Timeline
                    </label>
                    <textarea
                      id="contact-details"
                      rows={4}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Share your goals, target launch window, or key features..."
                      className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-400/60 focus:bg-white/[0.06]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-400 px-6 py-3.5 text-sm font-semibold text-obsidian transition-all hover:scale-[1.01] hover:shadow-[0_0_28px_-4px_rgba(34,211,238,0.65)]"
                  >
                    Prepare Project Brief
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
