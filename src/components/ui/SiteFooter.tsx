"use client";

import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, RotateCcw } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { SocialIcon } from "@/components/ui/BrandIcons";
import type { DynamicProfile, DynamicSocialItem } from "@/lib/store";

const FOOTER_PAGES = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Creator", href: "/creator" },
  { label: "Contact", href: "/contact" },
  { label: "Resume / CV", href: "/resume" },
];

export function SiteFooter({
  profile,
  socials,
  certCount = 13,
}: {
  profile: DynamicProfile;
  socials: DynamicSocialItem[];
  certCount?: number;
}) {
  const replayIntro = () => {
    window.scrollTo({ top: 0, behavior: "auto" });
    window.dispatchEvent(new Event("bc:replay-intro"));
  };

  return (
    <footer
      className="no-print border-t mt-20"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--bg-subtle)",
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 md:py-16">
        <div
          className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <BrandLogo size={30} />
              <span className="font-semibold tracking-tight">{profile.fullName}</span>
            </Link>
            <p className="text-sm max-w-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
              {profile.headline}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs" style={{ color: "var(--fg-subtle)" }}>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{profile.shortLocation}</span>
              </span>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 hover:underline"
                style={{ color: "var(--fg-muted)" }}
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{profile.email}</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--fg-subtle)" }}>
              Pages
            </h3>
            <ul className="space-y-2 text-sm">
              {FOOTER_PAGES.slice(0, 4).map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="link-sweep transition-colors" style={{ color: "var(--fg-muted)" }}>
                    {p.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/credentials" className="link-sweep transition-colors" style={{ color: "var(--fg-muted)" }}>
                  Credentials ({certCount})
                </Link>
              </li>
              {FOOTER_PAGES.slice(4).map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="link-sweep transition-colors" style={{ color: "var(--fg-muted)" }}>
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
              {socials.map((s) => (
                <a
                  key={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-tactile flex items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-xs font-medium"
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
                      <SocialIcon kind={s.kind} className="w-3.5 h-3.5" />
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
          <span>© {new Date().getFullYear()} {profile.fullName}. All rights reserved.</span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={replayIntro}
              className="btn-tactile cursor-pointer inline-flex items-center gap-1.5 tabular-mono text-[11px] uppercase tracking-wider hover:underline"
              style={{ color: "var(--fg-muted)" }}
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              <span>Replay intro</span>
            </button>
            <span className="tabular-mono">Languages: {profile.languages.join(" · ")}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
