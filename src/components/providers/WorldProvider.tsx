"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { usePathname } from "next/navigation";
import type { WorldMode } from "@/data/portfolio";

interface WorldTelemetry {
  scrollProgress: number;
  morphValue: number;
  activeSection: string;
}

interface WorldContextValue {
  world: WorldMode;
  manualOverride: WorldMode | null;
  inspectorOpen: boolean;
  wireframe3D: boolean;
  reducedMotion: boolean;
  telemetryRef: React.MutableRefObject<WorldTelemetry>;
  setScrollWorld: (mode: WorldMode) => void;
  toggleWorldManual: (mode?: WorldMode) => void;
  clearManualOverride: () => void;
  setInspectorOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setWireframe3D: React.Dispatch<React.SetStateAction<boolean>>;
}

const WorldContext = createContext<WorldContextValue | null>(null);

function subscribeReducedMotion(onStoreChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function WorldProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [scrollWorld, setScrollWorldState] = useState<WorldMode>("paper");
  const [manualOverride, setManualOverride] = useState<WorldMode | null>(null);
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [wireframe3D, setWireframe3D] = useState(false);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const telemetryRef = useRef<WorldTelemetry>({
    scrollProgress: 0,
    morphValue: 0,
    activeSection: "01 · HERO",
  });

  const effectiveScrollWorld: WorldMode =
    pathname === "/" ? scrollWorld : "paper";
  const activeWorld: WorldMode = manualOverride ?? effectiveScrollWorld;

  useEffect(() => {
    document.documentElement.setAttribute("data-world", activeWorld);
  }, [activeWorld]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setInspectorOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setInspectorOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const setScrollWorld = useCallback((mode: WorldMode) => {
    setScrollWorldState(mode);
  }, []);

  const toggleWorldManual = useCallback(
    (mode?: WorldMode) => {
      const next: WorldMode =
        mode ?? (activeWorld === "paper" ? "screen" : "paper");
      setManualOverride(next);
    },
    [activeWorld]
  );

  const clearManualOverride = useCallback(() => {
    setManualOverride(null);
  }, []);

  const value = useMemo<WorldContextValue>(
    () => ({
      world: activeWorld,
      manualOverride,
      inspectorOpen,
      wireframe3D,
      reducedMotion,
      telemetryRef,
      setScrollWorld,
      toggleWorldManual,
      clearManualOverride,
      setInspectorOpen,
      setWireframe3D,
    }),
    [
      activeWorld,
      manualOverride,
      inspectorOpen,
      wireframe3D,
      reducedMotion,
      setScrollWorld,
      toggleWorldManual,
      clearManualOverride,
    ]
  );

  return (
    <WorldContext.Provider value={value}>{children}</WorldContext.Provider>
  );
}

export function useWorld(): WorldContextValue {
  const ctx = useContext(WorldContext);
  if (!ctx) {
    throw new Error("useWorld must be used inside WorldProvider");
  }
  return ctx;
}
