"use client";

import { useEffect } from "react";
import type { NavItem } from "@/lib/content";
import { Logo } from "@/components/layout/Logo";
import { usePortfolioScroll } from "@/components/layout/LenisProvider";

interface MenuRailProps {
  items: NavItem[];
}

type RailTheme = "ink" | "paper" | "mauve";

const SECTION_THEME: Record<string, RailTheme> = {
  hero: "ink",
  about: "paper",
  skills: "paper",
  projects: "ink",
  certifications: "mauve",
  contact: "ink",
};

const THEME_CLASSES: Record<
  RailTheme,
  {
    surface: string;
    borderDesktop: string;
    borderMobile: string;
    logoColor: string;
    activeText: string;
    inactiveText: string;
    indexInactive: string;
    meta: string;
    hoverBar: string;
  }
> = {
  ink: {
    surface: "bg-ink text-paper",
    borderDesktop: "border-paper/15",
    borderMobile: "border-paper/15",
    logoColor: "text-paper",
    activeText: "text-paper font-semibold",
    inactiveText: "text-paper/65 hover:text-paper",
    indexInactive: "text-paper/55",
    meta: "text-paper/60",
    hoverBar: "group-hover:bg-paper/35",
  },
  paper: {
    surface: "bg-paper text-ink",
    borderDesktop: "border-ink/20",
    borderMobile: "border-ink/20",
    logoColor: "text-ink",
    activeText: "text-ink font-semibold",
    inactiveText: "text-ink/65 hover:text-ink",
    indexInactive: "text-ink/55",
    meta: "text-ink/60",
    hoverBar: "group-hover:bg-ink/30",
  },
  mauve: {
    surface: "bg-mauve text-ink",
    borderDesktop: "border-ink/25",
    borderMobile: "border-ink/25",
    logoColor: "text-ink",
    activeText: "text-ink font-semibold",
    inactiveText: "text-ink/75 hover:text-ink",
    indexInactive: "text-ink/65",
    meta: "text-ink/70",
    hoverBar: "group-hover:bg-ink/40",
  },
};

export function MenuRail({ items }: MenuRailProps) {
  const { activeSection, setActiveSection, goTo } = usePortfolioScroll();

  useEffect(() => {
    const ids = items.map((item) => item.id);

    const updateActiveByScroll = () => {
      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 40;
      if (atBottom && ids.length > 0) {
        setActiveSection(ids[ids.length - 1]);
        return;
      }

      const marker = window.innerHeight * 0.35;
      let current = ids[0] ?? "hero";

      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= marker) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    updateActiveByScroll();
    window.addEventListener("scroll", updateActiveByScroll, { passive: true });
    window.addEventListener("resize", updateActiveByScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateActiveByScroll);
      window.removeEventListener("resize", updateActiveByScroll);
    };
  }, [items, setActiveSection]);

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string
  ) => {
    e.preventDefault();
    goTo(targetId);
  };

  const themeKey: RailTheme = SECTION_THEME[activeSection] ?? "ink";
  const theme = THEME_CLASSES[themeKey];

  return (
    <>
      {/* Desktop persistent right rail (10% viewport width), outside <main> */}
      <nav
        aria-label="Primary navigation"
        data-rail-theme={themeKey}
        className={`rail fixed right-0 top-0 z-40 hidden h-dvh w-[10%] min-w-[92px] flex-col justify-between border-l px-3 py-8 transition-colors duration-300 md:flex ${theme.surface} ${theme.borderDesktop}`}
      >
        <a
          href="#hero"
          onClick={(e) => handleClick(e, "hero")}
          aria-label="Naresh Kumar G — back to top"
          className={`inline-flex h-10 w-10 items-center justify-center transition-colors duration-300 hover:opacity-85 ${theme.logoColor}`}
        >
          <Logo className="h-9 w-9" />
        </a>

        <div className="flex flex-col gap-3">
          {items.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleClick(e, item.id)}
                aria-current={isActive ? "location" : undefined}
                className={`group relative flex flex-col gap-0.5 py-1 pl-2.5 transition-colors ${
                  isActive ? theme.activeText : theme.inactiveText
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-1.5 bottom-1.5 w-0.5 transition-colors ${
                    isActive ? "bg-signal" : `bg-transparent ${theme.hoverBar}`
                  }`}
                />
                <span
                  className={`text-[10px] uppercase tracking-[0.14em] ${
                    isActive ? "text-signal" : theme.indexInactive
                  }`}
                >
                  {item.index}
                </span>
                <span className="text-xs uppercase tracking-[0.08em]">
                  {item.label}
                </span>
              </a>
            );
          })}
        </div>

        <div className={`text-[10px] uppercase tracking-[0.12em] ${theme.meta}`}>
          2026
        </div>
      </nav>

      {/* Mobile bottom bar, outside <main> */}
      <nav
        aria-label="Mobile section navigation"
        data-rail-theme={themeKey}
        className={`rail fixed inset-x-0 bottom-0 z-40 h-14 border-t transition-colors duration-300 md:hidden ${theme.surface} ${theme.borderMobile}`}
      >
        <ul className="grid h-full grid-cols-6">
          {items.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id} className="h-full">
                <a
                  href={item.href}
                  onClick={(e) => handleClick(e, item.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative flex h-full flex-col items-center justify-center gap-0.5 text-[10px] uppercase tracking-[0.04em] transition-colors ${
                    isActive ? theme.activeText : theme.inactiveText
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-2 top-0 h-0.5 transition-colors ${
                      isActive ? "bg-signal" : "bg-transparent"
                    }`}
                  />
                  <span className={isActive ? "text-signal" : theme.indexInactive}>
                    {item.index}
                  </span>
                  <span className="leading-none">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
