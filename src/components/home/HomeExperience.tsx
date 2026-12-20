"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Check,
  Code2,
  Copy,
  Download,
  GraduationCap,
  MapPin,
  TrendingUp,
} from "lucide-react";
import {
  CERTIFICATIONS,
  CREATOR_CHANNELS,
  EDUCATION_TIMELINE,
  PROFILE,
  PROJECTS,
  VERIFIED_STATS,
} from "@/data/portfolio";
import type { PortfolioState } from "@/lib/store";
import { SocialIcon, YouTubeIcon } from "@/components/ui/BrandIcons";
import { MagneticWrap } from "@/components/ui/MagneticWrap";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { VideoGallery } from "@/components/ui/VideoGallery";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const STATEMENT_WORDS = [
  "Final-year",
  "BCA",
  "student",
  "writing",
  "Java,",
  "Python,",
  "and",
  "clean",
  "web",
  "interfaces—",
  "while",
  "running",
  "two",
  "Kannada",
  "YouTube",
  "channels",
  "reaching",
  "learners",
  "across",
  "Karnataka.",
];

const TICKER_ITEMS = [
  "JAVA",
  "PYTHON",
  "HTML & CSS",
  "DATA ANALYTICS",
  "IBM SKILLSBUILD",
  "GEMINI AI",
  "BASAVA CAREER EDU",
  "BASAVA TECH",
];

function StatIcon({ iconKey }: { iconKey: (typeof VERIFIED_STATS)[number]["iconKey"] }) {
  if (iconKey === "graduation") return <GraduationCap className="w-4 h-4" aria-hidden="true" />;
  if (iconKey === "award") return <Award className="w-4 h-4" aria-hidden="true" />;
  if (iconKey === "code") return <Code2 className="w-4 h-4" aria-hidden="true" />;
  return <TrendingUp className="w-4 h-4" aria-hidden="true" />;
}

