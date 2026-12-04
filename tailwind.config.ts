import type { Config } from "tailwindcss";

// Colors are wired to the CSS design tokens in globals.css (Favora-style
// token architecture). RGB-channel vars keep Tailwind opacity modifiers
// (e.g. text-bone/60) working.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        crypt: "rgb(13 10 18 / <alpha-value>)",
        tomb: "rgb(23 18 33 / <alpha-value>)",
        elevated: "rgb(34 26 53 / <alpha-value>)",
        bone: "rgb(236 231 245 / <alpha-value>)",
        sub: "rgb(167 159 192 / <alpha-value>)",
        faint: "rgb(111 103 144 / <alpha-value>)",
        pumpkin: "rgb(255 123 28 / <alpha-value>)",
        pumpkinhover: "rgb(255 144 64 / <alpha-value>)",
        accent: "rgb(204 88 3 / <alpha-value>)",
        ghost: "#f5f3ff",
        slime: "#9dff57",
      },
      fontFamily: {
        display: ["'Pirata One'", "serif"],
        heading: ["'Plus Jakarta Sans'", "-apple-system", "BlinkMacSystemFont", "'Segoe UI'", "Roboto", "sans-serif"],
        body: ["'Plus Jakarta Sans'", "-apple-system", "BlinkMacSystemFont", "'Segoe UI'", "Roboto", "sans-serif"],
      },
      boxShadow: {
        glow: "var(--shadow-glow)",
        card: "var(--shadow-card)",
      },
      keyframes: {
        fogdrift: {
          "0%": { transform: "translateX(-8%)" },
          "50%": { transform: "translateX(8%)" },
          "100%": { transform: "translateX(-8%)" },
        },
        ghostin: {
          "0%": { opacity: "0", transform: "scale(0.6) translateY(30px)" },
          "60%": { opacity: "1", transform: "scale(1.05) translateY(0)" },
          "100%": { opacity: "1", transform: "scale(1) translateY(0)" },
        },
        flicker: {
          "0%, 100%": { opacity: "1" },
          "92%": { opacity: "1" },
          "93%": { opacity: "0.4" },
          "94%": { opacity: "1" },
          "97%": { opacity: "0.6" },
          "98%": { opacity: "1" },
        },
        batfly: {
          "0%": { transform: "translate(-5vw, 0) rotate(-6deg)" },
          "25%": { transform: "translate(25vw, -4vh) rotate(5deg)" },
          "50%": { transform: "translate(50vw, 2vh) rotate(-5deg)" },
          "75%": { transform: "translate(75vw, -3vh) rotate(6deg)" },
          "100%": { transform: "translate(105vw, 0) rotate(-6deg)" },
        },
        risein: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        fog: "fogdrift 60s ease-in-out infinite",
        fogslow: "fogdrift 90s ease-in-out infinite reverse",
        ghostin: "ghostin 0.45s ease-out forwards",
        flicker: "flicker 6s linear infinite",
        batfly: "batfly 26s linear infinite",
        batfly2: "batfly 38s linear infinite 6s",
        batfly3: "batfly 32s linear infinite 14s",
        risein: "risein 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
