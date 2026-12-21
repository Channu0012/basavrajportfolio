"use client";

import React, { useState } from "react";
import { Loader2, Send, CheckCircle2, AlertCircle } from "lucide-react";

type IntentKind = "engineering" | "creator" | "freelance" | "hello";

const INTENTS: { value: IntentKind; label: string }[] = [
  { value: "engineering", label: "Job / Internship" },
  { value: "creator", label: "Collaboration" },
  { value: "freelance", label: "Freelance" },
  { value: "hello", label: "Hello" },
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [intent, setIntent] = useState<IntentKind>("engineering");
  const [message, setMessage] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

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
        setFeedback(data.error || "Please check all fields and try again.");
        return;
      }

      setStatus("success");
      setFeedback(data.message || "Message sent. I will get back to you soon.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please email me directly.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="pro-card rounded-2xl p-6 md:p-8 space-y-5">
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
        <span className="block text-xs font-semibold mb-2" style={{ color: "var(--fg-muted)" }}>
          Topic
        </span>
        <div className="flex flex-wrap gap-2">
          {INTENTS.map((item) => {
            const active = intent === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => setIntent(item.value)}
                className="btn-tactile cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium"
                style={{
                  borderColor: active ? "var(--accent)" : "var(--border-strong)",
                  backgroundColor: active ? "var(--accent)" : "var(--surface)",
                  color: active ? "#ffffff" : "var(--fg-muted)",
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
            className="block text-xs font-semibold mb-1.5"
            style={{ color: "var(--fg-muted)" }}
          >
            Your name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            minLength={2}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
            style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg)" }}
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold mb-1.5"
            style={{ color: "var(--fg-muted)" }}
          >
            Email address
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
            style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg)" }}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold mb-1.5"
          style={{ color: "var(--fg-muted)" }}
        >
          Message
        </label>
        <textarea
          id="contact-message"
          required
          minLength={12}
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about the role, project, or collaboration..."
          className="w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none resize-none focus:border-[var(--accent)]"
          style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg)" }}
        />
      </div>

      {feedback && (
        <div
          role="status"
          className="rounded-xl border px-4 py-3 text-xs font-medium flex items-center gap-2"
          style={{
            borderColor: status === "error" ? "#EF4444" : "#10B981",
            backgroundColor:
              status === "error" ? "rgba(239,68,68,0.08)" : "rgba(16,185,129,0.08)",
            color: status === "error" ? "#DC2626" : "#059669",
          }}
        >
          {status === "error" ? (
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
          ) : (
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          )}
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-tactile btn-primary cursor-pointer inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" aria-hidden="true" />
            <span>Send Message</span>
          </>
        )}
      </button>
    </form>
  );
}
