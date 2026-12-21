import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { SiteFooter } from "@/components/ui/SiteFooter";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { RouteProgressBar } from "@/components/ui/RouteProgressBar";
import { MinimalCursor } from "@/components/ui/MinimalCursor";
import { IntroSplash } from "@/components/ui/IntroSplash";
import { getPortfolioState } from "@/lib/store";

export const dynamic = "force-dynamic";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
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
    process.env.NEXT_PUBLIC_SITE_URL || "https://basu-dev.vercel.app"
  ),
  title: {
    default: "Basavaraj Anil Chougale — Developer & YouTube Creator",
    template: "%s · Basavaraj Chougale",
  },
  description:
    "Final-year BCA student skilled in Java, Python, HTML/CSS, and Data Analytics with AI. IBM SkillsBuild Intern and founder of Basava Career Edu & Basava Tech.",
  openGraph: {
    title: "Basavaraj Anil Chougale — Developer & YouTube Creator",
    description:
      "Software development, IBM Data Analytics with AI, 13 verified certifications, and two Kannada tech & education YouTube channels.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Basavaraj Anil Chougale — Developer & YouTube Creator",
    description:
      "Java, Python, Data Analytics & AI · Basava Career Edu & Basava Tech.",
  },
};

const bootstrapScript = `
  try {
    var saved = localStorage.getItem('basavaraj-theme');
    document.documentElement.setAttribute('data-theme', saved === 'dark' ? 'dark' : 'light');
    var seen = sessionStorage.getItem('bc_intro_seen') === '1';
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (seen || reduced || window.location.pathname !== '/') {
      document.documentElement.setAttribute('data-intro-done', '1');
    }
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
    document.documentElement.setAttribute('data-intro-done', '1');
  }
`;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const state = await getPortfolioState();

  return (
    <html
      lang="en"
      data-theme="light"
      className={`${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootstrapScript }} />
      </head>
      <body className="min-h-screen flex flex-col antialiased">
        <ThemeProvider>
          <SmoothScroll>
            <IntroSplash />
            <MinimalCursor />
            <RouteProgressBar />
            <ScrollProgressBar />
            <SiteHeader brandFirstName={state.profile.firstName} />
            <main className="flex-1">{children}</main>
            <SiteFooter
              profile={state.profile}
              socials={state.socials}
              certCount={state.certifications.length}
            />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