export function HomeExperience({ state }: { state: PortfolioState }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const tickerSkewRef = useRef<HTMLDivElement>(null);
  const heroPlayedRef = useRef(false);

  const [istTime, setIstTime] = useState("");
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const featuredVideos = state.videos.slice(0, 3);
  const flagshipCerts = CERTIFICATIONS.filter((c) => c.featured).slice(0, 6);
  const activeProject = PROJECTS[activeProjectIdx] ?? PROJECTS[0];

  // Live IST clock
  useEffect(() => {
    const update = () => {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      }).format(new Date());
      setIstTime(`${formatted} IST`);
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Main GSAP choreography: hero reveal (synced with intro), scrubbed statement, parallax, row reveals, velocity skew
  useEffect(() => {
    if (!rootRef.current) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const playHeroEntrance = () => {
        if (heroPlayedRef.current) return;
        heroPlayedRef.current = true;

        const tl = gsap.timeline();
        tl.fromTo(
          ".hero-line-inner",
          { yPercent: 112 },
          {
            yPercent: 0,
            duration: 0.9,
            stagger: 0.09,
            ease: "expo.out",
            clearProps: "transform",
          },
          0
        );
        tl.fromTo(
          ".hero-portrait-mask",
          { clipPath: "circle(0% at 50% 50%)", scale: 1.08 },
          {
            clipPath: "circle(50% at 50% 50%)",
            scale: 1,
            duration: 0.95,
            ease: "expo.out",
            clearProps: "clipPath,transform",
          },
          0.08
        );
        tl.fromTo(
          ".hero-meta-fade",
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.06,
            ease: "power3.out",
            clearProps: "opacity,transform",
          },
          0.18
        );
      };

      // If intro already finished or skipped, play immediately; otherwise wait for shutter lift event
      const introDone =
        document.documentElement.getAttribute("data-intro-done") === "1";
      if (introDone) {
        playHeroEntrance();
      } else {
        gsap.set(".hero-line-inner", { yPercent: 112 });
        gsap.set(".hero-portrait-mask", { clipPath: "circle(0% at 50% 50%)", scale: 1.08 });
        gsap.set(".hero-meta-fade", { opacity: 0, y: 14 });
      }

      const onIntroComplete = () => {
        playHeroEntrance();
      };
      window.addEventListener("bc:intro-complete", onIntroComplete);

      // Fail-safe so hero never stays hidden even if intro event fails
      const safetyTimer = window.setTimeout(() => {
        playHeroEntrance();
      }, 2800);

      // Hero portrait continuous scroll parallax
      gsap.to(".hero-portrait-parallax", {
        yPercent: -10,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: 0.5,
        },
      });

      // Scrubbed word-by-word illumination statement
      const words = gsap.utils.toArray<HTMLElement>(".statement-word");
      if (words.length > 0) {
        gsap.fromTo(
          words,
          { opacity: 0.14 },
          {
            opacity: 1,
            stagger: 0.05,
            ease: "none",
            scrollTrigger: {
              trigger: ".statement-band",
              start: "top 78%",
              end: "bottom 58%",
              scrub: 0.55,
            },
          }
        );
      }

      // Statement bottom rule draw
      gsap.fromTo(
        ".statement-rule",
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".statement-band",
            start: "top 70%",
            end: "bottom 60%",
            scrub: 0.5,
          },
        }
      );

      // Staggered architectural section reveals
      gsap.utils.toArray<HTMLElement>(".stagger-group").forEach((group) => {
        const items = group.querySelectorAll(".stagger-item");
        if (items.length === 0) return;
        gsap.from(items, {
          opacity: 0,
          y: 22,
          duration: 0.68,
          stagger: 0.075,
          ease: "power3.out",
          clearProps: "opacity,transform",
          scrollTrigger: {
            trigger: group,
            start: "top 84%",
            once: true,
          },
        });
      });

      // Subtle scroll-velocity skew on the solid ink ticker
      let lastY = window.scrollY;
      let lastTime = performance.now();
      let currentSkew = 0;
      let targetSkew = 0;
      let rafId = 0;

      const onScroll = () => {
        const now = performance.now();
        const dt = Math.max(now - lastTime, 16);
        const vel = (window.scrollY - lastY) / dt;
        targetSkew = Math.max(-2.8, Math.min(2.8, vel * 0.9));
        lastY = window.scrollY;
        lastTime = now;
      };

      const tick = () => {
        currentSkew += (targetSkew - currentSkew) * 0.14;
        targetSkew *= 0.86;
        if (tickerSkewRef.current) {
          tickerSkewRef.current.style.transform = `skewX(${currentSkew.toFixed(2)}deg)`;
        }
        rafId = requestAnimationFrame(tick);
      };

      window.addEventListener("scroll", onScroll, { passive: true });
      rafId = requestAnimationFrame(tick);

      return () => {
        window.removeEventListener("bc:intro-complete", onIntroComplete);
        window.clearTimeout(safetyTimer);
        window.removeEventListener("scroll", onScroll);
        cancelAnimationFrame(rafId);
      };
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(state.profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <div ref={rootRef}>
      {/* 01 · MONUMENTAL POSTER HERO */}
      <section
        className="hero-section relative border-b"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
      >
        <div aria-hidden="true" className="hero-dot-grid pointer-events-none absolute inset-0" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 min-h-[calc(100svh-4rem)] flex flex-col justify-between py-8 md:py-10">
          {/* Top Coordinate Line */}
          <div
            className="hero-meta-fade flex flex-wrap items-center justify-between gap-3 pb-5 border-b tabular-mono text-[11px] uppercase tracking-[0.14em]"
            style={{ borderColor: "var(--border)", color: "var(--fg-subtle)" }}
          >
            <span className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span style={{ color: "var(--fg)" }}>{state.profile.availability}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              <span>
                {state.profile.shortLocation}
                {istTime ? ` · ${istTime}` : ""}
              </span>
            </span>
          </div>

          {/* Center Asymmetric Display Typography + Framed Circular Portrait */}
          <div className="my-auto py-10 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-8 space-y-6 order-2 lg:order-1">
              <h1 className="text-[clamp(3.2rem,9.2vw,8rem)] font-extrabold tracking-[-0.048em] leading-[0.91]">
                <span className="block overflow-hidden pb-1">
                  <span className="hero-line-inner block">
                    {state.profile.firstName}
                  </span>
                </span>
                <span className="block overflow-hidden pb-2">
                  <span className="hero-line-inner block font-editorial italic font-normal tracking-[-0.015em] text-[1.09em]">
                    {state.profile.lastName}
                    <span className="not-italic font-sans font-extrabold" style={{ color: "var(--accent)" }}>
                      .
                    </span>
                  </span>
                </span>
              </h1>

              <p
                className="hero-meta-fade text-lg sm:text-xl leading-snug max-w-xl font-medium"
                style={{ color: "var(--fg-muted)" }}
              >
                <span className="block mb-1" style={{ color: "var(--fg)" }}>
                  Working as a{" "}
                  <span className="hero-rot font-editorial italic font-normal text-[1.24em]" style={{ color: "var(--accent)" }}>
                    <span className="hero-rot-track">
                      <span>developer.</span>
                      <span>data analyst.</span>
                      <span>creator.</span>
                      <span>educator.</span>
                      <span>builder.</span>
                      <span>developer.</span>
                    </span>
                  </span>
                </span>
                <span className="block text-base font-normal leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                  {state.profile.headline}
                </span>
              </p>

              <div className="hero-meta-fade flex flex-wrap items-center gap-3 pt-1">
                <MagneticWrap>
                  <Link
                    href="/work"
                    data-cursor="WORK"
                    className="btn-tactile btn-primary group inline-flex items-center gap-2 rounded-md px-5 py-3 text-xs font-semibold uppercase tracking-wider"
                  >
                    <span>Explore Work</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                  </Link>
                </MagneticWrap>

                <MagneticWrap strength={0.14}>
                  <a
                    href={PROFILE.resumePdfPath}
                    download="Basavaraj-Anil-Chougale-Resume.pdf"
                    className="btn-tactile inline-flex items-center gap-2 rounded-md border px-5 py-3 text-xs font-semibold uppercase tracking-wider"
                    style={{
                      borderColor: "var(--border-strong)",
                      backgroundColor: "var(--bg)",
                      color: "var(--fg)",
                    }}
                  >
                    <Download className="w-3.5 h-3.5" style={{ color: "var(--accent)" }} aria-hidden="true" />
                    <span>Resume PDF</span>
                  </a>
                </MagneticWrap>
              </div>
            </div>

            {/* Right Framed Studio Portrait */}
            <div className="lg:col-span-4 order-1 lg:order-2 flex justify-start lg:justify-end">
              <div className="hero-portrait-parallax w-full max-w-[240px] sm:max-w-[290px] lg:max-w-[310px]">
                <div
                  className="hero-portrait-mask aspect-square w-full rounded-full p-2.5 border"
                  style={{
                    borderColor: "var(--border-strong)",
                    backgroundColor: "var(--bg-subtle)",
                  }}
                >
                  <div
                    className="w-full h-full rounded-full overflow-hidden border"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--surface)",
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={state.profile.portrait}
                      alt={state.profile.fullName}
                      className="w-full h-full object-cover object-center scale-[1.05]"
                    />
                  </div>
                </div>
                <div className="hero-meta-fade mt-4 flex items-center justify-between tabular-mono text-[11px] px-1" style={{ color: "var(--fg-subtle)" }}>
                  <span>BCA · IBM AI INTERN</span>
                  <span className="inline-flex items-center gap-1" style={{ color: "#059669" }}>
                    <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Monetized YT</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Strip: Dynamic Socials + Vertical Drop Scroll Cue */}
          <div
            className="hero-meta-fade flex flex-wrap items-center justify-between gap-4 pt-5 border-t"
            style={{ borderColor: "var(--border)" }}
          >
            <div className="flex flex-wrap items-center gap-2">
              {state.socials.map((s) => (
                <a
                  key={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-tactile inline-flex items-center gap-1.5 rounded border px-2.5 py-1.5 text-xs font-medium"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--bg)",
                    color: "var(--fg)",
                  }}
                >
                  <span style={{ color: s.color }}>
                    <SocialIcon kind={s.kind} className="w-3.5 h-3.5" />
                  </span>
                  <span>{s.label}</span>
                </a>
              ))}
            </div>

            <div className="hidden sm:flex items-center gap-3 tabular-mono text-[10px] uppercase tracking-[0.16em]" style={{ color: "var(--fg-subtle)" }}>
              <span>Scroll</span>
              <span className="relative h-6 w-[1px] overflow-hidden" style={{ backgroundColor: "var(--border-strong)" }}>
                <span
                  aria-hidden="true"
                  className="scroll-cue-line absolute inset-0"
                  style={{ backgroundColor: "var(--accent)" }}
                />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 02 · SCRUBBED WORD-BY-WORD STATEMENT */}
      <section className="statement-band mx-auto max-w-6xl px-4 sm:px-6 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-3">
            <span className="tabular-mono text-xs uppercase tracking-[0.14em]" style={{ color: "var(--accent)" }}>
              01 / Statement
            </span>
          </div>
          <div className="lg:col-span-9 space-y-10">
            <p className="text-[clamp(1.7rem,3.6vw,3.15rem)] font-semibold tracking-[-0.03em] leading-[1.16]">
              {STATEMENT_WORDS.map((word, idx) => (
                <span key={`${word}-${idx}`} className="statement-word inline-block mr-[0.26em]">
                  {word}
                </span>
              ))}
            </p>
            <div className="h-[1px] w-full overflow-hidden" style={{ backgroundColor: "var(--border)" }}>
              <div
                className="statement-rule h-full w-full origin-left"
                style={{ backgroundColor: "var(--accent)" }}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 tabular-mono text-xs" style={{ color: "var(--fg-muted)" }}>
              <div>
                <div className="uppercase text-[10px] tracking-wider mb-1" style={{ color: "var(--fg-subtle)" }}>
                  Degree
                </div>
                <div className="font-medium" style={{ color: "var(--fg)" }}>
                  BCA · KLE&apos;s SSMS, Athani
                </div>
              </div>
              <div>
                <div className="uppercase text-[10px] tracking-wider mb-1" style={{ color: "var(--fg-subtle)" }}>
                  Internship
                </div>
                <div className="font-medium" style={{ color: "var(--fg)" }}>
                  IBM SkillsBuild · Data &amp; AI
                </div>
              </div>
              <div>
                <div className="uppercase text-[10px] tracking-wider mb-1" style={{ color: "var(--fg-subtle)" }}>
                  Languages
                </div>
                <div className="font-medium" style={{ color: "var(--fg)" }}>
                  {state.profile.languages.join(" · ")}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 · FULL-BLEED SOLID INK VELOCITY TICKER */}
      <div
        aria-hidden="true"
        className="marquee-shell overflow-hidden py-5 select-none"
        style={{
          backgroundColor: "var(--ink-band-bg)",
          color: "var(--ink-band-fg)",
        }}
      >
        <div ref={tickerSkewRef} style={{ willChange: "transform" }}>
          <div className="marquee-track items-center gap-10">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="inline-flex items-center gap-10 text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-[-0.03em] whitespace-nowrap"
              >
                <span>{item}</span>
                <span className="text-blue-500 text-lg font-mono">/</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 04 · HAIRLINE METRICS LEDGER (zero box cards) */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-20 md:pt-24">
        <div
          className="stagger-group grid grid-cols-2 lg:grid-cols-4 border-y divide-y lg:divide-y-0 lg:divide-x"
          style={{ borderColor: "var(--border-strong)" }}
        >
          {VERIFIED_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className="stagger-item py-8 sm:py-10 px-4 sm:px-6 flex flex-col justify-between gap-6 odd:border-r lg:odd:border-r-0"
              style={{ borderColor: "var(--border)" }}
            >
              <div className="flex items-center justify-between">
                <span className="tabular-mono text-[11px]" style={{ color: "var(--fg-subtle)" }}>
                  0{idx + 1}
                </span>
                <span style={{ color: stat.color }}>
                  <StatIcon iconKey={stat.iconKey} />
                </span>
              </div>
              <div>
                <div className="text-4xl sm:text-5xl font-extrabold tracking-[-0.04em] tabular-mono">
                  <AnimatedNumber
                    value={stat.value}
                    decimals={stat.decimals}
                    suffix={stat.suffix}
                  />
                </div>
                <div className="text-xs font-semibold mt-2">{stat.label}</div>
                <div className="text-[11px] mt-0.5" style={{ color: "var(--fg-subtle)" }}>
                  {stat.detail}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 05 · INTERACTIVE HOVER-REVEAL WORK INDEX */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-24 md:py-32">
        <div className="stagger-group">
          <div className="stagger-item flex flex-wrap items-end justify-between gap-4 pb-6 border-b" style={{ borderColor: "var(--border)" }}>
            <div>
              <p className="tabular-mono text-xs uppercase tracking-[0.14em]" style={{ color: "var(--accent)" }}>
                02 / Selected Work
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.035em] mt-2">
                Projects{" "}
                <span className="font-editorial italic font-normal">&amp;</span>{" "}
                Internship
              </h2>
            </div>
            <Link href="/work" className="link-sweep inline-flex items-center gap-1.5 text-sm font-semibold">
              <span>All case studies</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Index List */}
            <div className="lg:col-span-7 divide-y border-b" style={{ borderColor: "var(--border)" }}>
              {PROJECTS.map((project, idx) => {
                const isActive = idx === activeProjectIdx;
                return (
                  <Link
                    key={project.slug}
                    href={`/work/${project.slug}`}
                    data-cursor="VIEW"
                    onMouseEnter={() => setActiveProjectIdx(idx)}
                    onFocus={() => setActiveProjectIdx(idx)}
                    className="stagger-item group block py-7 sm:py-9 transition-colors duration-200"
                    style={{
                      backgroundColor: isActive ? "var(--bg-subtle)" : "transparent",
                    }}
                  >
                    <div
                      className="flex items-start justify-between gap-4 px-2 sm:px-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{ transform: isActive ? "translateX(8px)" : "translateX(0px)" }}
                    >
                      <div className="space-y-2.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-3 tabular-mono text-[11px] uppercase tracking-wider">
                          <span
                            className="font-semibold transition-colors"
                            style={{ color: isActive ? "var(--accent)" : "var(--fg-subtle)" }}
                          >
                            {project.index}
                          </span>
                          <span style={{ color: "var(--fg-subtle)" }}>{project.category}</span>
                          <span style={{ color: "var(--fg-subtle)" }}>· {project.year}</span>
                        </div>
                        <h3 className="text-2xl sm:text-3xl md:text-[2.15rem] font-extrabold tracking-[-0.03em] leading-tight">
                          {project.title}
                        </h3>
                        <p className="text-sm max-w-lg leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                          {project.summary}
                        </p>
                        <div className="flex flex-wrap gap-1.5 lg:hidden pt-1">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded border px-2 py-0.5 tabular-mono text-[10px]"
                              style={{ borderColor: "var(--border)", color: "var(--fg-muted)" }}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <ArrowUpRight
                        className="w-6 h-6 shrink-0 mt-1 transition-all duration-300"
                        style={{
                          color: isActive ? "var(--accent)" : "var(--fg-subtle)",
                          transform: isActive ? "translate(2px, -2px)" : "translate(0, 0)",
                        }}
                        aria-hidden="true"
                      />
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Right Sticky Live Showcase Frame */}
            <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24">
              <div
                className="rounded-xl border overflow-hidden"
                style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--surface)" }}
              >
                <div
                  className="px-5 py-3 border-b flex items-center justify-between tabular-mono text-[11px]"
                  style={{ borderColor: "var(--border)", color: "var(--fg-subtle)" }}
                >
                  <span>PREVIEW / {activeProject.index}</span>
                  <span style={{ color: activeProject.accentColor }}>{activeProject.badge}</span>
                </div>
                <div key={activeProject.slug} className="page-enter p-5">
                  <div className="h-56">
                    <ProjectVisual project={activeProject} />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {activeProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border px-2.5 py-0.5 tabular-mono text-[11px]"
                        style={{ borderColor: "var(--border)", color: "var(--fg-muted)" }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06 · SOLID DARK CINEMA STAGE (BOTH YOUTUBE CHANNELS) */}
      <section className="cinema-band py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-12 stagger-group">
          <div className="stagger-item flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-zinc-800">
            <div>
              <p className="tabular-mono text-xs uppercase tracking-[0.14em] text-red-400">
                03 / Creator Stage
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[-0.035em] text-white mt-2">
                Two YouTube{" "}
                <span className="font-editorial italic font-normal text-zinc-300">
                  Channels
                </span>
              </h2>
            </div>
            <Link
              href="/creator"
              data-cursor="WATCH"
              className="link-sweep inline-flex items-center gap-1.5 text-sm font-semibold text-white"
            >
              <span>All videos &amp; channels</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="stagger-item grid grid-cols-1 md:grid-cols-2 gap-4">
            {CREATOR_CHANNELS.map((ch) => (
              <a
                key={ch.id}
                href={ch.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-zinc-800 bg-zinc-950 p-5 hover:border-zinc-500 transition-colors flex items-start gap-4"
              >
                <div className="w-14 h-14 rounded-full overflow-hidden border border-zinc-700 shrink-0 bg-black">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={ch.avatar} alt={ch.name} className="w-full h-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold text-white">{ch.name}</h3>
                    <span
                      className="rounded px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                      style={{
                        backgroundColor:
                          ch.id === "basava-career-edu"
                            ? "rgba(239,68,68,0.18)"
                            : "rgba(59,130,246,0.18)",
                        color: ch.id === "basava-career-edu" ? "#F87171" : "#60A5FA",
                      }}
                    >
                      {ch.badge}
                    </span>
                  </div>
                  <div className="tabular-mono text-xs text-zinc-400 mt-0.5">
                    {ch.handle} · {ch.subscribers} subscribers
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed">
                    {ch.description}
                  </p>
                </div>
                <YouTubeIcon className="w-5 h-5 shrink-0 text-zinc-500 group-hover:text-red-500 transition-colors" />
              </a>
            ))}
          </div>

          <div className="stagger-item">
            <VideoGallery videos={featuredVideos} columns={3} />
          </div>
        </div>
      </section>

      {/* 07 · CAPABILITIES & EDUCATION SPLIT */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-24 md:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 stagger-group">
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <p className="tabular-mono text-xs uppercase tracking-[0.14em]" style={{ color: "var(--accent)" }}>
              04 / Skills &amp; Path
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.035em] leading-tight">
              Built on{" "}
              <span className="font-editorial italic font-normal">fundamentals.</span>
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
              Skills and education updated cleanly alongside 13 verified certifications.
            </p>
            <Link
              href="/about"
              className="link-sweep inline-flex items-center gap-1.5 text-sm font-semibold pt-2"
            >
              <span>Full background</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-8 space-y-12">
            {/* Dynamic Skills Ledger (editable from /admin) */}
            <div className="divide-y border-y" style={{ borderColor: "var(--border)" }}>
              {state.skills.map((cat) => (
                <div
                  key={cat.id}
                  className="stagger-item py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-4">
                    <h3 className="text-sm font-bold">{cat.title}</h3>
                    <p className="text-xs" style={{ color: "var(--fg-subtle)" }}>
                      {cat.subtitle}
                    </p>
                  </div>
                  <div className="sm:col-span-8 flex flex-wrap gap-1.5">
                    {cat.items.map((item, i) => (
                      <span
                        key={`${item}-${i}`}
                        className="rounded border px-2.5 py-0.5 text-xs font-medium"
                        style={{
                          borderColor: "var(--border)",
                          backgroundColor: "var(--surface)",
                        }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Compact Education Row Strip */}
            <div className="stagger-item space-y-4">
              <div className="tabular-mono text-[11px] uppercase tracking-[0.14em]" style={{ color: "var(--fg-subtle)" }}>
                Education Highlights
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {EDUCATION_TIMELINE.filter((e) => e.kind === "education").map((edu) => (
                  <div
                    key={edu.id}
                    className="rounded-lg border p-4 space-y-1.5"
                    style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
                  >
                    <div className="tabular-mono text-[10px] font-semibold" style={{ color: edu.color }}>
                      {edu.period}
                    </div>
                    <div className="text-sm font-bold leading-snug">{edu.degree}</div>
                    <div className="text-xs" style={{ color: "var(--fg-subtle)" }}>
                      {edu.score}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 08 · VERIFIED CREDENTIALS LEDGER */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pb-24 md:pb-28 stagger-group">
        <div className="stagger-item flex flex-wrap items-end justify-between gap-4 pb-6 border-b" style={{ borderColor: "var(--border)" }}>
          <div>
            <p className="tabular-mono text-xs uppercase tracking-[0.14em]" style={{ color: "#D97706" }}>
              05 / Credentials
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-[-0.035em] mt-2">
              Verified Certifications
            </h2>
          </div>
          <Link href="/credentials" className="link-sweep inline-flex items-center gap-1.5 text-sm font-semibold">
            <span>All 13 credentials</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="divide-y border-b" style={{ borderColor: "var(--border)" }}>
          {flagshipCerts.map((cert, idx) => (
            <div
              key={cert.id}
              className="stagger-item py-4 sm:py-5 px-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-6 transition-colors hover:bg-[var(--bg-subtle)]"
            >
              <div className="flex items-start sm:items-center gap-4 min-w-0">
                <span className="tabular-mono text-xs shrink-0" style={{ color: "var(--fg-subtle)" }}>
                  0{idx + 1}
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-semibold truncate">{cert.title}</h3>
                  <p className="text-xs" style={{ color: "var(--fg-muted)" }}>
                    {cert.issuer}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 pl-8 sm:pl-0 shrink-0">
                {cert.credentialId && (
                  <span
                    className="rounded border px-2 py-0.5 tabular-mono text-[10px] font-medium"
                    style={{ borderColor: "var(--border-strong)", color: cert.color }}
                  >
                    {cert.credentialId}
                  </span>
                )}
                <span className="tabular-mono text-xs" style={{ color: "var(--fg-subtle)" }}>
                  {cert.date}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 09 · MONUMENTAL CONTACT FINALE */}
      <section
        className="border-y py-24 md:py-32"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 stagger-group space-y-10">
          <p className="stagger-item tabular-mono text-xs uppercase tracking-[0.14em]" style={{ color: "var(--accent)" }}>
            06 / Next Step
          </p>

          <h2 className="stagger-item text-[clamp(2.6rem,7.2vw,6.4rem)] font-extrabold tracking-[-0.045em] leading-[0.95]">
            Have a role or idea?
            <br />
            <Link
              href="/contact"
              data-cursor="SEND"
              className="group inline-flex items-baseline gap-4 font-editorial italic font-normal"
              style={{ color: "var(--accent)" }}
            >
              <span className="link-sweep">Let&apos;s talk.</span>
              <ArrowUpRight
                className="w-[0.55em] h-[0.55em] transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-2"
                aria-hidden="true"
              />
            </Link>
          </h2>

          <div className="stagger-item flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn-tactile cursor-pointer inline-flex items-center gap-2.5 rounded-md border px-4 py-2.5 tabular-mono text-xs font-medium"
              style={{
                borderColor: "var(--border-strong)",
                backgroundColor: "var(--bg)",
              }}
            >
              <span>{state.profile.email}</span>
              {copiedEmail ? (
                <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
              )}
            </button>
            {copiedEmail && (
              <span className="tabular-mono text-xs text-emerald-600">Copied</span>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
