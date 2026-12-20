"use client";

import React, { useRef } from "react";
import { cn } from "@/lib/utils";

interface MagneticWrapProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticWrap({
  children,
  className,
  strength = 0.22,
}: MagneticWrapProps) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = Math.max(-7, Math.min(7, (e.clientX - (rect.left + rect.width / 2)) * strength));
    const dy = Math.max(-5, Math.min(5, (e.clientY - (rect.top + rect.height / 2)) * strength));
    ref.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    ref.current.style.transition = "transform 110ms cubic-bezier(0.23, 1, 0.32, 1)";
  };

  const onLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "translate3d(0px, 0px, 0px)";
    ref.current.style.transition = "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)";
  };

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={cn("inline-block", className)}
    >
      {children}
    </div>
  );
}
