import type { Config } from "tailwindcss";

/**
 * Design tokens aligned with the reference portfolio
 * (prashanthk2209.github.io): clean light theme — white background,
 * slate ink text, single teal accent (#0f766e), flat bordered cards.
 * The `gray` scale is the true Tailwind slate scale, so gray-900 =
 * headline ink, gray-600 = body text, gray-200 = hairline border,
 * gray-50 = alternate section background. Accent token names are kept
 * for compatibility but all resolve to the teal family.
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
        midnight: "#ffffff",
        surface: {
          DEFAULT: "#ffffff",
          2: "#f8fafc",
        },
        gray: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
          950: "#020617",
        },
        accent: {
          violet: "#0f766e",
          violetMuted: "#115e59",
          cyan: "#0d9488",
          cyanMuted: "#0f766e",
          emerald: "#0f766e",
          amber: "#0d9488",
          rose: "#115e59",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: [
          "var(--font-jetbrains)",
          "ui-monospace",
          "SFMono-Regular",
          "monospace",
        ],
        display: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glass: "0 1px 2px rgba(15,23,42,0.04), 0 8px 24px -12px rgba(15,23,42,0.08)",
        glow: "0 10px 30px -12px rgba(15,118,110,0.28)",
      },
      backgroundImage: {
        "spectral-mesh":
          "radial-gradient(60% 60% at 70% 20%, rgba(20,184,166,0.10), transparent 70%)",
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
