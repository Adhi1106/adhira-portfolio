import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Palette pulled directly from the illustration
        ink: "#1a1418", // deep warm aubergine canvas
        "ink-2": "#150f13",
        surface: "#241a20", // lifted plum for cards
        "surface-2": "#2c2028",
        wine: {
          DEFAULT: "#b23a52", // jacket, lit
          deep: "#7a2b3a",
          soft: "#d36a7e",
        },
        denim: {
          DEFAULT: "#5b8bd0", // jeans
          deep: "#2f5fa0",
          soft: "#8fb3e6",
        },
        cream: "#f4ece9", // warm off-white text
        mauve: {
          DEFAULT: "#b6a1a8", // muted background tone -> muted text
          dim: "#8b7480",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Fraunces", "serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      boxShadow: {
        glow: "0 0 80px -20px rgba(178,58,82,0.45)",
        "glow-denim": "0 0 80px -20px rgba(91,139,208,0.4)",
        card: "0 20px 60px -30px rgba(0,0,0,0.7)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-18px)" },
        },
        "float-slow": {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(22px)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "0.85" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "float-slow": "float-slow 9s ease-in-out infinite",
        shimmer: "shimmer 2.5s infinite",
        "pulse-glow": "pulse-glow 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
