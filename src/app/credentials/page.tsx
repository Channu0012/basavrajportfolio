import type { Metadata } from "next";
import { getPortfolioState } from "@/lib/store";
import { CredentialsVault } from "@/components/credentials/CredentialsVault";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Certifications & Achievements",
  description:
    "Verified certifications (IBM, Google Gemini, HP LIFE, Seminarroom, Cloud Enabled) and honors earned by Basavaraj Anil Chougale.",
};

export default async function CredentialsPage() {
  const { certifications, achievements } = await getPortfolioState();

  return (
    <div className="page-enter mx-auto max-w-6xl px-4 sm:px-6 pt-12 md:pt-16 pb-8 space-y-10">
      <header className="space-y-3 pb-8 border-b" style={{ borderColor: "var(--border)" }}>
        <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#D97706" }}>
          Verified Credentials
        </p>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          Certifications &amp; Honors
        </h1>
        <p className="text-base max-w-2xl" style={{ color: "var(--fg-muted)" }}>
          Internships, certifications, workshops, and academic recognition across AI, data analytics, front-end, and back-end development.
        </p>
      </header>

      <CredentialsVault certifications={certifications} achievements={achievements} />
    </div>
  );
}
