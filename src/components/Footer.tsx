import React from "react";
import { ArrowUpRight, Github, Mail } from "lucide-react";
import { COMPANY } from "@/lib/data";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-slate-300 py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <Logo showTagline inverted />
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-slate-400">
              Modern software engineering, AI/ML platforms, and digital products
              crafted in Savar, Dhaka for startups and businesses worldwide.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-400">
            <a href="#services" className="transition-colors hover:text-white">
              Services
            </a>
            <a href="#work" className="transition-colors hover:text-white">
              Work
            </a>
            <a href="#founders" className="transition-colors hover:text-white">
              Founders
            </a>
            <a
              href={COMPANY.voiceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-white"
            >
              Voice AI
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={COMPANY.siteSasthoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-white"
            >
              SiteSastho
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={COMPANY.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-white"
            >
              Facebook
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={COMPANY.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Repository"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={`mailto:${COMPANY.email}`}
              aria-label="Email MavroNex Solutions"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Mail className="h-4 w-4" />
              Email
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {year} MavroNex Solutions. All rights reserved.</p>
          <p className="font-mono">
            CEO: Meherin Jahan · CTO: Rakib Hasan Shuvo
          </p>
        </div>
      </div>
    </footer>
  );
}
