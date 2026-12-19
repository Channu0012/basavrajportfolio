"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import { CAPABILITIES } from "@/data/portfolio";
import { useWorld } from "@/components/providers/WorldProvider";
import { ColorSlideBox } from "@/components/ui/ColorSlideBox";
import { cn } from "@/lib/utils";

const MARQUEE_STACK = [
  "JAVA",
  "PYTHON",
  "HTML",
  "CSS",
  "JAVASCRIPT",
  "DATA ANALYTICS",
  "GEMINI AI",
  "GITHUB",
];

export function CapabilitiesSection() {
  const { reducedMotion } = useWorld();
  const sectionRef = useRef<HTMLElement>(null);
  const skewRibbonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(".capability-row", {
        opacity: 0,
        y: 18,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: ".capabilities-matrix",
          start: "top 82%",
          toggleActions: "play none none reverse",
        },
      });
    }, sectionRef);

    let lastY = window.scrollY;
    let lastTime = performance.now();
    let currentSkew = 0;
    let targetSkew = 0;
    let rafId = 0;

    const onScroll = () => {
      const now = performance.now();
      const dt = Math.max(now - lastTime, 16);
      const velocity = (window.scrollY - lastY) / dt;
      targetSkew = Math.max(-4.5, Math.min(4.5, velocity * 1.4));
      lastY = window.scrollY;
      lastTime = now;
    };

    const tick = () => {
      currentSkew += (targetSkew - currentSkew) * 0.14;
      targetSkew *= 0.88;
      if (skewRibbonRef.current) {
        skewRibbonRef.current.style.transform = `skewX(${currentSkew.toFixed(2)}deg)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      ctx.revert();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className="relative z-10 py-24 md:py-32 border-t overflow-hidden"
      style={{ borderColor: "var(--hairline)" }}
    >
      <div
        className="border-y py-4 mb-16 md:mb-20 overflow-hidden select-none"
        style={{
          borderColor: "var(--hairline)",
          backgroundColor: "var(--surface-elevated)",
        }}
      >
        <div ref={skewRibbonRef} style={{ willChange: "transform" }}>
          <div
            className={cn(
              "flex w-max items-center gap-8 whitespace-nowrap",
              !reducedMotion &&
                "animate-[marquee_28s_linear_infinite] hover:[animation-play-state:paused]"
            )}
          >
            {[...MARQUEE_STACK, ...MARQUEE_STACK].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="inline-flex items-center gap-8 font-display-editorial text-3xl md:text-5xl tracking-tight"
              >
                <span>{item}</span>
                <span
                  aria-hidden="true"
                  className="tabular-mono text-xs"
                  style={{ color: "var(--accent)" }}
                >
                  ·
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
      `}</style>

      <div className="px-4 md:px-10 mx-auto max-w-[1440px]">
        <div className="mb-10">
          <span
            className="tabular-mono text-xs uppercase tracking-widest"
            style={{ color: "var(--accent)" }}
          >
            04 · Skills
          </span>
          <h2 className="font-display-editorial text-4xl md:text-6xl mt-2">
            Tools &amp; Focus
          </h2>
        </div>

        <div className="capabilities-matrix space-y-4">
          {CAPABILITIES.map((cap) => (
            <ColorSlideBox
              key={cap.id}
              tone="ink"
              className="capability-row rounded-2xl p-6 md:p-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-4 flex items-baseline gap-4">
                  <span
                    className="tabular-mono text-xs font-semibold transition-colors duration-300"
                    style={{ color: "var(--box-accent)" }}
                  >
                    {cap.index}
                  </span>
                  <div>
                    <div
                      className="tabular-mono text-[11px] uppercase tracking-wider font-medium transition-colors duration-300"
                      style={{ color: "var(--box-muted)" }}
                    >
                      {cap.domain}
                    </div>
                    <h3
                      className="font-display-editorial text-2xl md:text-3xl mt-1 transition-colors duration-300"
                      style={{ color: "var(--box-fg)" }}
                    >
                      {cap.headline}
                    </h3>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <p
                    className="text-sm leading-relaxed transition-colors duration-300"
                    style={{ color: "var(--box-muted)" }}
                  >
                    {cap.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {cap.tools.map((tool) => (
                      <span
                        key={tool}
                        className="tabular-mono text-[11px] rounded-full border px-3 py-1 transition-colors duration-300"
                        style={{
                          borderColor: "var(--box-border)",
                          backgroundColor: "var(--box-chip-bg)",
                          color: "var(--box-fg)",
                        }}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-3 flex lg:justify-end">
                  <Link
                    href={`/work/${cap.linkedProjectSlug}`}
                    className="tactile-press inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs tabular-mono uppercase tracking-wider cursor-pointer transition-colors duration-300"
                    style={{
                      borderColor: "var(--box-border)",
                      color: "var(--box-fg)",
                    }}
                  >
                    <span>{cap.linkedLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </ColorSlideBox>
          ))}
        </div>
      </div>
    </section>
  );
}
