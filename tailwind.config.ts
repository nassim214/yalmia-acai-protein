import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        arabic: ["var(--font-cairo)", "var(--font-ibm-plex-arabic)", "sans-serif"],
        display: ["var(--font-alexandria)", "var(--font-cairo)", "sans-serif"]
      },
      colors: {
        velvet: "#16051f",
        plum: "#2b0b3f",
        grape: "#4b146b",
        champagne: "#d8be78",
        porcelain: "#f7f3ec",
        ink: "#07040a"
      },
      boxShadow: {
        glow: "0 0 80px rgba(216, 190, 120, 0.28)",
        violet: "0 24px 90px rgba(75, 20, 107, 0.35)"
      },
      keyframes: {
        floatBottle: {
          "0%, 100%": { transform: "translate3d(0, -10px, 0) rotate(-1deg)" },
          "50%": { transform: "translate3d(0, 14px, 0) rotate(1deg)" }
        },
        sheen: {
          "0%": { backgroundPosition: "200% 50%" },
          "100%": { backgroundPosition: "-200% 50%" }
        }
      },
      animation: {
        floatBottle: "floatBottle 6.5s ease-in-out infinite",
        sheen: "sheen 7s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
