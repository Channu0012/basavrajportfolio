import type { ProjectCaseStudy } from "@/data/portfolio";

export function ProjectVisual({ project }: { project: ProjectCaseStudy }) {
  if (project.interactiveModule === "data-analytics") {
    return (
      <div
        className="h-full w-full p-6 flex flex-col justify-between rounded-xl border"
        style={{
          borderColor: "var(--border)",
          backgroundColor: "var(--bg-subtle)",
        }}
      >
        <div className="flex items-center justify-between text-[10px] tabular-mono uppercase tracking-wider" style={{ color: "var(--fg-subtle)" }}>
          <span>Preprocessing</span>
          <span style={{ color: project.accentColor }}>IBM · AI</span>
        </div>
        <div className="grid grid-cols-7 gap-2 items-end h-28 pt-4">
          {[38, 62, 52, 95, 58, 76, 68].map((h, i) => (
            <div
              key={i}
              className="w-full rounded-t-md transition-transform duration-300 group-hover:scale-y-105 origin-bottom"
              style={{
                height: `${h}%`,
                backgroundColor: i === 3 ? project.accentColor : "var(--border-strong)",
                opacity: i === 3 ? 0.92 : 0.72,
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (project.interactiveModule === "ui-showcase") {
    return (
      <div
        className="h-full w-full p-6 flex items-center justify-center rounded-xl border"
        style={{
          borderColor: "var(--border)",
          backgroundColor: "var(--bg-subtle)",
        }}
      >
        <div className="w-full grid grid-cols-2 gap-3">
          <div
            className="rounded-lg border p-3 space-y-2"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
          >
            <div className="text-[10px] font-semibold" style={{ color: "#EF4444" }}>
              RedBus
            </div>
            <div className="h-2 w-full rounded bg-current opacity-15" />
            <div className="h-2 w-2/3 rounded bg-current opacity-10" />
            <div className="h-4 w-full rounded" style={{ backgroundColor: "#EF4444", opacity: 0.85 }} />
          </div>
          <div
            className="rounded-lg border p-3 space-y-2"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)" }}
          >
            <div className="text-[10px] font-semibold" style={{ color: "#E11D48" }}>
              Instagram
            </div>
            <div className="grid grid-cols-3 gap-1">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-square rounded-sm"
                  style={{
                    backgroundColor: i === 1 || i === 4 ? project.accentColor : "var(--border-strong)",
                    opacity: i === 1 || i === 4 ? 0.75 : 0.65,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="h-full w-full p-6 flex items-center justify-center rounded-xl border"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--bg-subtle)",
      }}
    >
      <svg viewBox="0 0 240 110" className="w-full max-w-[240px] h-auto">
        <line x1="18" y1="92" x2="226" y2="92" stroke="var(--border-strong)" strokeWidth="1.2" />
        <line x1="18" y1="12" x2="18" y2="92" stroke="var(--border-strong)" strokeWidth="1.2" />
        <line x1="22" y1="84" x2="222" y2="20" stroke={project.accentColor} strokeWidth="2.4" strokeLinecap="round" />
        {[
          [34, 78],
          [60, 66],
          [86, 70],
          [116, 48],
          [148, 42],
          [180, 32],
          [208, 25],
        ].map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r="4.2"
            fill="var(--fg)"
            stroke="var(--surface)"
            strokeWidth="1.5"
          />
        ))}
      </svg>
    </div>
  );
}
