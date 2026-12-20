import type { Metadata } from "next";
import { ArrowUpRight, Download, Mail, MapPin, Phone } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { getPortfolioState } from "@/lib/store";
import { SocialIcon } from "@/components/ui/BrandIcons";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { ContactForm } from "@/components/contact/ContactForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Reach out to Basavaraj Anil Chougale for entry-level software, data analytics, AI roles, or creator collaborations.",
};

export default async function ContactPage() {
  const { profile, socials } = await getPortfolioState();

  return (
    <div className="page-enter mx-auto max-w-6xl px-4 sm:px-6 pt-12 md:pt-16 pb-8 space-y-12">
      <header className="space-y-3 pb-8 border-b" style={{ borderColor: "var(--border)" }}>
        <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
          Get in Touch
        </p>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          Contact
        </h1>
        <p className="text-base max-w-2xl" style={{ color: "var(--fg-muted)" }}>
          Open for entry-level software development, data analytics, and AI opportunities—plus educational content collaborations.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-4">
          <a href={`mailto:${profile.email}`} className="block">
            <SpotlightCard glowColor="rgba(37,99,235,0.14)" className="rounded-2xl p-5">
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: "var(--accent-soft)", color: "var(--accent)" }}>
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-medium" style={{ color: "var(--fg-subtle)" }}>Email</div>
                  <div className="text-sm font-semibold truncate">{profile.email}</div>
                </div>
              </div>
            </SpotlightCard>
          </a>

          <a href={`tel:${profile.phone.replace(/\s+/g, "")}`} className="block">
            <SpotlightCard glowColor="rgba(16,185,129,0.14)" className="rounded-2xl p-5">
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: "rgba(16, 185, 129, 0.1)", color: "#10B981" }}>
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-xs font-medium" style={{ color: "var(--fg-subtle)" }}>Phone</div>
                  <div className="text-sm font-semibold">{profile.phone}</div>
                </div>
              </div>
            </SpotlightCard>
          </a>

          <SpotlightCard hoverLift={false} glowColor="rgba(217,119,6,0.12)" className="rounded-2xl p-5">
            <div className="flex items-center gap-4">
              <span className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ backgroundColor: "rgba(217, 119, 6, 0.1)", color: "#D97706" }}>
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <div className="text-xs font-medium" style={{ color: "var(--fg-subtle)" }}>Location</div>
                <div className="text-sm font-semibold">{profile.location}</div>
              </div>
            </div>
          </SpotlightCard>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 pt-2">
            {socials.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="pro-card pro-card-hover rounded-xl px-4 py-3 flex items-center justify-between gap-3"
              >
                <span className="inline-flex items-center gap-3 min-w-0">
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                    style={{ backgroundColor: s.bgTint, color: s.color }}
                  >
                    <SocialIcon kind={s.kind} className="w-4 h-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold truncate">{s.label}</span>
                    <span className="block text-[11px] truncate" style={{ color: "var(--fg-subtle)" }}>
                      {s.handle}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="w-4 h-4 opacity-50 shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>

          <a
            href={PROFILE.resumePdfPath}
            download="Basavaraj-Anil-Chougale-Resume.pdf"
            className="btn-tactile w-full inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold"
            style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--surface)" }}
          >
            <Download className="w-4 h-4" style={{ color: "var(--accent)" }} aria-hidden="true" />
            <span>Download Resume PDF</span>
          </a>
        </div>

        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
