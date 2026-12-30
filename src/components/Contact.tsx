"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Mic,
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
        <div className="overflow-hidden rounded-[2rem] border border-hairline bg-white p-6 shadow-[0_24px_60px_-32px_rgba(17,19,21,0.22)] sm:p-10 lg:p-14">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Info */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cobalt">
                05 / Start a Conversation
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Ready to build something remarkable?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-inkMuted sm:text-base">
                Tell us about your idea, MVP, or platform challenge. You&apos;ll
                hear directly back from Meherin or Rakib within 24 hours.
              </p>

              <div className="mt-8 space-y-3.5">
                <a
                  href={COMPANY.voiceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-cobalt/30 bg-cobalt/[0.06] p-4 transition-colors hover:border-cobalt hover:bg-cobalt/[0.1]"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cobalt text-white">
                      <Mic className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs text-cobalt font-medium">
                        Instant Answer · English &amp; Bangla
                      </div>
                      <div className="text-sm font-semibold text-ink">
                        Talk to MavroNex Voice AI
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-cobalt" />
                </a>

                <a
                  href={COMPANY.siteSasthoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-emeraldBrand/30 bg-emeraldBrand/[0.06] p-4 transition-colors hover:border-emeraldBrand hover:bg-emeraldBrand/[0.1]"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emeraldBrand text-white">
                      <Activity className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs font-medium text-emeraldBrand">
                        Free Tool · 10-Point Check
                      </div>
                      <div className="text-sm font-semibold text-ink">
                        Check Your Website with SiteSastho
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-emeraldBrand" />
                </a>

                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center gap-3 rounded-2xl border border-hairline bg-canvas p-4 transition-colors hover:border-cobalt"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cobalt/10 text-cobalt">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs text-inkMuted">Direct Email</div>
                    <div className="text-sm font-semibold text-ink">
                      {COMPANY.email}
                    </div>
                  </div>
                </a>

                <a
                  href={COMPANY.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-2xl border border-hairline bg-canvas p-4 transition-colors hover:border-ink"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-white">
                      <Share2 className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs text-inkMuted">
                        Official Community
                      </div>
                      <div className="text-sm font-semibold text-ink">
                        MavroNex Solutions on Facebook
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-inkMuted" />
                </a>

                <div className="flex items-center gap-3 rounded-2xl border border-hairline bg-canvas p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emeraldBrand/10 text-emeraldBrand">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs text-inkMuted">Headquarters</div>
                    <div className="text-sm font-semibold text-ink">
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
                  className="flex h-full flex-col items-center justify-center rounded-3xl border border-cobalt/25 bg-cobalt/[0.04] p-8 text-center"
                >
                  <CheckCircle2 className="h-12 w-12 text-cobalt" />
                  <h3 className="mt-4 font-display text-2xl font-bold text-ink">
                    Brief Ready to Send
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-inkMuted">
                    Thanks, <span className="font-semibold text-ink">{name}</span>
                    ! Your inquiry for{" "}
                    <span className="font-semibold text-cobalt">
                      {selectedService}
                    </span>{" "}
                    is prepared. Click below to send it directly to our inbox or
                    reach us on Facebook.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-xl bg-cobalt px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-cobaltDark"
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
                      className="rounded-xl border border-hairline bg-white px-5 py-3 text-sm font-semibold text-ink hover:bg-canvas"
                    >
                      Send Another Brief
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-5 rounded-3xl border border-hairline bg-canvas p-6 sm:p-8"
                >
                  <div>
                    <label className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-inkMuted">
                      What are we building?
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {SERVICE_OPTIONS.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSelectedService(option)}
                          className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                            selectedService === option
                              ? "bg-ink text-white"
                              : "border border-hairline bg-white text-inkMuted hover:border-ink/40 hover:text-ink"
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
                        className="mb-1.5 block text-xs font-semibold text-ink"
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
                        className="w-full rounded-xl border border-hairline bg-white px-4 py-3 text-sm text-ink placeholder-inkMuted/60 outline-none transition-colors focus:border-cobalt"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-semibold text-ink"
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
                        className="w-full rounded-xl border border-hairline bg-white px-4 py-3 text-sm text-ink placeholder-inkMuted/60 outline-none transition-colors focus:border-cobalt"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-details"
                      className="mb-1.5 block text-xs font-semibold text-ink"
                    >
                      Project Overview &amp; Timeline
                    </label>
                    <textarea
                      id="contact-details"
                      rows={4}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Share your goals, target launch window, or key features..."
                      className="w-full resize-none rounded-xl border border-hairline bg-white px-4 py-3 text-sm text-ink placeholder-inkMuted/60 outline-none transition-colors focus:border-cobalt"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-cobalt px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_-10px_rgba(27,77,255,0.6)] transition-all hover:bg-cobaltDark"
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
