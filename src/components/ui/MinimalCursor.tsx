"use client";

import { useEffect, useRef } from "react";

export function MinimalCursor() {
  const arrowRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    document.documentElement.classList.add("has-custom-cursor");

    let x = -100;
    let y = -100;
    let badgeX = -100;
    let badgeY = -100;
    let visible = false;
    let interactive = false;
    let pressed = false;
    let isTextField = false;
    let label = "";
    let rafId = 0;

    const render = () => {
      rafId = 0;
      if (arrowRef.current) {
        const scale = pressed ? 0.82 : interactive ? 1.08 : 1;
        const rotate = pressed ? -8 : interactive ? -4 : 0;
        arrowRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale}) rotate(${rotate}deg)`;
        arrowRef.current.style.opacity = visible && !isTextField ? "1" : "0";
        arrowRef.current.dataset.interactive = interactive ? "true" : "false";
      }

      badgeX += (x + 16 - badgeX) * 0.28;
      badgeY += (y + 18 - badgeY) * 0.28;

      if (badgeRef.current) {
        const showLabel = visible && !isTextField && label.length > 0;
        badgeRef.current.style.transform = `translate3d(${badgeX.toFixed(1)}px, ${badgeY.toFixed(1)}px, 0) scale(${showLabel ? 1 : 0.9})`;
        badgeRef.current.style.opacity = showLabel ? "1" : "0";
        if (badgeRef.current.textContent !== label) {
          badgeRef.current.textContent = label;
        }
      }

      if (
        visible &&
        (Math.abs(x + 16 - badgeX) > 0.2 || Math.abs(y + 18 - badgeY) > 0.2)
      ) {
        rafId = requestAnimationFrame(render);
      }
    };

    const kick = () => {
      if (!rafId) rafId = requestAnimationFrame(render);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (!visible) {
        visible = true;
        badgeX = x + 16;
        badgeY = y + 18;
      }

      const target = e.target as HTMLElement | null;
      isTextField = Boolean(
        target?.closest(
          "input[type='text'], input[type='email'], input[type='password'], input[type='search'], input[type='url'], input[type='tel'], input[type='number'], input[type='color'], textarea, [contenteditable='true']"
        )
      );

      const cursorEl = target?.closest("[data-cursor]") as HTMLElement | null;
      label = cursorEl?.dataset.cursor || "";

      interactive = Boolean(
        label ||
          target?.closest("a, button, select, [role='button'], [role='tab'], summary")
      );
      kick();
    };

    const onDown = () => {
      pressed = true;
      kick();
    };

    const onUp = () => {
      pressed = false;
      kick();
    };

    const onLeave = () => {
      visible = false;
      kick();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={arrowRef}
        aria-hidden="true"
        className="custom-arrow-cursor no-print"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          className="block"
        >
          <path
            d="M4 3L19.5 11.2L11.8 13.1L8.9 20.5L4 3Z"
            className="custom-arrow-path"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div
        ref={badgeRef}
        aria-hidden="true"
        className="custom-cursor-badge no-print"
      />
    </>
  );
}
