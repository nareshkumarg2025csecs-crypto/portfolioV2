"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { FeaturedShot } from "@/lib/content";
import { ViewfinderFrame } from "@/components/effects/ViewfinderFrame";
import { usePortfolioScroll } from "@/components/layout/LenisProvider";

interface ProjectDrumProps {
  shots: FeaturedShot[];
}

export function ProjectDrum({ shots }: ProjectDrumProps) {
  const { prefersReducedMotion } = usePortfolioScroll();
  const [stepIndex, setStepIndex] = useState(0);
  const [dragOffsetDeg, setDragOffsetDeg] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dimensions, setDimensions] = useState({ cardW: 540, radius: 465 });
  const dragStartXRef = useRef<number | null>(null);
  const draggedDistanceRef = useRef(0);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const count = shots.length;
  const angleStep = count > 0 ? 360 / count : 0;
  const activeIndex = count > 0 ? ((stepIndex % count) + count) % count : 0;

  useEffect(() => {
    const updateSize = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setDimensions({ cardW: 255, radius: 225 });
      } else if (width < 1100) {
        setDimensions({ cardW: 390, radius: 340 });
      } else {
        setDimensions({ cardW: 540, radius: 465 });
      }
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  if (count === 0) return null;

  const activeShot = shots[activeIndex];
  const cardH = Math.round(dimensions.cardW * 0.625);
  const rotationDeg = -stepIndex * angleStep + dragOffsetDeg;

  const goPrev = () => setStepIndex((prev) => prev - 1);
  const goNext = () => setStepIndex((prev) => prev + 1);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    if ((e.target as HTMLElement).closest("button, a")) return;
    dragStartXRef.current = e.clientX;
    draggedDistanceRef.current = 0;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartXRef.current === null) return;
    const dx = e.clientX - dragStartXRef.current;
    draggedDistanceRef.current = Math.abs(dx);
    setDragOffsetDeg(dx * 0.22);
  };

  const handlePointerUp = () => {
    if (dragStartXRef.current === null) return;
    const stepsMoved = Math.round(-dragOffsetDeg / angleStep);
    if (stepsMoved !== 0) {
      setStepIndex((prev) => prev + stepsMoved);
    }
    dragStartXRef.current = null;
    setDragOffsetDeg(0);
    setIsDragging(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  const handleFaceClick = (index: number) => {
    if (draggedDistanceRef.current > 8) return;
    let diff = index - activeIndex;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    setStepIndex((prev) => prev + diff);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous featured project"
          className="flex h-11 w-11 cursor-pointer items-center justify-center border border-paper/30 text-lg text-paper transition-colors hover:border-signal hover:bg-signal hover:text-paper"
        >
          ←
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next featured project"
          className="flex h-11 w-11 cursor-pointer items-center justify-center border border-paper/30 text-lg text-paper transition-colors hover:border-signal hover:bg-signal hover:text-paper"
        >
          →
        </button>
      </div>

      {/* Larger pure CSS 3D cylindrical drum with clearly visible side cards */}
      <div
        ref={containerRef}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured projects 3D drum. Use left and right arrow keys or drag to rotate."
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative flex w-full items-center justify-center overflow-hidden border border-paper/15 bg-ink py-14 select-none sm:py-20 lg:py-24 ${
          prefersReducedMotion
            ? ""
            : isDragging
              ? "cursor-grabbing"
              : "cursor-grab"
        }`}
        style={{
          perspective: prefersReducedMotion ? "none" : "1600px",
          touchAction: "pan-y",
        }}
      >
        {prefersReducedMotion ? (
          <div className="w-full max-w-[680px] px-4">
            <ViewfinderFrame active tone="dark" className="p-2">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-ink">
                <Image
                  src={activeShot.image}
                  alt={`${activeShot.title} — ${activeShot.summary}`}
                  fill
                  sizes="(max-width: 768px) 90vw, 680px"
                  className="object-contain"
                  loading="lazy"
                />
              </div>
            </ViewfinderFrame>
          </div>
        ) : (
          <div
            className="relative flex items-center justify-center"
            style={{
              width: `${dimensions.cardW}px`,
              height: `${cardH}px`,
              transformStyle: "preserve-3d",
              transform: `translateZ(-${Math.round(dimensions.radius * 0.85)}px) rotateY(${rotationDeg}deg)`,
              transition: isDragging
                ? "none"
                : "transform 680ms cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {shots.map((shot, idx) => {
              const isFront = idx === activeIndex;
              return (
                <div
                  key={shot.id}
                  onClick={() => handleFaceClick(idx)}
                  aria-hidden={!isFront}
                  className="absolute inset-0"
                  style={{
                    transform: `rotateY(${idx * angleStep}deg) translateZ(${dimensions.radius}px)`,
                    backfaceVisibility: "hidden",
                    opacity: isFront ? 1 : 0.62,
                    transition: "opacity 350ms ease",
                  }}
                >
                  <ViewfinderFrame
                    active={isFront}
                    tone="dark"
                    bracketSize="sm"
                    className="h-full w-full p-2"
                  >
                    <div className="relative h-full w-full overflow-hidden bg-ink">
                      <Image
                        src={shot.image}
                        alt={`${shot.title} screenshot`}
                        fill
                        sizes="(max-width: 640px) 255px, (max-width: 1100px) 390px, 540px"
                        className="pointer-events-none object-contain"
                        draggable={false}
                        loading="lazy"
                      />
                    </div>
                  </ViewfinderFrame>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Active face caption & optional links (hidden when empty) */}
      <div
        aria-live="polite"
        className="flex flex-col items-start justify-between gap-4 border-t border-paper/20 pt-5 sm:flex-row sm:items-center"
      >
        <div className="space-y-1">
          <h3 className="font-display text-2xl font-extrabold tracking-[-0.025em] text-paper sm:text-3xl">
            {activeShot.title}
          </h3>
          <p className="max-w-2xl text-base text-paper/80">
            {activeShot.summary}
          </p>
        </div>

        {(activeShot.live || activeShot.repo) && (
          <div className="flex flex-wrap gap-3">
            {activeShot.live && (
              <a
                href={activeShot.live}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-paper bg-paper px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-ink transition-colors hover:border-signal hover:bg-signal hover:text-paper"
              >
                Live
              </a>
            )}
            {activeShot.repo && (
              <a
                href={activeShot.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-paper/35 px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-paper transition-colors hover:border-signal hover:text-signal"
              >
                Source
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
