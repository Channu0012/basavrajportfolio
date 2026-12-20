"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import {
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
} from "@/components/ui/BrandIcons";
import { PROFILE, SOCIAL_LINKS } from "@/data/portfolio";

const FOOTER_PAGES = [
  { label: "Home", href: "/" },
  { label: "About & Education", href: "/about" },
  { label: "Projects", href: "/work" },
  { label: "Creator Channels", href: "/creator" },
  { label: "Credentials (13)", href: "/credentials" },
  { label: "Resume / CV", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

export function SiteFooter() {
  return (
    <footer
      className="no-print border-t mt-20"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--bg-subtle)",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b" style={{ borderColor: "var(--border)" }}>
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span
                className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold text-white"
                style={{ backgroundColor: "#2563EB" }}
              >
                BC
              </span>
              <span className="font-semibold tracking-tight">{PROFILE.fullName}</span>
            </Link>
            <p className="text-sm max-w-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
              Final-year BCA student, developer, and founder of Basava Career Edu &amp; Basava Tech.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs" style={{ color: "var(--fg-subtle)" }}>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{PROFILE.shortLocation}</span>
              </span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 hover:underline"
                style={{ color: "var(--fg-muted)" }}
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--fg-subtle)" }}>
              Pages
            </h3>
            <ul className="space-y-2 text-sm">
              {FOOTER_PAGES.map((p) => (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    className="transition-colors hover:underline"
                    style={{ color: "var(--fg-muted)" }}
                  >
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--fg-subtle)" }}>
              Connect
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-tactile flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-xs font-medium"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--surface)",
                  }}
                >
                  <span className="inline-flex items-center gap-2 truncate">
                    <span
                      className="w-6 h-6 rounded-md flex items-center justify-center shrink-0"
                      style={{ backgroundColor: s.bgTint, color: s.color }}
                    >
                      {s.kind === "youtube" && <YouTubeIcon className="w-3.5 h-3.5" />}
                      {s.kind === "instagram" && <InstagramIcon className="w-3.5 h-3.5" />}
                      {s.kind === "linkedin" && <LinkedInIcon className="w-3.5 h-3.5" />}
                    </span>
                    <span className="truncate">{s.label}</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-50 shrink-0" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 text-xs" style={{ color: "var(--fg-subtle)" }}>
          <span>© {new Date().getFullYear()} {PROFILE.fullName}. All rights reserved.</span>
          <span className="tabular-mono">Languages: {PROFILE.languages.join(" · ")}</span>
        </div>
      </div>
    </footer>
  );
}
