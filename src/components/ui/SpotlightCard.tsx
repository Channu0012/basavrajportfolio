"use client";

import React, { useRef } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  hoverLift?: boolean;
  style?: React.CSSProperties;
}

export function SpotlightCard({
  children,
  className,
  glowColor = "rgba(37, 99, 235, 0.14)",
  hoverLift = true,
  style,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    ref.current.style.setProperty("--my", `${e.clientY - rect.top}px`);
    ref.current.style.setProperty("--spot-opacity", "1");
  };

  const handleLeave = () => {
    if (!ref.current) return;
    ref.current.style.setProperty("--spot-opacity", "0");
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cn(
        "pro-card spotlight-card relative overflow-hidden",
        hoverLift && "pro-card-hover",
        className
      )}
      style={
        {
          "--spot-color": glowColor,
          ...style,
        } as React.CSSProperties
      }
    >
      <div aria-hidden="true" className="spotlight-glow pointer-events-none absolute inset-0 z-0" />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
