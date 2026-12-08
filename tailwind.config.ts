import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", md: "2.5rem", xl: "3.5rem" },
      screens: { "2xl": "1440px" },
    },
    extend: {
      colors: {
        // Dark navy theme. Token names are kept from the original palette so
        // components stay readable: "burgundy" = primary accent (electric blue),
        // "ivory" = raised surface, "charcoal" = main text, "base"/"ink" = backgrounds.
        base: "#05070F",
        ink: "#03050B",
        burgundy: { DEFAULT: "#5B7CFF", deep: "#3D5AFE", soft: "#8DA2FF" },
        plum: "#5B7CFF",
        rose: { DEFAULT: "#9B7BFF", light: "#141B36" },
        gold: { DEFAULT: "#8FB3FF", dark: "#A3BCFF" },
        ivory: { DEFAULT: "#0B1122", deep: "#0F1630" },
        charcoal: "#EEF1F8",
        line: "#1B2236",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-2xl": ["clamp(3.25rem, 8.4vw, 8.75rem)", { lineHeight: "0.92", letterSpacing: "-0.025em" }],
        "display-xl": ["clamp(2.9rem, 6.6vw, 6.5rem)", { lineHeight: "0.96", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2.4rem, 4.8vw, 4.6rem)", { lineHeight: "1.02", letterSpacing: "-0.015em" }],
        "display-md": ["clamp(2rem, 3.4vw, 3.25rem)", { lineHeight: "1.06", letterSpacing: "-0.01em" }],
        lede: ["clamp(1.15rem, 1.5vw, 1.35rem)", { lineHeight: "1.6" }],
      },
      boxShadow: {
        lift: "0 30px 60px -30px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255,255,255,0.04)",
        mockup: "0 40px 80px -30px rgba(0, 0, 0, 0.85)",
        glow: "0 10px 40px -10px rgba(91, 124, 255, 0.55)",
      },
      transitionTimingFunction: {
        expo: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        "fade-up": { from: { opacity: "0", transform: "translateY(14px)" }, to: { opacity: "1", transform: "none" } },
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        "line-up": { from: { transform: "translateY(105%)" }, to: { transform: "none" } },
        curtain: { "0%": { transform: "scaleY(1)" }, "100%": { transform: "scaleY(0)" } },
      },
      animation: {
        "fade-up": "fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) both",
        marquee: "marquee 38s linear infinite",
        "line-up": "line-up 1.1s cubic-bezier(0.16, 1, 0.3, 1) both",
        curtain: "curtain 0.9s cubic-bezier(0.76, 0, 0.24, 1) 0.05s both",
      },
    },
  },
  plugins: [],
};

export default config;
