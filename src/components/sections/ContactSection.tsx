"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Loader2,
  Phone,
  Send,
} from "lucide-react";
import { PROFILE, SOCIAL_LINKS } from "@/data/portfolio";
import { useMotion } from "@/components/providers/MotionProvider";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ColorSlideBox } from "@/components/ui/ColorSlideBox";

type IntentKind = "engineering" | "creator" | "freelance" | "hello";

const INTENTS: { value: IntentKind; label: string }[] = [
  { value: "engineering", label: "Job / Internship" },
  { value: "creator", label: "Collaboration" },
  { value: "freelance", label: "Freelance" },
  { value: "hello", label: "Hello" },
];

export function ContactSection() {
  const { scrollTo } = useMotion();
  const [copied, setCopied] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [intent, setIntent] = useState<IntentKind>("engineering");
  const [message, setMessage] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          intent,
          message,
          companyWebsite,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        message?: string;
      };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.error || "Could not send message. Please check fields.");
        return;
      }

      setStatus("success");
      setFeedback("Message sent.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please email me directly.");
    }
  };

  return (
    <footer
      id="contact"
      className="relative z-10 pt-24 pb-12 px-4 md:px-10 mx-auto max-w-[1440px] border-t"
      style={{ borderColor: "var(--hairline)" }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pb-20">
        <div className="lg:col-span-6 flex flex-col justify-between gap-10">
          <div>
            <span
              className="tabular-mono text-xs uppercase tracking-widest"
              style={{ color: "var(--accent)" }}
            >
              08 · Contact
            </span>
            <h2 className="font-display-editorial text-[clamp(3rem,7.2vw,6rem)] leading-[0.94] mt-3">
              Get in touch.
            </h2>
            <p className="mt-5 text-base max-w-md" style={{ color: "var(--ink-muted)" }}>
              Open to entry-level software, data analytics, and AI roles—or video collaborations.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="tactile-press cursor-pointer inline-flex items-center gap-3 rounded-full border px-5 py-3 tabular-mono text-xs md:text-sm"
                style={{
                  borderColor: "var(--hairline-strong)",
                  backgroundColor: "var(--surface-glass)",
                }}
              >
                <span>{PROFILE.email}</span>
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-500" aria-hidden="true" />
                ) : (
                  <Copy className="w-4 h-4 opacity-70" aria-hidden="true" />
                )}
              </button>

              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                className="tactile-press cursor-pointer inline-flex items-center gap-2 rounded-full border px-4 py-3 tabular-mono text-xs"
                style={{
                  borderColor: "var(--hairline)",
                  backgroundColor: "var(--surface-glass)",
                }}
              >
                <Phone className="w-3.5 h-3.5" style={{ color: "var(--accent)" }} aria-hidden="true" />
                <span>{PROFILE.phone}</span>
              </a>
            </div>

            <div className="pt-1 flex flex-wrap gap-3">
              <a
                href={PROFILE.resumePdfPath}
                download="Basavaraj-Anil-Chougale-Resume.pdf"
                className="tactile-press inline-flex items-center gap-2 rounded-full border px-4 py-2 tabular-mono text-xs uppercase tracking-wider"
                style={{
                  borderColor: "var(--hairline-strong)",
                  backgroundColor: "var(--surface-glass)",
                }}
              >
                <Download className="w-3.5 h-3.5" style={{ color: "var(--accent)" }} aria-hidden="true" />
                <span>Resume PDF</span>
              </a>
            </div>

            <div className="pt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block cursor-pointer"
                >
                  <ColorSlideBox tone="ink" className="rounded-xl p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div
                          className="tabular-mono text-[10px] uppercase tracking-wider transition-colors duration-300"
                          style={{ color: "var(--box-muted)" }}
                        >
                          {link.label}
                        </div>
                        <div
                          className="text-xs font-medium mt-0.5 truncate transition-colors duration-300"
                          style={{ color: "var(--box-fg)" }}
                        >
                          {link.handle}
                        </div>
                      </div>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 shrink-0 transition-colors duration-300"
                        style={{ color: "var(--box-muted)" }}
                        aria-hidden="true"
                      />
                    </div>
                  </ColorSlideBox>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border p-6 md:p-8 space-y-5 backdrop-blur-md"
            style={{
              borderColor: "var(--hairline-strong)",
              backgroundColor: "var(--surface-glass)",
            }}
          >
            <div className="hidden" aria-hidden="true">
              <label htmlFor="companyWebsite">Company Website</label>
              <input
                id="companyWebsite"
                name="companyWebsite"
                tabIndex={-1}
                autoComplete="off"
                value={companyWebsite}
                onChange={(e) => setCompanyWebsite(e.target.value)}
              />
            </div>

            <div>
              <span className="block tabular-mono text-[10px] uppercase tracking-wider mb-2 opacity-70">
                Topic
              </span>
              <div className="flex flex-wrap gap-2">
                {INTENTS.map((item) => {
                  const selected = intent === item.value;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => setIntent(item.value)}
                      className="tactile-press cursor-pointer rounded-full border px-3.5 py-1.5 tabular-mono text-xs"
                      style={{
                        borderColor: selected
                          ? "var(--accent)"
                          : "var(--hairline)",
                        backgroundColor: selected
                          ? "var(--accent)"
                          : "transparent",
                        color: selected ? "var(--accent-ink)" : "var(--ink)",
                      }}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block tabular-mono text-[10px] uppercase tracking-wider mb-1.5 opacity-70"
                >
                  Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  minLength={2}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border bg-transparent px-4 py-3 text-sm outline-none focus:border-[var(--accent)]"
                  style={{ borderColor: "var(--hairline-strong)" }}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block tabular-mono text-[10px] uppercase tracking-wider mb-1.5 opacity-70"
                >
                  Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border bg-transparent px-4 py-3 text-sm outline-none focus:border-[var(--accent)]"
                  style={{ borderColor: "var(--hairline-strong)" }}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block tabular-mono text-[10px] uppercase tracking-wider mb-1.5 opacity-70"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                required
                minLength={12}
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a brief message..."
                className="w-full rounded-xl border bg-transparent px-4 py-3 text-sm outline-none resize-none focus:border-[var(--accent)]"
                style={{ borderColor: "var(--hairline-strong)" }}
              />
            </div>

            {feedback && (
              <div
                role="status"
                className="rounded-xl border px-4 py-3 text-xs"
                style={{
                  borderColor: status === "error" ? "#DC2626" : "var(--accent)",
                  backgroundColor: "var(--surface-elevated)",
                }}
              >
                {feedback}
              </div>
            )}

            <MagneticButton
              type="submit"
              disabled={status === "submitting"}
              className="rounded-full px-6 py-3.5 tabular-mono text-xs uppercase tracking-widest font-medium gap-2 disabled:opacity-60"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-ink)",
              }}
            >
              {status === "submitting" ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Sending</span>
                </>
              ) : (
                <>
                  <span>Send message</span>
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                </>
              )}
            </MagneticButton>
          </form>
        </div>
      </div>

      <div
        className="pt-8 border-t flex flex-wrap items-center justify-between gap-4 tabular-mono text-[11px] uppercase tracking-wider"
        style={{ borderColor: "var(--hairline)", color: "var(--ink-muted)" }}
      >
        <span>
          © {new Date().getFullYear()} {PROFILE.fullName}
        </span>

        <div className="flex items-center gap-5">
          <Link href="/resume" className="hover:underline">
            CV
          </Link>
          <button
            type="button"
            onClick={() => scrollTo(0)}
            className="tactile-press cursor-pointer inline-flex items-center gap-1.5 hover:underline"
            style={{ color: "var(--ink)" }}
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
