import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Code2, CheckCircle2 } from "lucide-react";
import { getPortfolioState } from "@/lib/store";
import { CaseStudySandbox } from "@/components/work/CaseStudySandbox";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { projects } = await getPortfolioState();
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { projects } = await getPortfolioState();
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = projects[idx];
  const nextProject = projects[(idx + 1) % projects.length];

  return (
    <article className="page-enter mx-auto max-w-5xl px-4 sm:px-6 pt-12 md:pt-16 pb-8 space-y-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/work"
          className="btn-tactile inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>All projects</span>
        </Link>

        <span
          className="rounded-full px-3 py-1 text-xs font-semibold"
          style={{ backgroundColor: project.accentTint, color: project.accentColor }}
        >
          {project.category} · {project.year}
        </span>
      </div>

      <header className="space-y-5 pb-10 border-b" style={{ borderColor: "var(--border)" }}>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
          {project.title}
        </h1>
        <p className="text-lg max-w-3xl leading-relaxed" style={{ color: "var(--fg-muted)" }}>
          {project.summary}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="pro-card rounded-xl p-4"
            >
              <div className="text-[11px] uppercase tracking-wider font-medium" style={{ color: "var(--fg-subtle)" }}>
                {m.label}
              </div>
              <div className="text-sm font-bold mt-1">{m.value}</div>
            </div>
          ))}
        </div>
      </header>

      {/* Interactive Demo Module */}
      <CaseStudySandbox module={project.interactiveModule} />

      {/* Problem / Approach / Outcome */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <section className="md:col-span-5 space-y-6">
          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
              Problem
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
              {project.problem}
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase tracking-wider" style={{ color: "#10B981" }}>
              Outcome
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
              {project.outcome}
            </p>
          </div>
        </section>

        <section className="md:col-span-7 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
            Approach
          </h2>
          <ul className="space-y-3">
            {project.architecture.map((point, i) => (
              <li
                key={i}
                className="pro-card rounded-xl p-4 text-sm leading-relaxed flex items-start gap-3"
              >
                <CheckCircle2
                  className="w-4 h-4 shrink-0 mt-0.5"
                  style={{ color: project.accentColor }}
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Code Snippet */}
      <section
        className="rounded-2xl border overflow-hidden"
        style={{
          borderColor: "var(--border)",
          backgroundColor: "#0F1117",
          color: "#E5E7EB",
        }}
      >
        <div className="flex items-center justify-between px-5 py-3 border-b border-white/10 text-xs tabular-mono">
          <span className="inline-flex items-center gap-2">
            <Code2 className="w-4 h-4 text-blue-400" aria-hidden="true" />
            <span>{project.codeExcerpt.filename}</span>
          </span>
          <span className="text-zinc-400 uppercase">{project.codeExcerpt.language}</span>
        </div>
        <pre className="p-5 overflow-x-auto tabular-mono text-xs sm:text-sm leading-relaxed">
          <code>{project.codeExcerpt.code}</code>
        </pre>
      </section>

      <div className="pt-6 border-t flex justify-end" style={{ borderColor: "var(--border)" }}>
        <Link
          href={`/work/${nextProject.slug}`}
          className="btn-tactile btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold"
        >
          <span>Next: {nextProject.title}</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
