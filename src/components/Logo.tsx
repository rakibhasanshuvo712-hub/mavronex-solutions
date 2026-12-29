import React from "react";

interface LogoProps {
  className?: string;
  showTagline?: boolean;
  inverted?: boolean;
}

export function Logo({
  className = "",
  showTagline = false,
  inverted = false,
}: LogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        className={`relative flex h-9 w-9 items-center justify-center rounded-xl border transition-transform ${
          inverted
            ? "bg-white text-ink border-white/20"
            : "bg-ink text-white border-ink shadow-sm"
        }`}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M4 25V8L11.5 17.5L16 11.5L20.5 17.5L28 8V25"
            stroke={inverted ? "#111315" : "#F6F5F0"}
            strokeWidth="2.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="7" r="2.3" fill="#1B4DFF" />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-bold tracking-tight ${
            inverted ? "text-white" : "text-ink"
          }`}
        >
          Mavro<span className="text-cobalt">Nex</span>
        </span>
        {showTagline && (
          <span
            className={`mt-1 font-mono text-[10px] uppercase tracking-[0.22em] ${
              inverted ? "text-slate-400" : "text-inkMuted"
            }`}
          >
            Solutions
          </span>
        )}
      </div>
    </div>
  );
}
