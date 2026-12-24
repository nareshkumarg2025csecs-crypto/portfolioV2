"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePortfolioScroll } from "@/components/layout/LenisProvider";

interface HeroWipeProps {
  children: ReactNode;
}

function tileHash(col: number, row: number): number {
  const n = Math.sin(col * 127.1 + row * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function colHash(col: number): number {
  const n = Math.sin(col * 78.233 + 19.19) * 24634.6345;
  return n - Math.floor(n);
}

/**
 * Simple scroll-linked pixel wipe strictly between Hero (#16151A) and About (#F3EFE6).
 * Uses solid #F3EFE6 square tiles (48px desktop, 28px mobile) with a ~3-row jagged edge,
 * filling bottom to top and fading the hero layer over the last 10%.
 */
export function HeroWipe({ children }: HeroWipeProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const heroLayerRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { prefersReducedMotion } = usePortfolioScroll();

  useEffect(() => {
    const wrap = wrapRef.current;
    const heroLayer = heroLayerRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !heroLayer) return;

    if (prefersReducedMotion) {
      heroLayer.style.opacity = "1";
      heroLayer.style.visibility = "visible";
      heroLayer.style.pointerEvents = "auto";
      if (canvas) canvas.style.display = "none";
      return;
    }

    let rafId = 0;

    const render = () => {
      const rect = wrap.getBoundingClientRect();
      const svh = heroLayer.offsetHeight || window.innerHeight || 1;
      const scrollable = Math.max(1, wrap.offsetHeight - svh);
      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));

      // Fade out hero layer over the last 10% (0.90 -> 1.00) and hide at 100%
      if (progress >= 1) {
        heroLayer.style.opacity = "0";
        heroLayer.style.visibility = "hidden";
        heroLayer.style.pointerEvents = "none";
      } else if (progress >= 0.9) {
        const fadeOut = 1 - (progress - 0.9) / 0.1;
        heroLayer.style.opacity = String(Math.max(0, Math.min(1, fadeOut)));
        heroLayer.style.visibility = "visible";
        heroLayer.style.pointerEvents = "none";
      } else {
        heroLayer.style.opacity = "1";
        heroLayer.style.visibility = "visible";
        heroLayer.style.pointerEvents = "auto";
      }

      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const width = heroLayer.clientWidth;
      const height = heroLayer.clientHeight;
      if (width === 0 || height === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(width * dpr);
      const targetH = Math.round(height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      canvas.style.display = "block";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      if (progress <= 0.001) return;

      // Solid #F3EFE6 fill reaches 100% by progress = 0.90 before the hero fades out
      const wipeProgress = Math.min(1, progress / 0.9);
      if (wipeProgress >= 0.999) {
        ctx.fillStyle = "#F3EFE6";
        ctx.fillRect(0, 0, width, height);
        return;
      }

      const tileSize = window.innerWidth < 768 ? 28 : 48;
      const cols = Math.ceil(width / tileSize);
      const rows = Math.ceil(height / tileSize);
      const edgeBand = Math.min(0.28, (3 / Math.max(1, rows)) * 1.4);

      ctx.fillStyle = "#F3EFE6";

      for (let r = 0; r < rows; r++) {
        const rowNorm = rows <= 1 ? 0 : r / (rows - 1);
        const y = height - (r + 1) * tileSize;

        for (let c = 0; c < cols; c++) {
          const jitter = colHash(c) * 0.65 + tileHash(c, r) * 0.35;
          const threshold = rowNorm * (1 - edgeBand) + jitter * edgeBand;
          if (wipeProgress >= threshold) {
            ctx.fillRect(c * tileSize, y, tileSize + 0.5, tileSize + 0.5);
          }
        }
      }
    };

    const schedule = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(render);
    };

    render();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [prefersReducedMotion]);

  return (
    <div ref={wrapRef} className="hero-wrap">
      <section
        ref={heroLayerRef}
        id="hero"
        aria-label="Hero"
        className="hero-sticky flex w-full flex-col justify-between overflow-hidden bg-ink px-4 py-7 text-paper sm:px-8 sm:py-10 lg:px-10"
      >
        {children}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full"
        />
      </section>
    </div>
  );
}
