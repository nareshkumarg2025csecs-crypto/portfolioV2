"use client";

import { useRef, useState } from "react";

interface LiquidCapsuleProps {
  label: string;
  onClick: () => void;
  reducedMotion?: boolean;
}

export function LiquidCapsule({
  label,
  onClick,
  reducedMotion = false,
}: LiquidCapsuleProps) {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const [blob, setBlob] = useState({ x: 70, y: 50, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (reducedMotion || !buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setBlob({ x, y, active: true });
  };

  const handlePointerLeave = () => {
    setBlob((prev) => ({ ...prev, active: false }));
  };

  return (
    <div className="inline-block">
      {/* SVG goo filter definition (no gradients or heavy shadows) */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute h-0 w-0 overflow-hidden"
        width="0"
        height="0"
      >
        <defs>
          <filter id="capsule-goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      <button
        ref={buttonRef}
        type="button"
        onClick={onClick}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="group relative inline-flex h-14 cursor-pointer items-center justify-center rounded-full bg-transparent px-9 text-sm font-semibold uppercase tracking-[0.12em] text-paper"
      >
        {/* Gooey capsule layer */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
          style={reducedMotion ? undefined : { filter: "url(#capsule-goo)" }}
        >
          <span className="absolute inset-0 rounded-full bg-ink transition-transform duration-300 ease-out group-hover:scale-[1.02]" />
          <span
            className="absolute h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal transition-[opacity,transform,left,top] duration-200 ease-out"
            style={{
              left: `${blob.x}%`,
              top: `${blob.y}%`,
              opacity: blob.active ? 1 : 0,
              transform: `translate(-50%, -50%) scale(${blob.active ? 1.15 : 0.4})`,
            }}
          />
          <span
            className="absolute h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink transition-[opacity,left,top] duration-300 ease-out"
            style={{
              left: `${100 - blob.x * 0.6}%`,
              top: `${blob.y}%`,
              opacity: blob.active ? 0.85 : 0,
            }}
          />
        </span>

        {/* Crisp foreground label */}
        <span className="relative z-10 flex items-center gap-3">
          <span>{label}</span>
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-200 group-hover:translate-x-1"
          >
            →
          </span>
        </span>
      </button>
    </div>
  );
}
