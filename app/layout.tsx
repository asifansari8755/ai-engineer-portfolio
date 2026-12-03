import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { PROFILE } from "@/data/portfolio";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://asifansari-ai.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${PROFILE.name} | ${PROFILE.fullTitle}`,
    template: `%s | ${PROFILE.name}`,
  },
  description:
    "AI Engineer Fresher & MCA Graduate portfolio of Asif Ansari — showcasing CareerAI, ServiceHub, My Homes, Python, Machine Learning, Generative AI, and full-stack web & mobile engineering.",
  keywords: [
    "Asif Ansari",
    "AI Engineer Fresher",
    "MCA Graduate",
    "Machine Learning",
    "Generative AI",
    "Google Gemini API",
    "CareerAI",
    "ServiceHub",
    "My Homes",
    "Next.js",
    "React 19",
    "Flutter",
    "Node.js",
    "Delhi India",
  ],
  authors: [{ name: PROFILE.name }],
  creator: PROFILE.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: `${PROFILE.name} — ${PROFILE.fullTitle}`,
    description:
      "Building Intelligent Solutions with AI, Machine Learning and Modern Web Technologies.",
    siteName: `${PROFILE.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.fullTitle}`,
    description:
      "Building Intelligent Solutions with AI, Machine Learning and Modern Web Technologies.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#030712",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#030712] text-slate-100 antialiased selection:bg-purple-500/30 selection:text-purple-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-purple-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-none focus:ring-2 focus:ring-sky-400"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
