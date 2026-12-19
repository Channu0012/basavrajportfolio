"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { ArrowDownRight, Download, Play } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { useWorld } from "@/components/providers/WorldProvider";
import { useMotion } from "@/components/providers/MotionProvider";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function HeroSection() {
  const { world, reducedMotion } = useWorld();
  const { scrollTo } = useMotion();
  const rootRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const [istTime, setIstTime] = useState("");
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      setIstTime(`${formatted} IST`);
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!rootRef.current || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (titleRef.current) {
        SplitText.create(titleRef.current, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          aria: "auto",
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 108,
              duration: 0.92,
              stagger: 0.085,
              ease: "power4.out",
              clearProps: "transform",
            });
          },
        });
      }

      if (portraitWrapRef.current) {
        gsap.fromTo(
          portraitWrapRef.current,
          { clipPath: "circle(0% at 50% 50%)", scale: 1.08, opacity: 0.25 },
          {
            clipPath: "circle(50% at 50% 50%)",
            scale: 1,
            opacity: 1,
            duration: 1.12,
            delay: 0.14,
            ease: "expo.out",
            clearProps: "clipPath,transform",
          }
        );

        gsap.to(".portrait-scroll-layer", {
          yPercent: -12,
          scale: 0.94,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });
      }

      gsap.to(".reticle-ring", {
        rotation: 360,
        duration: 44,
        repeat: -1,
        ease: "none",
      });

      gsap.from(".hero-stagger", {
        opacity: 0,
        y: 16,
        duration: 0.72,
        stagger: 0.075,
        delay: 0.16,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, rootRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handlePortraitMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 11,
      ry: (px - 0.5) * 11,
    });
  };

  const handlePortraitLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const isScreen = world === "screen";

  return (
    <section
      id="hero"
      ref={rootRef}
      className="relative z-10 min-h-[100dvh] flex flex-col justify-between pt-24 md:pt-28 pb-10 px-4 md:px-10 mx-auto max-w-[1440px]"
    >
      {/* Top Row — minimal */}
      <div
        className="flex flex-wrap items-center justify-between gap-4 border-b pb-4 tabular-mono text-[11px] uppercase tracking-wider"
        style={{ borderColor: "var(--hairline)", color: "var(--ink-muted)" }}
      >
        <span>{PROFILE.roleHeadline}</span>
        <span>
          {PROFILE.shortLocation}
          {istTime ? ` · ${istTime}` : ""}
        </span>
      </div>

      {/* Main Split Editorial Hero + Circular Optical Portrait */}
      <div className="my-auto py-10 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
        <div className="lg:col-span-7 xl:col-span-8 order-2 lg:order-1">
          <h1
            ref={titleRef}
            className="font-display-editorial text-[clamp(3.4rem,10vw,9.2rem)] font-normal tracking-[-0.035em] leading-[0.9]"
          >
            <span className="block">{PROFILE.firstName}</span>
            <span className="block">
              {PROFILE.lastName}
              <span
                className="italic font-normal pl-2 md:pl-4"
                style={{ color: "var(--accent)" }}
              >
                .
              </span>
            </span>
          </h1>

          <p
            className="hero-stagger mt-7 max-w-xl text-base sm:text-lg md:text-xl leading-relaxed"
            style={{ color: "var(--ink-muted)" }}
          >
            {PROFILE.tagline}
          </p>

          <div className="hero-stagger mt-9 flex flex-wrap items-center gap-3">
            <MagneticButton
              onClick={() => scrollTo("#work")}
              className="rounded-full px-6 py-3.5 text-xs tabular-mono uppercase tracking-widest font-medium gap-2"
              style={{
                backgroundColor: "var(--ink)",
                color: "var(--surface)",
              }}
            >
              <span>View Work</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollTo("#creator-studio")}
              className="rounded-full border px-6 py-3.5 text-xs tabular-mono uppercase tracking-widest font-medium gap-2 backdrop-blur-md"
              style={{
                borderColor: "var(--hairline-strong)",
                backgroundColor: "var(--surface-glass)",
                color: "var(--ink)",
              }}
            >
              <Play
                className="w-3.5 h-3.5 fill-current"
                style={{ color: "var(--accent)" }}
                aria-hidden="true"
              />
              <span>Videos</span>
            </MagneticButton>

            <a
              href={PROFILE.resumePdfPath}
              download="Basavaraj-Anil-Chougale-Resume.pdf"
              className="tactile-press inline-flex items-center gap-2 rounded-full border px-5 py-3.5 text-xs tabular-mono uppercase tracking-widest font-medium cursor-pointer"
              style={{
                borderColor: "var(--hairline)",
                color: "var(--ink-muted)",
              }}
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Resume</span>
            </a>
          </div>
        </div>

        {/* Circular Dual-World Portrait */}
        <div className="lg:col-span-5 xl:col-span-4 order-1 lg:order-2 flex justify-center lg:justify-end">
          <div
            onPointerMove={handlePortraitMove}
            onPointerLeave={handlePortraitLeave}
            className="portrait-scroll-layer relative w-[240px] sm:w-[290px] md:w-[330px] lg:w-[356px] aspect-square flex items-center justify-center"
            style={{
              transform: `perspective(1000px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
              transition:
                tilt.rx === 0 && tilt.ry === 0
                  ? "transform 520ms cubic-bezier(0.22, 1, 0.36, 1)"
                  : "transform 110ms cubic-bezier(0.23, 1, 0.32, 1)",
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-full transition-opacity duration-700 blur-2xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(255,190,85,0.42) 0%, rgba(255,86,48,0.16) 52%, transparent 74%)",
                opacity: isScreen ? 0.9 : 0.24,
              }}
            />

            <svg
              aria-hidden="true"
              viewBox="0 0 400 400"
              className="reticle-ring pointer-events-none absolute -inset-5 w-[calc(100%+2.5rem)] h-[calc(100%+2.5rem)] opacity-55"
            >
              <circle
                cx="200"
                cy="200"
                r="186"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.2"
                strokeWidth="1"
                strokeDasharray="3 7"
              />
              <circle
                cx="200"
                cy="200"
                r="176"
                fill="none"
                stroke="var(--accent)"
                strokeOpacity="0.5"
                strokeWidth="1.2"
                strokeDasharray="18 110"
              />
              {[0, 90, 180, 270].map((deg) => (
                <line
                  key={deg}
                  x1="200"
                  y1="8"
                  x2="200"
                  y2="20"
                  stroke="var(--accent)"
                  strokeWidth="1.6"
                  transform={`rotate(${deg} 200 200)`}
                />
              ))}
            </svg>

            <div
              ref={portraitWrapRef}
              className="relative w-full h-full rounded-full overflow-hidden border shadow-2xl"
              style={{
                borderColor: isScreen
                  ? "rgba(255, 198, 92, 0.72)"
                  : "var(--hairline-strong)",
                boxShadow: isScreen
                  ? "0 0 48px rgba(255, 178, 66, 0.26)"
                  : "0 24px 60px rgba(17, 17, 16, 0.14)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PROFILE.portraitPaper}
                alt="Portrait of Basavaraj Anil Chougale"
                className="w-full h-full object-cover object-center transition-opacity duration-700"
                style={{ opacity: isScreen ? 0 : 1 }}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={PROFILE.portraitScreen}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 scale-[1.03]"
                style={{ opacity: isScreen ? 1 : 0 }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row — minimal */}
      <div
        className="hero-stagger flex items-center justify-between gap-2 border-t pt-4 tabular-mono text-[11px] uppercase tracking-wider"
        style={{ borderColor: "var(--hairline)", color: "var(--ink-muted)" }}
      >
        <span>Java · Python · HTML · CSS · Data Analytics</span>
        <button
          type="button"
          onClick={() => scrollTo("#manifesto")}
          className="tactile-press cursor-pointer inline-flex items-center gap-1.5 hover:opacity-100"
        >
          <span>Scroll</span>
          <span style={{ color: "var(--accent)" }}>↓</span>
        </button>
      </div>
    </section>
  );
}
