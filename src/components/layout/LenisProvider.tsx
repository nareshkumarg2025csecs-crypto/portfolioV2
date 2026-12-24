"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type Lenis from "lenis";

interface ScrollContextValue {
  goTo: (sectionId: string) => void;
  wipeToSection: (sectionId: string) => void;
  activeSection: string;
  setActiveSection: (sectionId: string) => void;
  prefersReducedMotion: boolean;
}

const ScrollContext = createContext<ScrollContextValue | null>(null);

export function usePortfolioScroll(): ScrollContextValue {
  const ctx = useContext(ScrollContext);
  if (!ctx) {
    throw new Error("usePortfolioScroll must be used within LenisProvider");
  }
  return ctx;
}

interface LenisProviderProps {
  children: ReactNode;
}

const GRID_COLS = 8;
const GRID_ROWS = 6;
const TOTAL_CELLS = GRID_COLS * GRID_ROWS;

const CELL_ORDER: number[] = Array.from({ length: TOTAL_CELLS }, (_, i) => i)
  .map((i) => ({ i, key: ((i * 37 + 13) * 29) % 97 }))
  .sort((a, b) => a.key - b.key)
  .map((entry) => entry.i);

const CELL_DELAY_RANK = new Map<number, number>(
  CELL_ORDER.map((cellIndex, rank) => [cellIndex, rank])
);

type WipePhase = "idle" | "covering" | "uncovering";

function normalizeSectionId(rawId: string): string {
  const clean = rawId.replace(/^#/, "");
  if (clean === "index") return "hero";
  if (clean === "certs") return "certifications";
  return clean;
}

export function LenisProvider({ children }: LenisProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const scrollTriggerUpdateRef = useRef<(() => void) | null>(null);
  const [activeSection, setActiveSection] = useState("hero");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [wipePhase, setWipePhase] = useState<WipePhase>("idle");
  const wipeTimersRef = useRef<number[]>([]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setPrefersReducedMotion(mq.matches);
    const rafInit = requestAnimationFrame(syncPreference);
    mq.addEventListener("change", syncPreference);
    return () => {
      cancelAnimationFrame(rafInit);
      mq.removeEventListener("change", syncPreference);
    };
  }, []);

  const goTo = useCallback(
    (sectionId: string) => {
      const id = normalizeSectionId(sectionId);
      const el = document.getElementById(id);
      if (!el) return;

      const targetY =
        id === "hero"
          ? 0
          : Math.max(
              0,
              Math.round(el.getBoundingClientRect().top + window.scrollY)
            );

      if (lenisRef.current && !prefersReducedMotion) {
        lenisRef.current.scrollTo(targetY, { immediate: true });
      } else {
        window.scrollTo({ top: targetY, behavior: "auto" });
      }

      scrollTriggerUpdateRef.current?.();
      setActiveSection(id);

      if (window.location.hash !== `#${id}`) {
        window.history.replaceState(null, "", `#${id}`);
      }
    },
    [prefersReducedMotion]
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    let rafId = 0;
    let isMounted = true;

    async function initLenis() {
      const [{ default: LenisConstructor }, { default: gsap }, { ScrollTrigger }] =
        await Promise.all([
          import("lenis"),
          import("gsap"),
          import("gsap/ScrollTrigger"),
        ]);

      if (!isMounted) return;
      gsap.registerPlugin(ScrollTrigger);
      scrollTriggerUpdateRef.current = () => ScrollTrigger.update();

      const lenis = new LenisConstructor({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });

      lenis.on("scroll", ScrollTrigger.update);
      lenisRef.current = lenis;

      // Re-align if page loaded with a #hash (e.g. /#about or /#projects)
      const initialHash = window.location.hash.slice(1);
      if (initialHash) {
        requestAnimationFrame(() => {
          goTo(initialHash);
        });
      }

      function raf(time: number) {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      }

      rafId = requestAnimationFrame(raf);
    }

    initLenis();

    return () => {
      isMounted = false;
      if (rafId) cancelAnimationFrame(rafId);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion, goTo]);

  // Handle initial #hash (including reduced-motion) and browser hashchange
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.slice(1);
      if (hash) {
        requestAnimationFrame(() => goTo(hash));
      }
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, [goTo]);

  useEffect(() => {
    return () => {
      for (const timer of wipeTimersRef.current) {
        window.clearTimeout(timer);
      }
      wipeTimersRef.current = [];
    };
  }, []);

  const wipeToSection = useCallback(
    (sectionId: string) => {
      const id = normalizeSectionId(sectionId);
      const el = document.getElementById(id);
      if (!el) return;

      if (prefersReducedMotion) {
        goTo(id);
        el.focus({ preventScroll: true });
        return;
      }

      for (const timer of wipeTimersRef.current) {
        window.clearTimeout(timer);
      }
      wipeTimersRef.current = [];

      setWipePhase("covering");

      const jumpTimer = window.setTimeout(() => {
        goTo(id);
        setWipePhase("uncovering");
        el.focus({ preventScroll: true });
      }, 460);

      const doneTimer = window.setTimeout(() => {
        setWipePhase("idle");
      }, 940);

      wipeTimersRef.current = [jumpTimer, doneTimer];
    },
    [prefersReducedMotion, goTo]
  );

  const value = useMemo<ScrollContextValue>(
    () => ({
      goTo,
      wipeToSection,
      activeSection,
      setActiveSection,
      prefersReducedMotion,
    }),
    [goTo, wipeToSection, activeSection, prefersReducedMotion]
  );

  return (
    <ScrollContext.Provider value={value}>
      {children}

      {/* Button-triggered pixel-box wipe overlay ("See my skills") */}
      {wipePhase !== "idle" && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[90] grid"
          style={{
            gridTemplateColumns: `repeat(${GRID_COLS}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${GRID_ROWS}, minmax(0, 1fr))`,
          }}
        >
          {Array.from({ length: TOTAL_CELLS }, (_, idx) => {
            const rank = CELL_DELAY_RANK.get(idx) ?? 0;
            const delayMs =
              wipePhase === "covering"
                ? Math.round((rank / TOTAL_CELLS) * 280)
                : Math.round(((TOTAL_CELLS - rank) / TOTAL_CELLS) * 280);
            const isSignal = idx === 11 || idx === 28 || idx === 41;

            return (
              <span
                key={idx}
                className={isSignal ? "bg-signal" : "bg-ink"}
                style={{
                  opacity: wipePhase === "covering" ? 1 : 0,
                  transform:
                    wipePhase === "covering" ? "scale(1.03)" : "scale(0.65)",
                  transition: `opacity 170ms steps(2, end) ${delayMs}ms, transform 170ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
                }}
              />
            );
          })}
        </div>
      )}
    </ScrollContext.Provider>
  );
}
