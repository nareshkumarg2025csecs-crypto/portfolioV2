"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ViewfinderFrame } from "@/components/effects/ViewfinderFrame";
import { LiquidCapsule } from "@/components/effects/LiquidCapsule";
import { usePortfolioScroll } from "@/components/layout/LenisProvider";

interface AboutSectionProps {
  name: string;
  about: string;
  location: string;
  callouts: string[];
}

export function AboutSection({
  name,
  about,
  location,
  callouts,
}: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { wipeToSection, prefersReducedMotion } = usePortfolioScroll();

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const lines = Array.from(
      sectionEl.querySelectorAll<SVGPathElement>("[data-callout-line]")
    );

    if (prefersReducedMotion) {
      for (const line of lines) {
        line.style.strokeDashoffset = "0";
      }
      return;
    }

    let isMounted = true;
    let ctxRevert: (() => void) | null = null;

    async function initCallouts() {
      const [{ default: gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      if (!isMounted || !sectionRef.current) return;
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        for (const line of lines) {
          const length = line.getTotalLength();
          gsap.set(line, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });
        }
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 18%",
            once: true,
          },
        });

        tl.to(lines, {
          strokeDashoffset: 0,
          duration: 0.65,
          stagger: 0.14,
          ease: "power2.out",
        });
      }, sectionRef);

      ctxRevert = () => ctx.revert();
    }

    initCallouts();

    return () => {
      isMounted = false;
      ctxRevert?.();
    };
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      id="about"
      tabIndex={-1}
      aria-labelledby="about-heading"
      className="about-overlap flex min-h-[100svh] w-full items-center bg-paper px-4 py-20 text-ink outline-none sm:px-8 md:px-0 md:py-24"
    >
      {/* Desktop exact 30% photo / 60% text inside the 90% main column (= 1fr : 2fr) */}
      <div className="grid w-full grid-cols-1 gap-10 md:grid-cols-[1fr_2fr] md:gap-0">
        {/* 30% Photo Column */}
        <div className="relative flex flex-col justify-center md:pl-6 md:pr-2 lg:pl-10 lg:pr-4">
          <div className="relative mx-auto w-full max-w-[340px] md:max-w-none">
            <ViewfinderFrame tone="light" className="p-2">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-mauve/25">
                <Image
                  src="/images/profile.jpg"
                  alt={`${name} — portrait`}
                  fill
                  sizes="(max-width: 768px) 90vw, 30vw"
                  className="object-cover object-top"
                  loading="lazy"
                />
              </div>
            </ViewfinderFrame>

            {/* Desktop callout lines with each label anchored at the exact end of its line */}
            <div
              className="pointer-events-none absolute left-full top-0 hidden h-full w-44 flex-col justify-around py-4 md:flex lg:w-56"
            >
              {callouts.map((label, idx) => (
                <div
                  key={label}
                  className="flex items-center"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 64 10"
                    className="h-2.5 w-10 shrink-0 overflow-visible lg:w-16"
                  >
                    <circle cx="0" cy="5" r="2.6" fill="#D9432B" />
                    <path
                      data-callout-line=""
                      d="M 0 5 L 64 5"
                      fill="none"
                      stroke="#16151A"
                      strokeWidth="1.5"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                  <span
                    data-callout-label=""
                    className="ml-2 whitespace-nowrap border border-ink/25 bg-mauve/25 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.11em] text-ink lg:px-3 lg:text-xs"
                  >
                    {label}
                  </span>
                  <span className="sr-only">{idx + 1}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile callout labels below photo */}
          <ul className="mt-5 flex flex-wrap justify-center gap-2.5 md:hidden">
            {callouts.map((label) => (
              <li
                key={label}
                className="flex items-center gap-2 border border-ink/25 bg-mauve/20 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-ink"
              >
                <span className="h-1.5 w-1.5 bg-signal" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        {/* 60% Text Column (padded cleanly past the desktop callout endpoints) */}
        <div className="flex flex-col justify-center gap-8 md:pl-48 md:pr-8 lg:pl-64 lg:pr-14">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <span className="h-0.5 w-6 bg-signal" aria-hidden="true" />
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-ink/70">
                02 — {location}
              </span>
            </div>

            <h2
              id="about-heading"
              className="font-display text-[clamp(2.4rem,5vw,4.5rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-ink"
            >
              About
            </h2>

            <p className="max-w-[52ch] text-lg leading-[1.6] text-ink/90 sm:text-xl lg:text-[1.4rem]">
              {about}
            </p>
          </div>

          <div className="pt-2">
            <LiquidCapsule
              label="See my skills"
              onClick={() => wipeToSection("skills")}
              reducedMotion={prefersReducedMotion}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
