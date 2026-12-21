"use client";

import Link from "next/link";
import { ArrowLeft, Download, Printer } from "lucide-react";
import {
  PROFILE,
  type CertificationItem,
  type EducationItem,
  type ProjectCaseStudy,
  type SkillCategory,
} from "@/data/portfolio";
import type { AchievementItem, DynamicProfile, DynamicSocialItem } from "@/lib/store";

export function ResumeSheet({
  profile,
  socials,
  skills,
  education,
  projects,
  certifications,
  achievements,
}: {
  profile: DynamicProfile;
  socials: DynamicSocialItem[];
  skills: SkillCategory[];
  education: EducationItem[];
  projects: ProjectCaseStudy[];
  certifications: CertificationItem[];
  achievements: AchievementItem[];
}) {
  return (
    <div className="page-enter mx-auto max-w-4xl px-4 sm:px-6 pt-12 pb-16">
      <div className="no-print flex flex-wrap items-center justify-between gap-4 mb-8">
        <Link
          href="/"
          className="btn-tactile inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back home</span>
        </Link>

        <div className="flex flex-wrap gap-2.5">
          <a
            href={PROFILE.resumePdfPath}
            download="Basavaraj-Anil-Chougale-Resume.pdf"
            className="btn-tactile inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold"
            style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--surface)" }}
          >
            <Download className="w-3.5 h-3.5" style={{ color: "var(--accent)" }} aria-hidden="true" />
            <span>Original PDF</span>
          </a>
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-tactile btn-primary cursor-pointer inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Print CV</span>
          </button>
        </div>
      </div>

      <section className="pro-card rounded-2xl p-8 md:p-12 space-y-8">
        <header className="border-b pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5" style={{ borderColor: "var(--border)" }}>
          <div className="flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profile.portrait}
              alt={profile.fullName}
              className="w-16 h-16 rounded-full object-cover border shrink-0"
              style={{ borderColor: "var(--border-strong)" }}
            />
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {profile.fullName}
              </h1>
              <p className="text-sm font-semibold mt-0.5" style={{ color: "var(--accent)" }}>
                {profile.headline}
              </p>
              <p className="text-xs mt-1" style={{ color: "var(--fg-muted)" }}>
                {profile.location} · {profile.phone} · {profile.email}
              </p>
            </div>
          </div>

          <div className="space-y-1 text-xs sm:text-right" style={{ color: "var(--fg-muted)" }}>
            {socials.map((s) => (
              <div key={s.id}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline">
                  {s.label}
                </a>
              </div>
            ))}
          </div>
        </header>

        <section className="space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
            Profile
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
            {profile.bio}
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
            Education &amp; Experience
          </h2>
          <div className="space-y-2.5">
            {education.map((e) => (
              <div key={e.id} className="flex flex-col sm:flex-row sm:justify-between gap-1 text-xs border-b pb-2 last:border-b-0" style={{ borderColor: "var(--border)" }}>
                <div>
                  <span className="font-semibold">{e.degree}</span> —{" "}
                  <span style={{ color: "var(--fg-muted)" }}>{e.institution}</span>
                </div>
                <span className="tabular-mono shrink-0" style={{ color: "var(--accent)" }}>
                  {e.period} · {e.score}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
            Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {skills.map((cat) => (
              <div key={cat.id} className="rounded-xl border p-3.5" style={{ borderColor: "var(--border)" }}>
                <div className="text-xs font-bold">{cat.title}</div>
                <p className="text-xs mt-1" style={{ color: "var(--fg-muted)" }}>
                  {cat.items.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
            Projects &amp; Internship
          </h2>
          <div className="space-y-2.5">
            {projects.map((p) => (
              <div key={p.slug} className="border-b pb-2.5 last:border-b-0" style={{ borderColor: "var(--border)" }}>
                <div className="flex flex-wrap justify-between gap-2 text-xs">
                  <strong className="text-sm">{p.title}</strong>
                  <span className="tabular-mono" style={{ color: "var(--fg-subtle)" }}>{p.stack.join(" · ")}</span>
                </div>
                <p className="text-xs mt-1" style={{ color: "var(--fg-muted)" }}>{p.summary}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
            Certifications ({certifications.length})
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {certifications.map((c) => (
              <li key={c.id} className="rounded-lg border px-3 py-2" style={{ borderColor: "var(--border)" }}>
                <div className="font-semibold">{c.title}</div>
                <div className="mt-0.5" style={{ color: "var(--fg-subtle)" }}>
                  {c.issuer} ({c.date}){c.credentialId ? ` · ID: ${c.credentialId}` : ""}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
            Achievements &amp; Languages
          </h2>
          <ul className="list-disc list-inside text-xs space-y-1" style={{ color: "var(--fg-muted)" }}>
            {achievements.map((a, idx) => (
              <li key={`${a.title}-${idx}`}>
                <strong style={{ color: "var(--fg)" }}>{a.title}:</strong> {a.detail}
              </li>
            ))}
            <li>
              <strong style={{ color: "var(--fg)" }}>Languages:</strong> {profile.languages.join(", ")}
            </li>
          </ul>
        </section>
      </section>
    </div>
  );
}
