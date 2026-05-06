import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./content/**/*.{ts,tsx,md,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#F0E6D3",
        "paper-2": "#FAF4E8",
        ink: "#1C1208",
        "ink-soft": "#2a1d10",
        sepia: "#8B6914",
        "sepia-2": "#a98425",
        dark: "#2A1F14",
        "dark-2": "#1a130a",
      },
      fontFamily: {
        masthead: ["var(--font-masthead)", "var(--font-masthead-fallback)", "serif"],
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "Georgia", "serif"],
        smallcaps: ["var(--font-smallcaps)", "serif"],
        italic: ["var(--font-italic)", "serif"],
        ornament: ["var(--font-ornament)", "serif"],
        script: ["var(--font-script)", "cursive"],
      },
    },
  },
  plugins: [],
};
export default config;
