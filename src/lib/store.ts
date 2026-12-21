import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  CREATOR_CHANNELS,
  CREATOR_VIDEOS_SEED,
  EDUCATION_TIMELINE,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
  SOCIAL_LINKS,
  VERIFIED_STATS,
  type CertificationItem,
  type CreatorChannel,
  type CreatorVideoItem,
  type EducationItem,
  type ProjectCaseStudy,
  type SkillCategory,
  type SocialLink,
  type StatMetric,
} from "@/data/portfolio";

export type ExtendedSocialKind =
  | "linkedin"
  | "youtube"
  | "instagram"
  | "github"
  | "twitter"
  | "globe"
  | "email"
  | "whatsapp";

export interface DynamicSocialItem {
  id: string;
  label: string;
  handle: string;
  href: string;
  kind: ExtendedSocialKind;
  color: string;
  bgTint: string;
}

export interface DynamicProfile {
  fullName: string;
  firstName: string;
  lastName: string;
  headline: string;
  bio: string;
  location: string;
  shortLocation: string;
  phone: string;
  email: string;
  availability: string;
  portrait: string;
  languages: string[];
}

export interface AchievementItem {
  title: string;
  subtitle: string;
  detail: string;
  color: string;
  bgTint: string;
}

export interface InboxMessage {
  id: string;
  name: string;
  email: string;
  intent: "engineering" | "creator" | "freelance" | "hello";
  message: string;
  createdAt: string;
  read: boolean;
}

export interface PortfolioState {
  profile: DynamicProfile;
  socials: DynamicSocialItem[];
  skills: SkillCategory[];
  channels: CreatorChannel[];
  videos: CreatorVideoItem[];
  stats: StatMetric[];
  education: EducationItem[];
  certifications: CertificationItem[];
  achievements: AchievementItem[];
  projects: ProjectCaseStudy[];
  messages: InboxMessage[];
  updatedAt: string;
}

export type StorageBackend = "upstash-kv" | "local-file" | "ephemeral-memory";

const KV_KEY = "basavaraj:portfolio:state:v1";
const LOCAL_FILE = path.join(process.cwd(), ".data", "portfolio-state.json");

export function getKvConfig(): { url: string; token: string } | null {
  const url = (
    process.env.KV_REST_API_URL ||
    process.env.UPSTASH_REDIS_REST_URL ||
    ""
  ).trim();
  const token = (
    process.env.KV_REST_API_TOKEN ||
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    ""
  ).trim();
  if (!url || !token) return null;
  return { url: url.replace(/\/$/, ""), token };
}

export function getStorageBackend(): StorageBackend {
  if (getKvConfig()) return "upstash-kv";
  if (process.env.VERCEL === "1") return "ephemeral-memory";
  return "local-file";
}

async function kvCommand<T = unknown>(args: (string | number)[]): Promise<T> {
  const kv = getKvConfig();
  if (!kv) {
    throw new Error("KV credentials not configured.");
  }
  const res = await fetch(kv.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${kv.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(args),
    cache: "no-store",
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`KV command failed (${res.status}): ${errText.slice(0, 140)}`);
  }
  const data = (await res.json()) as { result?: T; error?: string };
  if (data.error) {
    throw new Error(`KV error: ${data.error}`);
  }
  return data.result as T;
}

export async function pingKv(): Promise<{
  ok: boolean;
  latencyMs: number | null;
  error?: string;
}> {
  if (!getKvConfig()) {
    return { ok: false, latencyMs: null };
  }
  const start = Date.now();
  try {
    const pong = await kvCommand<string>(["PING"]);
    return {
      ok: pong === "PONG" || Boolean(pong),
      latencyMs: Date.now() - start,
    };
  } catch (err) {
    return {
      ok: false,
      latencyMs: Date.now() - start,
      error: err instanceof Error ? err.message : "Ping failed",
    };
  }
}

export async function kvIncrWindow(
  key: string,
  windowSec: number
): Promise<{ count: number; ttlSec: number }> {
  const count = Number(await kvCommand<number>(["INCR", key]));
  if (count === 1) {
    await kvCommand(["EXPIRE", key, windowSec]);
    return { count, ttlSec: windowSec };
  }
  const ttlRaw = Number(await kvCommand<number>(["TTL", key]));
  const ttlSec = ttlRaw > 0 ? ttlRaw : windowSec;
  if (ttlRaw < 0) {
    await kvCommand(["EXPIRE", key, windowSec]);
  }
  return { count, ttlSec };
}

function mapSocialSeed(s: SocialLink, idx: number): DynamicSocialItem {
  return {
    id: `soc-${idx}-${s.kind}`,
    label: s.label,
    handle: s.handle,
    href: s.href,
    kind: s.kind === "phone" ? "whatsapp" : s.kind,
    color: s.color,
    bgTint: s.bgTint,
  };
}

