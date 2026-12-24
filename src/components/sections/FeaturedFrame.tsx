"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { FeaturedShot } from "@/lib/content";
import { usePortfolioScroll } from "@/components/layout/LenisProvider";

interface FeaturedFrameProps {
  shots: FeaturedShot[];
}

const SLIDE_DURATION_MS = 4800;

export function FeaturedFrame({ shots }: FeaturedFrameProps) {
  const { prefersReducedMotion } = usePortfolioScroll();
  const frameRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [userPlaying, setUserPlaying] = useState(true);
  const [isInView, setIsInView] = useState(false);

  const elapsedRef = useRef(0);
  const isPlaying = !prefersReducedMotion && userPlaying && isInView && shots.length > 1;

  // Pause automatically when off screen
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsInView(entry.isIntersecting);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Reset progress bar when slide changes
  useEffect(() => {
    elapsedRef.current = 0;
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = "scaleX(0)";
    }
  }, [activeIndex]);

  // Smooth RAF-driven progress bar + auto-advance (pauses cleanly when off screen or paused)
  useEffect(() => {
    if (!isPlaying) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = now - lastTime;
      lastTime = now;
      elapsedRef.current += dt;

      const pct = Math.min(1, elapsedRef.current / SLIDE_DURATION_MS);
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${pct})`;
      }

      if (elapsedRef.current >= SLIDE_DURATION_MS) {
        elapsedRef.current = 0;
        setActiveIndex((prev) => (prev + 1) % shots.length);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, activeIndex, shots.length]);

  if (shots.length === 0) return null;

  const current = shots[activeIndex] ?? shots[0];

  const selectSlide = (idx: number) => {
    setActiveIndex(idx);
    elapsedRef.current = 0;
    if (progressBarRef.current) {
      progressBarRef.current.style.transform = "scaleX(0)";
    }
  };

  return (
    <div
      ref={frameRef}
      className="relative -mx-4 h-[88svh] min-h-[420px] max-h-[92vh] w-[calc(100%+2rem)] overflow-hidden border-y border-paper/20 bg-ink sm:-mx-8 sm:w-[calc(100%+4rem)] lg:-mx-10 lg:w-[calc(100%+5rem)]"
    >
      {/* Cross-fading full-bleed slides */}
      {shots.map((shot, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={shot.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ease-out motion-reduce:transition-none ${
              isActive ? "z-10 opacity-100" : "z-0 opacity-0"
            }`}
          >
            {/* Blurred, darkened copy filling the empty space */}
            <div className="absolute inset-0 overflow-hidden">
              <Image
                src={shot.image}
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 90vw"
                className="scale-110 object-cover blur-2xl brightness-[0.35] saturate-110"
                loading="lazy"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-ink/35"
              />
            </div>

            {/* Whole uncropped screenshot with slow zoom while active & playing */}
            <div
              className={`absolute inset-0 bottom-20 flex items-center justify-center p-4 sm:bottom-24 sm:p-8 lg:p-10 ${
                isActive && !prefersReducedMotion ? "reel-slow-zoom" : ""
              }`}
              style={{
                animationPlayState: isPlaying ? "running" : "paused",
              }}
            >
              <div className="relative h-full w-full">
                <Image
                  src={shot.image}
                  alt={`${shot.title} — ${shot.summary}`}
                  fill
                  sizes="(max-width: 768px) 96vw, 86vw"
                  className="object-contain"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        );
      })}

      {/* Minimal viewfinder corner brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-4 z-20 h-5 w-5 border-l-2 border-t-2 border-paper/60"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-4 z-20 h-5 w-5 border-r-2 border-t-2 border-paper/60"
      />

      {/* Bottom control & title bar */}
      <div className="absolute inset-x-0 bottom-0 z-20 border-t border-paper/15 bg-ink/85 backdrop-blur-sm">
        {/* Progress bar */}
        <div className="h-[3px] w-full bg-paper/15">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left bg-signal"
            style={{ transform: "scaleX(0)" }}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-8 sm:py-4 lg:px-10">
          <div className="min-w-0">
            <h3 className="truncate font-display text-xl font-extrabold tracking-[-0.02em] text-paper sm:text-2xl">
              {current.title}
            </h3>
            <p className="truncate text-xs text-paper/75 sm:text-sm">
              {current.summary}
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Slide selector tabs */}
            <div
              className="flex items-center gap-1.5"
              role="tablist"
              aria-label="Featured screenshots"
            >
              {shots.map((shot, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={shot.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show ${shot.title}`}
                    onClick={() => selectSlide(idx)}
                    className={`h-2 cursor-pointer transition-all ${
                      isActive
                        ? "w-7 bg-signal"
                        : "w-2 bg-paper/35 hover:bg-paper/75"
                    }`}
                  />
                );
              })}
            </div>

            {!prefersReducedMotion && shots.length > 1 && (
              <button
                type="button"
                onClick={() => setUserPlaying((prev) => !prev)}
                aria-pressed={!userPlaying}
                className="cursor-pointer border border-paper/35 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-paper transition-colors hover:border-signal hover:bg-signal hover:text-paper"
              >
                {userPlaying ? "Pause" : "Play"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
