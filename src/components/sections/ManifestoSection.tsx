"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { PROFILE, VERIFIED_STATS } from "@/data/portfolio";
import { useWorld } from "@/components/providers/WorldProvider";
import { ColorSlideBox } from "@/components/ui/ColorSlideBox";

export function ManifestoSection() {
  const { reducedMotion } = useWorld();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current || reducedMotion) return;

    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>(".manifesto-word");
      if (words.length > 0) {
        gsap.fromTo(
          words,
          { opacity: 0.16 },
          {
            opacity: 1,
            stagger: 0.04,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 72%",
              end: "bottom 58%",
              scrub: 0.6,
            },
          }
        );
      }

      gsap.from(".telemetry-row", {
        opacity: 0,
        y: 14,
        duration: 0.55,
        stagger: 0.07,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".telemetry-grid",
          start: "top 86%",
          toggleActions: "play none none reverse",
        },
      });

      const counters = gsap.utils.toArray<HTMLElement>(".verified-counter");
      counters.forEach((el) => {
        const target = Number(el.dataset.target || "0");
        const decimals = Number(el.dataset.decimals || "0");
        const suffix = el.dataset.suffix || "";
        const obj = { val: 0 };

        gsap.to(obj, {
          val: target,
          duration: 1.35,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
          onUpdate() {
            el.textContent = `${obj.val.toFixed(decimals)}${suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative z-10 py-24 md:py-36 px-4 md:px-10 mx-auto max-w-[1440px] border-t"
      style={{ borderColor: "var(--hairline)" }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
        <div className="lg:col-span-3">
          <div className="lg:sticky lg:top-28 space-y-2">
            <span
              className="tabular-mono text-xs uppercase tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              02 · About
            </span>
            <h2 className="font-display-editorial text-3xl md:text-4xl">
              Code &amp; teaching.
            </h2>
          </div>
        </div>

        <div className="lg:col-span-9 space-y-12">
          <p className="font-display-editorial text-[clamp(2rem,4.3vw,3.7rem)] leading-[1.06] tracking-[-0.025em]">
            {PROFILE.manifestoWords.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className="manifesto-word inline-block mr-[0.25em] transition-opacity"
                style={{ opacity: reducedMotion ? 1 : undefined }}
              >
                {word}
              </span>
            ))}
          </p>

          {/* Smooth Directional Color-Slide KPI Boxes */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {VERIFIED_STATS.map((stat) => (
              <ColorSlideBox
                key={stat.label}
                tone="ink"
                className="rounded-2xl p-5"
              >
                <div
                  className="tabular-mono text-[10px] uppercase tracking-widest transition-colors duration-300"
                  style={{ color: "var(--box-muted)" }}
                >
                  {stat.label}
                </div>
                <div
                  className="verified-counter font-display-editorial text-4xl md:text-5xl mt-2 tabular-nums transition-colors duration-300"
                  style={{ color: "var(--box-accent)" }}
                  data-target={stat.value}
                  data-decimals={stat.decimals ?? 0}
                  data-suffix={stat.suffix}
                >
                  {reducedMotion
                    ? `${stat.value.toFixed(stat.decimals ?? 0)}${stat.suffix}`
                    : `0${stat.suffix}`}
                </div>
                <div
                  className="text-[11px] mt-1.5 leading-snug transition-colors duration-300"
                  style={{ color: "var(--box-muted)" }}
                >
                  {stat.detail}
                </div>
              </ColorSlideBox>
            ))}
          </div>

          <div
            className="telemetry-grid grid grid-cols-1 sm:grid-cols-2 gap-3"
          >
            {PROFILE.telemetry.map((row) => (
              <ColorSlideBox
                key={row.label}
                tone="accent"
                className="telemetry-row rounded-2xl p-5 md:p-6"
              >
                <div
                  className="tabular-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-300"
                  style={{ color: "var(--box-muted)" }}
                >
                  {row.label}
                </div>
                <div
                  className="mt-1.5 text-sm md:text-base font-medium transition-colors duration-300"
                  style={{ color: "var(--box-fg)" }}
                >
                  {row.value}
                </div>
              </ColorSlideBox>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
