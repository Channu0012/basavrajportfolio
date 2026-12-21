import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getPortfolioState } from "@/lib/store";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectVisual } from "@/components/ui/ProjectVisual";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Interactive case studies covering IBM Data Analytics with AI, RedBus & Instagram UI redesigns, and Python machine learning programs.",
};

export default async function WorkPage() {
  const { projects } = await getPortfolioState();

  return (
    <div className="page-enter mx-auto max-w-6xl px-4 sm:px-6 pt-12 md:pt-16 pb-8 space-y-12">
      <header className="space-y-3 pb-8 border-b" style={{ borderColor: "var(--border)" }}>
        <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
          Portfolio
        </p>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          Projects &amp; Internship Work
        </h1>
        <p className="text-base max-w-2xl" style={{ color: "var(--fg-muted)" }}>
          Each case study includes the problem, approach, real code snippet, and an interactive browser demo you can test directly.
        </p>
      </header>

      <div className="space-y-6">
        {projects.map((project, idx) => (
          <Reveal key={project.slug} delay={idx * 70}>
            <Link href={`/work/${project.slug}`} data-cursor="VIEW" className="group block">
              <article className="pro-card pro-card-hover rounded-2xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className="rounded-md px-2.5 py-0.5 text-xs font-semibold"
                      style={{
                        backgroundColor: project.accentTint,
                        color: project.accentColor,
                      }}
                    >
                      {project.category}
                    </span>
                    <span className="text-xs tabular-mono" style={{ color: "var(--fg-subtle)" }}>
                      {project.year}
                    </span>
                    <span
                      className="rounded-md border px-2 py-0.5 text-[11px] tabular-mono"
                      style={{ borderColor: "var(--border)", color: "var(--fg-muted)" }}
                    >
                      {project.badge}
                    </span>
                  </div>

                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight group-hover:underline underline-offset-4">
                      {project.title}
                    </h2>
                    <p className="text-sm font-medium mt-1" style={{ color: "var(--fg-muted)" }}>
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed max-w-xl" style={{ color: "var(--fg-muted)" }}>
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border px-2.5 py-1 text-xs font-medium"
                        style={{
                          borderColor: "var(--border)",
                          backgroundColor: "var(--bg-subtle)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="inline-flex items-center gap-1.5 text-sm font-semibold pt-2" style={{ color: "var(--accent)" }}>
                    <span>Open case study &amp; interactive demo</span>
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </div>
                </div>

                <div className="lg:col-span-5 h-52">
                  <ProjectVisual project={project} />
                </div>
              </article>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
