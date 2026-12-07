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
          muted: "#5C6B61",
        },
      },
      fontFamily: {
        display: ["Orbitron", "sans-serif"],
        sans: ["Space Grotesk", "Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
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
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
