"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun, Grid } from "lucide-react";
import { useWorld } from "@/components/providers/WorldProvider";
import { useMotion } from "@/components/providers/MotionProvider";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "About", href: "#manifesto" },
  { label: "Education", href: "#chapters" },
  { label: "Work", href: "#work" },
  { label: "Videos", href: "#creator-studio" },
  { label: "Credentials", href: "#credentials" },
  { label: "Contact", href: "#contact" },
];

export function FloatingNav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const {
    world,
    inspectorOpen,
    setInspectorOpen,
    toggleWorldManual,
  } = useWorld();
  const { scrollTo } = useMotion();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!isHome) return;
    e.preventDefault();
    scrollTo(href);
  };

  return (
    <header className="no-print fixed top-0 inset-x-0 z-40 py-3.5 px-4 md:px-8">
      <nav
        aria-label="Primary navigation"
        className={cn(
          "mx-auto max-w-[1440px] flex items-center justify-between gap-3 rounded-full px-4 md:px-5 py-2 border transition-all duration-300",
          scrolled
            ? "backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
            : "backdrop-blur-md"
        )}
        style={{
          backgroundColor: "var(--surface-glass)",
          borderColor: "var(--hairline)",
        }}
      >
        <Link
          href="/"
          className="tactile-press flex items-center gap-2 font-mono text-xs tracking-widest uppercase font-semibold cursor-pointer"
        >
          <span
            className="inline-block w-2 h-2 rounded-full"
            style={{ backgroundColor: "var(--accent)" }}
          />
          <span>Basavaraj</span>
        </Link>

        <div className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={isHome ? item.href : `/${item.href}`}
              onClick={(e) => handleNavClick(e, item.href)}
              className="tactile-press px-3 py-1.5 rounded-full text-xs tracking-wide transition-opacity cursor-pointer opacity-75 hover:opacity-100"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/resume"
            className="tactile-press px-3 py-1.5 rounded-full text-xs tracking-wide transition-opacity cursor-pointer opacity-75 hover:opacity-100"
          >
            CV
          </Link>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => toggleWorldManual()}
            aria-label={world === "paper" ? "Switch to dark mode" : "Switch to light mode"}
            className="tactile-press cursor-pointer rounded-full border p-2"
            style={{
              borderColor: "var(--hairline)",
              backgroundColor: "var(--surface)",
            }}
          >
            {world === "paper" ? (
              <Moon className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Sun className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setInspectorOpen((prev) => !prev)}
            aria-expanded={inspectorOpen}
            aria-label="Toggle quick index and layout grid"
            className="tactile-press cursor-pointer rounded-full border p-2"
            style={{
              borderColor: inspectorOpen ? "var(--accent)" : "var(--hairline)",
              backgroundColor: inspectorOpen ? "var(--accent)" : "transparent",
              color: inspectorOpen ? "var(--accent-ink)" : "var(--ink)",
            }}
          >
            <Grid className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </nav>
    </header>
  );
}
