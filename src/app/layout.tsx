import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AuroraBackground } from "@/components/fx/AuroraBackground";
import { CustomCursor } from "@/components/fx/CustomCursor";
import { MotionShell } from "@/components/fx/MotionShell";

const clashDisplay = localFont({
  src: [
    { path: "./fonts/clash-display-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/clash-display-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/clash-display-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-display",
  display: "swap",
  adjustFontFallback: "Arial",
});

const satoshi = localFont({
  src: [
    { path: "./fonts/satoshi-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/satoshi-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/satoshi-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-sans",
  display: "swap",
  adjustFontFallback: "Arial",
});

const instrumentSerif = localFont({
  src: [
    { path: "./fonts/instrument-serif-400-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const jetbrainsMono = localFont({
  src: [
    { path: "./fonts/jetbrains-mono-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/jetbrains-mono-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
  adjustFontFallback: false,
});

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://prismx.ai"),
  title: {
    default: "PRISMX — AIOS by Prism | Instant, Verified OS Control",
    template: "%s | PRISMX — AIOS by Prism",
  },
  description:
    "AIOS is an autonomous, cross-device personal operating layer that floats above your OS as a Dynamic Island HUD, controls your desktop with verifiable precision, and keeps memory local-first.",
  icons: {
    icon: "/prismx-logo.svg",
    apple: "/prismx-logo.jpg",
  },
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
    <html
      lang="en"
      className={`dark ${clashDisplay.variable} ${satoshi.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans text-ink-body antialiased selection:bg-neon selection:text-black">
        <AuroraBackground />
        <CustomCursor />
        <Navbar />
        <MotionShell>
          <main className="relative z-10 min-h-screen overflow-x-clip pt-16">{children}</main>
        </MotionShell>
        <Footer />
      </body>
    </html>
  );
}
