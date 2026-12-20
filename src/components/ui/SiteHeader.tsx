"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X, FileText, ArrowUpRight } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Creator", href: "/creator" },
  { label: "Credentials", href: "/credentials" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader({ brandFirstName }: { brandFirstName: string }) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [indicator, setIndicator] = useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const update = () => {
      const activeItem = NAV_ITEMS.find((item) =>
        item.href === "/"
          ? pathname === "/"
          : pathname === item.href || pathname.startsWith(`${item.href}/`)
      );
      if (!activeItem) {
        setIndicator((p) => ({ ...p, ready: false }));
        return;
      }
      const el = linkRefs.current[activeItem.href];
      if (!el || !navRef.current) return;
      setIndicator({
        left: el.offsetLeft,
        width: el.offsetWidth,
        ready: true,
      });
    };

    const raf = requestAnimationFrame(update);
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header
      className="no-print sticky top-0 z-40 w-full border-b transition-colors duration-200"
      style={{
        backgroundColor: "var(--surface)",
        borderColor: scrolled ? "var(--border-strong)" : "var(--border)",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="btn-tactile flex items-center gap-2.5 group shrink-0">
          <span
            className="w-7 h-7 rounded-md flex items-center justify-center text-[11px] font-bold tracking-tight transition-colors duration-200"
            style={{
              backgroundColor: "var(--fg)",
              color: "var(--surface)",
            }}
          >
            BC
          </span>
          <span className="text-sm font-bold tracking-tight">{brandFirstName}</span>
        </Link>

        {/* Crisp solid underline navigation — zero pill glass clutter */}
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className="relative hidden md:flex items-center gap-1 h-full"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 h-[2px] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              backgroundColor: "var(--accent)",
              width: `${indicator.width}px`,
              transform: `translate3d(${indicator.left}px, 0, 0)`,
              opacity: indicator.ready ? 1 : 0,
            }}
          />
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                ref={(node) => {
                  linkRefs.current[item.href] = node;
                }}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "px-3.5 h-full inline-flex items-center text-[13px] font-medium transition-colors duration-150",
                  active ? "font-semibold" : "opacity-70 hover:opacity-100"
                )}
                style={{ color: active ? "var(--fg)" : "var(--fg)" }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/resume"
            className="btn-tactile hidden sm:inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium"
            style={{
              borderColor: isActive("/resume") ? "var(--accent)" : "var(--border)",
              backgroundColor: isActive("/resume") ? "var(--accent-soft)" : "var(--surface)",
              color: isActive("/resume") ? "var(--accent)" : "var(--fg)",
            }}
          >
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Resume</span>
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            className="btn-tactile w-8 h-8 rounded-md border flex items-center justify-center"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
              color: "var(--fg-muted)",
            }}
          >
            {theme === "light" ? (
              <Moon className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Sun className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="btn-tactile md:hidden w-8 h-8 rounded-md border flex items-center justify-center"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
            }}
          >
            {mobileOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="md:hidden border-t px-4 py-3 space-y-1"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "var(--surface)",
          }}
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium"
                style={{
                  backgroundColor: active ? "var(--bg-subtle)" : "transparent",
                  color: active ? "var(--accent)" : "var(--fg)",
                }}
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-4 h-4 opacity-40" aria-hidden="true" />
              </Link>
            );
          })}
          <Link
            href="/resume"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium border-t mt-2 pt-3"
            style={{ borderColor: "var(--border)" }}
          >
            <span className="inline-flex items-center gap-2">
              <FileText className="w-4 h-4" style={{ color: "var(--accent)" }} aria-hidden="true" />
              <span>Resume &amp; PDF</span>
            </span>
            <ArrowUpRight className="w-4 h-4 opacity-40" aria-hidden="true" />
          </Link>
        </div>
      )}
    </header>
  );
}
