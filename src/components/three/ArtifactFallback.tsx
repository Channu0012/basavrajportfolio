"use client";

import { useWorld } from "@/components/providers/WorldProvider";

export function ArtifactFallback() {
  const { world } = useWorld();
  const isScreen = world === "screen";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden flex items-center justify-end pr-[6vw] opacity-35 md:opacity-55"
    >
      <svg
        viewBox="0 0 360 360"
        className="w-[62vw] max-w-[440px] h-auto transition-transform duration-700 ease-out"
        style={{
          transform: isScreen ? "rotate(45deg) scale(1.02)" : "rotate(0deg) scale(1)",
        }}
      >
        <defs>
          <radialGradient id="artifactGlow" cx="50%" cy="50%" r="50%">
            <stop
              offset="0%"
              stopColor={isScreen ? "#FF5630" : "#D6361A"}
              stopOpacity="0.28"
            />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="180" cy="180" r="165" fill="url(#artifactGlow)" />
        {isScreen ? (
          <g
            fill="none"
            stroke={isScreen ? "#F3F0E8" : "#111110"}
            strokeOpacity="0.55"
            strokeWidth="1.2"
          >
            <circle cx="180" cy="180" r="108" />
            <circle cx="180" cy="180" r="68" stroke="#FF5630" strokeOpacity="0.75" />
            <circle cx="180" cy="180" r="138" strokeDasharray="4 6" />
          </g>
        ) : (
          <g
            fill="none"
            stroke="#111110"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          >
            <rect x="82" y="82" width="196" height="196" rx="18" />
            <rect
              x="114"
              y="114"
              width="132"
              height="132"
              rx="10"
              stroke="#D6361A"
              strokeOpacity="0.65"
            />
            <line x1="82" y1="82" x2="278" y2="278" strokeDasharray="3 5" />
          </g>
        )}
      </svg>
    </div>
  );
}
