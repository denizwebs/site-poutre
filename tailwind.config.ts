import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        obsidian: "#050608",
        ink: "#0a0d12",
        graphite: "#121722",
        frost: "#e8eef7",
        muted: "#8f9aad",
        cyanx: "#7de7ff",
        violetx: "#a78bfa",
      },
      boxShadow: {
        glow: "0 0 42px rgba(125, 231, 255, 0.22)",
        soft: "0 24px 80px rgba(0, 0, 0, 0.45)",
      },
      backgroundImage: {
        "radial-glow": "radial-gradient(circle at center, rgba(125,231,255,.16), transparent 34rem)",
      },
    },
  },
  plugins: [],
} satisfies Config;
