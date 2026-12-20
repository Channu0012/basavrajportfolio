"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X, FileText, ArrowUpRight } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { PROFILE } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Creator", href: "/creator" },
  { label: "Credentials", href: "/credentials" },
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={cn(
        "no-print sticky top-0 z-40 w-full transition-all duration-200",
        scrolled
          ? "border-b backdrop-blur-xl"
          : "border-b border-transparent backdrop-blur-md"
      )}
      style={{
        backgroundColor: "var(--surface-glass)",
        borderColor: scrolled ? "var(--border)" : "transparent",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Brand mark */}
        <Link
          href="/"
          className="btn-tactile flex items-center gap-2.5 group shrink-0"
        >
          <span
            className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white shadow-sm transition-transform duration-200 group-hover:scale-105"
            style={{ backgroundColor: "#2563EB" }}
          >
            BC
          </span>
          <div className="flex flex-col leading-none">
            <span className="text-sm font-semibold tracking-tight">
              {PROFILE.firstName}
            </span>
            <span
              className="text-[11px] mt-0.5 hidden sm:block"
              style={{ color: "var(--fg-subtle)" }}
            >
              Developer &amp; Creator
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 rounded-full border p-1"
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
                aria-current={active ? "page" : undefined}
                className={cn(
                  "btn-tactile px-3.5 py-1.5 rounded-full text-xs font-medium",
                  active ? "shadow-xs" : "hover:opacity-100 opacity-75"
                )}
                style={{
                  backgroundColor: active ? "var(--accent-soft)" : "transparent",
                  color: active ? "var(--accent)" : "var(--fg)",
                }}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <Link
            href="/resume"
            className="btn-tactile hidden sm:inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium hover:opacity-100"
            style={{
              borderColor: isActive("/resume") ? "var(--accent)" : "var(--border)",
              backgroundColor: isActive("/resume")
                ? "var(--accent-soft)"
                : "var(--surface)",
              color: isActive("/resume") ? "var(--accent)" : "var(--fg)",
            }}
          >
            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Resume</span>
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "light" ? "Switch to dark mode" : "Switch to light mode"
            }
            className="btn-tactile cursor-pointer w-8 h-8 rounded-lg border flex items-center justify-center"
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
            className="btn-tactile md:hidden cursor-pointer w-8 h-8 rounded-lg border flex items-center justify-center"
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

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="md:hidden border-t px-4 py-4 space-y-1.5"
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
                className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium"
                style={{
                  backgroundColor: active ? "var(--accent-soft)" : "transparent",
                  color: active ? "var(--accent)" : "var(--fg)",
                }}
              >
                <span>{item.label}</span>
                <ArrowUpRight className="w-4 h-4 opacity-50" aria-hidden="true" />
              </Link>
            );
          })}
          <Link
            href="/resume"
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium border-t mt-2 pt-3"
            style={{ borderColor: "var(--border)" }}
          >
            <span className="inline-flex items-center gap-2">
              <FileText className="w-4 h-4" style={{ color: "var(--accent)" }} aria-hidden="true" />
              <span>Resume &amp; PDF</span>
            </span>
            <ArrowUpRight className="w-4 h-4 opacity-50" aria-hidden="true" />
          </Link>
        </div>
      )}
    </header>
  );
}
