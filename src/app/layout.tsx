import type { Metadata } from "next";
import { Instrument_Serif, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { WorldProvider } from "@/components/providers/WorldProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { HeroArtifactStage } from "@/components/three/HeroArtifactStage";
import { FloatingNav } from "@/components/ui/FloatingNav";
import { InspectorOverlay } from "@/components/ui/InspectorOverlay";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter-tight",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: {
    default: "Basavaraj Anil Chougale — BCA Builder & Monetized Creator",
    template: "%s · Basavaraj Chougale",
  },
  description:
    "Final-year BCA student (Java, Python, Front-End, Data Analytics & AI), IBM SkillsBuild Intern, and founder of monetized YouTube channel Basava Career Edu & @basava_storylines.",
  openGraph: {
    title: "Basavaraj Anil Chougale — BCA Builder & Monetized Creator",
    description:
      "Software engineering, IBM Data Analytics with AI, 13 verified certifications, and monetized YouTube channel Basava Career Edu.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Basavaraj Anil Chougale — BCA Builder & Monetized Creator",
    description:
      "Java, Python, Data Analytics & AI · Basava Career Edu (Monetized YouTube) · @basava_storylines",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-world="paper"
      className={`${instrumentSerif.variable} ${interTight.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased">
        <WorldProvider>
          <MotionProvider>
            <ScrollProgressBar />
            <div className="grain-overlay fixed inset-0 z-0" aria-hidden="true" />
            <HeroArtifactStage />
            <FloatingNav />
            <InspectorOverlay />
            <main className="relative z-10">{children}</main>
          </MotionProvider>
        </WorldProvider>
      </body>
    </html>
  );
}
