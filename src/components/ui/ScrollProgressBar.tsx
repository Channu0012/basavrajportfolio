"use client";

import { useEffect, useRef } from "react";
import { useWorld } from "@/components/providers/WorldProvider";

export function ScrollProgressBar() {
  const { telemetryRef } = useWorld();
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    const tick = () => {
      if (barRef.current) {
        const p = Math.min(Math.max(telemetryRef.current.scrollProgress, 0), 1);
        barRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [telemetryRef]);

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed top-0 inset-x-0 z-50 h-[2px] bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left"
        style={{
          backgroundColor: "var(--accent)",
          transform: "scaleX(0)",
          willChange: "transform",
        }}
      />
    </div>
  );
}
