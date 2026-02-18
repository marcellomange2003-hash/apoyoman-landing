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
        navy: {
          50: "#E8EDF4",
          100: "#D1DBE9",
          200: "#A3B7D3",
          300: "#7593BD",
          400: "#4A6FA5",
          500: "#2D4A73",
          600: "#1F3452",
          700: "#1A2F4B",
          800: "#132238",
          900: "#0B1D33",
          950: "#071428",
        },
        accent: {
          50: "#F0F2F5",
          100: "#DEE3EA",
          200: "#B8C2CF",
          300: "#8E9DB0",
          400: "#7B8FA3",
          500: "#627D98",
          600: "#4B6A84",
          700: "#3A556D",
          800: "#2D4357",
          900: "#1E3246",
        },
        steel: {
          50: "#F8FAFC",
          100: "#F1F5F9",
          200: "#E2E8F0",
          300: "#CBD5E1",
          400: "#94A3B8",
          500: "#64748B",
          600: "#475569",
          700: "#334155",
          800: "#1E293B",
        },
      },
      fontFamily: {
        display: ["var(--font-dm-serif)"],
        body: ["var(--font-ibm-plex)"],
        mono: ["var(--font-ibm-plex-mono)"],
      },
      animation: {
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "slide-up": "slideUp 0.8s ease-out forwards",
        "slide-right": "slideRight 0.8s ease-out forwards",
        "scale-in": "scaleIn 0.6s ease-out forwards",
        "count-up": "countUp 0.6s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(32px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        slideRight: {
          from: { opacity: "0", transform: "translateX(-32px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        scaleIn: {
          from: { opacity: "0", transform: "scale(0.95)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        countUp: {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
