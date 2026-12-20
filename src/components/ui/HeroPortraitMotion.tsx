"use client";

import { useRef } from "react";
import { BadgeCheck, Briefcase } from "lucide-react";

interface HeroPortraitMotionProps {
  src: string;
  alt: string;
}

export function HeroPortraitMotion({ src, alt }: HeroPortraitMotionProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const badgeARef = useRef<HTMLDivElement>(null);
  const badgeBRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !frameRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    frameRef.current.style.transform = `perspective(1000px) rotateX(${(-py * 8).toFixed(2)}deg) rotateY(${(px * 8).toFixed(2)}deg)`;
    frameRef.current.style.transition = "transform 130ms cubic-bezier(0.23, 1, 0.32, 1)";

    if (badgeARef.current) {
      badgeARef.current.style.transform = `translate3d(${(px * 14).toFixed(1)}px, ${(py * 12).toFixed(1)}px, 0)`;
      badgeARef.current.style.transition = "transform 170ms cubic-bezier(0.23, 1, 0.32, 1)";
    }
    if (badgeBRef.current) {
      badgeBRef.current.style.transform = `translate3d(${(-px * 12).toFixed(1)}px, ${(-py * 10).toFixed(1)}px, 0)`;
      badgeBRef.current.style.transition = "transform 170ms cubic-bezier(0.23, 1, 0.32, 1)";
    }
  };

  const onLeave = () => {
    if (frameRef.current) {
      frameRef.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
      frameRef.current.style.transition = "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)";
    }
    if (badgeARef.current) {
      badgeARef.current.style.transform = "translate3d(0px, 0px, 0)";
      badgeARef.current.style.transition = "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)";
    }
    if (badgeBRef.current) {
      badgeBRef.current.style.transform = "translate3d(0px, 0px, 0)";
      badgeBRef.current.style.transition = "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)";
    }
  };

  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative w-[240px] sm:w-[290px] md:w-[320px] py-2"
    >
      {/* Crisp solid architectural portrait frame (zero blur/glass) */}
      <div
        ref={frameRef}
        className="hero-portrait-in relative aspect-square w-full rounded-full p-2 border will-change-transform"
        style={{
          borderColor: "var(--border-strong)",
          backgroundColor: "var(--surface)",
          boxShadow: "0 12px 32px -16px rgba(17, 17, 19, 0.16)",
        }}
      >
        <div className="w-full h-full rounded-full overflow-hidden" style={{ backgroundColor: "var(--bg-subtle)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            className="w-full h-full object-cover object-center scale-[1.04]"
          />
        </div>
      </div>

      {/* Crisp solid floating tags */}
      <div
        ref={badgeARef}
        className="hidden sm:block absolute sm:-left-4 xl:-left-6 bottom-8 z-20 will-change-transform"
      >
        <div
          className="flex items-center gap-2 rounded-lg border px-3 py-2 shadow-sm"
          style={{
            borderColor: "var(--border-strong)",
            backgroundColor: "var(--surface)",
          }}
        >
          <span
            className="w-6 h-6 rounded-md flex items-center justify-center"
            style={{ backgroundColor: "rgba(16, 185, 129, 0.12)", color: "#059669" }}
          >
            <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <div className="text-[11px] font-semibold">Monetized YT</div>
            <div className="text-[10px]" style={{ color: "var(--fg-subtle)" }}>
              2 Channels
            </div>
          </div>
        </div>
      </div>

      <div
        ref={badgeBRef}
        className="hidden sm:block absolute sm:-right-2 xl:-right-4 top-7 z-20 will-change-transform"
      >
        <div
          className="flex items-center gap-2 rounded-lg border px-3 py-2 shadow-sm"
          style={{
            borderColor: "var(--border-strong)",
            backgroundColor: "var(--surface)",
          }}
        >
          <span
            className="w-6 h-6 rounded-md flex items-center justify-center"
            style={{ backgroundColor: "rgba(124, 58, 237, 0.12)", color: "#7C3AED" }}
          >
            <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <div className="text-[11px] font-semibold">IBM SkillsBuild</div>
            <div className="text-[10px]" style={{ color: "var(--fg-subtle)" }}>
              Data &amp; AI Intern
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
