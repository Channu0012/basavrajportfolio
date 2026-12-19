"use client";

import React, { useRef, useState } from "react";
import { useWorld } from "@/components/providers/WorldProvider";
import { cn } from "@/lib/utils";

type Direction = "top" | "bottom" | "left" | "right";

interface ColorSlideBoxProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  tone?: "ink" | "accent";
  defaultDir?: Direction;
  style?: React.CSSProperties;
  as?: "div" | "article";
  onClick?: () => void;
  onMouseEnter?: () => void;
}

function getNearestEdge(
  e: React.PointerEvent<HTMLElement>,
  rect: DOMRect
): Direction {
  const top = Math.abs(e.clientY - rect.top);
  const bottom = Math.abs(rect.bottom - e.clientY);
  const left = Math.abs(e.clientX - rect.left);
  const right = Math.abs(rect.right - e.clientX);
  const min = Math.min(top, bottom, left, right);
  if (min === top) return "top";
  if (min === bottom) return "bottom";
  if (min === left) return "left";
  return "right";
}

export function ColorSlideBox({
  children,
  className,
  innerClassName,
  tone = "ink",
  defaultDir = "bottom",
  style,
  as = "div",
  onClick,
  onMouseEnter,
}: ColorSlideBoxProps) {
  const { reducedMotion } = useWorld();
  const ref = useRef<HTMLDivElement>(null);
  const [dir, setDir] = useState<Direction>(defaultDir);
  const [active, setActive] = useState(false);

  const handleEnter = (e: React.PointerEvent<HTMLElement>) => {
    onMouseEnter?.();
    if (e.pointerType !== "mouse" || !ref.current) return;
    if (!reducedMotion) {
      setDir(getNearestEdge(e, ref.current.getBoundingClientRect()));
    }
    requestAnimationFrame(() => setActive(true));
  };

  const handleLeave = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !ref.current) return;
    if (!reducedMotion) {
      setDir(getNearestEdge(e, ref.current.getBoundingClientRect()));
    }
    setActive(false);
  };

  const content = (
    <>
      <span aria-hidden="true" className="slide-box-fill" />
      <div className={cn("relative z-10 h-full", innerClassName)}>
        {children}
      </div>
    </>
  );

  if (as === "article") {
    return (
      <article
        ref={ref}
        data-tone={tone}
        data-dir={dir}
        data-active={active ? "true" : "false"}
        onPointerEnter={handleEnter}
        onPointerLeave={handleLeave}
        onClick={onClick}
        className={cn("slide-box border backdrop-blur-md", className)}
        style={{
          backgroundColor: "var(--surface-glass)",
          ...style,
        }}
      >
        {content}
      </article>
    );
  }

  return (
    <div
      ref={ref}
      data-tone={tone}
      data-dir={dir}
      data-active={active ? "true" : "false"}
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      onClick={onClick}
      className={cn("slide-box border backdrop-blur-md", className)}
      style={{
        backgroundColor: "var(--surface-glass)",
        ...style,
      }}
    >
      {content}
    </div>
  );
}
