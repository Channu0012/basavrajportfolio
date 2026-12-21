"use client";

import { useMemo, useState } from "react";
import { Award, Check, Copy, Search, Sparkles } from "lucide-react";
import type { CertificationItem } from "@/data/portfolio";
import type { AchievementItem } from "@/lib/store";

type FilterKey = "all" | CertificationItem["category"];

export function CredentialsVault({
  certifications,
  achievements,
}: {
  certifications: CertificationItem[];
  achievements: AchievementItem[];
}) {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [query, setQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filters: { key: FilterKey; label: string }[] = [
    { key: "all", label: `All (${certifications.length})` },
    { key: "ai-data", label: "AI & Data" },
    { key: "dev-ui", label: "Development & UI" },
    { key: "workshops", label: "Workshops" },
  ];

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return certifications.filter((c) => {
      const matchCat = filter === "all" || c.category === filter;
      const matchQ =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        (c.credentialId?.toLowerCase().includes(q) ?? false);
      return matchCat && matchQ;
    });
  }, [certifications, filter, query]);

  const copyId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="space-y-12">
      {/* Achievements Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {achievements.map((ach, idx) => (
          <div key={`${ach.title}-${idx}`} className="pro-card pro-card-hover rounded-2xl p-6 space-y-2.5">
            <div className="flex items-center gap-2.5">
              <span
                className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: ach.bgTint, color: ach.color }}
              >
                <Award className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="text-xs font-semibold" style={{ color: ach.color }}>
                {ach.subtitle}
              </span>
            </div>
            <h2 className="text-base font-bold">{ach.title}</h2>
            <p className="text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>
              {ach.detail}
            </p>
          </div>
        ))}
      </div>

      {/* Filter + Search Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div role="tablist" aria-label="Filter certifications" className="flex flex-wrap gap-2">
          {filters.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.key)}
                className="btn-tactile cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold"
                style={{
                  borderColor: active ? "var(--accent)" : "var(--border)",
                  backgroundColor: active ? "var(--accent)" : "var(--surface)",
                  color: active ? "#ffffff" : "var(--fg-muted)",
                }}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        <label className="relative block sm:w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "var(--fg-subtle)" }} aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search certificates..."
            className="w-full rounded-xl border pl-9 pr-3 py-2 text-xs outline-none focus:border-[var(--accent)]"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--surface)",
            }}
          />
        </label>
      </div>

      {/* Grid */}
      {visible.length === 0 ? (
        <div className="pro-card rounded-2xl p-8 text-center text-sm" style={{ color: "var(--fg-muted)" }}>
          No certifications match &ldquo;{query}&rdquo;.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visible.map((cert) => (
            <article
              key={cert.id}
              className="pro-card pro-card-hover rounded-2xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: cert.bgTint, color: cert.color }}
                  >
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-[11px] font-medium tabular-mono" style={{ color: "var(--fg-subtle)" }}>
                    {cert.date}
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-bold leading-snug">{cert.title}</h3>
                  <p className="text-xs mt-1" style={{ color: "var(--fg-muted)" }}>
                    {cert.issuer}
                  </p>
                </div>
              </div>

              {cert.credentialId && (
                <button
                  type="button"
                  onClick={() => copyId(cert.credentialId!)}
                  className="btn-tactile cursor-pointer w-fit inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 tabular-mono text-[11px] font-medium"
                  style={{
                    borderColor: "var(--border-strong)",
                    backgroundColor: "var(--bg-subtle)",
                    color: cert.color,
                  }}
                >
                  <span>ID: {cert.credentialId}</span>
                  {copiedId === cert.credentialId ? (
                    <Check className="w-3 h-3 text-emerald-500" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3 h-3 opacity-70" aria-hidden="true" />
                  )}
                </button>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
