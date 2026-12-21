"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Database,
  LogOut,
  Mail,
  Plus,
  Save,
  Share2,
  Trash2,
  Upload,
  User,
  Wrench,
  X,
  AlertTriangle,
  Loader2,
  ExternalLink,
  Layers,
  RefreshCw,
} from "lucide-react";
import type {
  DynamicProfile,
  DynamicSocialItem,
  ExtendedSocialKind,
  InboxMessage,
  PortfolioState,
  StorageBackend,
} from "@/lib/store";
import type { CreatorChannel, CreatorVideoItem, SkillCategory } from "@/data/portfolio";
import { SocialIcon, YouTubeIcon } from "@/components/ui/BrandIcons";
import { ContentEditors } from "@/components/admin/ContentEditors";
import { cn } from "@/lib/utils";

type TabId = "messages" | "profile" | "socials" | "skills" | "videos" | "content";

const SOCIAL_KIND_OPTIONS: { kind: ExtendedSocialKind; label: string; color: string }[] = [
  { kind: "linkedin", label: "LinkedIn", color: "#0A66C2" },
  { kind: "youtube", label: "YouTube", color: "#EF4444" },
  { kind: "instagram", label: "Instagram", color: "#E11D48" },
  { kind: "github", label: "GitHub", color: "#18181B" },
  { kind: "twitter", label: "X / Twitter", color: "#09090B" },
  { kind: "whatsapp", label: "WhatsApp", color: "#16A34A" },
  { kind: "email", label: "Email", color: "#2563EB" },
  { kind: "globe", label: "Website", color: "#7C3AED" },
];

const SKILL_ICON_OPTIONS: { key: SkillCategory["iconKey"]; label: string }[] = [
  { key: "code", label: "Code" },
  { key: "layout", label: "UI / Layout" },
  { key: "brain", label: "AI / Data" },
  { key: "wrench", label: "Tools" },
  { key: "video", label: "Media" },
  { key: "users", label: "Soft Skills" },
];

async function compressImageToWebP(file: File): Promise<string> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read file."));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error("Invalid image file."));
    el.src = dataUrl;
  });

  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas unavailable.");

  const minSide = Math.min(img.width, img.height);
  const sx = (img.width - minSide) / 2;
  const sy = (img.height - minSide) / 2;
  ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);

  return canvas.toDataURL("image/webp", 0.88);
}

