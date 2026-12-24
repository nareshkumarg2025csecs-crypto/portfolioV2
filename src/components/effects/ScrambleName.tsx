"use client";

import { useEffect, useRef } from "react";

interface ScrambleNameProps {
  lines: string[];
  onComplete?: () => void;
  className?: string;
}

const SCRAMBLE_CHARS = "!<>-_\\/[]{}—=+*^?#01$%&@";

export function ScrambleName({
  lines,
  onComplete,
  className = "",
}: ScrambleNameProps) {
  const lineRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const onCompleteRef = useRef(onComplete);
  const linesKey = lines.join("\n");
  const fullText = lines.join(" ");

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const currentLines = linesKey.split("\n");
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      currentLines.forEach((line, idx) => {
        const el = lineRefs.current[idx];
        if (el) {
          el.textContent = line;
          el.dataset.locked = "true";
        }
      });
      const rafId = requestAnimationFrame(() => {
        onCompleteRef.current?.();
      });
      return () => cancelAnimationFrame(rafId);
    }

    let isMounted = true;
    const tweens: Array<{ kill: () => void }> = [];

    async function runScramble() {
      const [{ default: gsap }, { ScrambleTextPlugin }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrambleTextPlugin"),
      ]);

      if (!isMounted) return;

      gsap.registerPlugin(ScrambleTextPlugin);

      const tl = gsap.timeline({
        onComplete: () => {
          if (!isMounted) return;
          lineRefs.current.forEach((el) => {
            if (el) el.dataset.locked = "true";
          });
          onCompleteRef.current?.();
        },
      });

      currentLines.forEach((line, idx) => {
        const el = lineRefs.current[idx];
        if (!el) return;
        tl.to(
          el,
          {
            duration: 1.35,
            scrambleText: {
              text: line,
              chars: SCRAMBLE_CHARS,
              revealDelay: 0.08,
              speed: 0.72,
            },
            ease: "none",
          },
          idx * 0.18
        );
      });

      tweens.push(tl);
    }

    runScramble();

    return () => {
      isMounted = false;
      tweens.forEach((t) => t.kill());
    };
  }, [linesKey]);

  return (
    <h1 className={className}>
      <span className="sr-only">{fullText}</span>
      {lines.map((line, idx) => (
        <span
          key={idx}
          ref={(el) => {
            lineRefs.current[idx] = el;
          }}
          aria-hidden="true"
          data-locked="false"
          className="block whitespace-nowrap"
        >
          {line}
        </span>
      ))}
    </h1>
  );
}
