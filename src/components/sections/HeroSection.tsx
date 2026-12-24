"use client";

import { useState } from "react";
import { ScrambleName } from "@/components/effects/ScrambleName";
import { usePortfolioScroll } from "@/components/layout/LenisProvider";

function splitDisplayName(displayName: string): string[] {
  const parts = displayName.trim().split(/\s+/);
  if (parts.length <= 1) return [displayName];
  return [parts[0], parts.slice(1).join(" ")];
}

interface HeroSectionProps {
  displayName: string;
  role: string;
  location: string;
  lockedLabel: string;
  decodingLabel: string;
  scrollCue: string;
}

export function HeroSection({
  displayName,
  role,
  location,
  lockedLabel,
  decodingLabel,
  scrollCue,
}: HeroSectionProps) {
  const [isLocked, setIsLocked] = useState(false);
  const { goTo } = usePortfolioScroll();

  const lines = splitDisplayName(displayName);

  return (
    <>
      {/* Subtle outer hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-5 bottom-5 border-y border-paper/15 sm:inset-x-8 sm:top-7 sm:bottom-7"
      />

      {/* Top row */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 px-1 pt-2 sm:px-2">
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-paper/75">
          {role}
        </p>

        <div
          aria-live="polite"
          className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em]"
        >
          <span
            aria-hidden="true"
            className={`inline-block h-2 w-2 transition-colors duration-300 ${
              isLocked ? "bg-signal" : "bg-paper/45 motion-safe:animate-pulse"
            }`}
          />
          <span className={isLocked ? "text-paper" : "text-paper/70"}>
            {isLocked ? lockedLabel : decodingLabel}
          </span>
        </div>
      </div>

      {/* Centerpiece stacked NARESH / KUMAR G with tightening viewfinder corners */}
      <div className="relative z-10 my-auto flex w-full items-center justify-center py-4">
        <div
          className={`relative inline-flex max-w-full flex-col items-center transition-[padding] duration-700 ease-out motion-reduce:transition-none ${
            isLocked ? "px-4 py-4 sm:px-8 sm:py-7" : "px-8 py-12 sm:px-16 sm:py-16"
          }`}
        >
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute left-0 top-0 h-7 w-7 border-l-2 border-t-2 transition-colors duration-500 sm:h-9 sm:w-9 ${
              isLocked ? "border-signal" : "border-paper/40"
            }`}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute right-0 top-0 h-7 w-7 border-r-2 border-t-2 transition-colors duration-500 sm:h-9 sm:w-9 ${
              isLocked ? "border-signal" : "border-paper/40"
            }`}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute bottom-0 left-0 h-7 w-7 border-b-2 border-l-2 transition-colors duration-500 sm:h-9 sm:w-9 ${
              isLocked ? "border-signal" : "border-paper/40"
            }`}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute bottom-0 right-0 h-7 w-7 border-b-2 border-r-2 transition-colors duration-500 sm:h-9 sm:w-9 ${
              isLocked ? "border-signal" : "border-paper/40"
            }`}
          />

          <ScrambleName
            lines={lines}
            onComplete={() => setIsLocked(true)}
            className="text-center font-display font-extrabold uppercase leading-[0.86] tracking-[-0.045em] text-paper text-[clamp(3.35rem,14vw,12.5rem)] select-none"
          />
        </div>
      </div>

      {/* Bottom row */}
      <div className="relative z-10 flex items-center justify-between px-1 pb-16 sm:px-2 md:pb-2">
        <span className="text-xs uppercase tracking-[0.14em] text-paper/70">
          {location}
        </span>

        <button
          type="button"
          onClick={() => goTo("about")}
          className="group flex cursor-pointer items-center gap-2.5 text-xs font-medium uppercase tracking-[0.14em] text-paper transition-colors hover:text-signal"
        >
          <span>{scrollCue}</span>
          <span
            aria-hidden="true"
            className="flex h-7 w-7 items-center justify-center border border-paper/35 transition-colors group-hover:border-signal"
          >
            ↓
          </span>
        </button>
      </div>
    </>
  );
}
