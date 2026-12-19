import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { MobileTabBar, Navbar } from "@/components/layout/Navbar";
import { AuroraBackground, Footer, ScrollProgress } from "@/components/layout/Chrome";
import { themeScript } from "@/components/layout/ThemeToggle";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const display = Space_Grotesk({ variable: "--font-display", subsets: ["latin"], weight: ["500", "600", "700"] });

export const metadata: Metadata = {
  title: {
    default: "IBPS SO IT Officer Prep: syllabus, practice, mock tests and tracker",
    template: "%s | IBPS SO IT Officer Prep",
  },
  description:
    "Everything for the IBPS SO IT Officer exam in one place: 2026 pattern, full syllabus with priorities, practice questions with explanations, timed mock tests, previous year topics, cutoffs and a progress tracker.",
  keywords: ["IBPS SO", "IT Officer", "Professional Knowledge", "bank exam", "syllabus", "mock test", "study tracker"],
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#07060f" },
    { media: "(prefers-color-scheme: light)", color: "#f6f5fb" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${display.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="noise relative flex min-h-full flex-col pb-20 lg:pb-0">
        <ScrollProgress />
        <AuroraBackground />
        <Navbar />
        <main className="relative z-[2] mx-auto w-full max-w-7xl flex-1 px-4 sm:px-6">{children}</main>
        <Footer />
        <MobileTabBar />
      </body>
    </html>
  );
}
