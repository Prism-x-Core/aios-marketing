import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AuroraBackground } from "@/components/fx/AuroraBackground";
import { CustomCursor } from "@/components/fx/CustomCursor";
import { MotionShell } from "@/components/fx/MotionShell";

export const metadata: Metadata = {
  title: {
    default: "PRISMX — AIOS by Prism | Instant, Verified OS Control",
    template: "%s | PRISMX — AIOS by Prism",
  },
  description:
    "AIOS is an autonomous, cross-device personal operating layer that floats above your OS as a Dynamic Island HUD, controls your desktop with verifiable precision, and keeps memory local-first.",
  openGraph: {
    title: "PRISMX — AIOS by Prism | Your OS, With Intent.",
    description:
      "Instant, verified OS control — ambient by design. Available Now (Alpha) for Windows.",
    type: "website",
    siteName: "PRISMX — AIOS by Prism",
    images: ["/prismx-logo.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&f[]=satoshi@400,500,700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans text-ink-body antialiased selection:bg-neon selection:text-black">
        <AuroraBackground />
        <CustomCursor />
        <Navbar />
        <MotionShell>
          <main className="relative z-10 min-h-screen pt-16">{children}</main>
        </MotionShell>
        <Footer />
      </body>
    </html>
  );
}