function previewYtId(input: string): string | null {
  const t = input.trim();
  if (/^[A-Za-z0-9_-]{11}$/.test(t)) return t;
  try {
    const u = new URL(t);
    if (u.hostname.includes("youtu.be")) {
      const id = u.pathname.replace(/^\//, "").slice(0, 11);
      return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
    }
    const v = u.searchParams.get("v");
    if (v && /^[A-Za-z0-9_-]{11}$/.test(v)) return v;
    const m = u.pathname.match(/\/(?:embed|shorts|live)\/([A-Za-z0-9_-]{11})/);
    return m ? m[1] : null;
  } catch {
    return null;
  }
}

export function AdminDashboard({
  initialState,
  backend: initialBackend,
  initialDbConnected = true,
  initialDbPingMs = null,
}: {
  initialState: PortfolioState;
  backend: StorageBackend;
  initialDbConnected?: boolean;
  initialDbPingMs?: number | null;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<TabId>("messages");
  const [saving, setSaving] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [backend, setBackend] = useState<StorageBackend>(initialBackend);
  const [dbConnected, setDbConnected] = useState<boolean>(initialDbConnected);
  const [dbPingMs, setDbPingMs] = useState<number | null>(initialDbPingMs);
  const [toast, setToast] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  const [messages, setMessages] = useState<InboxMessage[]>(initialState.messages);
  const [profile, setProfile] = useState<DynamicProfile>(initialState.profile);
  const [languagesText, setLanguagesText] = useState(initialState.profile.languages.join(", "));
  const [socials, setSocials] = useState<DynamicSocialItem[]>(initialState.socials);
  const [skills, setSkills] = useState<SkillCategory[]>(initialState.skills);
  const [newSkillDraft, setNewSkillDraft] = useState<Record<string, string>>({});
  const [channels, setChannels] = useState<CreatorChannel[]>(initialState.channels);
  const [videos, setVideos] = useState<CreatorVideoItem[]>(initialState.videos);
  const [videoUrlDraft, setVideoUrlDraft] = useState("");
  const [videoTitleDraft, setVideoTitleDraft] = useState("");
  const [videoChannelDraft, setVideoChannelDraft] =
    useState<"basava-career-edu" | "basava-tech">("basava-career-edu");
  const [cmsState, setCmsState] = useState({
    stats: initialState.stats,
    education: initialState.education,
    certifications: initialState.certifications,
    achievements: initialState.achievements,
    projects: initialState.projects,
  });

  const unreadCount = messages.filter((m) => !m.read).length;

  const showToast = (kind: "ok" | "err", text: string) => {
    setToast({ kind, text });
    setTimeout(() => setToast(null), kind === "err" ? 5000 : 3200);
  };

  const refreshInbox = async () => {
    setRefreshing(true);
    try {
      const res = await fetch("/api/admin/state", { cache: "no-store" });
      const data = (await res.json()) as {
        ok?: boolean;
        backend?: StorageBackend;
        dbConnected?: boolean;
        dbPingMs?: number | null;
        state?: PortfolioState;
      };
      if (!res.ok || !data.ok || !data.state) {
        showToast("err", "Could not refresh state from database.");
      } else {
        setBackend(data.backend || backend);
        setDbConnected(Boolean(data.dbConnected));
        setDbPingMs(data.dbPingMs ?? null);
        setMessages(data.state.messages);
        showToast("ok", "Synced live state from database.");
      }
    } catch {
      showToast("err", "Network error syncing database.");
    } finally {
      setRefreshing(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      showToast("err", "Please pick an image file (JPG, PNG, or WebP).");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      showToast("err", "Image must be under 8 MB.");
      return;
    }
    try {
      const compressed = await compressImageToWebP(file);
      setProfile((p) => ({ ...p, portrait: compressed }));
      showToast("ok", "Photo compressed to 512×512 WebP. Click Save Profile to publish.");
    } catch {
      showToast("err", "Failed to process image.");
    }
  };

  const saveProfile = async () => {
    setSaving(true);
    try {
      const languages = languagesText
        .split(",")
        .map((x) => x.trim())
        .filter(Boolean);
      const res = await fetch("/api/admin/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...profile, languages }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; profile?: DynamicProfile };
      if (!res.ok || !data.ok) {
        showToast("err", data.error || "Could not save profile.");
      } else {
        if (data.profile) setProfile(data.profile);
        showToast("ok", "Saved — live on your website now.");
        router.refresh();
      }
    } catch {
      showToast("err", "Network error saving profile.");
    } finally {
      setSaving(false);
    }
  };

  const saveSocials = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/socials", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          socials: socials.map(({ id, label, handle, href, kind, color }) => ({
            id,
            label,
            handle,
            href,
            kind,
            color,
          })),
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        socials?: DynamicSocialItem[];
      };
      if (!res.ok || !data.ok) {
        showToast("err", data.error || "Could not save social buttons.");
      } else {
        if (data.socials) setSocials(data.socials);
        showToast("ok", "Saved — live on your website now.");
        router.refresh();
      }
    } catch {
      showToast("err", "Network error saving social buttons.");
    } finally {
      setSaving(false);
    }
  };

  const addSocial = () => {
    setSocials((prev) => [
      ...prev,
      {
        id: `soc-${Date.now()}`,
        label: "GitHub",
        handle: "@username",
        href: "https://github.com/",
        kind: "github",
        color: "#18181B",
        bgTint: "rgba(24,24,27,0.1)",
      },
    ]);
  };

  const moveSocial = (idx: number, dir: -1 | 1) => {
    setSocials((prev) => {
      const target = idx + dir;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      [copy[idx], copy[target]] = [copy[target], copy[idx]];
      return copy;
    });
  };

  const saveSkills = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/skills", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          skills: skills.map(({ id, title, subtitle, iconKey, color, items }) => ({
            id,
            title,
            subtitle,
            iconKey,
            color,
            items,
          })),
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; skills?: SkillCategory[] };
      if (!res.ok || !data.ok) {
        showToast("err", data.error || "Could not save skills.");
      } else {
        if (data.skills) setSkills(data.skills);
        showToast("ok", "Saved — live on your website now.");
        router.refresh();
      }
    } catch {
      showToast("err", "Network error saving skills.");
    } finally {
      setSaving(false);
    }
  };

  const addSkillCategory = () => {
    setSkills((prev) => [
      ...prev,
      {
        id: `sk-${Date.now()}`,
        title: "New Skill Group",
        subtitle: "Short description",
        iconKey: "code",
        color: "#2563EB",
        bgTint: "rgba(37, 99, 235, 0.1)",
        items: ["New Skill"],
      },
    ]);
  };

  const addSkillTag = (catId: string) => {
    const val = (newSkillDraft[catId] || "").trim();
    if (!val) return;
    setSkills((prev) =>
      prev.map((c) => (c.id === catId ? { ...c, items: [...c.items, val] } : c))
    );
    setNewSkillDraft((d) => ({ ...d, [catId]: "" }));
  };

  const saveVideos = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/videos", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          videos: videos.map((v) => ({
            urlOrId: v.youtubeId,
            title: v.title,
            channelId: v.channelId,
            customThumbnail: v.thumbnail.startsWith("/") ? v.thumbnail : undefined,
          })),
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string; videos?: CreatorVideoItem[] };
      if (!res.ok || !data.ok) {
        showToast("err", data.error || "Could not save videos.");
      } else {
        if (data.videos) setVideos(data.videos);
        showToast("ok", "Saved — live on your website now.");
        router.refresh();
      }
    } catch {
      showToast("err", "Network error saving videos.");
    } finally {
      setSaving(false);
    }
  };

  const addVideo = () => {
    const ytId = previewYtId(videoUrlDraft);
    if (!ytId) {
      showToast("err", "Paste a valid YouTube link or 11-character video ID.");
      return;
    }
    const title = videoTitleDraft.trim() || "YouTube Video";
    setVideos((prev) => [
      {
        id: ytId,
        youtubeId: ytId,
        title,
        thumbnail: `https://i.ytimg.com/vi/${ytId}/maxresdefault.jpg`,
        externalUrl: `https://youtu.be/${ytId}`,
        channelId: videoChannelDraft,
        channelName:
          videoChannelDraft === "basava-tech" ? "Basava Tech" : "Basava Career Edu",
      },
      ...prev.filter((v) => v.youtubeId !== ytId),
    ]);
    setVideoUrlDraft("");
    setVideoTitleDraft("");
  };

  const toggleRead = async (id: string, read: boolean) => {
    const res = await fetch(`/api/admin/messages/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ read }),
    });
    const data = (await res.json()) as { ok?: boolean; messages?: InboxMessage[] };
    if (res.ok && data.messages) {
      setMessages(data.messages);
    }
  };

  const deleteMessage = async (id: string) => {
    const res = await fetch(`/api/admin/messages/${id}`, { method: "DELETE" });
    const data = (await res.json()) as { ok?: boolean; messages?: InboxMessage[] };
    if (res.ok && data.messages) {
      setMessages(data.messages);
      showToast("ok", "Message deleted.");
    }
  };

  const moveSkill = (idx: number, dir: -1 | 1) => {
    setSkills((prev) => {
      const target = idx + dir;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      [copy[idx], copy[target]] = [copy[target], copy[idx]];
      return copy;
    });
  };

  const moveVideo = (idx: number, dir: -1 | 1) => {
    setVideos((prev) => {
      const target = idx + dir;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      [copy[idx], copy[target]] = [copy[target], copy[idx]];
      return copy;
    });
  };

  const TABS: { id: TabId; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: "messages", label: "Messages", icon: <Mail className="w-4 h-4" />, badge: unreadCount },
    { id: "profile", label: "Profile & Photo", icon: <User className="w-4 h-4" /> },
    { id: "socials", label: "Social Buttons", icon: <Share2 className="w-4 h-4" /> },
    { id: "skills", label: "Skills", icon: <Wrench className="w-4 h-4" /> },
    { id: "videos", label: "YouTube Videos", icon: <YouTubeIcon className="w-4 h-4" /> },
    { id: "content", label: "Site Content", icon: <Layers className="w-4 h-4" /> },
  ];

  return (
    <div className="page-enter mx-auto max-w-6xl px-4 sm:px-6 pt-10 pb-16 space-y-8">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b" style={{ borderColor: "var(--border)" }}>
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Admin Dashboard
            </h1>
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
              style={{
                backgroundColor:
                  backend === "ephemeral-memory" || !dbConnected
                    ? "rgba(245, 158, 11, 0.14)"
                    : "rgba(16, 185, 129, 0.12)",
                color: backend === "ephemeral-memory" || !dbConnected ? "#D97706" : "#059669",
              }}
            >
              <Database className="w-3 h-3" aria-hidden="true" />
              <span>
                {backend === "upstash-kv"
                  ? dbConnected
                    ? `Live Database${dbPingMs !== null ? ` · ${dbPingMs}ms` : ""}`
                    : "Database Offline"
                  : backend === "local-file"
                  ? "Local Persistent"
                  : "Memory Mode"}
              </span>
            </span>
          </div>
          <p className="text-sm mt-1" style={{ color: "var(--fg-muted)" }}>
            Every change you save updates your live website immediately.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-tactile inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold"
            style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--surface)" }}
          >
            <span>View Live Site</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <button
            type="button"
            disabled={refreshing}
            onClick={refreshInbox}
            className="btn-tactile cursor-pointer inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold disabled:opacity-60"
            style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--surface)" }}
          >
            <RefreshCw className={cn("w-3.5 h-3.5", refreshing && "animate-spin")} aria-hidden="true" />
            <span>Sync</span>
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="btn-tactile cursor-pointer inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold"
            style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--surface)" }}
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Sign out</span>
          </button>
        </div>
      </header>

      {backend === "ephemeral-memory" && (
        <div
          className="rounded-xl border px-4 py-3 text-xs flex items-start gap-2.5"
          style={{
            borderColor: "rgba(245, 158, 11, 0.4)",
            backgroundColor: "rgba(245, 158, 11, 0.08)",
            color: "#B45309",
          }}
        >
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>
            Connect an <strong>Upstash Redis / Vercel KV</strong> store in Vercel Storage (`KV_REST_API_URL` &amp; `KV_REST_API_TOKEN`) so edits and messages persist permanently across serverless restarts.
          </span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {TABS.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={cn(
                "btn-tactile cursor-pointer inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold"
              )}
              style={{
                borderColor: active ? "var(--accent)" : "var(--border)",
                backgroundColor: active ? "var(--accent)" : "var(--surface)",
                color: active ? "#ffffff" : "var(--fg-muted)",
              }}
            >
              {t.icon}
              <span>{t.label}</span>
              {typeof t.badge === "number" && t.badge > 0 && (
                <span
                  className="rounded-full px-1.5 py-0.5 text-[10px] font-bold leading-none"
                  style={{
                    backgroundColor: active ? "#ffffff" : "#EF4444",
                    color: active ? "var(--accent)" : "#ffffff",
                  }}
                >
                  {t.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* MESSAGES TAB */}
      {tab === "messages" && (
        <section className="space-y-4">
          {messages.length === 0 ? (
            <div className="pro-card rounded-2xl p-12 text-center space-y-2">
              <Mail className="w-8 h-8 mx-auto opacity-30" aria-hidden="true" />
              <p className="text-sm font-semibold">Inbox is empty</p>
              <p className="text-xs" style={{ color: "var(--fg-muted)" }}>
                Messages submitted on your /contact page appear here automatically.
              </p>
            </div>
          ) : (
            messages.map((msg) => (
              <article
                key={msg.id}
                className="pro-card rounded-2xl p-5 space-y-3"
                style={{
                  borderColor: !msg.read ? "var(--accent)" : "var(--border)",
                }}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold">{msg.name}</span>
                      {!msg.read && (
                        <span
                          className="rounded-full px-2 py-0.5 text-[10px] font-bold text-white"
                          style={{ backgroundColor: "var(--accent)" }}
                        >
                          NEW
                        </span>
                      )}
                      <span
                        className="rounded-md border px-2 py-0.5 text-[10px] uppercase font-medium"
                        style={{ borderColor: "var(--border)", color: "var(--fg-subtle)" }}
                      >
                        {msg.intent}
                      </span>
                    </div>
                    <a
                      href={`mailto:${msg.email}`}
                      className="text-xs hover:underline"
                      style={{ color: "var(--accent)" }}
                    >
                      {msg.email}
                    </a>
                    <span className="text-[11px] ml-2" style={{ color: "var(--fg-subtle)" }}>
                      {new Date(msg.createdAt).toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleRead(msg.id, !msg.read)}
                      className="btn-tactile cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-medium"
                      style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-subtle)" }}
                    >
                      {msg.read ? "Mark unread" : "Mark read"}
                    </button>
                    <a
                      href={`mailto:${msg.email}?subject=Re:%20Portfolio%20Message`}
                      className="btn-tactile rounded-lg border px-2.5 py-1 text-xs font-medium inline-flex items-center gap-1"
                      style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--surface)" }}
                    >
                      <span>Reply</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => deleteMessage(msg.id)}
                      aria-label="Delete message"
                      className="btn-tactile cursor-pointer rounded-lg border p-1.5 text-red-500 hover:bg-red-500/10"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <p className="text-sm whitespace-pre-wrap leading-relaxed" style={{ color: "var(--fg-muted)" }}>
                  {msg.message}
                </p>
              </article>
            ))
          )}
        </section>
      )}

      {/* PROFILE & PHOTO TAB */}
      {tab === "profile" && (
        <section className="pro-card rounded-2xl p-6 md:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-6 pb-6 border-b" style={{ borderColor: "var(--border)" }}>
            <div className="w-24 h-24 rounded-full overflow-hidden border-2 shrink-0" style={{ borderColor: "var(--border-strong)" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.portrait} alt={profile.fullName} className="w-full h-full object-cover" />
            </div>
            <div className="space-y-2">
              <h2 className="text-sm font-bold">Profile Photo</h2>
              <p className="text-xs" style={{ color: "var(--fg-muted)" }}>
                Upload any JPG, PNG, or WebP. Automatically cropped to a crisp 512×512 WebP avatar.
              </p>
              <label className="btn-tactile cursor-pointer inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold" style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-subtle)" }}>
                <Upload className="w-3.5 h-3.5" style={{ color: "var(--accent)" }} aria-hidden="true" />
                <span>Choose new photo</span>
                <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Field label="Full Name" value={profile.fullName} onChange={(v) => setProfile((p) => ({ ...p, fullName: v }))} />
            <Field label="First Name" value={profile.firstName} onChange={(v) => setProfile((p) => ({ ...p, firstName: v }))} />
            <Field label="Last Name" value={profile.lastName} onChange={(v) => setProfile((p) => ({ ...p, lastName: v }))} />
          </div>

          <Field label="Headline" value={profile.headline} onChange={(v) => setProfile((p) => ({ ...p, headline: v }))} />
          <div>
            <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--fg-muted)" }}>
              Bio
            </label>
            <textarea
              rows={3}
              value={profile.bio}
              onChange={(e) => setProfile((p) => ({ ...p, bio: e.target.value }))}
              className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
              style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg)" }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Email" value={profile.email} onChange={(v) => setProfile((p) => ({ ...p, email: v }))} />
            <Field label="Phone" value={profile.phone} onChange={(v) => setProfile((p) => ({ ...p, phone: v }))} />
            <Field label="Full Location" value={profile.location} onChange={(v) => setProfile((p) => ({ ...p, location: v }))} />
            <Field label="Short Location" value={profile.shortLocation} onChange={(v) => setProfile((p) => ({ ...p, shortLocation: v }))} />
            <Field label="Availability Badge" value={profile.availability} onChange={(v) => setProfile((p) => ({ ...p, availability: v }))} />
            <Field label="Languages (comma separated)" value={languagesText} onChange={setLanguagesText} />
          </div>

          <button
            type="button"
            disabled={saving}
            onClick={saveProfile}
            className="btn-tactile btn-primary cursor-pointer inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold disabled:opacity-60"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>Save Profile &amp; Photo</span>
          </button>
        </section>
      )}

      {/* SOCIAL BUTTONS TAB */}
      {tab === "socials" && (
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm" style={{ color: "var(--fg-muted)" }}>
              Add, edit, reorder, or remove social media buttons shown across Home, Contact, and Footer.
            </p>
            <button
              type="button"
              onClick={addSocial}
              className="btn-tactile cursor-pointer inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold shrink-0"
              style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--surface)" }}
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add Button</span>
            </button>
          </div>

          <div className="space-y-3">
            {socials.map((s, idx) => (
              <div key={s.id} className="pro-card rounded-2xl p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2">
                    <span
                      className="w-8 h-8 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: s.bgTint, color: s.color }}
                    >
                      <SocialIcon kind={s.kind} className="w-4 h-4" />
                    </span>
                    <span className="text-sm font-bold">{s.label || "Social Link"}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button type="button" onClick={() => moveSocial(idx, -1)} aria-label="Move up" className="btn-tactile cursor-pointer rounded-lg border p-1.5" style={{ borderColor: "var(--border)" }}>
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button type="button" onClick={() => moveSocial(idx, 1)} aria-label="Move down" className="btn-tactile cursor-pointer rounded-lg border p-1.5" style={{ borderColor: "var(--border)" }}>
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSocials((prev) => prev.filter((item) => item.id !== s.id))}
                      aria-label="Remove button"
                      className="btn-tactile cursor-pointer rounded-lg border p-1.5 text-red-500 hover:bg-red-500/10"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  <div>
                    <label className="block text-[10px] font-semibold uppercase mb-1" style={{ color: "var(--fg-subtle)" }}>
                      Icon
                    </label>
                    <select
                      value={s.kind}
                      onChange={(e) => {
                        const kind = e.target.value as ExtendedSocialKind;
                        const preset = SOCIAL_KIND_OPTIONS.find((o) => o.kind === kind);
                        setSocials((prev) =>
                          prev.map((item) =>
                            item.id === s.id
                              ? { ...item, kind, color: preset?.color || item.color }
                              : item
                          )
                        );
                      }}
                      className="w-full rounded-lg border px-2.5 py-2 text-xs outline-none"
                      style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg)" }}
                    >
                      {SOCIAL_KIND_OPTIONS.map((o) => (
                        <option key={o.kind} value={o.kind}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <Field
                    label="Label"
                    compact
                    value={s.label}
                    onChange={(v) => setSocials((prev) => prev.map((it) => (it.id === s.id ? { ...it, label: v } : it)))}
                  />
                  <Field
                    label="Handle"
                    compact
                    value={s.handle}
                    onChange={(v) => setSocials((prev) => prev.map((it) => (it.id === s.id ? { ...it, handle: v } : it)))}
                  />
                  <Field
                    label="URL (https://...)"
                    compact
                    value={s.href}
                    onChange={(v) => setSocials((prev) => prev.map((it) => (it.id === s.id ? { ...it, href: v } : it)))}
                  />
                  <div>
                    <label className="block text-[10px] font-semibold uppercase mb-1" style={{ color: "var(--fg-subtle)" }}>
                      Accent Color
                    </label>
                    <input
                      type="color"
                      value={s.color}
                      onChange={(e) => setSocials((prev) => prev.map((it) => (it.id === s.id ? { ...it, color: e.target.value } : it)))}
                      className="w-full h-[34px] rounded-lg border cursor-pointer p-0.5"
                      style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg)" }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            disabled={saving}
            onClick={saveSocials}
            className="btn-tactile btn-primary cursor-pointer inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold disabled:opacity-60"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>Save Social Buttons</span>
          </button>
        </section>
      )}

      {/* SKILLS TAB */}
      {tab === "skills" && (
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm" style={{ color: "var(--fg-muted)" }}>
              Manage skill groups and tags displayed on /about and /resume.
            </p>
            <button
              type="button"
              onClick={addSkillCategory}
              className="btn-tactile cursor-pointer inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold shrink-0"
              style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--surface)" }}
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add Group</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {skills.map((cat, catIdx) => (
              <div key={cat.id} className="pro-card rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <input
                    value={cat.title}
                    onChange={(e) => setSkills((prev) => prev.map((c) => (c.id === cat.id ? { ...c, title: e.target.value } : c)))}
                    className="font-bold text-sm bg-transparent border-b outline-none focus:border-[var(--accent)] min-w-0 flex-1"
                    style={{ borderColor: "var(--border)" }}
                  />
                  <div className="flex items-center gap-1 shrink-0">
                    <button type="button" onClick={() => moveSkill(catIdx, -1)} aria-label="Move group up" className="btn-tactile cursor-pointer rounded border p-1" style={{ borderColor: "var(--border)" }}>
                      <ArrowUp className="w-3 h-3" />
                    </button>
                    <button type="button" onClick={() => moveSkill(catIdx, 1)} aria-label="Move group down" className="btn-tactile cursor-pointer rounded border p-1" style={{ borderColor: "var(--border)" }}>
                      <ArrowDown className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSkills((prev) => prev.filter((c) => c.id !== cat.id))}
                      aria-label="Delete group"
                      className="btn-tactile cursor-pointer text-red-500 p-1 rounded-lg hover:bg-red-500/10"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-2">
                  <input
                    value={cat.subtitle}
                    onChange={(e) => setSkills((prev) => prev.map((c) => (c.id === cat.id ? { ...c, subtitle: e.target.value } : c)))}
                    placeholder="Subtitle"
                    className="col-span-2 rounded-lg border px-2.5 py-1.5 text-xs outline-none"
                    style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg)" }}
                  />
                  <select
                    value={cat.iconKey}
                    onChange={(e) => setSkills((prev) => prev.map((c) => (c.id === cat.id ? { ...c, iconKey: e.target.value as SkillCategory["iconKey"] } : c)))}
                    className="rounded-lg border px-2 py-1.5 text-xs outline-none"
                    style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg)" }}
                  >
                    {SKILL_ICON_OPTIONS.map((o) => (
                      <option key={o.key} value={o.key}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                  <input
                    type="color"
                    aria-label="Skill group accent color"
                    value={cat.color}
                    onChange={(e) => setSkills((prev) => prev.map((c) => (c.id === cat.id ? { ...c, color: e.target.value } : c)))}
                    className="w-full h-[32px] rounded-lg border cursor-pointer p-0.5"
                    style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg)" }}
                  />
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {cat.items.map((item, idx) => (
                    <span
                      key={`${item}-${idx}`}
                      className="inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium"
                      style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-subtle)" }}
                    >
                      <span>{item}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setSkills((prev) =>
                            prev.map((c) =>
                              c.id === cat.id
                                ? { ...c, items: c.items.filter((_, i) => i !== idx) }
                                : c
                            )
                          )
                        }
                        aria-label={`Remove ${item}`}
                        className="cursor-pointer opacity-50 hover:opacity-100"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>

                <div className="flex gap-2">
                  <input
                    value={newSkillDraft[cat.id] || ""}
                    onChange={(e) => setNewSkillDraft((d) => ({ ...d, [cat.id]: e.target.value }))}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addSkillTag(cat.id);
                      }
                    }}
                    placeholder="Add skill & press Enter"
                    className="flex-1 rounded-lg border px-2.5 py-1.5 text-xs outline-none"
                    style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg)" }}
                  />
                  <button
                    type="button"
                    onClick={() => addSkillTag(cat.id)}
                    className="btn-tactile cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold"
                    style={{ borderColor: "var(--border-strong)" }}
                  >
                    Add
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            disabled={saving}
            onClick={saveSkills}
            className="btn-tactile btn-primary cursor-pointer inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold disabled:opacity-60"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>Save Skills</span>
          </button>
        </section>
      )}

      {/* YOUTUBE VIDEOS TAB */}
      {tab === "videos" && (
        <section className="space-y-6">
          <div className="pro-card rounded-2xl p-5 space-y-4">
            <h2 className="text-sm font-bold">Add YouTube Video</h2>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <input
                value={videoUrlDraft}
                onChange={(e) => setVideoUrlDraft(e.target.value)}
                placeholder="https://youtu.be/... or ID"
                className="sm:col-span-2 rounded-xl border px-3 py-2 text-xs outline-none"
                style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg)" }}
              />
              <input
                value={videoTitleDraft}
                onChange={(e) => setVideoTitleDraft(e.target.value)}
                placeholder="Video title"
                className="rounded-xl border px-3 py-2 text-xs outline-none"
                style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg)" }}
              />
              <div className="flex gap-2">
                <select
                  value={videoChannelDraft}
                  onChange={(e) =>
                    setVideoChannelDraft(
                      e.target.value as "basava-career-edu" | "basava-tech"
                    )
                  }
                  className="flex-1 rounded-xl border px-2 py-2 text-xs outline-none"
                  style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg)" }}
                >
                  {channels.map((ch) => (
                    <option key={ch.id} value={ch.id}>
                      {ch.name}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={addVideo}
                  className="btn-tactile cursor-pointer rounded-xl px-3.5 py-2 text-xs font-semibold text-white"
                  style={{ backgroundColor: "var(--accent)" }}
                >
                  Add
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {videos.map((v, vIdx) => (
              <div key={v.id} className="pro-card rounded-2xl overflow-hidden flex flex-col">
                <div className="aspect-video w-full bg-black overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={v.thumbnail} alt={v.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-3.5 space-y-2.5">
                  <input
                    value={v.title}
                    onChange={(e) =>
                      setVideos((prev) =>
                        prev.map((it) => (it.id === v.id ? { ...it, title: e.target.value } : it))
                      )
                    }
                    className="w-full rounded-lg border px-2.5 py-1.5 text-xs font-semibold outline-none focus:border-[var(--accent)]"
                    style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)" }}
                  />
                  <div className="flex items-center justify-between gap-2">
                    <select
                      value={v.channelId}
                      onChange={(e) => {
                        const cid = e.target.value as "basava-career-edu" | "basava-tech";
                        const cname = channels.find((c) => c.id === cid)?.name || cid;
                        setVideos((prev) =>
                          prev.map((it) =>
                            it.id === v.id ? { ...it, channelId: cid, channelName: cname } : it
                          )
                        );
                      }}
                      className="rounded-lg border px-2 py-1 text-[11px] outline-none"
                      style={{ borderColor: "var(--border)", backgroundColor: "var(--bg)" }}
                    >
                      {channels.map((ch) => (
                        <option key={ch.id} value={ch.id}>
                          {ch.name}
                        </option>
                      ))}
                    </select>
                    <div className="flex items-center gap-1 shrink-0">
                      <button type="button" onClick={() => moveVideo(vIdx, -1)} aria-label="Move video earlier" className="btn-tactile cursor-pointer rounded border p-1" style={{ borderColor: "var(--border)" }}>
                        <ArrowUp className="w-3 h-3" />
                      </button>
                      <button type="button" onClick={() => moveVideo(vIdx, 1)} aria-label="Move video later" className="btn-tactile cursor-pointer rounded border p-1" style={{ borderColor: "var(--border)" }}>
                        <ArrowDown className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setVideos((prev) => prev.filter((item) => item.id !== v.id))}
                        aria-label="Remove video"
                        className="btn-tactile cursor-pointer rounded-lg border p-1 text-red-500 hover:bg-red-500/10 shrink-0"
                        style={{ borderColor: "var(--border)" }}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            disabled={saving}
            onClick={saveVideos}
            className="btn-tactile btn-primary cursor-pointer inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold disabled:opacity-60"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>Save Video Gallery</span>
          </button>
        </section>
      )}

      {/* SITE CONTENT CMS TAB */}
      {tab === "content" && (
        <ContentEditors
          channels={channels}
          stats={cmsState.stats}
          education={cmsState.education}
          certifications={cmsState.certifications}
          achievements={cmsState.achievements}
          projects={cmsState.projects}
          onSaved={(patch) => {
            if (patch.channels) setChannels(patch.channels);
            setCmsState((prev) => ({
              stats: patch.stats ?? prev.stats,
              education: patch.education ?? prev.education,
              certifications: patch.certifications ?? prev.certifications,
              achievements: patch.achievements ?? prev.achievements,
              projects: patch.projects ?? prev.projects,
            }));
          }}
          showToast={showToast}
        />
      )}

      {/* Toast */}
      {toast && (
        <div
          role="status"
          className="toast-in fixed bottom-6 right-6 z-50 rounded-xl border px-4 py-3 text-xs font-semibold shadow-xl flex items-center gap-2"
          style={{
            borderColor: toast.kind === "ok" ? "#10B981" : "#EF4444",
            backgroundColor: "var(--surface)",
            color: toast.kind === "ok" ? "#059669" : "#DC2626",
          }}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{toast.text}</span>
        </div>
      )}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  compact = false,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  compact?: boolean;
}) {
  return (
    <div>
      <label
        className={cn("block font-semibold mb-1", compact ? "text-[10px] uppercase" : "text-xs mb-1.5")}
        style={{ color: compact ? "var(--fg-subtle)" : "var(--fg-muted)" }}
      >
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "w-full border outline-none focus:border-[var(--accent)]",
          compact ? "rounded-lg px-2.5 py-2 text-xs" : "rounded-xl px-3.5 py-2.5 text-sm"
        )}
        style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg)" }}
      />
    </div>
  );
}
