"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useWorld } from "@/components/providers/WorldProvider";

type SharedProps = {
  children: React.ReactNode;
  className?: string;
  strength?: number;
};

type ButtonVariantProps = SharedProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & {
    href?: undefined;
  };

type LinkVariantProps = SharedProps &
  Omit<React.ComponentPropsWithoutRef<typeof Link>, "children" | "className"> & {
    href: string;
    external?: boolean;
  };

export type MagneticButtonProps = ButtonVariantProps | LinkVariantProps;

export function MagneticButton(props: MagneticButtonProps) {
  const { reducedMotion } = useWorld();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const strength = props.strength ?? 0.28;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== "mouse" || !wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({
      x: Math.max(-10, Math.min(10, relX * strength)),
      y: Math.max(-8, Math.min(8, relY * strength)),
    });
  };

  const handlePointerLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const innerStyle: React.CSSProperties = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition:
      offset.x === 0 && offset.y === 0
        ? "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)"
        : "transform 120ms cubic-bezier(0.23, 1, 0.32, 1)",
  };

  if ("href" in props && typeof props.href === "string") {
    const linkProps = { ...props };
    delete linkProps.strength;
    const { href, external, children, className, ...linkRest } = linkProps;

    return (
      <div
        ref={wrapperRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="inline-block"
      >
        <div style={innerStyle}>
          {external ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "tactile-press inline-flex items-center justify-center cursor-pointer",
                className
              )}
            >
              {children}
            </a>
          ) : (
            <Link
              href={href}
              {...linkRest}
              className={cn(
                "tactile-press inline-flex items-center justify-center cursor-pointer",
                className
              )}
            >
              {children}
            </Link>
          )}
        </div>
      </div>
    );
  }

  const buttonProps = { ...props };
  delete buttonProps.strength;
  const { children, className, type = "button", ...btnRest } = buttonProps;

  return (
    <div
      ref={wrapperRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="inline-block"
    >
      <div style={innerStyle}>
        <button
          type={type}
          {...btnRest}
          className={cn(
            "tactile-press inline-flex items-center justify-center cursor-pointer",
            className
          )}
        >
          {children}
        </button>
      </div>
    </div>
  );
}
