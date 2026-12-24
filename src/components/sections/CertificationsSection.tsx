"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import type { CertificateItem } from "@/lib/content";
import { ViewfinderFrame } from "@/components/effects/ViewfinderFrame";
import { usePortfolioScroll } from "@/components/layout/LenisProvider";

interface CertificationsSectionProps {
  certificates: CertificateItem[];
}

export function CertificationsSection({
  certificates,
}: CertificationsSectionProps) {
  const { prefersReducedMotion } = usePortfolioScroll();
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);

  if (certificates.length === 0) return null;

  const scrollToCard = (nextIdx: number) => {
    const clamped =
      ((nextIdx % certificates.length) + certificates.length) %
      certificates.length;
    setActiveIndex(clamped);

    const track = trackRef.current;
    const card = track?.children.item(clamped) as HTMLElement | null;
    if (track && card) {
      track.scrollTo({
        left: card.offsetLeft - track.offsetLeft,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollToCard(activeIndex - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollToCard(activeIndex + 1);
    }
  };

  return (
    <section
      id="certifications"
      tabIndex={-1}
      aria-labelledby="certifications-heading"
      className="relative min-h-[100svh] w-full bg-mauve px-4 py-20 text-ink outline-none sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="h-0.5 w-6 bg-signal" aria-hidden="true" />
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-ink/80">
              05 — Credentials
            </span>
          </div>
          <h2
            id="certifications-heading"
            className="font-display text-[clamp(2.4rem,5.2vw,4.8rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-ink"
          >
            Certifications
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollToCard(activeIndex - 1)}
            aria-label="Previous certificate"
            className="flex h-10 w-10 cursor-pointer items-center justify-center border border-ink/45 text-lg text-ink transition-colors hover:border-signal hover:bg-signal hover:text-paper"
          >
            ←
          </button>
          <span className="min-w-[4.5rem] text-center text-xs font-semibold uppercase tracking-[0.12em] text-ink">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(certificates.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={() => scrollToCard(activeIndex + 1)}
            aria-label="Next certificate"
            className="flex h-10 w-10 cursor-pointer items-center justify-center border border-ink/45 text-lg text-ink transition-colors hover:border-signal hover:bg-signal hover:text-paper"
          >
            →
          </button>
        </div>
      </div>

      {/* Horizontal snap card carousel — scrollbar hidden, swipe/arrows/keyboard preserved */}
      <div
        ref={trackRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Certifications carousel. Use left and right arrow keys or swipe to navigate."
        onKeyDown={handleKeyDown}
        className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2"
      >
        {certificates.map((cert, idx) => {
          const isActive = idx === activeIndex;
          return (
            <article
              key={cert.id}
              onClick={() => setActiveIndex(idx)}
              className="w-[85%] shrink-0 snap-start sm:w-[60%] lg:w-[44%]"
            >
              <ViewfinderFrame
                active={isActive}
                tone="light"
                className="flex h-full flex-col gap-4 p-3"
              >
                <div className="relative aspect-[10/7] w-full overflow-hidden border border-ink/15 bg-paper">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    fill
                    sizes="(max-width: 640px) 85vw, (max-width: 1024px) 60vw, 40vw"
                    className="object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 px-1 pb-1">
                  <h3 className="font-display text-lg font-extrabold tracking-[-0.02em] text-ink">
                    {cert.title}
                  </h3>
                  <span className="text-xs font-medium uppercase tracking-[0.12em] text-ink/70">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
              </ViewfinderFrame>
            </article>
          );
        })}
      </div>
    </section>
  );
}
