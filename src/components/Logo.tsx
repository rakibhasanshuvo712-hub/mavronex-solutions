import React from "react";

interface LogoProps {
  className?: string;
  showTagline?: boolean;
}

export function Logo({ className = "", showTagline = false }: LogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/20 via-indigo-500/20 to-slate-900 border border-white/10 shadow-[0_0_24px_-6px_rgba(34,211,238,0.5)]">
        <svg
          width="22"
          height="22"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M4 25V8L11.5 17.5L16 11.5L20.5 17.5L28 8V25"
            stroke="url(#mavronex-grad)"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="7" r="2.1" fill="#22D3EE" />
          <defs>
            <linearGradient
              id="mavronex-grad"
              x1="4"
              y1="8"
              x2="28"
              y2="25"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#22D3EE" />
              <stop offset="0.55" stopColor="#818CF8" />
              <stop offset="1" stopColor="#C084FC" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-display text-lg font-bold tracking-tight text-white">
          Mavro<span className="text-cyan-400">Nex</span>
        </span>
        {showTagline && (
          <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-slate-400">
            Solutions
          </span>
        )}
      </div>
    </div>
  );
}
