"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export function RouteProgressBar() {
  const pathname = usePathname();
  const [active, setActive] = useState(false);
  const [width, setWidth] = useState(0);
  const timerRef = useRef<number | null>(null);
  const prevPath = useRef(pathname);

  useEffect(() => {
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;

    const startId = requestAnimationFrame(() => {
      setActive(true);
      setWidth(100);
    });

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setActive(false);
      setWidth(0);
    }, 340);

    return () => {
      cancelAnimationFrame(startId);
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const link = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (
        !href.startsWith("/") ||
        href.startsWith("//") ||
        link.target === "_blank" ||
        e.metaKey ||
        e.ctrlKey ||
        href === pathname
      ) {
        return;
      }
      setActive(true);
      setWidth(62);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [pathname]);

  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed top-0 inset-x-0 z-[90] h-[2px]"
    >
      <div
        className="h-full transition-all duration-300 ease-out"
        style={{
          width: `${width}%`,
          backgroundColor: "var(--accent)",
        }}
      />
    </div>
  );
}
