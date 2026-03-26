import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class", // Changed from ["class"] to "class"
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}", // Ensure src directory is included
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A0A0F", // Fondo
        primary: "#00F0FF", // Cian
        secondary: "#FF00EA", // Magenta
        accent: "#39FF14", // Verde
        purple: "#7A00FF", // Púrpura
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        mono: ["Urbanist", "monospace"],
      },
      boxShadow: {
        "neon-cyan": "0 0 5px #00F0FF, 0 0 10px #00F0FF, 0 0 20px #00F0FF, 0 0 40px #00F0FF",
        "neon-magenta": "0 0 5px #FF00EA, 0 0 10px #FF00EA, 0 0 20px #FF00EA, 0 0 40px #FF00EA",
        "neon-green": "0 0 5px #39FF14, 0 0 10px #39FF14, 0 0 20px #39FF14, 0 0 40px #39FF14",
        "neon-purple": "0 0 5px #7A00FF, 0 0 10px #7A00FF, 0 0 20px #7A00FF, 0 0 40px #7A00FF",
      },
      animation: {
        "glow-pulse": "glow-pulse 2s infinite alternate",
        "fade-in-up": "fade-in-up 0.5s ease-out forwards",
      },
      keyframes: {
        "glow-pulse": {
          "0%, 100%": { textShadow: "0 0 5px #00F0FF" },
          "50%": { textShadow: "0 0 20px #00F0FF" },
        },
        "fade-in-up": {
          "0%": {
            opacity: "0",
            transform: "translateY(20px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")], // Add typography plugin
};

export default config;
