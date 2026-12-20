"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/ui/BrandLogo";

const WORDS = [
  { index: "01", text: "Build", sub: "Java · Python · Web Systems" },
  { index: "02", text: "Analyze", sub: "Data Analytics · Applied AI" },
  { index: "03", text: "Create", sub: "Basava Career Edu · Basava Tech" },
];

export function IntroSplash() {
  const pathname = usePathname();
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    const alreadyDone =
      html.getAttribute("data-intro-done") === "1" ||
      pathname !== "/" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (alreadyDone) {
      html.setAttribute("data-intro-done", "1");
      const raf = requestAnimationFrame(() => setDismissed(true));
      return () => cancelAnimationFrame(raf);
    }

    document.body.style.overflow = "hidden";
    const start = performance.now();
    const totalMs = 2150;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(elapsed / totalMs, 1);
      setProgress(Math.round(pct * 100));

      if (elapsed < 720) {
        setStep(0);
      } else if (elapsed < 1440) {
        setStep(1);
      } else {
        setStep(2);
      }

      if (pct < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setLeaving(true);
        try {
          sessionStorage.setItem("bc_intro_seen", "1");
        } catch {
          // ignore
        }
        html.setAttribute("data-intro-done", "1");
        window.setTimeout(() => {
          document.body.style.overflow = "";
          setDismissed(true);
        }, 720);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.style.overflow = "";
    };
  }, [pathname]);

  const skip = () => {
    try {
      sessionStorage.setItem("bc_intro_seen", "1");
    } catch {
      // ignore
    }
    document.documentElement.setAttribute("data-intro-done", "1");
    setLeaving(true);
    document.body.style.overflow = "";
    window.setTimeout(() => setDismissed(true), 680);
  };

  if (dismissed || pathname !== "/") return null;

  const activeWord = WORDS[step];

  return (
    <div
      role="status"
      aria-label="Portfolio intro loading"
      className="intro-splash no-print fixed inset-0 z-[100] flex flex-col justify-between p-6 sm:p-10 md:p-14"
      data-leaving={leaving ? "true" : "false"}
      style={{
        backgroundColor: "#0A0A0B",
        color: "#FAFAFA",
      }}
    >
      {/* Top row: Brand monogram + skip */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <BrandLogo size={32} />
          <span className="tabular-mono text-xs uppercase tracking-[0.14em] text-zinc-400">
            Basavaraj Chougale
          </span>
        </div>

        <button
          type="button"
          onClick={skip}
          className="btn-tactile cursor-pointer tabular-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400 hover:text-white border border-zinc-800 hover:border-zinc-600 rounded-md px-3 py-1.5"
        >
          Skip
        </button>
      </div>

      {/* Center monumental three-word lead */}
      <div className="my-auto max-w-5xl">
        <div className="flex items-center gap-3 mb-5">
          {WORDS.map((w, i) => (
            <span
              key={w.index}
              className="h-[2px] w-10 sm:w-14 transition-colors duration-300"
              style={{
                backgroundColor:
                  i === step ? "#3B82F6" : i < step ? "#FFFFFF" : "#27272A",
              }}
            />
          ))}
          <span className="tabular-mono text-xs text-zinc-500 ml-1">
            {activeWord.index} / 03
          </span>
        </div>

        <div className="overflow-hidden">
          <div
            key={activeWord.text}
            className="intro-word-in text-[clamp(3.6rem,12vw,9.6rem)] font-extrabold tracking-[-0.045em] leading-[0.94] text-white"
          >
            {activeWord.text}
            <span style={{ color: "#3B82F6" }}>.</span>
          </div>
        </div>

        <p
          key={activeWord.sub}
          className="intro-sub-in mt-5 tabular-mono text-xs sm:text-sm uppercase tracking-[0.14em] text-zinc-400"
        >
          {activeWord.sub}
        </p>
      </div>

      {/* Bottom precision loader rail */}
      <div className="space-y-3">
        <div className="flex items-center justify-between tabular-mono text-xs text-zinc-500">
          <span>BELAGAVI, IN</span>
          <span className="text-white font-medium">{String(progress).padStart(3, "0")}%</span>
        </div>
        <div className="h-[2px] w-full bg-zinc-800 overflow-hidden">
          <div
            className="h-full origin-left bg-white"
            style={{
              transform: `scaleX(${progress / 100})`,
              willChange: "transform",
            }}
          />
        </div>
      </div>
    </div>
  );
}
