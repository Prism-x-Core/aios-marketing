import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#000000",
        surface: {
          DEFAULT: "#050805",
          elevated: "#0A140D",
          deep: "#0B3D1F",
        },
        neon: {
          DEFAULT: "#00FF6A",
          glow: "#22E07A",
          border: "rgba(0, 255, 106, 0.2)",
          borderStrong: "rgba(0, 255, 106, 0.55)",
        },
        ink: {
          heading: "#FFFFFF",
          body: "#A3B3A8",
          muted: "#8A9A8F",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        neon: "0 0 24px rgba(0, 255, 106, 0.35), 0 0 60px rgba(34, 224, 122, 0.15)",
        "neon-strong": "0 0 32px rgba(0, 255, 106, 0.55), 0 0 90px rgba(0, 255, 106, 0.25)",
        glass: "0 8px 32px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(0, 255, 106, 0.12)",
      },
      borderRadius: {
        card: "16px",
        inner: "12px",
      },
      keyframes: {
        shimmerSweep: {
          "0%": { backgroundPosition: "200% 50%" },
          "100%": { backgroundPosition: "-200% 50%" },
        },
        glitchFlicker: {
          "0%, 92%, 100%": { opacity: "1", transform: "translate(0)" },
          "94%": { opacity: "0.85", transform: "translate(-1px, 1px)" },
          "96%": { opacity: "0.95", transform: "translate(1px, -1px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        shimmer: "shimmerSweep 6s linear infinite",
        glitch: "glitchFlicker 3.8s infinite",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
