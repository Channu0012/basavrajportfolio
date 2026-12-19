"use client";

import { useState } from "react";
import { Award, Check, Copy } from "lucide-react";
import { ACHIEVEMENTS, CERTIFICATIONS, type CertificationItem } from "@/data/portfolio";
import { ColorSlideBox } from "@/components/ui/ColorSlideBox";
import { cn } from "@/lib/utils";

type FilterKey = "all" | CertificationItem["category"];

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All (13)" },
  { key: "ai-data", label: "AI & Data" },
  { key: "dev-ui", label: "Development" },
  { key: "workshops", label: "Workshops" },
];

export function CredentialsSection() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visible =
    filter === "all"
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((c) => c.category === filter);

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
    <section
      id="credentials"
      className="relative z-10 py-24 md:py-32 px-4 md:px-10 mx-auto max-w-[1440px] border-t"
      style={{ borderColor: "var(--hairline)" }}
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
        <div>
          <span
            className="tabular-mono text-xs uppercase tracking-widest"
            style={{ color: "var(--accent)" }}
          >
            07 · Credentials
          </span>
          <h2 className="font-display-editorial text-4xl md:text-6xl mt-2">
            Certifications &amp; Honors
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter certifications"
          className="flex flex-wrap gap-2"
        >
          {FILTERS.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.key)}
                className={cn(
                  "tactile-press cursor-pointer rounded-full border px-4 py-2 tabular-mono text-xs",
                  active ? "font-semibold" : "opacity-80 hover:opacity-100"
                )}
                style={{
                  borderColor: active ? "var(--accent)" : "var(--hairline-strong)",
                  backgroundColor: active ? "var(--accent)" : "var(--surface-glass)",
                  color: active ? "var(--accent-ink)" : "var(--ink)",
                }}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Achievements — Accent Color Slide */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {ACHIEVEMENTS.map((ach) => (
          <ColorSlideBox
            key={ach.title}
            tone="accent"
            className="rounded-2xl p-6"
          >
            <div
              className="flex items-center gap-2 tabular-mono text-[10px] uppercase tracking-wider transition-colors duration-300"
              style={{ color: "var(--box-accent)" }}
            >
              <Award className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{ach.tag}</span>
            </div>
            <h3
              className="font-display-editorial text-2xl mt-2 leading-tight transition-colors duration-300"
              style={{ color: "var(--box-fg)" }}
            >
              {ach.title}
            </h3>
            <p
              className="mt-2 text-xs sm:text-sm leading-relaxed transition-colors duration-300"
              style={{ color: "var(--box-muted)" }}
            >
              {ach.detail}
            </p>
          </ColorSlideBox>
        ))}
      </div>

      {/* Certifications — Ink Color Slide */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {visible.map((cert) => (
          <ColorSlideBox
            key={cert.id}
            as="article"
            tone="ink"
            className="rounded-2xl p-5"
            innerClassName="flex flex-col justify-between gap-4"
          >
            <div>
              <div
                className="tabular-mono text-[10px] uppercase tracking-wider transition-colors duration-300"
                style={{
                  color: cert.featured ? "var(--box-accent)" : "var(--box-muted)",
                }}
              >
                {cert.date}
              </div>

              <h3
                className="mt-2 text-sm md:text-base font-semibold leading-snug transition-colors duration-300"
                style={{ color: "var(--box-fg)" }}
              >
                {cert.title}
              </h3>
              <p
                className="mt-1 text-xs transition-colors duration-300"
                style={{ color: "var(--box-muted)" }}
              >
                {cert.issuer}
              </p>
            </div>

            {cert.credentialId && (
              <button
                type="button"
                onClick={() => copyId(cert.credentialId!)}
                className="tactile-press cursor-pointer w-fit inline-flex items-center gap-2 rounded-full border px-3 py-1 tabular-mono text-[10px] tracking-wider transition-colors duration-300"
                style={{
                  borderColor: "var(--box-border)",
                  backgroundColor: "var(--box-chip-bg)",
                  color: "var(--box-fg)",
                }}
                title="Copy credential ID"
              >
                <span>{cert.credentialId}</span>
                {copiedId === cert.credentialId ? (
                  <Check className="w-3 h-3" aria-hidden="true" />
                ) : (
                  <Copy className="w-3 h-3 opacity-75" aria-hidden="true" />
                )}
              </button>
            )}
          </ColorSlideBox>
        ))}
      </div>
    </section>
  );
}
