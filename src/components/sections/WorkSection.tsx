"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type ProjectCaseStudy } from "@/data/portfolio";
import { useWorld } from "@/components/providers/WorldProvider";
import { ColorSlideBox } from "@/components/ui/ColorSlideBox";

function ProjectSchematic({ project }: { project: ProjectCaseStudy }) {
  if (project.interactiveModule === "data-analytics") {
    return (
      <div className="h-full w-full flex flex-col justify-center p-7 md:p-9 select-none">
        <div className="grid grid-cols-7 gap-2 items-end h-32 md:h-36">
          {[36, 62, 50, 96, 58, 76, 68].map((h, i) => (
            <div key={i} className="h-full flex flex-col justify-end gap-1.5">
              <div
                className="w-full rounded-t-md border transition-colors duration-300"
                style={{
                  height: `${h}%`,
                  borderColor: i === 3 ? "var(--box-accent)" : "var(--box-border)",
                  backgroundColor:
                    i === 3 ? "var(--box-accent)" : "var(--box-chip-bg)",
                  opacity: i === 3 ? 0.9 : 0.65,
                }}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.interactiveModule === "ui-showcase") {
    return (
      <div className="h-full w-full flex items-center justify-center p-7 md:p-9 select-none">
        <div className="w-full grid grid-cols-2 gap-3">
          <div
            className="rounded-xl border p-3.5 space-y-2.5 transition-colors duration-300"
            style={{ borderColor: "var(--box-border)" }}
          >
            <div
              className="tabular-mono text-[10px] uppercase tracking-wider"
              style={{ color: "var(--box-accent)" }}
            >
              RedBus
            </div>
            <div className="h-2.5 w-full rounded bg-current opacity-20" />
            <div className="h-2.5 w-2/3 rounded bg-current opacity-15" />
            <div
              className="h-5 w-full rounded-md"
              style={{ backgroundColor: "var(--box-accent)", opacity: 0.85 }}
            />
          </div>
          <div
            className="rounded-xl border p-3.5 space-y-2.5 transition-colors duration-300"
            style={{ borderColor: "var(--box-border)" }}
          >
            <div
              className="tabular-mono text-[10px] uppercase tracking-wider"
              style={{ color: "var(--box-muted)" }}
            >
              Instagram
            </div>
            <div className="grid grid-cols-3 gap-1">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-square rounded-sm"
                  style={{
                    backgroundColor:
                      i === 1 || i === 4 ? "var(--box-accent)" : "currentColor",
                    opacity: i === 1 || i === 4 ? 0.85 : 0.2,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full w-full flex items-center justify-center p-7 md:p-9 select-none">
      <svg viewBox="0 0 260 120" className="w-full max-w-[270px] h-auto">
        <line
          x1="20"
          y1="102"
          x2="245"
          y2="102"
          stroke="currentColor"
          strokeOpacity="0.25"
          strokeWidth="1"
        />
        <line
          x1="20"
          y1="16"
          x2="20"
          y2="102"
          stroke="currentColor"
          strokeOpacity="0.25"
          strokeWidth="1"
        />
        <line
          x1="24"
          y1="92"
          x2="238"
          y2="24"
          stroke="var(--box-accent)"
          strokeWidth="2.4"
        />
        {[
          [40, 84],
          [68, 72],
          [95, 76],
          [128, 54],
          [162, 48],
          [196, 36],
          [225, 29],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="4.5" fill="currentColor" opacity="0.88" />
        ))}
      </svg>
    </div>
  );
}

export function WorkSection() {
  const { reducedMotion } = useWorld();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".work-card", {
        opacity: 0,
        y: 26,
        duration: 0.72,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".work-list",
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative z-10 py-24 md:py-36 px-4 md:px-10 mx-auto max-w-[1440px] border-t"
      style={{ borderColor: "var(--hairline)" }}
    >
      <div className="mb-12 md:mb-16">
        <span
          className="tabular-mono text-xs uppercase tracking-widest"
          style={{ color: "var(--accent)" }}
        >
          05 · Selected Work
        </span>
        <h2 className="font-display-editorial text-4xl md:text-6xl mt-2">
          Projects
        </h2>
      </div>

      <div className="work-list space-y-6 md:space-y-8">
        {PROJECTS.map((project) => (
          <Link
            key={project.slug}
            href={`/work/${project.slug}`}
            className="work-card block cursor-pointer"
          >
            <ColorSlideBox
              as="article"
              tone="ink"
              className="rounded-3xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 p-6 md:p-10 flex flex-col justify-between gap-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <span
                        className="tabular-mono text-xs uppercase tracking-wider font-medium transition-colors duration-300"
                        style={{ color: "var(--box-accent)" }}
                      >
                        {project.index} · {project.year}
                      </span>
                      <span
                        className="tabular-mono text-[10px] uppercase tracking-wider rounded-full border px-2.5 py-0.5 transition-colors duration-300"
                        style={{
                          borderColor: "var(--box-border)",
                          backgroundColor: "var(--box-chip-bg)",
                          color: "var(--box-fg)",
                        }}
                      >
                        {project.badge}
                      </span>
                    </div>

                    <h3
                      className="font-display-editorial text-3xl sm:text-4xl md:text-5xl transition-colors duration-300"
                      style={{ color: "var(--box-fg)" }}
                    >
                      {project.title}
                    </h3>
                    <p
                      className="mt-2 text-sm md:text-base font-medium transition-colors duration-300"
                      style={{ color: "var(--box-fg)", opacity: 0.85 }}
                    >
                      {project.subtitle}
                    </p>
                    <p
                      className="mt-3 text-sm leading-relaxed max-w-xl transition-colors duration-300"
                      style={{ color: "var(--box-muted)" }}
                    >
                      {project.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="tabular-mono text-[11px] rounded-full border px-3 py-1 transition-colors duration-300"
                          style={{
                            borderColor: "var(--box-border)",
                            backgroundColor: "var(--box-chip-bg)",
                            color: "var(--box-fg)",
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    className="flex items-center justify-between pt-5 border-t tabular-mono text-xs uppercase tracking-wider transition-colors duration-300"
                    style={{
                      borderColor: "var(--box-border)",
                      color: "var(--box-fg)",
                    }}
                  >
                    <span>Open Case Study</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </div>
                </div>

                <div
                  className="lg:col-span-5 border-t lg:border-t-0 lg:border-l transition-colors duration-300 min-h-[220px]"
                  style={{ borderColor: "var(--box-border)" }}
                >
                  <ProjectSchematic project={project} />
                </div>
              </div>
            </ColorSlideBox>
          </Link>
        ))}
      </div>
    </section>
  );
}
