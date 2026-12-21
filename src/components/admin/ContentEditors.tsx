"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, Save, Trash2 } from "lucide-react";
import type {
  CertificationItem,
  CreatorChannel,
  EducationItem,
  ProjectCaseStudy,
  StatMetric,
} from "@/data/portfolio";
import type { AchievementItem } from "@/lib/store";
import { cn } from "@/lib/utils";

type SectionKey = "channels" | "stats" | "education" | "certs" | "projects";

interface ContentEditorsProps {
  channels: CreatorChannel[];
  stats: StatMetric[];
  education: EducationItem[];
  certifications: CertificationItem[];
  achievements: AchievementItem[];
  projects: ProjectCaseStudy[];
  onSaved: (patch: {
    channels?: CreatorChannel[];
    stats?: StatMetric[];
    education?: EducationItem[];
    certifications?: CertificationItem[];
    achievements?: AchievementItem[];
    projects?: ProjectCaseStudy[];
  }) => void;
  showToast: (kind: "ok" | "err", text: string) => void;
}

export function ContentEditors({
  channels: initialChannels,
  stats: initialStats,
  education: initialEdu,
  certifications: initialCerts,
  achievements: initialAch,
  projects: initialProjects,
  onSaved,
  showToast,
}: ContentEditorsProps) {
  const router = useRouter();
  const [section, setSection] = useState<SectionKey>("channels");
  const [saving, setSaving] = useState(false);

  const [channels, setChannels] = useState<CreatorChannel[]>(initialChannels);
  const [stats, setStats] = useState<StatMetric[]>(initialStats);
  const [education, setEducation] = useState<EducationItem[]>(initialEdu);
  const [certs, setCerts] = useState<CertificationItem[]>(initialCerts);
  const [achievements, setAchievements] = useState<AchievementItem[]>(initialAch);
  const [projects, setProjects] = useState<ProjectCaseStudy[]>(initialProjects);

  const saveContent = async (payload: Record<string, unknown>, label: string) => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        channels?: CreatorChannel[];
        stats?: StatMetric[];
        education?: EducationItem[];
        certifications?: CertificationItem[];
        achievements?: AchievementItem[];
        projects?: ProjectCaseStudy[];
      };
      if (!res.ok || !data.ok) {
        showToast("err", data.error || `Could not save ${label}.`);
      } else {
        onSaved({
          channels: data.channels,
          stats: data.stats,
          education: data.education,
          certifications: data.certifications,
          achievements: data.achievements,
          projects: data.projects,
        });
        showToast("ok", `${label} saved — live on your website now.`);
        router.refresh();
      }
    } catch {
      showToast("err", `Network error saving ${label}.`);
    } finally {
      setSaving(false);
    }
  };

  const PILLS: { id: SectionKey; label: string }[] = [
    { id: "channels", label: `Channels (${channels.length})` },
    { id: "stats", label: `Metrics (${stats.length})` },
    { id: "education", label: `Education (${education.length})` },
    { id: "certs", label: `Certs & Honors (${certs.length})` },
    { id: "projects", label: `Projects (${projects.length})` },
  ];

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {PILLS.map((p) => {
          const active = section === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setSection(p.id)}
              className={cn(
                "btn-tactile cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold"
              )}
              style={{
                borderColor: active ? "var(--accent)" : "var(--border-strong)",
                backgroundColor: active ? "var(--accent)" : "var(--surface)",
                color: active ? "#ffffff" : "var(--fg-muted)",
              }}
            >
              {p.label}
            </button>
          );
        })}
      </div>

      {/* CHANNELS */}
      {section === "channels" && (
        <div className="space-y-4">
          {channels.map((ch) => (
            <div key={ch.id} className="pro-card rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-bold">{ch.name}</div>
                <span className="tabular-mono text-[10px] uppercase" style={{ color: "var(--fg-subtle)" }}>
                  {ch.id}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <MiniInput label="Channel Name" value={ch.name} onChange={(v) => setChannels((p) => p.map((x) => (x.id === ch.id ? { ...x, name: v } : x)))} />
                <MiniInput label="Handle" value={ch.handle} onChange={(v) => setChannels((p) => p.map((x) => (x.id === ch.id ? { ...x, handle: v } : x)))} />
                <MiniInput label="Subscribers" value={ch.subscribers} onChange={(v) => setChannels((p) => p.map((x) => (x.id === ch.id ? { ...x, subscribers: v } : x)))} />
                <MiniInput label="Badge" value={ch.badge} onChange={(v) => setChannels((p) => p.map((x) => (x.id === ch.id ? { ...x, badge: v } : x)))} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <MiniInput label="YouTube URL" value={ch.href} onChange={(v) => setChannels((p) => p.map((x) => (x.id === ch.id ? { ...x, href: v } : x)))} />
                <MiniInput label="Topics (comma separated)" value={ch.topics.join(", ")} onChange={(v) => setChannels((p) => p.map((x) => (x.id === ch.id ? { ...x, topics: v.split(",").map((t) => t.trim()).filter(Boolean) } : x)))} />
                <div>
                  <label className="block text-[10px] font-semibold uppercase mb-1" style={{ color: "var(--fg-subtle)" }}>
                    Accent Color
                  </label>
                  <input
                    type="color"
                    value={ch.accentColor}
                    onChange={(e) => setChannels((p) => p.map((x) => (x.id === ch.id ? { ...x, accentColor: e.target.value } : x)))}
                    className="w-full h-[34px] rounded-lg border cursor-pointer p-0.5"
                    style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg)" }}
                  />
                </div>
              </div>
              <textarea
                rows={2}
                value={ch.description}
                onChange={(e) => setChannels((p) => p.map((x) => (x.id === ch.id ? { ...x, description: e.target.value } : x)))}
                className="w-full rounded-lg border px-3 py-2 text-xs outline-none focus:border-[var(--accent)]"
                style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg)" }}
              />
            </div>
          ))}
          <SaveBtn
            saving={saving}
            label="Save Channels"
            onClick={() =>
              saveContent(
                {
                  channels: channels.map(({ accentTint: _t, ...rest }) => {
                    void _t;
                    return rest;
                  }),
                },
                "YouTube channels"
              )
            }
          />
        </div>
      )}

      {/* METRICS LEDGER */}
      {section === "stats" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {stats.map((s, idx) => (
              <div key={`${s.label}-${idx}`} className="pro-card rounded-2xl p-4 space-y-3">
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="block text-[10px] font-semibold uppercase mb-1" style={{ color: "var(--fg-subtle)" }}>
                      Value
                    </label>
                    <input
                      type="number"
                      step="any"
                      value={s.value}
                      onChange={(e) => setStats((p) => p.map((x, i) => (i === idx ? { ...x, value: Number(e.target.value) || 0 } : x)))}
                      className="w-full rounded-lg border px-2.5 py-2 text-xs outline-none"
                      style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg)" }}
                    />
                  </div>
                  <MiniInput label="Suffix" value={s.suffix} onChange={(v) => setStats((p) => p.map((x, i) => (i === idx ? { ...x, suffix: v } : x)))} />
                  <div>
                    <label className="block text-[10px] font-semibold uppercase mb-1" style={{ color: "var(--fg-subtle)" }}>
                      Color
                    </label>
                    <input
                      type="color"
                      value={s.color}
                      onChange={(e) => setStats((p) => p.map((x, i) => (i === idx ? { ...x, color: e.target.value } : x)))}
                      className="w-full h-[34px] rounded-lg border cursor-pointer p-0.5"
                      style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg)" }}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <MiniInput label="Label" value={s.label} onChange={(v) => setStats((p) => p.map((x, i) => (i === idx ? { ...x, label: v } : x)))} />
                  <MiniInput label="Detail" value={s.detail} onChange={(v) => setStats((p) => p.map((x, i) => (i === idx ? { ...x, detail: v } : x)))} />
                </div>
              </div>
            ))}
          </div>
          <SaveBtn
            saving={saving}
            label="Save Metrics"
            onClick={() =>
              saveContent(
                {
                  stats: stats.map(({ bgTint: _t, ...rest }) => {
                    void _t;
                    return rest;
                  }),
                },
                "Metrics ledger"
              )
            }
          />
        </div>
      )}

      {/* EDUCATION & EXPERIENCE */}
      {section === "education" && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() =>
                setEducation((p) => [
                  {
                    id: `edu-${Date.now()}`,
                    period: "2026",
                    degree: "New Role or Degree",
                    institution: "Institution Name",
                    score: "Score / Status",
                    highlight: "Brief summary of your work or academic milestone.",
                    kind: "education",
                    color: "#1D4ED8",
                    bgTint: "rgba(29,78,216,0.12)",
                  },
                  ...p,
                ])
              }
              className="btn-tactile cursor-pointer inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold"
              style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--surface)" }}
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add Entry</span>
            </button>
          </div>
          {education.map((edu) => (
            <div key={edu.id} className="pro-card rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold">{edu.degree}</span>
                <button
                  type="button"
                  onClick={() => setEducation((p) => p.filter((x) => x.id !== edu.id))}
                  aria-label="Remove entry"
                  className="btn-tactile cursor-pointer text-red-500 p-1 rounded-lg hover:bg-red-500/10"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                <MiniInput label="Period" value={edu.period} onChange={(v) => setEducation((p) => p.map((x) => (x.id === edu.id ? { ...x, period: v } : x)))} />
                <MiniInput label="Degree / Title" value={edu.degree} onChange={(v) => setEducation((p) => p.map((x) => (x.id === edu.id ? { ...x, degree: v } : x)))} />
                <MiniInput label="Institution" value={edu.institution} onChange={(v) => setEducation((p) => p.map((x) => (x.id === edu.id ? { ...x, institution: v } : x)))} />
                <MiniInput label="Score / Badge" value={edu.score} onChange={(v) => setEducation((p) => p.map((x) => (x.id === edu.id ? { ...x, score: v } : x)))} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 items-end">
                <div className="sm:col-span-2">
                  <MiniInput label="Highlight" value={edu.highlight} onChange={(v) => setEducation((p) => p.map((x) => (x.id === edu.id ? { ...x, highlight: v } : x)))} />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold uppercase mb-1" style={{ color: "var(--fg-subtle)" }}>
                    Type
                  </label>
                  <select
                    value={edu.kind}
                    onChange={(e) => setEducation((p) => p.map((x) => (x.id === edu.id ? { ...x, kind: e.target.value as EducationItem["kind"] } : x)))}
                    className="w-full rounded-lg border px-2.5 py-2 text-xs outline-none"
                    style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg)" }}
                  >
                    <option value="education">Education</option>
                    <option value="internship">Internship</option>
                    <option value="creator">Creator</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-semibold uppercase mb-1" style={{ color: "var(--fg-subtle)" }}>
                    Color
                  </label>
                  <input
                    type="color"
                    value={edu.color}
                    onChange={(e) => setEducation((p) => p.map((x) => (x.id === edu.id ? { ...x, color: e.target.value } : x)))}
                    className="w-full h-[34px] rounded-lg border cursor-pointer p-0.5"
                    style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg)" }}
                  />
                </div>
              </div>
            </div>
          ))}
          <SaveBtn
            saving={saving}
            label="Save Education & Experience"
            onClick={() =>
              saveContent(
                {
                  education: education.map(({ bgTint: _t, ...rest }) => {
                    void _t;
                    return rest;
                  }),
                },
                "Education timeline"
              )
            }
          />
        </div>
      )}

      {/* CERTIFICATIONS & ACHIEVEMENTS */}
      {section === "certs" && (
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold">Certifications</h3>
            <button
              type="button"
              onClick={() =>
                setCerts((p) => [
                  {
                    id: `cert-${Date.now()}`,
                    title: "New Certificate",
                    issuer: "Issuing Organization",
                    date: "2026",
                    category: "ai-data",
                    featured: false,
                    color: "#1D4ED8",
                    bgTint: "rgba(29,78,216,0.12)",
                  },
                  ...p,
                ])
              }
              className="btn-tactile cursor-pointer inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold"
              style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--surface)" }}
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add Certificate</span>
            </button>
          </div>
          <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
            {certs.map((c) => (
              <div key={c.id} className="pro-card rounded-xl p-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2 items-end">
                <div className="sm:col-span-4">
                  <MiniInput label="Title" value={c.title} onChange={(v) => setCerts((p) => p.map((x) => (x.id === c.id ? { ...x, title: v } : x)))} />
                </div>
                <div className="sm:col-span-3">
                  <MiniInput label="Issuer" value={c.issuer} onChange={(v) => setCerts((p) => p.map((x) => (x.id === c.id ? { ...x, issuer: v } : x)))} />
                </div>
                <div className="sm:col-span-2">
                  <MiniInput label="Date" value={c.date} onChange={(v) => setCerts((p) => p.map((x) => (x.id === c.id ? { ...x, date: v } : x)))} />
                </div>
                <div className="sm:col-span-2">
                  <MiniInput label="Cred ID" value={c.credentialId || ""} onChange={(v) => setCerts((p) => p.map((x) => (x.id === c.id ? { ...x, credentialId: v || undefined } : x)))} />
                </div>
                <div className="sm:col-span-1 flex items-center justify-end gap-1 pb-1">
                  <input
                    type="checkbox"
                    title="Show on home page"
                    checked={Boolean(c.featured)}
                    onChange={(e) => setCerts((p) => p.map((x) => (x.id === c.id ? { ...x, featured: e.target.checked } : x)))}
                    className="accent-[var(--accent)] cursor-pointer"
                  />
                  <button
                    type="button"
                    onClick={() => setCerts((p) => p.filter((x) => x.id !== c.id))}
                    aria-label="Delete certificate"
                    className="cursor-pointer text-red-500 p-1 rounded hover:bg-red-500/10"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-2.5 pt-2 border-t" style={{ borderColor: "var(--border)" }}>
            <h3 className="text-sm font-bold">Achievements</h3>
            {achievements.map((a, idx) => (
              <div key={`${a.title}-${idx}`} className="pro-card rounded-xl p-3.5 grid grid-cols-1 sm:grid-cols-12 gap-2">
                <div className="sm:col-span-3">
                  <MiniInput label="Title" value={a.title} onChange={(v) => setAchievements((p) => p.map((x, i) => (i === idx ? { ...x, title: v } : x)))} />
                </div>
                <div className="sm:col-span-3">
                  <MiniInput label="Subtitle" value={a.subtitle} onChange={(v) => setAchievements((p) => p.map((x, i) => (i === idx ? { ...x, subtitle: v } : x)))} />
                </div>
                <div className="sm:col-span-6">
                  <MiniInput label="Detail" value={a.detail} onChange={(v) => setAchievements((p) => p.map((x, i) => (i === idx ? { ...x, detail: v } : x)))} />
                </div>
              </div>
            ))}
          </div>

          <SaveBtn
            saving={saving}
            label="Save Certs & Achievements"
            onClick={() =>
              saveContent(
                {
                  certifications: certs.map(({ bgTint: _t, ...rest }) => {
                    void _t;
                    return rest;
                  }),
                  achievements: achievements.map(({ bgTint: _t, ...rest }) => {
                    void _t;
                    return rest;
                  }),
                },
                "Certifications & achievements"
              )
            }
          />
        </div>
      )}

      {/* PROJECTS */}
      {section === "projects" && (
        <div className="space-y-4">
          {projects.map((proj) => (
            <div key={proj.slug} className="pro-card rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold">
                  {proj.index} · {proj.title}
                </span>
                <span className="tabular-mono text-[10px]" style={{ color: "var(--fg-subtle)" }}>
                  /work/{proj.slug}
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                <MiniInput label="Title" value={proj.title} onChange={(v) => setProjects((p) => p.map((x) => (x.slug === proj.slug ? { ...x, title: v } : x)))} />
                <MiniInput label="Subtitle" value={proj.subtitle} onChange={(v) => setProjects((p) => p.map((x) => (x.slug === proj.slug ? { ...x, subtitle: v } : x)))} />
                <MiniInput label="Badge" value={proj.badge} onChange={(v) => setProjects((p) => p.map((x) => (x.slug === proj.slug ? { ...x, badge: v } : x)))} />
                <MiniInput label="Year" value={proj.year} onChange={(v) => setProjects((p) => p.map((x) => (x.slug === proj.slug ? { ...x, year: v } : x)))} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div className="sm:col-span-2">
                  <MiniInput label="Summary" value={proj.summary} onChange={(v) => setProjects((p) => p.map((x) => (x.slug === proj.slug ? { ...x, summary: v } : x)))} />
                </div>
                <MiniInput
                  label="Stack (comma separated)"
                  value={proj.stack.join(", ")}
                  onChange={(v) =>
                    setProjects((p) =>
                      p.map((x) =>
                        x.slug === proj.slug
                          ? { ...x, stack: v.split(",").map((s) => s.trim()).filter(Boolean) }
                          : x
                      )
                    )
                  }
                />
              </div>
            </div>
          ))}
          <SaveBtn
            saving={saving}
            label="Save Projects"
            onClick={() =>
              saveContent(
                {
                  projects: projects.map(({ accentTint: _t, ...rest }) => {
                    void _t;
                    return rest;
                  }),
                },
                "Projects"
              )
            }
          />
        </div>
      )}
    </section>
  );
}

function MiniInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className="block text-[10px] font-semibold uppercase mb-1" style={{ color: "var(--fg-subtle)" }}>
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border px-2.5 py-2 text-xs outline-none focus:border-[var(--accent)]"
        style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg)" }}
      />
    </div>
  );
}

function SaveBtn({
  saving,
  label,
  onClick,
}: {
  saving: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      disabled={saving}
      onClick={onClick}
      className="btn-tactile btn-primary cursor-pointer inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold disabled:opacity-60"
    >
      {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
      <span>{label}</span>
    </button>
  );
}
