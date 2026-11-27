import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#F8F9FB",
        surface: "#FFFFFF",
        border: "#E2E8F0",
        "tint-slate": "#F1F5F9",
        "tint-lavender": "#F3F0FA",
        navy: "#0B1120",
        "navy-text": "#F8FAFC",
        ink: "#0F172A",
        slate: "#475569",
        cobalt: "#1D4ED8",
        "cobalt-hover": "#1E40AF",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        heading: ["var(--font-jakarta)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      letterSpacing: {
        heading: "-0.025em",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgba(15, 23, 42, 0.05)",
      },
    },
  },
  plugins: [],
};

export default config;
