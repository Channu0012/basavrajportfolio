"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, Grid, Box, ArrowUpRight, RotateCcw } from "lucide-react";
import { useWorld } from "@/components/providers/WorldProvider";
import { useMotion } from "@/components/providers/MotionProvider";
import { cn } from "@/lib/utils";

const QUICK_JUMPS = [
  { id: "#hero", code: "01", label: "Home" },
  { id: "#manifesto", code: "02", label: "About" },
  { id: "#chapters", code: "03", label: "Education" },
  { id: "#capabilities", code: "04", label: "Skills" },
  { id: "#work", code: "05", label: "Projects" },
  { id: "#creator-studio", code: "06", label: "Videos" },
  { id: "#credentials", code: "07", label: "Certifications" },
  { id: "#contact", code: "08", label: "Contact" },
];

export function InspectorOverlay() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const {
    world,
    manualOverride,
    inspectorOpen,
    wireframe3D,
    telemetryRef,
    toggleWorldManual,
    clearManualOverride,
    setInspectorOpen,
    setWireframe3D,
  } = useWorld();
  const { scrollTo } = useMotion();

  const [stats, setStats] = useState({
    progress: 0,
    morph: 0,
    fps: 60,
  });

  useEffect(() => {
    if (!inspectorOpen) return;

    let rafId = 0;
    let frames = 0;
    let lastTime = performance.now();
    let currentFps = 60;

    const sample = (now: number) => {
      frames += 1;
      if (now - lastTime >= 450) {
        currentFps = Math.round((frames * 1000) / (now - lastTime));
        frames = 0;
        lastTime = now;
        setStats({
          progress: Math.round(telemetryRef.current.scrollProgress * 100),
          morph: Number(telemetryRef.current.morphValue.toFixed(2)),
          fps: currentFps,
        });
      }
      rafId = requestAnimationFrame(sample);
    };

    rafId = requestAnimationFrame(sample);
    return () => cancelAnimationFrame(rafId);
  }, [inspectorOpen, telemetryRef]);

  if (!inspectorOpen) return null;

  return (
    <>
      {/* Architectural 12-column live overlay grid */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed inset-0 z-30 mx-auto max-w-[1440px] px-4 md:px-10"
      >
        <div className="grid grid-cols-4 md:grid-cols-12 gap-4 h-full">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "h-full border-x",
                i >= 4 ? "hidden md:block" : "block"
              )}
              style={{ borderColor: "var(--grid-guide)" }}
            />
          ))}
        </div>
      </div>

      {/* Interactive Inspector Panel */}
      <aside
        role="dialog"
        aria-label="Engineering Inspector and Quick Navigation"
        className="no-print fixed top-20 right-4 md:right-8 z-50 w-[calc(100vw-2rem)] max-w-sm rounded-2xl border p-5 backdrop-blur-2xl shadow-2xl transition-all duration-200"
        style={{
          backgroundColor: "var(--surface-glass)",
          borderColor: "var(--hairline-strong)",
          transformOrigin: "top right",
        }}
      >
        <div className="flex items-center justify-between pb-3 border-b" style={{ borderColor: "var(--hairline)" }}>
          <div className="flex items-center gap-2">
            <Grid className="w-4 h-4" style={{ color: "var(--accent)" }} aria-hidden="true" />
            <span className="tabular-mono text-xs uppercase tracking-widest font-semibold">
              Index &amp; Grid
            </span>
          </div>
          <button
            type="button"
            onClick={() => setInspectorOpen(false)}
            aria-label="Close inspector"
            className="tactile-press cursor-pointer rounded-full p-1.5 border hover:opacity-80"
            style={{ borderColor: "var(--hairline)" }}
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Live Telemetry */}
        <div className="grid grid-cols-3 gap-2 py-4 border-b tabular-mono text-xs" style={{ borderColor: "var(--hairline)" }}>
          <div className="rounded-lg border p-2.5" style={{ borderColor: "var(--hairline)" }}>
            <div className="text-[10px] opacity-60">SCROLL</div>
            <div className="text-sm font-semibold mt-0.5">{stats.progress}%</div>
          </div>
          <div className="rounded-lg border p-2.5" style={{ borderColor: "var(--hairline)" }}>
            <div className="text-[10px] opacity-60">3D MORPH</div>
            <div className="text-sm font-semibold mt-0.5">{stats.morph.toFixed(2)}</div>
          </div>
          <div className="rounded-lg border p-2.5" style={{ borderColor: "var(--hairline)" }}>
            <div className="text-[10px] opacity-60">FRAME RATE</div>
            <div className="text-sm font-semibold mt-0.5">{stats.fps} FPS</div>
          </div>
        </div>

        {/* Shader & World Controls */}
        <div className="py-4 space-y-2.5 border-b" style={{ borderColor: "var(--hairline)" }}>
          <div className="flex items-center justify-between gap-2">
            <span className="tabular-mono text-[11px] uppercase opacity-75">
              3D Wireframe
            </span>
            <button
              type="button"
              onClick={() => setWireframe3D((w) => !w)}
              className="tactile-press cursor-pointer inline-flex items-center gap-1.5 rounded-full border px-3 py-1 tabular-mono text-[11px]"
              style={{
                borderColor: wireframe3D ? "var(--accent)" : "var(--hairline)",
                backgroundColor: wireframe3D ? "var(--accent)" : "transparent",
                color: wireframe3D ? "var(--accent-ink)" : "var(--ink)",
              }}
            >
              <Box className="w-3 h-3" aria-hidden="true" />
              <span>{wireframe3D ? "ON" : "OFF"}</span>
            </button>
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="tabular-mono text-[11px] uppercase opacity-75">
              Theme
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => toggleWorldManual("paper")}
                className="tactile-press cursor-pointer rounded-full border px-2.5 py-1 tabular-mono text-[10px]"
                style={{
                  borderColor:
                    world === "paper" ? "var(--accent)" : "var(--hairline)",
                  backgroundColor:
                    world === "paper" ? "var(--accent-soft)" : "transparent",
                }}
              >
                PAPER
              </button>
              <button
                type="button"
                onClick={() => toggleWorldManual("screen")}
                className="tactile-press cursor-pointer rounded-full border px-2.5 py-1 tabular-mono text-[10px]"
                style={{
                  borderColor:
                    world === "screen" ? "var(--accent)" : "var(--hairline)",
                  backgroundColor:
                    world === "screen" ? "var(--accent-soft)" : "transparent",
                }}
              >
                SCREEN
              </button>
              {manualOverride && (
                <button
                  type="button"
                  onClick={clearManualOverride}
                  title="Re-sync theme to scroll position"
                  aria-label="Re-sync theme to scroll position"
                  className="tactile-press cursor-pointer rounded-full border p-1"
                  style={{ borderColor: "var(--hairline)" }}
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Quick Section Index */}
        <div className="pt-3 space-y-1">
          <div className="tabular-mono text-[10px] uppercase tracking-wider opacity-60 pb-1">
            INDEX NAVIGATION
          </div>
          {QUICK_JUMPS.map((jump) => (
            <Link
              key={jump.id}
              href={isHome ? jump.id : `/${jump.id}`}
              onClick={(e) => {
                if (isHome) {
                  e.preventDefault();
                  scrollTo(jump.id);
                }
                setInspectorOpen(false);
              }}
              className="tactile-press flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
            >
              <span className="flex items-center gap-2.5">
                <span className="tabular-mono text-[10px]" style={{ color: "var(--accent)" }}>
                  {jump.code}
                </span>
                <span>{jump.label}</span>
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-50" aria-hidden="true" />
            </Link>
          ))}
          <Link
            href="/resume"
            onClick={() => setInspectorOpen(false)}
            className="tactile-press flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer"
          >
            <span className="flex items-center gap-2.5">
              <span className="tabular-mono text-[10px]" style={{ color: "var(--accent)" }}>
                08
              </span>
              <span>Curriculum Vitae · Print PDF</span>
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-50" aria-hidden="true" />
          </Link>
        </div>
      </aside>
    </>
  );
}
