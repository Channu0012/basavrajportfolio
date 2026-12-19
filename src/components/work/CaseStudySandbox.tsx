"use client";

import { useMemo, useState } from "react";
import type { ProjectCaseStudy } from "@/data/portfolio";

const RAW_SAMPLE = [42, 58, null, 64, 152, 51, 69, null, 60];

function DataAnalyticsSandbox() {
  const [imputeMissing, setImputeMissing] = useState(true);
  const [capOutliers, setCapOutliers] = useState(true);
  const [normalize, setNormalize] = useState(false);

  const result = useMemo(() => {
    const nonNull = RAW_SAMPLE.filter((v): v is number => v !== null);
    const baseMean = nonNull.reduce((a, b) => a + b, 0) / nonNull.length;

    let series = RAW_SAMPLE.map((v) => {
      if (v !== null) return v;
      return imputeMissing ? Number(baseMean.toFixed(1)) : 0;
    });

    if (capOutliers) {
      const sorted = [...series].sort((a, b) => a - b);
      const q1 = sorted[Math.floor(sorted.length * 0.25)];
      const q3 = sorted[Math.floor(sorted.length * 0.75)];
      const iqr = q3 - q1;
      const lo = q1 - 1.5 * iqr;
      const hi = q3 + 1.5 * iqr;
      series = series.map((v) => Number(Math.min(Math.max(v, lo), hi).toFixed(1)));
    }

    const minV = Math.min(...series);
    const maxV = Math.max(...series);
    const span = Math.max(maxV - minV, 1);

    const display = normalize
      ? series.map((v) => Number(((v - minV) / span).toFixed(2)))
      : series;

    const mean = display.reduce((a, b) => a + b, 0) / display.length;
    const sortedDisp = [...display].sort((a, b) => a - b);
    const median = sortedDisp[Math.floor(sortedDisp.length / 2)];
    const variance =
      display.reduce((acc, v) => acc + (v - mean) ** 2, 0) / display.length;
    const std = Math.sqrt(variance);

    return {
      display,
      maxAxis: normalize ? 1 : Math.max(...display, 1),
      mean: mean.toFixed(2),
      median: median.toFixed(2),
      std: std.toFixed(2),
    };
  }, [imputeMissing, capOutliers, normalize]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2.5">
        {[
          {
            label: "Impute Missing (Mean)",
            active: imputeMissing,
            toggle: () => setImputeMissing((v) => !v),
          },
          {
            label: "Cap Outliers (IQR Fence)",
            active: capOutliers,
            toggle: () => setCapOutliers((v) => !v),
          },
          {
            label: "Min-Max Normalize [0–1]",
            active: normalize,
            toggle: () => setNormalize((v) => !v),
          },
        ].map((ctrl) => (
          <button
            key={ctrl.label}
            type="button"
            onClick={ctrl.toggle}
            className="tactile-press cursor-pointer rounded-full border px-4 py-2 tabular-mono text-[11px] uppercase tracking-wider"
            style={{
              borderColor: ctrl.active ? "var(--accent)" : "var(--hairline-strong)",
              backgroundColor: ctrl.active ? "var(--accent)" : "transparent",
              color: ctrl.active ? "var(--accent-ink)" : "var(--ink)",
            }}
          >
            {ctrl.active ? "✓ " : ""}{ctrl.label}
          </button>
        ))}
      </div>

      {/* Live Bar Chart */}
      <div className="grid grid-cols-9 gap-2 items-end h-44 pt-4 px-2 border-b" style={{ borderColor: "var(--hairline)" }}>
        {result.display.map((val, idx) => {
          const pct = Math.max(6, (val / result.maxAxis) * 100);
          const isNullRaw = RAW_SAMPLE[idx] === null;
          const isSpike = RAW_SAMPLE[idx] === 152;
          return (
            <div key={idx} className="h-full flex flex-col justify-end items-center gap-1.5">
              <span className="tabular-mono text-[10px] opacity-70">{val}</span>
              <div
                className="w-full rounded-t-md border transition-all duration-300"
                style={{
                  height: `${pct}%`,
                  borderColor:
                    isSpike || isNullRaw ? "var(--accent)" : "var(--hairline-strong)",
                  backgroundColor: isSpike
                    ? "var(--accent)"
                    : isNullRaw
                    ? "var(--accent-soft)"
                    : "var(--surface-elevated)",
                }}
              />
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-3 gap-3 tabular-mono text-xs">
        <div className="rounded-xl border p-3" style={{ borderColor: "var(--hairline)" }}>
          <div className="text-[10px] opacity-60">MEAN</div>
          <div className="text-base font-semibold mt-0.5">{result.mean}</div>
        </div>
        <div className="rounded-xl border p-3" style={{ borderColor: "var(--hairline)" }}>
          <div className="text-[10px] opacity-60">MEDIAN</div>
          <div className="text-base font-semibold mt-0.5">{result.median}</div>
        </div>
        <div className="rounded-xl border p-3" style={{ borderColor: "var(--hairline)" }}>
          <div className="text-[10px] opacity-60">STD DEV</div>
          <div className="text-base font-semibold mt-0.5">{result.std}</div>
        </div>
      </div>
    </div>
  );
}

function UiShowcaseSandbox() {
  const [split, setSplit] = useState(52);
  const [viewMode, setViewMode] = useState<"desktop" | "mobile">("desktop");

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setViewMode("desktop")}
            className="tactile-press cursor-pointer rounded-full border px-3.5 py-1.5 tabular-mono text-[11px] uppercase tracking-wider"
            style={{
              borderColor: viewMode === "desktop" ? "var(--accent)" : "var(--hairline)",
              backgroundColor: viewMode === "desktop" ? "var(--accent)" : "transparent",
              color: viewMode === "desktop" ? "var(--accent-ink)" : "var(--ink)",
            }}
          >
            Desktop Frame
          </button>
          <button
            type="button"
            onClick={() => setViewMode("mobile")}
            className="tactile-press cursor-pointer rounded-full border px-3.5 py-1.5 tabular-mono text-[11px] uppercase tracking-wider"
            style={{
              borderColor: viewMode === "mobile" ? "var(--accent)" : "var(--hairline)",
              backgroundColor: viewMode === "mobile" ? "var(--accent)" : "transparent",
              color: viewMode === "mobile" ? "var(--accent-ink)" : "var(--ink)",
            }}
          >
            Mobile 375px
          </button>
        </div>

        <span className="tabular-mono text-[11px] opacity-70">
          DRAG SLIDER: {split}% REDBUS / {100 - split}% INSTAGRAM
        </span>
      </div>

      {/* Clipped Comparison Frame */}
      <div className="flex justify-center">
        <div
          className="relative h-64 rounded-2xl border overflow-hidden transition-all duration-300 select-none"
          style={{
            width: viewMode === "mobile" ? "320px" : "100%",
            borderColor: "var(--hairline-strong)",
            backgroundColor: "var(--surface-elevated)",
          }}
        >
          {/* Base Layer: Instagram Grid UI */}
          <div className="absolute inset-0 p-5 flex flex-col justify-between" style={{ backgroundColor: "var(--surface)" }}>
            <div className="flex items-center justify-between tabular-mono text-[10px] uppercase tracking-wider">
              <span className="font-semibold">@BASAVA_STORYLINES</span>
              <span>INSTAGRAM UI</span>
            </div>
            <div className="grid grid-cols-3 gap-2 my-auto">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-square rounded-lg border flex items-center justify-center tabular-mono text-[10px]"
                  style={{
                    borderColor: "var(--hairline)",
                    backgroundColor: i % 2 === 0 ? "var(--surface-elevated)" : "var(--accent-soft)",
                  }}
                >
                  0{i + 1}
                </div>
              ))}
            </div>
            <div className="h-7 rounded-full border flex items-center justify-around tabular-mono text-[9px] opacity-70" style={{ borderColor: "var(--hairline)" }}>
              <span>HOME</span><span>REELS</span><span>GRID</span><span>PROFILE</span>
            </div>
          </div>

          {/* Top Clipped Layer: RedBus Booking Flow UI */}
          <div
            className="absolute inset-0 p-5 flex flex-col justify-between"
            style={{
              backgroundColor: "#141413",
              color: "#F5F2EB",
              clipPath: `inset(0 ${100 - split}% 0 0)`,
            }}
          >
            <div className="flex items-center justify-between tabular-mono text-[10px] uppercase tracking-wider">
              <span style={{ color: "#FF5630" }}>REDBUS CONCEPT</span>
              <span>BOOKING FLOW</span>
            </div>
            <div className="space-y-2.5 my-auto">
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg border border-white/15 px-3 py-2 text-xs">FROM · Athani</div>
                <div className="rounded-lg border border-white/15 px-3 py-2 text-xs">TO · Bengaluru</div>
              </div>
              <div className="rounded-lg px-3 py-2.5 text-center tabular-mono text-xs font-semibold" style={{ backgroundColor: "#FF5630", color: "#09090B" }}>
                SEARCH EXPRESS BUSES →
              </div>
            </div>
            <div className="tabular-mono text-[10px] opacity-60">
              SEMANTIC LANDMARKS · RESPONSIVE CSS GRID
            </div>
          </div>

          {/* Visual Divider Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-[2px]"
            style={{ left: `${split}%`, backgroundColor: "var(--accent)" }}
          />
        </div>
      </div>

      <input
        type="range"
        aria-label="Compare RedBus and Instagram UI concepts"
        min={5}
        max={95}
        value={split}
        onChange={(e) => setSplit(Number(e.target.value))}
        className="w-full accent-[var(--accent)] cursor-pointer"
      />
    </div>
  );
}

interface Point {
  x: number;
  y: number;
}

const DEFAULT_POINTS: Point[] = [
  { x: 1, y: 1.8 },
  { x: 2, y: 2.9 },
  { x: 3, y: 3.4 },
  { x: 4, y: 5.1 },
  { x: 5, y: 5.8 },
  { x: 6, y: 7.2 },
  { x: 7, y: 7.9 },
];

function MlRegressionSandbox() {
  const [points, setPoints] = useState<Point[]>(DEFAULT_POINTS);

  const stats = useMemo(() => {
    const n = points.length;
    const mx = points.reduce((a, p) => a + p.x, 0) / n;
    const my = points.reduce((a, p) => a + p.y, 0) / n;
    let num = 0;
    let den = 0;
    for (const p of points) {
      num += (p.x - mx) * (p.y - my);
      den += (p.x - mx) ** 2;
    }
    const slope = den === 0 ? 0 : num / den;
    const intercept = my - slope * mx;
    const ssRes = points.reduce(
      (a, p) => a + (p.y - (slope * p.x + intercept)) ** 2,
      0
    );
    const ssTot = points.reduce((a, p) => a + (p.y - my) ** 2, 0) || 1;
    const r2 = Math.max(0, 1 - ssRes / ssTot);
    const mse = ssRes / n;
    return { slope, intercept, r2, mse };
  }, [points]);

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 10;
    const ny = (1 - (e.clientY - rect.top) / rect.height) * 10;
    setPoints((prev) => [
      ...prev.slice(-18),
      { x: Number(nx.toFixed(2)), y: Number(ny.toFixed(2)) },
    ]);
  };

  const toX = (x: number) => (x / 10) * 400;
  const toY = (y: number) => 200 - (y / 10) * 200;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs" style={{ color: "var(--ink-muted)" }}>
          Click anywhere on the plot to add data points and watch OLS regression refit instantaneously.
        </span>
        <button
          type="button"
          onClick={() => setPoints(DEFAULT_POINTS)}
          className="tactile-press cursor-pointer rounded-full border px-3 py-1 tabular-mono text-[10px] uppercase tracking-wider"
          style={{ borderColor: "var(--hairline-strong)" }}
        >
          Reset Dataset
        </button>
      </div>

      <svg
        viewBox="0 0 400 200"
        onClick={handleSvgClick}
        className="w-full h-52 rounded-xl border cursor-crosshair"
        style={{
          borderColor: "var(--hairline-strong)",
          backgroundColor: "var(--surface)",
        }}
      >
        {[40, 80, 120, 160].map((y) => (
          <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="currentColor" strokeOpacity="0.08" />
        ))}
        {[80, 160, 240, 320].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="200" stroke="currentColor" strokeOpacity="0.08" />
        ))}
        <line
          x1={toX(0)}
          y1={toY(stats.intercept)}
          x2={toX(10)}
          y2={toY(stats.slope * 10 + stats.intercept)}
          stroke="var(--accent)"
          strokeWidth="2.4"
        />
        {points.map((p, idx) => (
          <circle
            key={idx}
            cx={toX(p.x)}
            cy={toY(p.y)}
            r="5"
            fill="var(--ink)"
            stroke="var(--surface)"
            strokeWidth="1.5"
          />
        ))}
      </svg>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 tabular-mono text-xs">
        <div className="rounded-xl border p-3" style={{ borderColor: "var(--hairline)" }}>
          <div className="text-[10px] opacity-60">SLOPE (m)</div>
          <div className="font-semibold mt-0.5">{stats.slope.toFixed(2)}</div>
        </div>
        <div className="rounded-xl border p-3" style={{ borderColor: "var(--hairline)" }}>
          <div className="text-[10px] opacity-60">INTERCEPT (b)</div>
          <div className="font-semibold mt-0.5">{stats.intercept.toFixed(2)}</div>
        </div>
        <div className="rounded-xl border p-3" style={{ borderColor: "var(--hairline)" }}>
          <div className="text-[10px] opacity-60">R² FIT</div>
          <div className="font-semibold mt-0.5" style={{ color: "var(--accent)" }}>
            {stats.r2.toFixed(3)}
          </div>
        </div>
        <div className="rounded-xl border p-3" style={{ borderColor: "var(--hairline)" }}>
          <div className="text-[10px] opacity-60">MSE</div>
          <div className="font-semibold mt-0.5">{stats.mse.toFixed(2)}</div>
        </div>
      </div>
    </div>
  );
}

export function CaseStudySandbox({
  module,
}: {
  module: ProjectCaseStudy["interactiveModule"];
}) {
  return (
    <div
      className="rounded-2xl border p-6 md:p-8 backdrop-blur-md"
      style={{
        borderColor: "var(--hairline-strong)",
        backgroundColor: "var(--surface-glass)",
      }}
    >
      <div
        className="tabular-mono text-[10px] uppercase tracking-widest mb-4 opacity-70"
      >
        Interactive preview
      </div>
      {module === "data-analytics" && <DataAnalyticsSandbox />}
      {module === "ui-showcase" && <UiShowcaseSandbox />}
      {module === "ml-regression" && <MlRegressionSandbox />}
    </div>
  );
}
