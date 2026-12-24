"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { SkillGroup } from "@/lib/content";
import { usePortfolioScroll } from "@/components/layout/LenisProvider";

interface SkillsSectionProps {
  groups: SkillGroup[];
}

export function SkillsSection({ groups }: SkillsSectionProps) {
  const [openGroup, setOpenGroup] = useState<string>(groups[0]?.name ?? "");
  const { prefersReducedMotion } = usePortfolioScroll();

  return (
    <section
      id="skills"
      tabIndex={-1}
      aria-labelledby="skills-heading"
      className="relative min-h-[100svh] w-full border-t border-ink/15 bg-paper px-4 py-20 text-ink outline-none sm:px-8 lg:px-10 lg:py-28"
    >
      <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="h-0.5 w-6 bg-signal" aria-hidden="true" />
            <span className="text-xs font-medium uppercase tracking-[0.16em] text-ink/70">
              03 — Stack & Tools
            </span>
          </div>
          <h2
            id="skills-heading"
            className="font-display text-[clamp(2.4rem,5.2vw,4.8rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-ink"
          >
            Skills
          </h2>
        </div>

        <p className="max-w-xs text-sm text-ink/70">
          Select a group to inspect tools and technologies.
        </p>
      </div>

      {/* Interactive accordion list */}
      <div className="border-t border-ink/25">
        {groups.map((group, index) => {
          const isOpen = openGroup === group.name;
          const panelId = `skill-panel-${index}`;
          const triggerId = `skill-trigger-${index}`;

          return (
            <div
              key={group.name}
              className={`border-b border-ink/25 transition-colors duration-200 ${
                isOpen ? "bg-mauve/20" : "bg-transparent hover:bg-mauve/10"
              }`}
            >
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() =>
                  setOpenGroup((prev) => (prev === group.name ? "" : group.name))
                }
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-3 py-6 text-left sm:px-5 sm:py-7"
              >
                <div className="flex items-baseline gap-4 sm:gap-8">
                  <span
                    className={`text-xs font-semibold uppercase tracking-[0.14em] ${
                      isOpen ? "text-signal" : "text-ink/55"
                    }`}
                  >
                    0{index + 1}
                  </span>
                  <span className="font-display text-2xl font-extrabold tracking-[-0.025em] text-ink sm:text-4xl">
                    {group.name}
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <span className="hidden text-xs font-medium uppercase tracking-[0.1em] text-ink/65 sm:inline">
                    {group.items.length} tools
                  </span>
                  <span
                    aria-hidden="true"
                    className={`flex h-9 w-9 items-center justify-center border text-lg leading-none transition-colors ${
                      isOpen
                        ? "border-signal bg-signal text-paper"
                        : "border-ink/30 text-ink"
                    }`}
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={triggerId}
                    initial={
                      prefersReducedMotion
                        ? { height: "auto", opacity: 1 }
                        : { height: 0, opacity: 0 }
                    }
                    animate={{ height: "auto", opacity: 1 }}
                    exit={
                      prefersReducedMotion
                        ? { height: 0, opacity: 0 }
                        : { height: 0, opacity: 0 }
                    }
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
                    }
                    className="overflow-hidden"
                  >
                    <ul className="flex flex-wrap gap-2.5 px-3 pb-7 pt-1 sm:px-5 sm:pl-[4.75rem]">
                      {group.items.map((tool) => (
                        <li
                          key={tool}
                          className="border border-ink/25 bg-paper px-3.5 py-2 font-mono text-xs text-ink sm:text-sm"
                        >
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
