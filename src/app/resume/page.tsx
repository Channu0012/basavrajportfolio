"use client";

import Link from "next/link";
import { ArrowLeft, Download, Printer } from "lucide-react";
import {
  ACHIEVEMENTS,
  CAPABILITIES,
  CERTIFICATIONS,
  CHAPTERS_TIMELINE,
  PROFILE,
  PROJECTS,
  SOCIAL_LINKS,
} from "@/data/portfolio";

export default function ResumePage() {
  return (
    <div className="pt-28 pb-20 px-4 md:px-10 mx-auto max-w-[940px]">
      <div className="no-print flex flex-wrap items-center justify-between gap-4 mb-8">
        <Link
          href="/"
          className="tactile-press inline-flex items-center gap-2 rounded-full border px-4 py-2 tabular-mono text-xs uppercase tracking-wider"
          style={{
            borderColor: "var(--hairline-strong)",
            backgroundColor: "var(--surface-glass)",
          }}
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex flex-wrap gap-2.5">
          <a
            href={PROFILE.resumePdfPath}
            download="Basavaraj-Anil-Chougale-Resume.pdf"
            className="tactile-press cursor-pointer inline-flex items-center gap-2 rounded-full border px-4 py-2.5 tabular-mono text-xs uppercase tracking-wider"
            style={{
              borderColor: "var(--hairline-strong)",
              backgroundColor: "var(--surface-glass)",
            }}
          >
            <Download className="w-4 h-4" style={{ color: "var(--accent)" }} aria-hidden="true" />
            <span>Original PDF</span>
          </a>

          <button
            type="button"
            onClick={() => window.print()}
            className="tactile-press cursor-pointer inline-flex items-center gap-2 rounded-full px-5 py-2.5 tabular-mono text-xs uppercase tracking-wider"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--accent-ink)",
            }}
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>Print Web CV</span>
          </button>
        </div>
      </div>

      <section
        className="rounded-2xl border p-8 md:p-12 space-y-8 backdrop-blur-md"
        style={{
          borderColor: "var(--hairline-strong)",
          backgroundColor: "var(--surface)",
        }}
      >
        <header
          className="border-b pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
          style={{ borderColor: "var(--hairline)" }}
        >
          <div className="flex items-center gap-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={PROFILE.portraitPaper}
              alt={PROFILE.fullName}
              className="w-20 h-20 rounded-full object-cover border shrink-0"
              style={{ borderColor: "var(--hairline-strong)" }}
            />
            <div>
              <h1 className="font-display-editorial text-3xl md:text-5xl">
                {PROFILE.fullName}
              </h1>
              <p className="mt-1 text-sm md:text-base font-medium" style={{ color: "var(--accent)" }}>
                {PROFILE.roleHeadline}
              </p>
              <p className="mt-1 text-xs tabular-mono" style={{ color: "var(--ink-muted)" }}>
                {PROFILE.location} · {PROFILE.phone} · {PROFILE.email}
              </p>
            </div>
          </div>

          <div className="space-y-1 text-xs tabular-mono sm:text-right" style={{ color: "var(--ink-muted)" }}>
            {SOCIAL_LINKS.map((s) => (
              <div key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline">
                  {s.label} ({s.handle})
                </a>
              </div>
            ))}
          </div>
        </header>

        <section className="space-y-2">
          <h2 className="tabular-mono text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
            CAREER OBJECTIVE
          </h2>
          <p className="text-sm leading-relaxed">
            Final-year BCA student with a strong foundation in programming (Java, Python), front-end web development and data analytics, plus hands-on experience running a monetized YouTube channel (Basava Career Edu) as a content creator. Seeking an entry-level opportunity in software development, data analytics, or AI-driven roles.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="tabular-mono text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
            EDUCATION &amp; EXPERIENCE
          </h2>
          <div className="space-y-2.5">
            {CHAPTERS_TIMELINE.map((c) => (
              <div key={c.id} className="flex flex-col sm:flex-row sm:justify-between gap-1 text-xs border-b pb-2 last:border-b-0" style={{ borderColor: "var(--hairline)" }}>
                <div>
                  <span className="font-semibold">{c.title}</span> —{" "}
                  <span style={{ color: "var(--ink-muted)" }}>{c.institution}</span>
                </div>
                <span className="tabular-mono shrink-0" style={{ color: "var(--accent)" }}>
                  {c.year} · {c.badge}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="tabular-mono text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
            TECHNICAL SKILLS
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {CAPABILITIES.map((cap) => (
              <div key={cap.id} className="rounded-xl border p-4" style={{ borderColor: "var(--hairline)" }}>
                <div className="tabular-mono text-[11px] font-semibold">{cap.domain}</div>
                <p className="text-xs mt-1.5" style={{ color: "var(--ink-muted)" }}>
                  {cap.tools.join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="tabular-mono text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
            PROJECTS &amp; INTERNSHIP
          </h2>
          <div className="space-y-3">
            {PROJECTS.map((project) => (
              <div key={project.slug} className="border-b pb-3 last:border-b-0" style={{ borderColor: "var(--hairline)" }}>
                <div className="flex flex-wrap justify-between gap-2">
                  <strong className="text-sm">{project.title}</strong>
                  <span className="tabular-mono text-xs opacity-70">{project.stack.join(" · ")}</span>
                </div>
                <p className="text-xs mt-1 leading-relaxed" style={{ color: "var(--ink-muted)" }}>
                  {project.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="tabular-mono text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
            CERTIFICATIONS (13)
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {CERTIFICATIONS.map((c) => (
              <li key={c.id} className="rounded-lg border px-3 py-2" style={{ borderColor: "var(--hairline)" }}>
                <div className="font-medium">{c.title}</div>
                <div className="opacity-70 mt-0.5">
                  {c.issuer} ({c.date}){c.credentialId ? ` · ID: ${c.credentialId}` : ""}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="tabular-mono text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
            ACHIEVEMENTS &amp; LANGUAGES
          </h2>
          <ul className="list-disc list-inside text-xs space-y-1" style={{ color: "var(--ink-muted)" }}>
            {ACHIEVEMENTS.map((a) => (
              <li key={a.title}>
                <strong style={{ color: "var(--ink)" }}>{a.title}:</strong> {a.detail}
              </li>
            ))}
            <li>
              <strong style={{ color: "var(--ink)" }}>Languages:</strong> {PROFILE.languages.join(", ")}
            </li>
          </ul>
        </section>
      </section>
    </div>
  );
}
