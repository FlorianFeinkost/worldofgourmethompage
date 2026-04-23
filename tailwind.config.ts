import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        gourmet: {
          black: "#242424",
          ink: "#2d2d2b",
          charcoal: "#383735",
          smoke: "#4a4946",
          line: "#8ba631",
          paper: "#f7f7f4",
          muted: "#d0ccc4",
          olive: "#7d8b62",
          moss: "#566044",
          copper: "#8ba631",
          bone: "#e5e2dc"
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Arial", "Helvetica", "sans-serif"],
        serif: ["var(--font-lora)", "Georgia", "serif"]
      },
      boxShadow: {
        quiet: "0 24px 70px rgba(0, 0, 0, 0.22)",
        premium: "0 34px 90px rgba(0, 0, 0, 0.28)"
      }
    }
  },
  plugins: []
};

export default config;
