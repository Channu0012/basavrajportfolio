"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/ui/BrandLogo";

const INTRO_WORDS = [
  { text: "Code.", delay: "0.00s" },
  { text: "Discipline.", delay: "0.34s" },
  { text: "Data.", delay: "0.68s" },
  { text: "Stories.", delay: "1.02s" },
  { text: "Impact.", delay: "1.36s", accent: true },
];

export function IntroSplash() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<"playing" | "leaving" | "done">("playing");
  const [runKey, setRunKey] = useState(0);

  const finishIntro = useCallback(() => {
    try {
      sessionStorage.setItem("bc_intro_seen", "1");
    } catch {
      // ignore storage errors
    }
    setPhase("leaving");
    document.body.style.overflow = "";
    window.dispatchEvent(new Event("bc:intro-complete"));
    window.setTimeout(() => {
      document.documentElement.setAttribute("data-intro-done", "1");
      setPhase("done");
    }, 560);
  }, []);

  // Support manual replay from footer button
  useEffect(() => {
    const onReplay = () => {
      document.documentElement.removeAttribute("data-intro-done");
      setPhase("playing");
      setRunKey((k) => k + 1);
    };
    window.addEventListener("bc:replay-intro", onReplay);
    return () => window.removeEventListener("bc:replay-intro", onReplay);
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    const isReplaying = runKey > 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const alreadySeen = html.getAttribute("data-intro-done") === "1";

    if (!isReplaying && (alreadySeen || pathname !== "/" || reduced)) {
      html.setAttribute("data-intro-done", "1");
      document.body.style.overflow = "";
      window.dispatchEvent(new Event("bc:intro-complete"));
      const id = requestAnimationFrame(() => setPhase("done"));
      return () => cancelAnimationFrame(id);
    }

    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => {
      finishIntro();
    }, 2150);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [pathname, runKey, finishIntro]);

  if (phase === "done" || (runKey === 0 && pathname !== "/")) return null;

  return (
    <div
      key={runKey}
      role="status"
      aria-label="Opening portfolio intro"
      data-leaving={phase === "leaving" ? "true" : "false"}
      className="intro-splash bc-loader no-print fixed inset-0 z-[100] grid place-items-center select-none"
    >
      <button
        type="button"
        onClick={finishIntro}
        className="btn-tactile cursor-pointer absolute top-6 right-6 tabular-mono text-[11px] uppercase tracking-[0.16em] text-zinc-400 hover:text-white border border-zinc-800 hover:border-zinc-600 rounded px-3 py-1.5"
      >
        Skip
      </button>

      <div className="flex flex-col items-center gap-6 px-6">
        <div className="bc-loader-logo">
          <BrandLogo size={58} />
        </div>

        <div className="bc-loader-words font-editorial">
          {INTRO_WORDS.map((w) => (
            <span
              key={w.text}
              style={{
                animationDelay: w.delay,
                color: w.accent ? "#3B82F6" : "#FAFAFA",
              }}
              className={w.accent ? "italic" : undefined}
            >
              {w.text}
            </span>
          ))}
        </div>

        <div className="bc-loader-bar" aria-hidden="true">
          <i />
        </div>

        <div className="tabular-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
          Basavaraj Chougale
        </div>
      </div>
    </div>
  );
}
