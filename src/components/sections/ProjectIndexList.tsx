"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import type { ProjectItem } from "@/lib/content";
import { ViewfinderFrame } from "@/components/effects/ViewfinderFrame";
import { usePortfolioScroll } from "@/components/layout/LenisProvider";

interface ProjectIndexListProps {
  projects: ProjectItem[];
}

export function ProjectIndexList({ projects }: ProjectIndexListProps) {
  const { prefersReducedMotion } = usePortfolioScroll();
  const [activeIndex, setActiveIndex] = useState(0);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const stageRef = useRef<HTMLDivElement | null>(null);

  if (projects.length === 0) return null;

  const activeProject = projects[activeIndex] ?? projects[0];
  const hasImage = activeProject.images.length > 0;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateY: nx * 16,
      rotateX: -ny * 12,
    });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      className="grid grid-cols-1 gap-8 lg:grid-cols-[1.25fr_0.95fr] lg:gap-12"
    >
      {/* Interactive list */}
      <ul className="border-t border-paper/20">
        {projects.map((project, idx) => {
          const isActive = idx === activeIndex;
          const hasLink = Boolean(project.live || project.repo);
          return (
            <li key={project.id} className="border-b border-paper/20">
              <button
                type="button"
                onMouseEnter={() => setActiveIndex(idx)}
                onFocus={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                aria-pressed={isActive}
                className={`group flex w-full cursor-pointer items-baseline justify-between gap-4 px-2 py-4 text-left transition-colors sm:px-3 ${
                  isActive
                    ? "bg-paper/10 text-paper"
                    : "text-paper/75 hover:bg-paper/5 hover:text-paper"
                }`}
              >
                <div className="flex items-baseline gap-4">
                  <span
                    className={`text-xs font-semibold tabular-nums ${
                      isActive ? "text-signal" : "text-paper/45"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-xl font-extrabold tracking-[-0.02em] sm:text-2xl">
                    {project.title}
                  </span>
                </div>

                {/* Hide arrow when row has no link */}
                {hasLink && (
                  <span
                    aria-hidden="true"
                    className={`shrink-0 text-xs uppercase tracking-[0.12em] transition-transform ${
                      isActive
                        ? "translate-x-0 text-signal"
                        : "-translate-x-1 text-paper/45 group-hover:translate-x-0"
                    }`}
                  >
                    →
                  </span>
                )}
              </button>

              {/* Mobile inline preview */}
              {isActive && (
                <div className="bg-paper/5 px-3 pb-4 pt-1 lg:hidden">
                  <p className="text-sm text-paper/85">{project.summary}</p>
                  {hasLink && (
                    <div className="mt-3 flex gap-3">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="border border-paper px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-paper"
                        >
                          Live
                        </a>
                      )}
                      {project.repo && (
                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="border border-paper/40 px-3 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-paper"
                        >
                          Source
                        </a>
                      )}
                    </div>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>

      {/* Desktop tilted preview tile */}
      <div className="hidden lg:block">
        <div
          className="sticky top-24"
          style={{ perspective: prefersReducedMotion ? "none" : "900px" }}
        >
          <div
            style={{
              transform: prefersReducedMotion
                ? "none"
                : `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
              transformStyle: "preserve-3d",
            }}
          >
            <ViewfinderFrame active tone="dark" className="p-2.5">
              {hasImage ? (
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-ink">
                  <Image
                    src={activeProject.images[0]}
                    alt={`${activeProject.title} screenshot`}
                    fill
                    sizes="38vw"
                    className="object-contain"
                    loading="lazy"
                  />
                </div>
              ) : (
                /* Clean large typographic tile without internal labels */
                <div className="flex aspect-[4/3] w-full flex-col justify-between bg-paper p-8 text-ink">
                  <div className="flex items-center justify-end">
                    <span className="h-2.5 w-2.5 bg-signal" aria-hidden="true" />
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-display text-[clamp(2.2rem,3.4vw,3.5rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-ink">
                      {activeProject.title}
                    </h3>
                    <p className="max-w-[34ch] text-base leading-relaxed text-ink/85">
                      {activeProject.summary}
                    </p>
                  </div>

                  {(activeProject.live || activeProject.repo) ? (
                    <div className="flex gap-4 border-t border-ink/20 pt-4">
                      {activeProject.live && (
                        <a
                          href={activeProject.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold uppercase tracking-[0.12em] text-ink underline hover:text-signal"
                        >
                          Live
                        </a>
                      )}
                      {activeProject.repo && (
                        <a
                          href={activeProject.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-semibold uppercase tracking-[0.12em] text-ink underline hover:text-signal"
                        >
                          Source
                        </a>
                      )}
                    </div>
                  ) : (
                    <div className="h-2" />
                  )}
                </div>
              )}
            </ViewfinderFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
