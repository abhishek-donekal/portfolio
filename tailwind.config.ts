import type { Config } from "tailwindcss";

/**
 * Design tokens aligned with the AiLogix site (ailogix-website):
 * ink-navy surfaces (#0b0d17 family), warm paper text, coral → amber
 * gradient accent, teal secondary. The default `gray` scale is remapped
 * to an "ink" scale so existing gray-* utilities resolve to dark-theme
 * values (gray-200 = hairline border, gray-600 = body text, gray-900 =
 * headline text).
 */
const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#0b0d17",
        surface: {
          DEFAULT: "#10131f",
          2: "#151927",
        },
        gray: {
          50: "#151927",
          100: "#1a1f31",
          200: "#242a3e",
          300: "#363d58",
          400: "#9497ac",
          500: "#a9abc0",
          600: "#b6b8c8",
          700: "#cfd0da",
          800: "#e6e4db",
          900: "#f6f3ee",
          950: "#ffffff",
        },
        accent: {
          violet: "#ff7a59",
          violetMuted: "#ff5f6d",
          cyan: "#2dd4bf",
          cyanMuted: "#25b3a2",
          emerald: "#4ade80",
          amber: "#ffb84c",
          rose: "#fb7185",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: [
          "var(--font-jetbrains)",
          "var(--font-geist-mono)",
          "ui-monospace",
          "monospace",
        ],
        display: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glass:
          "0 30px 80px -30px rgba(0,0,0,0.75), inset 0 1px 0 0 rgba(255,255,255,0.03)",
        glow: "0 18px 50px -24px rgba(255,107,74,0.5)",
      },
      backgroundImage: {
        "spectral-mesh":
          "radial-gradient(ellipse 80% 52% at 18% -8%, rgba(255,107,74,0.13), transparent 52%), radial-gradient(ellipse 55% 48% at 82% 8%, rgba(255,184,76,0.09), transparent 50%), radial-gradient(ellipse 50% 42% at 70% 88%, rgba(45,212,191,0.09), transparent 48%), radial-gradient(ellipse 45% 40% at 8% 75%, rgba(255,95,109,0.07), transparent 46%)",
      },
      animation: {
        blink: "blink 1s step-end infinite",
        "scan-line": "scanline 2.5s linear infinite",
        "ambient-drift": "ambient-drift 28s ease-in-out infinite alternate",
      },
      keyframes: {
        blink: {
          "0%,100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        "ambient-drift": {
          from: {
            transform: "translate3d(0, 0, 0) scale(1)",
            opacity: "1",
          },
          to: {
            transform: "translate3d(2%, -1.5%, 0) scale(1.04)",
            opacity: "0.92",
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;
