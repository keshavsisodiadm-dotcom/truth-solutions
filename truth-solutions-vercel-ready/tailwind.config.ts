import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eff8ff",
          100: "#dbefff",
          200: "#bde3ff",
          300: "#8fd0ff",
          400: "#59b2f7",
          500: "#318fe8",
          600: "#1a72c9",
          700: "#135ca3",
          800: "#0A4D9D",
          900: "#07325f"
        },
        ink: "#122033",
        signal: "#0ea5a4",
        brass: "#b7791f"
      },
      boxShadow: {
        premium: "0 24px 80px rgba(7, 50, 95, 0.16)",
        glow: "0 18px 60px rgba(49, 143, 232, 0.25)"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "ui-sans-serif", "system-ui"]
      }
    }
  },
  plugins: []
};

export default config;
