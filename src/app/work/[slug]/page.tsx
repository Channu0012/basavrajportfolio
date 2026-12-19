import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Code2 } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { CaseStudySandbox } from "@/components/work/CaseStudySandbox";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Case Study Not Found" };

  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  if (projectIndex === -1) notFound();

  const project = PROJECTS[projectIndex];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <article className="pt-28 pb-24 px-4 md:px-10 mx-auto max-w-[1160px] space-y-14">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/#work"
          className="tactile-press inline-flex items-center gap-2 rounded-full border px-4 py-2 tabular-mono text-xs uppercase tracking-wider"
          style={{
            borderColor: "var(--hairline-strong)",
            backgroundColor: "var(--surface-glass)",
          }}
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Builds</span>
        </Link>

        <span className="tabular-mono text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
          CASE STUDY {project.index} · {project.year}
        </span>
      </div>

      {/* Hero Header */}
      <header className="space-y-6 pb-10 border-b" style={{ borderColor: "var(--hairline)" }}>
        <h1 className="font-display-editorial text-5xl sm:text-6xl md:text-8xl leading-[0.94]">
          {project.title}
        </h1>
        <p className="text-lg md:text-2xl max-w-3xl leading-snug" style={{ color: "var(--ink-muted)" }}>
          {project.summary}
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          {project.stack.map((item) => (
            <span
              key={item}
              className="tabular-mono text-xs uppercase tracking-wider rounded-full border px-3 py-1"
              style={{ borderColor: "var(--hairline)" }}
            >
              {item}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
          {project.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border p-4 backdrop-blur-md"
              style={{
                borderColor: "var(--hairline)",
                backgroundColor: "var(--surface-glass)",
              }}
            >
              <div className="tabular-mono text-[10px] uppercase tracking-wider opacity-60">
                {m.label}
              </div>
              <div className="mt-1 text-base font-semibold">{m.value}</div>
            </div>
          ))}
        </div>
      </header>

      {/* Live Interactive Sandbox */}
      <CaseStudySandbox module={project.interactiveModule} />

      {/* Problem & Architecture */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <section className="md:col-span-5 space-y-3">
          <h2 className="tabular-mono text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
            Problem
          </h2>
          <p className="text-sm md:text-base leading-relaxed" style={{ color: "var(--ink-muted)" }}>
            {project.problem}
          </p>

          <h2 className="tabular-mono text-xs uppercase tracking-widest pt-6" style={{ color: "var(--accent)" }}>
            Outcome
          </h2>
          <p className="text-sm md:text-base leading-relaxed" style={{ color: "var(--ink-muted)" }}>
            {project.outcome}
          </p>
        </section>

        <section className="md:col-span-7 space-y-4">
          <h2 className="tabular-mono text-xs uppercase tracking-widest" style={{ color: "var(--accent)" }}>
            Approach
          </h2>
          <ul className="space-y-3">
            {project.architecture.map((point, idx) => (
              <li
                key={idx}
                className="rounded-xl border p-4 text-sm md:text-base leading-relaxed backdrop-blur-md"
                style={{
                  borderColor: "var(--hairline)",
                  backgroundColor: "var(--surface-glass)",
                }}
              >
                <span className="tabular-mono text-xs mr-2" style={{ color: "var(--accent)" }}>
                  0{idx + 1}.
                </span>
                {point}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Code Excerpt */}
      <section
        className="rounded-2xl border overflow-hidden"
        style={{
          borderColor: "var(--hairline-strong)",
          backgroundColor: "var(--surface-elevated)",
        }}
      >
        <div
          className="flex items-center justify-between px-5 py-3 border-b tabular-mono text-xs"
          style={{ borderColor: "var(--hairline)" }}
        >
          <span className="inline-flex items-center gap-2">
            <Code2 className="w-4 h-4" style={{ color: "var(--accent)" }} aria-hidden="true" />
            <span>{project.codeExcerpt.filename}</span>
          </span>
          <span className="opacity-60 uppercase">{project.codeExcerpt.language}</span>
        </div>
        <pre className="p-5 overflow-x-auto tabular-mono text-xs md:text-sm leading-relaxed">
          <code>{project.codeExcerpt.code}</code>
        </pre>
      </section>

      {/* Footer Nav */}
      <div
        className="pt-8 border-t flex flex-wrap items-center justify-end gap-4"
        style={{ borderColor: "var(--hairline)" }}
      >
        <Link
          href={`/work/${nextProject.slug}`}
          className="tactile-press inline-flex items-center gap-2 rounded-full px-6 py-3 tabular-mono text-xs uppercase tracking-wider"
          style={{
            backgroundColor: "var(--ink)",
            color: "var(--surface)",
          }}
        >
          <span>Next: {nextProject.title}</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
