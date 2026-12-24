import { type ReactNode } from "react";

interface ViewfinderFrameProps {
  children: ReactNode;
  className?: string;
  bracketSize?: "sm" | "md";
  active?: boolean;
  tone?: "light" | "dark";
}

export function ViewfinderFrame({
  children,
  className = "",
  bracketSize = "md",
  active = false,
  tone = "light",
}: ViewfinderFrameProps) {
  const sizeClass = bracketSize === "sm" ? "h-3 w-3" : "h-4 w-4";
  const borderClass =
    tone === "dark" ? "border-paper/25 bg-ink" : "border-ink/25 bg-paper";
  const colorClass = active
    ? "border-signal"
    : tone === "dark"
      ? "border-paper/80"
      : "border-ink";

  return (
    <div className={`relative border ${borderClass} ${className}`}>
      {children}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -left-px -top-px ${sizeClass} border-l-2 border-t-2 transition-colors duration-200 ${colorClass}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -right-px -top-px ${sizeClass} border-r-2 border-t-2 transition-colors duration-200 ${colorClass}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-px -left-px ${sizeClass} border-b-2 border-l-2 transition-colors duration-200 ${colorClass}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-px -right-px ${sizeClass} border-b-2 border-r-2 transition-colors duration-200 ${colorClass}`}
      />
    </div>
  );
}
