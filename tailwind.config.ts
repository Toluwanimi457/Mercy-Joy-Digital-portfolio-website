import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", md: "2rem", lg: "3rem" },
      screens: { "2xl": "1360px" },
    },
    extend: {
      colors: {
        burgundy: { DEFAULT: "#542B45", deep: "#3F1F33", soft: "#6B3A59" },
        plum: "#542B45",
        rose: { DEFAULT: "#E5C6C5", light: "#F2E2E1" },
        gold: { DEFAULT: "#D3B47D", dark: "#A8874B" },
        ivory: { DEFAULT: "#F8F4EF", deep: "#EFE7DD" },
        charcoal: "#252126",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(3rem, 7.2vw, 6.75rem)", { lineHeight: "0.98", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2.5rem, 5.2vw, 4.75rem)", { lineHeight: "1.02", letterSpacing: "-0.015em" }],
        "display-md": ["clamp(2rem, 3.6vw, 3.25rem)", { lineHeight: "1.08", letterSpacing: "-0.01em" }],
      },
      boxShadow: {
        mockup: "0 40px 80px -30px rgba(37, 33, 38, 0.45), 0 18px 36px -18px rgba(84, 43, 69, 0.35)",
      },
      keyframes: {
        "fade-up": { from: { opacity: "0", transform: "translateY(14px)" }, to: { opacity: "1", transform: "none" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        float: "float 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
