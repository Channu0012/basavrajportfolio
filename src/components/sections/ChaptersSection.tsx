"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { CHAPTERS_TIMELINE } from "@/data/portfolio";
import { useWorld } from "@/components/providers/WorldProvider";
import { ColorSlideBox } from "@/components/ui/ColorSlideBox";

export function ChaptersSection() {
  const { reducedMotion } = useWorld();
  const sectionRef = useRef<HTMLElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (spineRef.current) {
        gsap.fromTo(
          spineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: ".chapters-track",
              start: "top 75%",
              end: "bottom 65%",
              scrub: 0.5,
            },
          }
        );
      }

      gsap.from(".chapter-card", {
        opacity: 0,
        y: 22,
        duration: 0.65,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".chapters-track",
          start: "top 78%",
          toggleActions: "play none none reverse",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="chapters"
      ref={sectionRef}
      className="relative z-10 py-24 md:py-32 px-4 md:px-10 mx-auto max-w-[1440px] border-t"
      style={{ borderColor: "var(--hairline)" }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28 space-y-3">
            <span
              className="tabular-mono text-xs uppercase tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              03 · Education &amp; Experience
            </span>
            <h2 className="font-display-editorial text-4xl md:text-5xl">
              Background
            </h2>
          </div>
        </div>

        <div className="lg:col-span-8 chapters-track relative pl-7 md:pl-10">
          <div
            aria-hidden="true"
            className="absolute left-1.5 top-2 bottom-2 w-px"
            style={{ backgroundColor: "var(--hairline)" }}
          />
          <div
            ref={spineRef}
            aria-hidden="true"
            className="absolute left-1.5 top-2 bottom-2 w-px origin-top"
            style={{ backgroundColor: "var(--accent)" }}
          />

          <div className="space-y-5">
            {CHAPTERS_TIMELINE.map((chapter) => (
              <div key={chapter.id} className="chapter-card relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[27px] md:-left-[39px] top-8 w-3 h-3 rounded-full border-2 z-10"
                  style={{
                    borderColor: "var(--accent)",
                    backgroundColor: "var(--surface)",
                  }}
                />
                <ColorSlideBox
                  as="article"
                  tone="ink"
                  className="rounded-2xl p-6 md:p-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span
                      className="tabular-mono text-xs uppercase tracking-wider font-medium transition-colors duration-300"
                      style={{ color: "var(--box-accent)" }}
                    >
                      {chapter.year} · {chapter.label}
                    </span>
                    <span
                      className="tabular-mono text-[10px] uppercase tracking-wider rounded-full border px-2.5 py-0.5 transition-colors duration-300"
                      style={{
                        borderColor: "var(--box-border)",
                        backgroundColor: "var(--box-chip-bg)",
                        color: "var(--box-fg)",
                      }}
                    >
                      {chapter.badge}
                    </span>
                  </div>

                  <h3
                    className="font-display-editorial text-2xl md:text-3xl transition-colors duration-300"
                    style={{ color: "var(--box-fg)" }}
                  >
                    {chapter.title}
                  </h3>
                  <div
                    className="mt-1 text-xs sm:text-sm font-medium transition-colors duration-300"
                    style={{ color: "var(--box-fg)", opacity: 0.9 }}
                  >
                    {chapter.institution}
                  </div>
                  <p
                    className="mt-2.5 text-sm leading-relaxed transition-colors duration-300"
                    style={{ color: "var(--box-muted)" }}
                  >
                    {chapter.summary}
                  </p>
                </ColorSlideBox>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
