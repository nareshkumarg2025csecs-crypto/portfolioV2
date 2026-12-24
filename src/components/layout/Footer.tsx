"use client";

import type { ProfileData } from "@/lib/content";
import { usePortfolioScroll } from "@/components/layout/LenisProvider";

interface FooterProps {
  profile: ProfileData;
}

export function Footer({ profile }: FooterProps) {
  const { goTo } = usePortfolioScroll();

  return (
    <footer className="relative z-10 border-t border-paper/15 bg-ink px-4 py-5 pb-20 text-paper sm:px-8 md:pb-5 md:pr-[calc(10%+2.5rem)] lg:px-10 lg:pr-[calc(10%+2.5rem)]">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-xs tracking-[0.06em] text-paper/75">
          © 2026 {profile.name} · Chennai
        </p>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium uppercase tracking-[0.1em]">
          {profile.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-paper/80 transition-colors hover:text-signal"
            >
              GitHub
            </a>
          )}
          {profile.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-paper/80 transition-colors hover:text-signal"
            >
              LinkedIn
            </a>
          )}
          {profile.email && (
            <a
              href={`mailto:${profile.email}`}
              className="text-paper/80 transition-colors hover:text-signal"
            >
              Email
            </a>
          )}
          <button
            type="button"
            onClick={() => goTo("hero")}
            className="cursor-pointer text-paper transition-colors hover:text-signal"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
