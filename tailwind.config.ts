import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        crypt: "#0d0a12",
        tomb: "#171221",
        bone: "#ece7f5",
        pumpkin: "#ff7b1c",
        ghost: "#f5f3ff",
        slime: "#9dff57",
      },
      fontFamily: {
        display: ["'Pirata One'", "serif"],
        body: ["'Inter'", "system-ui", "sans-serif"],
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
      },
      animation: {
        fog: "fogdrift 60s ease-in-out infinite",
        fogslow: "fogdrift 90s ease-in-out infinite reverse",
        ghostin: "ghostin 0.45s ease-out forwards",
        flicker: "flicker 6s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