export function getDefaultState(): PortfolioState {
  return {
    profile: {
      fullName: PROFILE.fullName,
      firstName: PROFILE.firstName,
      lastName: PROFILE.lastName,
      headline: PROFILE.headline,
      bio: PROFILE.bio,
      location: PROFILE.location,
      shortLocation: PROFILE.shortLocation,
      phone: PROFILE.phone,
      email: PROFILE.email,
      availability: PROFILE.availability,
      portrait: PROFILE.portrait,
      languages: [...PROFILE.languages],
    },
    socials: SOCIAL_LINKS.map(mapSocialSeed),
    skills: SKILL_CATEGORIES.map((c) => ({ ...c, items: [...c.items] })),
    channels: CREATOR_CHANNELS.map((ch) => ({ ...ch, topics: [...ch.topics] })),
    videos: CREATOR_VIDEOS_SEED.map((v) => ({ ...v })),
    stats: VERIFIED_STATS.map((s) => ({ ...s })),
    education: EDUCATION_TIMELINE.map((e) => ({ ...e })),
    certifications: CERTIFICATIONS.map((c) => ({ ...c })),
    achievements: ACHIEVEMENTS.map((a) => ({ ...a })),
    projects: PROJECTS.map((p) => ({
      ...p,
      stack: [...p.stack],
      metrics: p.metrics.map((m) => ({ ...m })),
      architecture: [...p.architecture],
      codeExcerpt: { ...p.codeExcerpt },
    })),
    messages: [],
    updatedAt: new Date().toISOString(),
  };
}

function hydrateState(parsed: Partial<PortfolioState>): PortfolioState {
  const defaults = getDefaultState();
  return {
    profile: { ...defaults.profile, ...(parsed.profile ?? {}) },
    socials: Array.isArray(parsed.socials) ? parsed.socials : defaults.socials,
    skills: Array.isArray(parsed.skills) ? parsed.skills : defaults.skills,
    channels:
      Array.isArray(parsed.channels) && parsed.channels.length > 0
        ? parsed.channels
        : defaults.channels,
    videos: Array.isArray(parsed.videos) ? parsed.videos : defaults.videos,
    stats:
      Array.isArray(parsed.stats) && parsed.stats.length > 0
        ? parsed.stats
        : defaults.stats,
    education:
      Array.isArray(parsed.education) && parsed.education.length > 0
        ? parsed.education
        : defaults.education,
    certifications:
      Array.isArray(parsed.certifications) && parsed.certifications.length > 0
        ? parsed.certifications
        : defaults.certifications,
    achievements:
      Array.isArray(parsed.achievements) && parsed.achievements.length > 0
        ? parsed.achievements
        : defaults.achievements,
    projects:
      Array.isArray(parsed.projects) && parsed.projects.length > 0
        ? parsed.projects
        : defaults.projects,
    messages: Array.isArray(parsed.messages) ? parsed.messages : [],
    updatedAt: parsed.updatedAt || defaults.updatedAt,
  };
}

function getMemoryStore(): PortfolioState | null {
  const g = globalThis as typeof globalThis & { __bcPortfolioState?: PortfolioState };
  return g.__bcPortfolioState ?? null;
}

function setMemoryStore(state: PortfolioState) {
  const g = globalThis as typeof globalThis & { __bcPortfolioState?: PortfolioState };
  g.__bcPortfolioState = state;
}

export async function getPortfolioState(): Promise<PortfolioState> {
  if (getKvConfig()) {
    try {
      const raw = await kvCommand<string | null>(["GET", KV_KEY]);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PortfolioState>;
        const hydrated = hydrateState(parsed);
        setMemoryStore(hydrated);
        return hydrated;
      }
      return getDefaultState();
    } catch (err) {
      console.error("[store] KV read failed, serving fallback:", err);
      return getMemoryStore() ?? getDefaultState();
    }
  }

  if (process.env.VERCEL === "1") {
    return getMemoryStore() ?? getDefaultState();
  }

  try {
    const raw = await fs.readFile(LOCAL_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<PortfolioState>;
    const hydrated = hydrateState(parsed);
    setMemoryStore(hydrated);
    return hydrated;
  } catch {
    return getMemoryStore() ?? getDefaultState();
  }
}

export async function savePortfolioState(next: PortfolioState): Promise<void> {
  const stamped: PortfolioState = {
    ...next,
    updatedAt: new Date().toISOString(),
  };

  if (getKvConfig()) {
    const payload = JSON.stringify(stamped);
    const result = await kvCommand<string>(["SET", KV_KEY, payload]);
    if (result !== "OK" && result !== null) {
      throw new Error(`Unexpected KV SET response: ${String(result)}`);
    }
    setMemoryStore(stamped);
    return;
  }

  setMemoryStore(stamped);

  if (process.env.VERCEL === "1") {
    return;
  }

  await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true });
  await fs.writeFile(LOCAL_FILE, JSON.stringify(stamped, null, 2), "utf8");
}

export async function appendInboxMessage(
  input: Omit<InboxMessage, "id" | "createdAt" | "read">
): Promise<InboxMessage> {
  const state = await getPortfolioState();
  const entry: InboxMessage = {
    ...input,
    id: `msg_${crypto.randomBytes(6).toString("hex")}`,
    createdAt: new Date().toISOString(),
    read: false,
  };
  await savePortfolioState({
    ...state,
    messages: [entry, ...state.messages].slice(0, 200),
  });
  return entry;
}

export function hexToTint(hex: string): string {
  const clean = hex.replace("#", "");
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return "rgba(29, 78, 216, 0.1)";
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, 0.12)`;
}

export function extractYouTubeId(input: string): string | null {
  const trimmed = input.trim();
  if (/^[A-Za-z0-9_-]{11}$/.test(trimmed)) return trimmed;
  try {
    const url = new URL(trimmed);
    if (url.hostname.includes("youtu.be")) {
      const id = url.pathname.replace(/^\//, "").slice(0, 11);
      return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
    }
    const v = url.searchParams.get("v");
    if (v && /^[A-Za-z0-9_-]{11}$/.test(v)) return v;
    const match = url.pathname.match(/\/(?:embed|shorts|live)\/([A-Za-z0-9_-]{11})/);
    return match ? match[1] : null;
  } catch {
    return null;
  }
}
